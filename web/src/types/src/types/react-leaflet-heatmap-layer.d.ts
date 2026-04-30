declare module "react-leaflet-heatmap-layer" {
  import { Component } from "react";

  interface HeatmapLayerProps<T = any> {
    points: T[];
    longitudeExtractor: (point: T) => number;
    latitudeExtractor: (point: T) => number;
    intensityExtractor?: (point: T) => number;
    fitBoundsOnLoad?: boolean;
    fitBoundsOnUpdate?: boolean;
    radius?: number;
    blur?: number;
    max?: number;
  }

  export default class HeatmapLayer<T = any> extends Component<
    HeatmapLayerProps<T>
  > {}
}
