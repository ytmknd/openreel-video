import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  subscribeWithSelector,
  type PersistStorage,
} from "zustand/middleware";

export const TIMELINE_WORKSPACE_STORAGE_KEY = "openreel-timeline-workspace";

interface TimelineWorkspace {
  trackHeight: number;
  trackHeights: Record<string, number>;
}

const createWorkspaceStorage = (): PersistStorage<TimelineWorkspace> | undefined => {
  const storage = createJSONStorage<TimelineWorkspace>(() => localStorage);
  if (!storage) return undefined;

  let savedState: TimelineWorkspace | undefined;
  return {
    getItem: storage.getItem,
    removeItem: (name) => {
      savedState = undefined;
      return storage.removeItem(name);
    },
    setItem: (name, value) => {
      // Zustand invokes persistence for every update, including every playback
      // frame. Skip serialization and synchronous storage when density is unchanged.
      if (
        savedState?.trackHeight === value.state.trackHeight &&
        savedState.trackHeights === value.state.trackHeights
      ) return;
      const result = storage.setItem(name, value);
      savedState = value.state;
      return result;
    },
  };
};

export const ZOOM_PRESETS = {
  MIN: 10,
  DEFAULT: 30,
  MAX: 500,
} as const;

/** The lowest zoom any timeline may reach, so even a 100-hour sequence still fits. */
export const ZOOM_ABSOLUTE_MIN = 0.01;

/** Width kept free beside the content when the whole timeline is fitted to the view. */
const FIT_MARGIN_PX = 100;

/** Zoom at which `duration` seconds fill `viewportWidth`, within the absolute limits. */
export function fitZoom(duration: number, viewportWidth: number): number {
  const width = Math.max(1, viewportWidth - FIT_MARGIN_PX);
  return Math.max(ZOOM_ABSOLUTE_MIN, Math.min(ZOOM_PRESETS.MAX, width / duration));
}

/**
 * How far the user may zoom out: the usual floor (ZOOM_PRESETS.MIN) for short timelines, lowered for
 * long ones until the whole timeline fits the view. A fixed floor left a long recording impossible
 * to see in full, even with Fit timeline.
 */
export function zoomFloorFor(duration: number, viewportWidth: number): number {
  if (!(duration > 0) || !(viewportWidth > 0)) return ZOOM_PRESETS.MIN;
  return Math.min(ZOOM_PRESETS.MIN, fitZoom(duration, viewportWidth));
}

export type PlaybackState = "stopped" | "playing" | "paused";

interface TimelineState {
  playheadPosition: number;
  playbackState: PlaybackState;
  playbackLockedReason: string | null;
  playbackRate: number;
  pixelsPerSecond: number;
  scrollX: number;
  scrollY: number;
  viewportWidth: number;
  /** Lowest zoom (pixels per second) the user can reach; see zoomFloorFor. */
  minPixelsPerSecond: number;
  viewportHeight: number;
  trackHeight: number;
  trackHeights: Record<string, number>;
  /** Tracks whose audio clips show the on-clip gain rubber band (header "Show Clip Keyframes"). */
  gainLineTracks: Record<string, boolean>;
  /** Tracks whose fader / pan automation lanes are expanded under the track. */
  automationLaneTracks: Record<string, boolean>;
  setAutomationLanesVisible: (trackId: string, visible: boolean) => void;
  setGainLineVisible: (trackId: string, visible: boolean) => void;
  loopEnabled: boolean;
  loopStart: number;
  loopEnd: number;
  isScrubbing: boolean;
  scrubPosition: number | null;
  expandedTracks: Set<string>;
  expandedClipKeyframes: Set<string>;
  keyframeEditMode: boolean;
  play: () => void;
  pause: () => void;
  stop: () => void;
  togglePlayback: () => void;
  lockPlayback: (reason?: string) => void;
  unlockPlayback: () => void;
  setPlaybackRate: (rate: number) => void;
  setPlayheadPosition: (position: number) => void;
  seekTo: (position: number) => void;
  seekRelative: (delta: number) => void;
  seekToStart: () => void;
  seekToEnd: (duration: number) => void;
  startScrubbing: (position: number) => void;
  updateScrubPosition: (position: number) => void;
  endScrubbing: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  setZoom: (pixelsPerSecond: number) => void;
  zoomToFit: (duration: number) => void;
  /** Lower the zoom-out limit so a timeline of `duration` seconds can fit the current viewport. */
  updateZoomFloor: (duration: number) => void;
  resetZoom: () => void;
  setScrollX: (scrollX: number) => void;
  setScrollY: (scrollY: number) => void;
  scrollToPlayhead: () => void;
  setViewportDimensions: (width: number, height: number) => void;
  setTrackHeight: (height: number) => void;
  setTrackHeightById: (trackId: string, height: number) => void;
  getTrackHeight: (trackId: string, trackType?: string, trackName?: string) => number;
  setLoopEnabled: (enabled: boolean) => void;
  setLoopRange: (start: number, end: number) => void;
  clearLoopRange: () => void;
  timeToPixels: (time: number) => number;
  pixelsToTime: (pixels: number) => number;
  getVisibleTimeRange: () => { start: number; end: number };
  isTimeVisible: (time: number) => boolean;
  toggleTrackExpanded: (trackId: string) => void;
  setTrackExpanded: (trackId: string, expanded: boolean) => void;
  isTrackExpanded: (trackId: string) => boolean;
  toggleClipKeyframesExpanded: (clipId: string) => void;
  setClipKeyframesExpanded: (clipId: string, expanded: boolean) => void;
  isClipKeyframesExpanded: (clipId: string) => boolean;
  setKeyframeEditMode: (enabled: boolean) => void;
}

export const useTimelineStore = create<TimelineState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
    playheadPosition: 0,
    playbackState: "stopped",
    playbackLockedReason: null,
    playbackRate: 1.0,

    pixelsPerSecond: ZOOM_PRESETS.DEFAULT,
    scrollX: 0,
    scrollY: 0,

    viewportWidth: 800,
    minPixelsPerSecond: ZOOM_PRESETS.MIN,
    viewportHeight: 400,
    trackHeight: 62,
    trackHeights: {},
    gainLineTracks: {},
    automationLaneTracks: {},
    setAutomationLanesVisible: (trackId: string, visible: boolean) =>
      set((state) => ({ automationLaneTracks: { ...state.automationLaneTracks, [trackId]: visible } })),
    setGainLineVisible: (trackId: string, visible: boolean) =>
      set((state) => ({ gainLineTracks: { ...state.gainLineTracks, [trackId]: visible } })),

    loopEnabled: false,
    loopStart: 0,
    loopEnd: 0,

    isScrubbing: false,
    scrubPosition: null,

    expandedTracks: new Set<string>(),
    expandedClipKeyframes: new Set<string>(),
    keyframeEditMode: false,

    play: () => {
      if (get().playbackLockedReason) {
        return;
      }
      set({ playbackState: "playing" });
    },

    pause: () => {
      set({ playbackState: "paused" });
    },

    stop: () => {
      set({ playbackState: "stopped" });
    },

    togglePlayback: () => {
      const { playbackLockedReason, playbackState } = get();
      if (playbackLockedReason) {
        return;
      }
      if (playbackState === "playing") {
        set({ playbackState: "paused" });
      } else {
        set({ playbackState: "playing" });
      }
    },

    lockPlayback: (reason?: string) => {
      set({ playbackLockedReason: reason ?? "Applying effect" });
    },

    unlockPlayback: () => {
      set({ playbackLockedReason: null });
    },

    setPlaybackRate: (rate: number) => {
      set({ playbackRate: Math.max(0.1, Math.min(4.0, rate)) });
    },

    setPlayheadPosition: (position: number) => {
      set({ playheadPosition: Math.max(0, position) });
    },

    seekTo: (position: number) => {
      const clampedPosition = Math.max(0, position);
      set({ playheadPosition: clampedPosition });
    },

    seekRelative: (delta: number) => {
      const { playheadPosition } = get();
      const newPosition = Math.max(0, playheadPosition + delta);
      set({ playheadPosition: newPosition });
    },

    seekToStart: () => {
      set({ playheadPosition: 0 });
    },

    seekToEnd: (duration: number) => {
      set({ playheadPosition: duration });
    },

    startScrubbing: (position: number) => {
      set({
        isScrubbing: true,
        scrubPosition: position,
        playheadPosition: position,
      });
    },

    updateScrubPosition: (position: number) => {
      const { isScrubbing } = get();
      if (isScrubbing) {
        const clampedPosition = Math.max(0, position);
        set({
          scrubPosition: clampedPosition,
          playheadPosition: clampedPosition,
        });
      }
    },

    endScrubbing: () => {
      const { scrubPosition } = get();
      set({
        isScrubbing: false,
        scrubPosition: null,
        playheadPosition: scrubPosition ?? get().playheadPosition,
      });
    },

    zoomIn: () => {
      const { pixelsPerSecond } = get();
      // Scale zoom by 1.5x but never exceed max to prevent performance issues at extreme zoom
      const newZoom = Math.min(pixelsPerSecond * 1.5, ZOOM_PRESETS.MAX);
      set({ pixelsPerSecond: newZoom });
    },

    zoomOut: () => {
      const { pixelsPerSecond, minPixelsPerSecond } = get();
      // Scale zoom down by 1.5x, no further than the point where the whole timeline fits
      const newZoom = Math.max(pixelsPerSecond / 1.5, minPixelsPerSecond);
      set({ pixelsPerSecond: newZoom });
    },

    setZoom: (pixelsPerSecond: number) => {
      // Clamp zoom to valid range to ensure consistent rendering and prevent sub-pixel issues
      const clampedZoom = Math.max(
        get().minPixelsPerSecond,
        Math.min(ZOOM_PRESETS.MAX, pixelsPerSecond),
      );
      set({ pixelsPerSecond: clampedZoom });
    },

    zoomToFit: (duration: number) => {
      const { viewportWidth, minPixelsPerSecond } = get();
      if (duration > 0) {
        // Fit the entire timeline in the viewport, leaving a margin for UI. A long timeline goes
        // below the usual zoom floor, which is lowered to match so zooming back out reaches it again.
        const newZoom = fitZoom(duration, viewportWidth);
        set({
          pixelsPerSecond: newZoom,
          minPixelsPerSecond: Math.min(minPixelsPerSecond, newZoom),
          scrollX: 0, // Reset scroll to show beginning of timeline
        });
      }
    },

    updateZoomFloor: (duration: number) => {
      const { viewportWidth, pixelsPerSecond, minPixelsPerSecond } = get();
      const floor = zoomFloorFor(duration, viewportWidth);
      if (floor === minPixelsPerSecond) return;
      // A timeline that got shorter (or a wider view) raises the floor; keep the zoom inside it.
      set({ minPixelsPerSecond: floor, pixelsPerSecond: Math.max(pixelsPerSecond, floor) });
    },

    resetZoom: () => {
      set({
        pixelsPerSecond: ZOOM_PRESETS.DEFAULT,
        scrollX: 0,
      });
    },

    setScrollX: (scrollX: number) => {
      set({ scrollX: Math.max(0, scrollX) });
    },

    setScrollY: (scrollY: number) => {
      set({ scrollY: Math.max(0, scrollY) });
    },

    scrollToPlayhead: () => {
      const { playheadPosition, pixelsPerSecond, viewportWidth, scrollX } =
        get();
      // Convert playhead time to pixel position using current zoom level
      const playheadPixels = playheadPosition * pixelsPerSecond;

      // Only scroll if playhead is outside visible viewport range
      // Check: playheadPixels < scrollX (left boundary) OR playheadPixels > scrollX + viewportWidth (right boundary)
      if (
        playheadPixels < scrollX ||
        playheadPixels > scrollX + viewportWidth
      ) {
        // Center playhead in viewport by placing it at 50% width from left edge
        const newScrollX = Math.max(0, playheadPixels - viewportWidth / 2);
        set({ scrollX: newScrollX });
      }
    },

    setViewportDimensions: (width: number, height: number) => {
      set({
        viewportWidth: width,
        viewportHeight: height,
      });
    },

    setTrackHeight: (height: number) => {
      // Update default track height within valid bounds (40px min for usability, 200px max for space)
      set({ trackHeight: Math.max(40, Math.min(200, height)) });
    },

    setTrackHeightById: (trackId: string, height: number) => {
      // Clamp individual track height to prevent extreme values affecting layout calculations
      const clampedHeight = Math.max(40, Math.min(200, height));
      // Use spread operator on trackHeights Map to trigger reactivity in Zustand
      set((state) => ({
        trackHeights: { ...state.trackHeights, [trackId]: clampedHeight },
      }));
    },

    getTrackHeight: (trackId: string, trackType?: string, trackName?: string) => {
      const { trackHeights, trackHeight } = get();
      const override = trackHeights[trackId];
      if (override !== undefined) return override;
      const base = trackType === "text" || trackType === "graphics" ? 34 : trackType === "audio" ? 50 : trackName === "B-roll" ? 42 : trackType === "video" || trackType === "image" ? 60 : 62;
      return Math.round(base * trackHeight / 62);
    },

    setLoopEnabled: (enabled: boolean) => {
      set({ loopEnabled: enabled });
    },

    setLoopRange: (start: number, end: number) => {
      if (start < end) {
        set({
          loopStart: Math.max(0, start),
          loopEnd: end,
        });
      }
    },

    clearLoopRange: () => set({ loopStart: 0, loopEnd: 0, loopEnabled: false }),

    timeToPixels: (time: number) => {
      const { pixelsPerSecond } = get();
      // Convert seconds to pixel distance: pixels = time * pixels_per_second
      return time * pixelsPerSecond;
    },

    pixelsToTime: (pixels: number) => {
      const { pixelsPerSecond } = get();
      // Convert pixel distance to seconds: time = pixels / pixels_per_second
      return pixels / pixelsPerSecond;
    },

    getVisibleTimeRange: () => {
      const { scrollX, viewportWidth, pixelsPerSecond } = get();
      // Calculate which time span is visible in the current viewport
      // start: leftmost pixel (scrollX) converted to time
      // end: rightmost pixel (scrollX + viewportWidth) converted to time
      return {
        start: scrollX / pixelsPerSecond,
        end: (scrollX + viewportWidth) / pixelsPerSecond,
      };
    },

    isTimeVisible: (time: number) => {
      const { start, end } = get().getVisibleTimeRange();
      return time >= start && time <= end;
    },

    toggleTrackExpanded: (trackId: string) => {
      set((state) => {
        const newSet = new Set(state.expandedTracks);
        if (newSet.has(trackId)) {
          newSet.delete(trackId);
        } else {
          newSet.add(trackId);
        }
        return { expandedTracks: newSet };
      });
    },

    setTrackExpanded: (trackId: string, expanded: boolean) => {
      set((state) => {
        const newSet = new Set(state.expandedTracks);
        if (expanded) {
          newSet.add(trackId);
        } else {
          newSet.delete(trackId);
        }
        return { expandedTracks: newSet };
      });
    },

    isTrackExpanded: (trackId: string) => {
      return get().expandedTracks.has(trackId);
    },

    toggleClipKeyframesExpanded: (clipId: string) => {
      set((state) => {
        const newSet = new Set(state.expandedClipKeyframes);
        if (newSet.has(clipId)) {
          newSet.delete(clipId);
        } else {
          newSet.add(clipId);
        }
        return { expandedClipKeyframes: newSet };
      });
    },

    setClipKeyframesExpanded: (clipId: string, expanded: boolean) => {
      set((state) => {
        const newSet = new Set(state.expandedClipKeyframes);
        if (expanded) {
          newSet.add(clipId);
        } else {
          newSet.delete(clipId);
        }
        return { expandedClipKeyframes: newSet };
      });
    },

    isClipKeyframesExpanded: (clipId: string) => {
      return get().expandedClipKeyframes.has(clipId);
    },

    setKeyframeEditMode: (enabled: boolean) => {
      set({ keyframeEditMode: enabled });
    },
      }),
      {
        name: TIMELINE_WORKSPACE_STORAGE_KEY,
        storage: createWorkspaceStorage(),
        partialize: (state) => ({
          trackHeight: state.trackHeight,
          trackHeights: state.trackHeights,
        }),
      },
    ),
  ),
);
