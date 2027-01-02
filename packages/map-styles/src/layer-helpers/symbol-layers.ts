const lineSymbols = [
  "anticline-hinge",
  "left-lateral-fault",
  "normal-fault",
  "reverse-fault",
  "right-lateral-fault",
  "syncline-hinge",
  "thrust-fault",
];

/** Symbols that mean something on one side of a line: the upper plate of a
 * thrust, the downthrown side of a normal fault. They go on the right of the
 * direction the line was digitized in, as in GeMS and the National Geologic
 * Synthesis. The images are drawn on the left, so they are turned round. */
const oneSidedSymbols = ["normal-fault", "reverse-fault", "thrust-fault"];
const RIGHT_OF_TRAVEL = 180;

function symbolLayerPaintProperties(lyr: string, opts: any = {}) {
  const { color = "#000000", rotate, sizeExpression: sz = (s) => s } = opts;
  let defaultRotate = 0;
  if (oneSidedSymbols.includes(lyr)) {
    defaultRotate = RIGHT_OF_TRAVEL;
  }
  let offset: any = [0, 0];
  if (lyr == "thrust-fault") {
    offset = [
      "interpolate",
      ["exponential", 2],
      ["zoom"],
      0,
      ["literal", [0, 0]],
      24,
      ["literal", [0, 0]],
    ];
  }

  const spacing = {
    "anticline-hinge": 200,
    "syncline-hinge": 200,
    "thrust-fault": [
      "interpolate",
      ["exponential", 2],
      ["zoom"],
      0, // stop
      3, // size
      15,
      150,
      24,
      300,
    ],
  };

  return {
    type: "symbol",
    layout: {
      "icon-image": lyr,
      "icon-pitch-alignment": "map",
      "icon-allow-overlap": true,
      "symbol-avoid-edges": false,
      "symbol-placement": "line",
      "symbol-spacing": spacing[lyr] ?? 30,
      "icon-offset": offset,
      "icon-rotate": rotate ?? defaultRotate,
      "icon-size": [
        "interpolate",
        ["exponential", 2],
        ["zoom"],
        0, // stop
        sz(0.3),
        3,
        sz(0.5),
        15,
        sz(1.2), // size
        18,
        sz(4),
        24,
        sz(30),
      ],
    },
    paint: {
      "icon-color": color,
    },
  };
}

function createLineSymbolLayers() {
  let symbolLayers = [];
  for (const lyr of lineSymbols) {
    let color: any = ["get", "color"];
    if (lyr == "thrust-fault") {
      color = "#000000";
    }

    const val = {
      id: `${lyr}-stroke`,
      source: "geology",
      "source-layer": "contact",
      filter: ["==", ["get", "type"], lyr],
      ...symbolLayerPaintProperties(lyr, color),
    };

    symbolLayers.push(val);
  }
  return symbolLayers;
}

export {
  lineSymbols,
  oneSidedSymbols,
  createLineSymbolLayers,
  symbolLayerPaintProperties,
};
