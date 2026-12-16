import {
  BackSide, CanvasTexture, ShaderMaterial, CircleGeometry, DirectionalLight, Group, HemisphereLight, LatheGeometry,
  Mesh, MeshBasicMaterial, MeshPhongMaterial, OrthographicCamera, Scene, SRGBColorSpace,
  Vector2, WebGLRenderer,
} from 'three';

// The profile is drawn along the axle, then revolved to form each plate.
function plate(radius: number, width: number, bevel: number) {
  const half = width / 2;
  const profile = [new Vector2(0, -half)];
  for (const sign of [-1, 1]) {
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6 - (sign < 0 ? 1 : 0)) * Math.PI / 2;
      profile.push(new Vector2(radius - bevel + bevel * Math.cos(a),
        sign * (half - bevel) + bevel * Math.sin(a)));
    }
  }
  profile.push(new Vector2(0, half));
  const geometry = new LatheGeometry(profile, 80);
  geometry.computeVertexNormals();
  return geometry.rotateZ(Math.PI / 2);
}

function weightLabel() {
  const label = document.createElement('canvas');
  label.width = label.height = 512;
  const pen = label.getContext('2d')!;
  pen.fillStyle = '#161617';
  pen.fillRect(0, 0, 512, 512);
  pen.textAlign = 'center';
  pen.fillStyle = '#ffdb32';
  pen.font = '900 220px Arial, sans-serif';
  pen.fillText('20', 256, 314);
  pen.font = 'bold 58px Arial, sans-serif';
  pen.fillText('K G', 256, 392);
  pen.strokeStyle = '#ffdb32';
  pen.lineWidth = 10;
  pen.beginPath();
  pen.arc(256, 256, 241, 0, 2 * Math.PI);
  pen.stroke();
  const map = new CanvasTexture(label);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// Screen-space dots stay aligned like a single print screen as the weight turns.
function inkMaterial() {
  return new ShaderMaterial({
    uniforms: { pitch: { value: 6 } },
    vertexShader: `
      varying vec3 n;
      void main() {
        n = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      varying vec3 n;
      uniform float pitch;
      void main() {
        vec3 normal = normalize(n);
        float light = dot(normal, normalize(vec3(-.45, .82, .35)));
        float edge = 1. - abs(normal.z);
        vec2 grid = mat2(.866, .5, -.5, .866) * gl_FragCoord.xy / pitch;
        float distanceToDot = length(fract(grid) - .5);
        float dots = 1. - smoothstep(.18, .30, distanceToDot);
        float level = .058 + .10 * smoothstep(-.25, .38, light);
        level += .12 * step(.45, light) + .15 * step(.85, light);
        level += .16 * dots * smoothstep(-.45, .35, light);
        level += .32 * step(.72, edge) * step(.28, normal.y);
        gl_FragColor = vec4(level * vec3(.93,.95,1.), 1.);
      }
    `,
  });
}

export function mountDumbbell(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  const scene = new Scene();
  const camera = new OrthographicCamera(-2.85, 2.85, 1.9, -1.9, 0.1, 30);
  camera.position.z = 10;
  const model = new Group();
  scene.add(model);
  const rubber = inkMaterial();
  const ink = new MeshBasicMaterial({ color: 0x101010, side: BackSide });
  const yellow = new MeshPhongMaterial({ color: 0xffcf0c, specular: 0x806225, shininess: 26 });
  const steel = new MeshPhongMaterial({ color: 0xadb0b4, specular: 0xffffff, shininess: 65 });
  const dark = new MeshPhongMaterial({ color: 0x111114, shininess: 40 });
  const sticker = weightLabel();
  const print = new MeshBasicMaterial({ map: sticker });
  function part(x: number, radius: number, width: number, bevel: number, material: MeshPhongMaterial | ShaderMaterial) {
    const mesh = new Mesh(plate(radius, width, bevel), material);
    mesh.position.x = x;
    model.add(mesh);
    if (material === rubber || material === yellow) {
      const outline = new Mesh(plate(radius + 0.034, width + 0.06, bevel), ink);
      outline.position.x = x;
      model.add(outline);
    }
  }
  part(0, 0.18, 2.55, 0.04, steel);
  const grip = plate(0.197, 0.034, 0.012);
  for (let i = -15; i <= 15; i++) {
    const ridge = new Mesh(grip, steel);
    ridge.position.x = i * 0.047;
    model.add(ridge);
  }
  for (const side of [-1, 1]) {
    part(side * 0.93, 0.24, 0.14, 0.03, dark);
    part(side * 1.045, 0.35, 0.13, 0.025, yellow);
    part(side * 1.31, 1.04, 0.44, 0.095, rubber);
    part(side * 1.565, 1.005, 0.115, 0.025, yellow);
    part(side * 1.845, 1.04, 0.49, 0.095, rubber);
    part(side * 2.09, 0.86, 0.09, 0.04, dark);
    part(side * 2.13, 0.77, 0.07, 0.03, rubber);
    const end = new Mesh(new CircleGeometry(0.71, 80), print);
    end.rotation.y = side * Math.PI / 2;
    end.position.x = side * 2.17;
    model.add(end);
  }
  scene.add(new HemisphereLight(0xffffff, 0xc3bdb1, 1.05));
  function light(x: number, y: number, z: number, strength: number) {
    const lamp = new DirectionalLight(0xffffff, strength);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  }
  light(-3, 6, 4, 2);
  light(2, 4, -4, 3.2);
  light(1, -2, 1, 0.45);

  let frame = 0;
  let yaw = 0.7, roll = 0.39;
  let targetYaw = yaw, targetRoll = roll;
  const draw = () => {
    yaw += (targetYaw - yaw) * 0.16;
    roll += (targetRoll - roll) * 0.16;
    model.rotation.set(0, yaw, roll, 'ZYX');
    renderer.render(scene, camera);
    frame = Math.abs(targetYaw - yaw) + Math.abs(targetRoll - roll) > 0.001
      ? requestAnimationFrame(draw) : 0;
  };
  const resize = () => {
    renderer.setPixelRatio(Math.min(Math.max(1.5, window.devicePixelRatio), 2));
    rubber.uniforms.pitch.value = renderer.getPixelRatio() * Math.max(3, canvas.clientWidth / 100);
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    if (!frame) draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  function move(event: PointerEvent) {
    const bounds = canvas.getBoundingClientRect();
    targetYaw = 0.7 + ((event.clientX - bounds.left) / bounds.width - 0.5) * 2.4;
    targetRoll = 0.39 - ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.14;
    if (!frame) draw();
  }
  function reset() {
    targetYaw = 0.7;
    targetRoll = 0.39;
    if (!frame) draw();
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', move);
    canvas.addEventListener('pointerleave', reset);
    canvas.addEventListener('pointercancel', reset);
  }

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    canvas.removeEventListener('pointermove', move);
    canvas.removeEventListener('pointerdown', move);
    canvas.removeEventListener('pointerleave', reset);
    canvas.removeEventListener('pointercancel', reset);
    model.children.forEach(child => { if (child instanceof Mesh) child.geometry.dispose(); });
    [rubber, ink, steel, dark, yellow, print, sticker, renderer].forEach(resource => resource.dispose());
  };
}
