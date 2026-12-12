function AppearancePicker({kind, caption, value, onSelect, choices}) {
  const captionId = kind + "-caption";
  return (0,r.jsxs)("label", {
    className: "appearance-picker " + kind + "-picker",
    children: [
      (0,r.jsx)("span", {id: captionId, children: caption}),
      (0,r.jsx)("select", {
        "aria-labelledby": captionId,
        value,
        onChange: event => onSelect(event.target.value),
        children: Object.entries(choices).map(([key, text]) =>
          (0,r.jsx)("option", {value: key, children: text}, key))
      })
    ]
  });
}
