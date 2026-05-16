/** True when the browser can create a WebGL2 context (required by Aurora GLSL `#version 300 es`). */
export function canUseWebGL2(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!canvas.getContext('webgl2')
  } catch {
    return false
  }
}
