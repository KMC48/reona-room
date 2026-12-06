"""Wire a cheki's optional lean (-1 left, 1 right) into the two portrait renderers."""


def photo_pose(js, sub_once):
    for before, after in (
        ("function K({outfit:e,emotion:t,speaking:a,reactionId:i,speechClock:clock,",
         "function K({outfit:e,emotion:t,speaking:a,reactionId:i,photoLean=0,speechClock:clock,"),
        ("c.current={emotion:t,speaking:a,reactionId:i,clock};",
         "c.current={emotion:t,speaking:a,reactionId:i,photoLean,clock};"),
        ("(K,{outfit:C,emotion:e,speaking:o,reactionId:D,speechClock,",
         "(K,{outfit:C,emotion:e,speaking:o,reactionId:D,photoLean:activeQuote?.lean??0,speechClock,"),
        ("S=0,I=0,_=0,V=!0;function Y(t)",
         "S=0,I=0,_=0,V=!0,photoRoll=0;function Y(t)"),
        ("ea=\"wave\"===ee.emotion;g!==ee.reactionId",
         'ea="wave"===ee.emotion;\n'
         'const targetRoll=et?0:ee.photoLean*.044;\n'
         'photoRoll+=(targetRoll-photoRoll)*(1-Math.exp(-5*K));\n'
         'g!==ee.reactionId'),
        ("headRoll:.009*Math.sin(.59*s)+.022*P-.014*$,",
         "headRoll:.009*Math.sin(.59*s)+.022*P-.014*$+photoRoll,"),
    ):
        js = sub_once(js, before, after)
    return js
