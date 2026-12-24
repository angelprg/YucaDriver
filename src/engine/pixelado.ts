import {
  Color, DepthTexture, HalfFloatType, Mesh, NearestFilter, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector3,
  WebGLRenderTarget, type PerspectiveCamera, type WebGLRenderer,
} from 'three';

/** Tamaño de cada pixel grande, en píxeles de CSS. */
const LADO = 3;

/** Paleta limitada: asfalto, piedra, vegetación, fachadas y los colores de los autos. */
const PALETA = [
  '#17191c', '#33343a', '#4b4b50', '#626166', '#868481', '#9c9893', '#c4bca9', '#e6dcc0', '#fffdf2',
  '#8f7a52', '#c2a873', '#5b3a24', '#8f5233', '#c98a63', '#1f3d1f', '#35632a', '#568f36', '#86b84a',
  '#1a3f9c', '#2a6df0', '#6fa8ff', '#8f1218', '#e0262c', '#ff7a4a', '#f2b632', '#ffe27a',
  '#d6247f', '#f58fb6', '#3f8f92', '#7fc9bd', '#1a9b4b', '#d96a52',
];

/** Filtro retro: baja resolución, contorno oscuro y paleta limitada sobre la misma escena 3D. */
export class Pixelado {
  private rt = new WebGLRenderTarget(1, 1, { type: HalfFloatType, minFilter: NearestFilter, magFilter: NearestFilter, depthTexture: new DepthTexture(1, 1) });
  private escena = new Scene();
  private camara = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private mat = new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tColor: { value: this.rt.texture },
      tFondo: { value: this.rt.depthTexture },
      paso: { value: new Vector2() },
      planos: { value: new Vector2(1, 340) },
      paleta: { value: PALETA.map((h) => new Vector3(...new Color(h).convertLinearToSRGB().toArray())) },
    },
    vertexShader: 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      varying vec2 u;
      uniform sampler2D tColor, tFondo;
      uniform vec2 paso, planos;
      uniform vec3 paleta[${PALETA.length}];
      float metros(vec2 p) {
        float z = texture2D(tFondo, p).r;
        return planos.x * planos.y / (planos.y - z * (planos.y - planos.x));
      }
      void main() {
        vec3 c = linearToOutputTexel(vec4(toneMapping(texture2D(tColor, u).rgb), 1.0)).rgb;
        float d = metros(u);
        float cerca = min(min(metros(u + vec2(paso.x, 0.0)), metros(u - vec2(paso.x, 0.0))), min(metros(u + vec2(0.0, paso.y)), metros(u - vec2(0.0, paso.y))));
        if (d - cerca > 0.75) c *= 0.32;
        vec2 f = mod(floor(gl_FragCoord.xy), 2.0);
        c += (f.x * 0.5 + abs(f.x - f.y) * 0.25 - 0.31) * 0.018;
        vec3 mejor = paleta[0];
        float min2 = 1e9;
        for (int i = 0; i < ${PALETA.length}; i++) {
          vec3 e = (c - paleta[i]) * vec3(0.9, 1.2, 0.8);
          float m = dot(e, e);
          if (m < min2) { min2 = m; mejor = paleta[i]; }
        }
        gl_FragColor = vec4(mejor, 1.0);
      }`,
  });

  constructor(private r: WebGLRenderer) {
    const plano = new Mesh(new PlaneGeometry(2, 2), this.mat);
    plano.frustumCulled = false;
    this.escena.add(plano);
    r.domElement.style.imageRendering = 'pixelated';
  }

  ajustar(w: number, h: number) {
    const [a, b] = [Math.ceil(w / LADO), Math.ceil(h / LADO)];
    this.r.setPixelRatio(1);
    this.r.setSize(a, b, false);
    this.rt.setSize(a, b);
    this.mat.uniforms.paso.value.set(1 / a, 1 / b);
    Object.assign(this.r.domElement.style, { width: `${a * LADO}px`, height: `${b * LADO}px` });
  }

  pintar(escena: Scene, camara: PerspectiveCamera) {
    this.r.setRenderTarget(this.rt);
    this.r.render(escena, camara);
    this.r.setRenderTarget(null);
    this.r.render(this.escena, this.camara);
  }

  quitar() {
    this.rt.dispose();
    this.mat.dispose();
    this.r.domElement.removeAttribute('style');
  }
}
