export const vertexShader = `
varying vec2 vUv;
uniform float uTime;
uniform float uScroll;

void main() {
    vUv = uv;
    vec3 pos = position;
    
    // Subtle wave based on time and scroll
    pos.z += sin(pos.x * 2.0 + uTime * 0.5) * 0.05;
    pos.z += cos(pos.y * 2.0 + uScroll * 3.0) * 0.05;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;
