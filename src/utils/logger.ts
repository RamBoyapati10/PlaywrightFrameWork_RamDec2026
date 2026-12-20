export const logger = {
  info(message: string): void {
    console.log(`[INFO] ${message}`);
  },
  step(message: string): void {
    console.log(`[STEP] ${message}`);
  },
  warn(message: string): void {
    console.warn(`[WARN] ${message}`);
  },
};
