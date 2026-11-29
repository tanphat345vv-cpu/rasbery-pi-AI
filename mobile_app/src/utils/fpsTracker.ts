/**
 * Bộ đo FPS mượt mà dùng Exponential Moving Average (tương tự bản Python)
 */
export class FpsTracker {
  private lastTimestamp = 0;
  private currentFps = 0;

  public tick(now: number = Date.now()): number {
    if (this.lastTimestamp === 0) {
      this.lastTimestamp = now;
      return 0;
    }

    const deltaSec = (now - this.lastTimestamp) / 1000;
    this.lastTimestamp = now;

    if (deltaSec <= 0) {
      return this.currentFps;
    }

    const instantFps = 1 / deltaSec;
    this.currentFps =
      this.currentFps === 0
        ? instantFps
        : 0.85 * this.currentFps + 0.15 * instantFps;

    return this.currentFps;
  }

  public reset(): void {
    this.lastTimestamp = 0;
    this.currentFps = 0;
  }
}
