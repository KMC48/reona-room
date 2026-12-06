"""Bake the approved skin palette into the original, registered WebP paintings.

Run with Python, Pillow, NumPy and OpenCV: python tools/grade_skin.py --output wardrobe
The source is pinned so rerunning cannot apply the tint twice.
"""
import argparse
import io
from pathlib import Path
import subprocess

import cv2
import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = "379811521770fcbf9b5693d341dfdd49d1578e3a"
OUTFITS = ("uniform", "sailor", "maid", "stage")
POSES = ("", "-wave", "-shy", "-stage-smile")
# RGB differences sampled from the approved stage portrait's cheeks, neck and arm.
MIDTONE_SHIFT = np.array([9, 12, 14])


def polygon(mask, points, value=1):
    cv2.fillPoly(mask, [np.asarray(points, np.int32)], value)


def skin_patch(rgba, points, seeds):
    """Select painted flesh connected to actual skin inside an anatomical outline."""
    x, y, w, h = cv2.boundingRect(np.asarray(points, np.int32))
    crop = rgba[y:y+h, x:x+w]
    r, g, b = crop[:, :, :3].astype(np.int16).transpose(2, 0, 1)
    rg, gb = r - g, g - b
    boundary = np.zeros(r.shape, np.uint8)
    polygon(boundary, np.asarray(points) - (x, y))
    # The pinks in skin have more red-green separation than green-blue. The
    # gold trim is yellower, the black hair more neutral, and the lips rosier.
    flesh = ((r >= 125) & (g >= 73) & (rg >= 14) & (rg <= 95) &
             (gb >= 0) & (gb <= 34) & (gb <= rg * .69 + 2))
    candidate = np.uint8(flesh & (crop[:, :, 3] > 0) & (boundary != 0))
    _, regions = cv2.connectedComponents(candidate)
    kept = np.zeros(regions.max()+1, bool)
    for sx, sy in seeds:
        sx, sy = sx - x, sy - y
        neighborhood = regions[max(0, sy-3):sy+4, max(0, sx-3):sx+4]
        kept[np.unique(neighborhood)] = True
    kept[0] = False
    core = kept[regions].astype(np.uint8)
    # Let the skin's own tiny highlights/brush textures follow the midtones,
    # without flooding adjacent fabric, eyelashes, lips or linework.
    closed = cv2.morphologyEx(core, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    nearby_skin = ((r >= 160) & (rg >= 9) & (rg <= 96) & (gb >= -2) & (gb <= 38))
    core |= closed & np.uint8(nearby_skin)
    smooth = cv2.GaussianBlur(core.astype(np.float32), (5,5), .8)
    return (slice(y,y+h),slice(x,x+w)), smooth * core


def add_patch(mask, rgba, points, seeds):
    area, patch = skin_patch(rgba, points, seeds)
    mask[area] = np.maximum(mask[area], patch)


def rectangle(x1, y1, x2, y2):
    return [(x1,y1),(x2,y1),(x2,y2),(x1,y2)]


# The head and the body share registration in all 16 paintings. These four
# contours follow the respective collar (including the maid dress's lace).
FACE_OUTLINE = [(340,260),(405,250),(426,125),(650,125),(667,262),(698,258),
                (700,366),(649,396),(627,449),(613,465)]
COLLARS = {
    "uniform": [(604,494),(584,530),(540,568),(523,557),(475,515),(461,493),(460,457)],
    "sailor": [(603,495),(612,516),(570,601),(540,678),(510,601),(465,514),(466,483),(460,457)],
    "stage": [(602,497),(598,516),(563,579),(538,620),(511,575),(475,518),(464,495),(460,457)],
    "maid": [(604,503),(614,533),(637,558),(649,658),(649,669),(599,678),
             (539,686),(455,674),(421,665),(429,561),(458,526),(463,493),(460,457)],
}
HEAD_SEEDS = [(542,353),(375,319),(677,305),(549,516),(610,192),(465,240),
              (442,247),(489,254),(657,267),(603,242),(473,279)]


def protect_features(mask, rgba, lip_box, eye_boxes):
    """Exclude the original mouth and eye interiors, even when colored like skin."""
    for is_lip, box in [(True,lip_box)] + [(False,b) for b in eye_boxes]:
        x1, y1, x2, y2 = box
        r,g,b = rgba[y1:y2,x1:x2,:3].astype(np.int16).transpose(2,0,1)
        if is_lip:
            pigment = (r-g > 63) | (b >= g) | (r < 150)
        else:
            pigment = (r < 132) | ((r-g < 24) & (g-b < 9))
            # Separate the lash/iris from adjacent dark fringe and eyebrow.
            _, labels, stats, _ = cv2.connectedComponentsWithStats(pigment.astype(np.uint8))
            if len(stats) < 2:
                continue
            pigment = labels == (1+stats[1:,cv2.CC_STAT_AREA].argmax())
        ys,xs = np.where(pigment)
        if len(xs) < 3:
            continue
        hull = cv2.convexHull(np.column_stack((xs,ys)).astype(np.int32))
        ink = np.zeros(r.shape,np.uint8)
        cv2.fillConvexPoly(ink,hull,1)
        # Solid through the feature with a two-pixel transition on the skin side.
        distance = cv2.distanceTransform(1-ink,cv2.DIST_L2,3)
        mask[y1:y2,x1:x2] *= np.clip((distance-1)/2,0,1)


def face(mask, rgba, outfit):
    outline = FACE_OUTLINE + COLLARS[outfit] + [(417,414),(395,389),(361,369)]
    add_patch(mask, rgba, outline, HEAD_SEEDS)
    protect_features(mask,rgba,(479,398,596,438),[(411,275,502,320),(563,264,642,311)])


# The lower edge of the gold shoulder lace lies inside the arm's outline. Its
# thread and the small skin-colored gaps in the embroidery remain original.
LACE_EDGE = [(751,748),(764,738),(775,732),(787,717),(791,711),(799,708),
             (810,701),(817,687),(819,683),(831,681),(838,675),(843,663),
             (848,660),(855,660),(862,680),(881,689)]


def stage_arms(mask, rgba, pose):
    if pose in ("", "-wave"):
        add_patch(mask, rgba, [(385,1374),(447,1351),(516,1448),(558,1607),
                               (475,1625),(403,1547)], [(439,1460)])
    if pose == "":
        points = LACE_EDGE + [(865,868),(763,1137),(633,1419),(590,1573),(487,1630),
                              (460,1590),(476,1460),(562,1341),(639,1058),(739,934)]
        add_patch(mask, rgba, points, [(807,786),(670,1160),(518,1526)])
    elif pose == "-wave":
        points = LACE_EDGE + [(881,984),(835,1073),(751,1020),(735,934)]
        add_patch(mask, rgba, points, [(798,782)])
        # The moving hand covers part of the lace. Follow the thumb's left edge.
        points = [(806,532),(838,529),(862,446),(988,435),(1018,603),(947,722),
                  (909,992),(831,1073),(756,1027),(803,811),(850,681),
                  (841,661),(829,637),(823,612),(822,576)]
        add_patch(mask, rgba, points, [(902,604),(861,893)])
    elif pose == "-shy":
        add_patch(mask, rgba, [(310,847),(465,646),(514,626),(581,634),(611,696),
                               (578,763),(460,837),(359,1009),(323,965)],
                  [(511,684),(388,838)])
        points = LACE_EDGE + [(883,1082),(812,1130),(744,1085),(505,785),
                              (489,732),(569,663),(622,735),(759,900)]
        add_patch(mask, rgba, points, [(816,844),(783,1007),(582,773)])
    else:
        add_patch(mask, rgba, [(301,526),(376,471),(426,530),(423,602),(404,1008),
                               (357,1074),(315,1027),(298,886),(345,630)],
                  [(376,564),(374,885)])
        points = LACE_EDGE + [(880,980),(809,1097),(731,1104),(677,1002),
                              (642,640),(623,557),(640,490),(681,482),(740,534),
                              (748,587),(705,638),(744,798)]
        add_patch(mask, rgba, points, [(677,554),(710,852),(810,912)])


def body_mask(rgba, outfit, pose):
    mask = np.zeros(rgba.shape[:2], np.float32)
    face(mask, rgba, outfit)
    # The boots/socks and the skirt are separate color components.
    leg_top = {"stage":1570, "uniform":1660, "sailor":1960, "maid":1980}[outfit]
    add_patch(mask, rgba, rectangle(240,leg_top,755,2760 if outfit=="stage" else 2640),
              [(414,2300),(576,2300)])
    if outfit == "stage":
        stage_arms(mask, rgba, pose)
        return mask
    if outfit == "maid":
        if pose in ("","-wave"):
            add_patch(mask,rgba,rectangle(199,915,820,1650),[(256,977),(458,1493),(753,986)])
        if pose == "-wave":
            add_patch(mask,rgba,rectangle(748,436,1018,1114),[(895,589),(810,982)])
        if pose in ("-shy","-stage-smile"):
            add_patch(mask,rgba,rectangle(166,517,862,1140),
                      [(249,986),(777,985),(529,755),(368,620),(699,621)])
    else:
        if pose in ("","-wave") and (outfit!="sailor" or pose):
            add_patch(mask,rgba,rectangle(376,1344,638,1646),[(457,1471),(554,1485)])
        if pose == "-wave":
            add_patch(mask,rgba,rectangle(787,435,1019,766),[(896,605)])
        if pose == "-shy":
            add_patch(mask,rgba,rectangle(369,614,711,886),[(478,780),(583,795)])
        if pose == "-stage-smile":
            add_patch(mask,rgba,rectangle(272,488,817,784),[(368,624),(705,626),(309,622),(751,626)])
    return mask


def atlas_mask(rgba):
    mask = np.zeros(rgba.shape[:2], np.float32)
    for row in range(2):
        for col in range(4):
            offset = np.array([round(col*443.5),round(row*443.5)])
            outline = [(84,212),(131,187),(143,90),(329,90),(347,197),(377,204),
                       (378,288),(330,333),(304,370),(298,434),(280,442),
                       (201,442),(177,417),(175,375),(127,326),(86,289)]
            seeds = [(234,287),(102,244),(360,239),(235,412),(169,173),(184,192),
                     (311,188),(301,180),(174,214),(306,208),(292,218),(345,213)]
            add_patch(mask,rgba,np.asarray(outline)+offset,np.asarray(seeds)+offset)
            dx,dy = offset.tolist()
            eye_boxes = [(134+dx,217+dy,214+dx,255+dy),(261+dx,212+dy,330+dx,251+dy)]
            protect_features(mask,rgba,(192+dx,314+dy,286+dx,364+dy),eye_boxes)
    return mask


def grade(src, mask):
    # Skin highlights retain their sparkle. Dark outlines retain their weight.
    red = src[:,:,0].astype(np.float32)
    response = np.clip((red-85)/145, 0, 1)
    shift = np.rint((mask * response)[:,:,None] * MIDTONE_SHIFT).astype(np.int16)
    target = src.copy()
    target[:,:,:3] = np.clip(src[:,:,:3].astype(np.int16)-shift,0,255)
    return target


def original(name):
    source = subprocess.check_output(["git","show",f"{SOURCE}:wardrobe/{name}"],cwd=ROOT)
    with Image.open(io.BytesIO(source)) as image:
        return np.array(image.convert("RGBA"))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output",type=Path,required=True)
    args = parser.parse_args()
    args.output.mkdir(parents=True,exist_ok=True)
    for outfit, pose in [("faces", "")]+[(o,p) for o in OUTFITS for p in POSES]:
        name = outfit+pose+".webp"
        src = original(name)
        mask = atlas_mask(src) if outfit=="faces" else body_mask(src,outfit,pose)
        target = grade(src,mask)
        path = args.output/name
        Image.fromarray(target).save(path,lossless=True,exact=True,method=4)
        decoded = np.asarray(Image.open(path).convert("RGBA"))
        assert np.array_equal(decoded,target), f"WebP round trip changed RGBA in {name}"
        assert np.array_equal(decoded[:,:,3],src[:,:,3]) and np.array_equal(decoded[mask==0],src[mask==0])
        print(name, np.any(decoded[:,:,:3]!=src[:,:,:3],axis=2).sum(), "skin pixels",flush=True)


if __name__ == "__main__":
    main()
