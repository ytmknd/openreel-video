import { beforeEach, describe, expect, it } from "vitest";
import {
  TIMELINE_WORKSPACE_STORAGE_KEY,
  useTimelineStore,
  ZOOM_PRESETS,
  zoomFloorFor,
} from "./timeline-store";

describe("TimelineStore playback locking", () => {
  beforeEach(() => {
    localStorage.removeItem(TIMELINE_WORKSPACE_STORAGE_KEY);
    useTimelineStore.setState({
      playheadPosition: 0,
      playbackState: "stopped",
      playbackLockedReason: null,
      playbackRate: 1,
      pixelsPerSecond: ZOOM_PRESETS.DEFAULT,
      scrollX: 0,
      scrollY: 0,
      viewportWidth: 800,
      viewportHeight: 400,
      trackHeight: 80,
      trackHeights: {},
      loopEnabled: false,
      loopStart: 0,
      loopEnd: 0,
      isScrubbing: false,
      scrubPosition: null,
      expandedTracks: new Set<string>(),
      expandedClipKeyframes: new Set<string>(),
      keyframeEditMode: false,
    });
  });

  it("persists global and per-track density without serializing transient timeline state", () => {
    const store = useTimelineStore.getState();
    store.setTrackHeight(64);
    store.setTrackHeightById("dialogue", 112);

    const persisted = JSON.parse(
      localStorage.getItem(TIMELINE_WORKSPACE_STORAGE_KEY) ?? "{}",
    ) as { state?: Record<string, unknown> };
    expect(persisted.state).toEqual({
      trackHeight: 64,
      trackHeights: { dialogue: 112 },
    });
    expect(persisted.state).not.toHaveProperty("playheadPosition");
    expect(persisted.state).not.toHaveProperty("selectedClipIds");
  });

  it("blocks play and toggle while locked", () => {
    const store = useTimelineStore.getState();

    store.lockPlayback("Applying auto color");
    store.play();
    store.togglePlayback();

    const state = useTimelineStore.getState();
    expect(state.playbackState).toBe("stopped");
    expect(state.playbackLockedReason).toBe("Applying auto color");
  });

});

describe("TimelineStore zoom floor", () => {
  beforeEach(() => {
    useTimelineStore.setState({
      pixelsPerSecond: ZOOM_PRESETS.DEFAULT,
      minPixelsPerSecond: ZOOM_PRESETS.MIN,
      viewportWidth: 1100,
      scrollX: 0,
    });
  });

  it("keeps the usual floor for timelines that already fit", () => {
    expect(zoomFloorFor(60, 1100)).toBe(ZOOM_PRESETS.MIN);
    expect(zoomFloorFor(0, 1100)).toBe(ZOOM_PRESETS.MIN);
  });

  it("lets a long timeline zoom out until it fits the view", () => {
    const store = useTimelineStore.getState();
    store.updateZoomFloor(1000);
    // (1100 px - 100 px margin) / 1000 s
    expect(useTimelineStore.getState().minPixelsPerSecond).toBeCloseTo(1);
    for (let i = 0; i < 30; i++) useTimelineStore.getState().zoomOut();
    expect(useTimelineStore.getState().pixelsPerSecond).toBeCloseTo(1);
    useTimelineStore.getState().setZoom(0.1);
    expect(useTimelineStore.getState().pixelsPerSecond).toBeCloseTo(1);
  });

  it("fits a long timeline even below the usual floor", () => {
    useTimelineStore.getState().zoomToFit(2000);
    expect(useTimelineStore.getState().pixelsPerSecond).toBeCloseTo(0.5);
    expect(useTimelineStore.getState().minPixelsPerSecond).toBeLessThanOrEqual(0.5);
  });

  it("raises the zoom back to the floor when the timeline gets shorter", () => {
    const store = useTimelineStore.getState();
    store.updateZoomFloor(1000);
    useTimelineStore.getState().setZoom(1);
    useTimelineStore.getState().updateZoomFloor(30);
    expect(useTimelineStore.getState().minPixelsPerSecond).toBe(ZOOM_PRESETS.MIN);
    expect(useTimelineStore.getState().pixelsPerSecond).toBe(ZOOM_PRESETS.MIN);
  });
});
