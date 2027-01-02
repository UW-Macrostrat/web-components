/** Experimental line symbol support */
import { setupLineSymbols } from "../layer-helpers";
import {
  oneSidedSymbols,
  symbolLayerPaintProperties,
} from "../layer-helpers/symbol-layers";
import mapboxgl from "mapbox-gl";

const symbolIndex = {
  //"anticline-hinge",
  //"left-lateral-fault",
  "normal fault": "normal-fault",
  "reverse fault": "reverse-fault",
  //"right-lateral-fault",
  // "syncline-hinge",
  "thrust fault": "thrust-fault",
  syncline: "syncline-hinge",
  anticline: "anticline-hinge",
};

/** One-sided symbols are drawn only where the map's lines are known to follow the
 * right-hand rule: on the wrong side of a fault they are worse than none. */
function filterExpression(type: string, symbol: string): any {
  const isType = ["==", ["get", "type"], type];
  if (!oneSidedSymbols.includes(symbol)) return isType;
  return ["all", isType, ["==", ["get", "oriented"], true]];
}

function sizeExpression(sz) {
  return ["case", ["!=", ["get", "name"], ""], sz * 1.5, sz];
}

export function macrostratLineSymbolLayers() {
  let symbolLayers = [];
  for (const [key, lyr] of Object.entries(symbolIndex)) {
    let color = "#000000";
    if (["syncline", "anticline"].includes(key)) {
      color = "#F012BE";
    }

    const val = {
      ...symbolLayerPaintProperties(lyr, { color, sizeExpression }),
      id: `${lyr}-stroke`,
      source: "burwell",
      "source-layer": "lines",
      filter: filterExpression(key, lyr),
      minzoom: 0,
      maxzoom: 16,
    };

    symbolLayers.push(val);
  }
  return symbolLayers;
}

async function addLineSymbolLayers(map) {
  await setupLineSymbols(map);
  const layers = macrostratLineSymbolLayers();
  for (const layer of layers) {
    if (map.getLayer(layer.id) != null) continue;
    map.addLayer(layer);
  }
}

function removeLineSymbolLayers(map) {
  for (const layer of macrostratLineSymbolLayers()) {
    if (map.getLayer(layer.id) == null) continue;
    map.removeLayer(layer.id);
  }
}

export async function toggleLineSymbols(map: mapboxgl.Map, isOn: boolean) {
  if (isOn) {
    await addLineSymbolLayers(map);
  } else {
    removeLineSymbolLayers(map);
  }
}
