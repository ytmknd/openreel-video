import { ZOOM_PRESETS } from "../../../stores/timeline-store";

/**
 * The zoom sliders move on a logarithmic scale. Zoom spans from a fraction of a pixel per second (a long
 * timeline fitted to the view) up to ZOOM_PRESETS.MAX, so on a linear track everything below the usual
 * floor would be squeezed into the first few pixels of the slider.
 */
export const zoomToSlider = (pixelsPerSecond: number): number => Math.log(pixelsPerSecond);

export const sliderToZoom = (value: number): number => Math.exp(value);

export const zoomSliderProps = (minPixelsPerSecond: number) => ({
  min: zoomToSlider(minPixelsPerSecond),
  max: zoomToSlider(ZOOM_PRESETS.MAX),
  step: 0.01,
});

/** Pixels per second for screen readers: whole numbers, with one decimal below 10. */
export const formatZoom = (pixelsPerSecond: number): number =>
  pixelsPerSecond >= 10 ? Math.round(pixelsPerSecond) : Math.round(pixelsPerSecond * 10) / 10;
