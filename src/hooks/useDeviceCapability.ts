import { useMemo } from "react";
import { isLowPowerDevice } from "../lib/utilities";

export interface DeviceCapability {
  lowPower: boolean;
  particleCount: number;
  pixelRatio: number;
  hasWebGL: boolean;
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapability(): DeviceCapability {
  return useMemo(() => {
    const lowPower = isLowPowerDevice();
    return {
      lowPower,
      particleCount: lowPower ? 24 : 60,
      pixelRatio: lowPower ? 1 : Math.min(window.devicePixelRatio || 1, 2),
      hasWebGL: detectWebGL(),
    };
  }, []);
}
