// ---------- drawing ----------
const cv = $('gl'),
  gl = cv.getContext('webgl', { antialias: true, alpha: true }),
  ext = gl && gl.getExtension('ANGLE_instanced_arrays');
const ENV = `uniform float T;uniform vec2 TI;
// the room every metal surface reflects: bright horizon, black floor line, two strip lights
vec3 env(vec3 r){r.xy+=TI*1.3;float y=-r.y+.10*sin(r.x*4.+T*.5)+.05*sin(r.x*9.-T*.35),x=r.x+.25*sin(T*.22);
 vec3 up=mix(vec3(.86,.88,.91),vec3(.05,.054,.062),smoothstep(0.,.62,y)),dn=mix(vec3(.012,.014,.02),vec3(.42,.43,.455),smoothstep(-.05,-.95,y));
 vec3 c=mix(dn,up,smoothstep(-.035,.015,y));c+=vec3(1.32,1.33,1.35)*smoothstep(.09,.03,abs(y-.72));
 c+=vec3(1.,1.,1.02)*smoothstep(.10,.03,abs(x-.58))*smoothstep(-.5,.1,y)*.8+vec3(.52,.51,.50)*smoothstep(.16,.05,abs(x+.66));return c;}
vec3 refl(vec3 n){return vec3(2.*n.z*n.xy,2.*n.z*n.z-1.);}
`;

// a grain is a cursor in flight and a small picture tile once it lands
const VN = `precision highp float;attribute vec2 v;attribute vec4 a,b;uniform vec2 R;varying vec2 u,uv;varying vec4 k;varying float ac;void main(){float C=cos(a.w),S=sin(a.w),e=1.25;vec2 q=v*e;u=q;vec2 xy=a.xy+vec2(q.x*C-q.y*S,q.x*S+q.y*C)*a.z;ac=step(127.5,b.z);float n=mod(b.z,128.);uv=(vec2(mod(n,16.),floor(n/16.))+clamp(v*.62+.5,.03,.97))/vec2(16.,8.);k=vec4(b.x,b.y,b.w,a.z);gl_Position=vec4(xy.x/R.x*2.-1.,1.-xy.y/R.y*2.,0.,1.);}`;
const FN = `precision mediump float;varying vec2 u,uv;varying vec4 k;varying float ac;uniform sampler2D A;uniform float RED;
float sg(vec2 p,vec2 a,vec2 b){vec2 e=b-a,w=p-a;return length(w-e*clamp(dot(w,e)/dot(e,e),0.,1.));}
float ar(vec2 p){p.x=abs(p.x);vec2 a=vec2(0.,-1.1),b=vec2(.78,.95),n=vec2(0.,.5);float d=min(sg(p,a,b),sg(p,b,n));return (b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x)>0.&&(n.x-b.x)*(p.y-b.y)-(n.y-b.y)*(p.x-b.x)>0.?-d:d;}
void main(){vec2 q=abs(u)-.86;float bx=max(q.x,q.y),d=mix(ar(u),bx,k.y),x=.55/max(k.w,.4),al=clamp(.5-d/x*.5,0.,1.)*k.z;if(al<.01)discard;
 float t=mix(1.,mix(.92,texture2D(A,uv).r*1.13,smoothstep(2.5,7.,k.w)*.45+.35),k.y*smoothstep(1.3,3.,k.w)),f=mix(1.+.42*sign(u.x)*-1.,1.,k.y);vec3 glow=mix(vec3(.18,.92,1.),vec3(1.,.16,.14),RED);vec3 base=mix(vec3(.965,.98,1.),glow,ac);vec3 c=base*k.x*t*f;gl_FragColor=vec4(c,1.)*al;}`;
const VT = `precision highp float;attribute vec2 p,n;attribute vec2 w;uniform vec2 R;uniform vec4 G;uniform vec2 KO;varying vec3 u;varying vec2 h;varying float z;void main(){vec2 x=G.xy+(p+(p.x>1190.?KO:vec2(0.)))*G.zw+n*(max(1.1,w.x*.46*G.w)+.7);u=vec3(n,w.y);z=max(1.1,w.x*.46*G.w)+.7;h=p;gl_Position=vec4(x.x/R.x*2.-1.,1.-x.y/R.y*2.,0.,1.);}`;
const FT = `precision highp float;varying vec3 u;varying vec2 h;varying float z;uniform float F;${ENV}void main(){float r=dot(u.xy,u.xy);if(u.z>F||r>1.)discard;float al=clamp((1.-sqrt(r))*z,0.,1.);float q=h.x*.0046+h.y*.0085-T*.22+TI.x*2.5,s=.5+.5*sin(q);
 float v=mix(.66,.94,smoothstep(.1,.9,s))-.22*smoothstep(.07,.0,abs(fract(q*.159+.1)-.5));v+=dot(u.xy,vec2(-.45,-.85))*.13;v+=.45*pow(max(0.,cos(h.x*.0031-h.y*.0012-T*.6)),50.);vec3 c=v*vec3(.965,.985,1.02);gl_FragColor=vec4(c,1.)*al;}`;

const VB = `precision highp float;attribute vec2 p;uniform vec2 R;uniform vec3 B;varying float y;void main(){y=p.y;vec2 x=B.xy+p*B.z;gl_Position=vec4(x.x/R.x*2.-1.,1.-x.y/R.y*2.,0.,1.);}`,
  FB = `precision mediump float;uniform float K;varying float y;void main(){float k=K*smoothstep(1.,.96,y);gl_FragColor=vec4(0.,0.,0.,k);}`;
const VA = `precision highp float;attribute vec2 p;uniform vec2 R;uniform vec4 q;varying vec2 u;void main(){u=p*1.75;float C=cos(q.z),S=sin(q.z);vec2 x=q.xy+vec2(u.x*C-u.y*S,u.x*S+u.y*C)*q.w;gl_Position=vec4(x.x/R.x*2.-1.,1.-x.y/R.y*2.,0.,1.);}`;
const FA = `precision highp float;varying vec2 u;uniform vec4 q;uniform float K,J;${ENV}
float sg(vec2 p,vec2 a,vec2 b){vec2 e=b-a,w=p-a;return length(w-e*clamp(dot(w,e)/dot(e,e),0.,1.));}
float sd(vec2 p){p.x=abs(p.x);vec2 a=vec2(0.,-1.1),b=vec2(.78,.95),n=vec2(0.,.5);float d=min(sg(p,a,b),sg(p,b,n));bool in1=(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x)>0.,in2=(n.x-b.x)*(p.y-b.y)-(n.y-b.y)*(p.x-b.x)>0.;return in1&&in2?-d:d;}
void main(){float d=sd(u)-.07,x=1.3/q.w,al=smoothstep(x,-x,d);vec2 e=vec2(.03,0.);vec2 g=vec2(sd(u+e)-sd(u-e),sd(u+e.yx)-sd(u-e.yx))/.06;
 float bv=smoothstep(-.24,.0,d);vec3 n=normalize(vec3(g*bv*1.25+vec2(sign(u.x)*.42*(1.-bv),u.y*.22),.85));float C=cos(q.z),S=sin(q.z);n.xy=vec2(n.x*C-n.y*S,n.x*S+n.y*C);n.xy+=vec2(sin(J*7.),cos(J*5.))*.10;
 vec3 c=env(refl(normalize(n)));c=mix(c*1.05,vec3(.02),smoothstep(-.035-x,.0,d)*.75);float sh=.55*smoothstep(.42,.0,sd(u-vec2(.10,.16)));float a=al+sh*(1.-al);float z=smoothstep(6.,11.,q.w);c=mix(vec3(.95,.97,1.)*(u.x<0.?1.:.62),c,z);a=mix(al,a,z);gl_FragColor=vec4(c*al,a)*K;}`;

// grains from the lead arrow: each has a place to land. They open as a cone, then close onto the shape they are making
const VC = `precision highp float;attribute vec2 v;attribute vec4 a,b,c;uniform vec2 R,P;uniform float C,S;varying vec2 u;varying vec4 k;
void main(){float q=clamp((C-b.x)/(b.y-b.x),0.,1.),al=smoothstep(0.,.05,q)*(1.-smoothstep(b.z,b.z+.24,C));if(C<b.x||C>b.z+.25){gl_Position=vec4(3.,3.,0.,1.);u=v;k=vec4(0.);return;}
 float e=q*(.80+.20*q);vec2 g=a.xy-vec2(0.,S*(1.-c.z)),D=g-P;float o=cos(c.x),p=sin(c.x);vec2 ct=P+vec2(D.x*o-D.y*p,D.x*p+D.y*o)*c.y;
 vec2 xy=mix(mix(P,ct,e),mix(ct,g,e),e),vl=(1.-e)*(ct-P)+e*(g-ct)+vec2(1e-3);float m=smoothstep(.80,1.,e),z=mix(1.35+b.w*1.25,a.z,m)*mix(.6,1.,min(1.,e*5.)),r=atan(vl.x,-vl.y)*(1.-m);
 u=v*1.25;xy+=vec2(u.x*cos(r)-u.y*sin(r),u.x*sin(r)+u.y*cos(r))*z;k=vec4(mix(.72+.28*b.w,a.w,m),m,al,z);gl_Position=vec4(xy.x/R.x*2.-1.,1.-xy.y/R.y*2.,0.,1.);}`;
const FC = `precision mediump float;varying vec2 u;varying vec4 k;uniform float RED;void main(){vec2 q=abs(u);float bx=max(q.x,q.y)-.9,ar=max(u.y-.75,q.x*.92-(u.y+1.1)*.42),d=mix(ar,bx,k.y),al=clamp(.5-d*k.w*.9,0.,1.)*k.z;vec3 glow=mix(vec3(.24,.92,1.),vec3(1.,.18,.14),RED);vec3 tint=mix(glow,vec3(.97,.985,1.),k.y);gl_FragColor=vec4(tint*k.x,1.)*al;}`;
const VG = `precision highp float;attribute vec2 p;uniform vec2 R,P;varying vec2 u;void main(){u=p;vec2 xy=P+p*46.;gl_Position=vec4(xy.x/R.x*2.-1.,1.-xy.y/R.y*2.,0.,1.);}`,
  FG = `precision mediump float;varying vec2 u;uniform float K,RED;void main(){float d=length(u);vec3 glow=mix(vec3(.20,.92,1.),vec3(1.,.16,.14),RED);vec3 tint=mix(glow,vec3(.86,.94,1.),smoothstep(0.,.9,d));gl_FragColor=vec4(tint,1.)*(exp(-d*d*9.)*.6*(1.-smoothstep(.8,1.,d)))*K;}`;
const PR = {},
  mk = (d, u) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, d, u || gl.STATIC_DRAW);
    return b;
  };
function prog(k, vs, fs, list, un) {
  const p = gl.createProgram();
  for (const [t, s] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ]) {
    const x = gl.createShader(t);
    gl.shaderSource(x, s);
    gl.compileShader(x);
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(k, gl.getShaderInfoLog(x));
    gl.attachShader(p, x);
  }
  list.forEach((l, i) => gl.bindAttribLocation(p, i, l[0]));
  gl.linkProgram(p);
  PR[k] = { p, list, u: Object.fromEntries(un.map((u) => [u, gl.getUniformLocation(p, u)])) };
}
function use(k, bufs) {
  const P = PR[k];
  gl.useProgram(P.p);
  for (let i = 0; i < 4; i++) {
    gl.disableVertexAttribArray(i);
    ext.vertexAttribDivisorANGLE(i, 0);
  }
  P.list.forEach((l, i) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, bufs[l[4]]);
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, l[1], gl.FLOAT, false, l[3] * 4, l[2] * 4);
    ext.vertexAttribDivisorANGLE(i, l[5] || 0);
  });
  return P.u;
}
const NC = innerWidth > 860 ? 24000 : 10000,
  GR = new Float32Array(NC * 12);
let bC,
  gp = 0,
  clock = 0,
  bN,
  bO,
  bT,
  bQ,
  bB,
  bodyN = 0;
if (ext) {
  prog(
    'n',
    VN,
    FN,
    [
      ['v', 2, 0, 2, 0],
      ['a', 4, 0, 8, 1, 1],
      ['b', 4, 4, 8, 1, 1],
    ],
    ['R', 'A', 'RED'],
  );
  prog(
    't',
    VT,
    FT,
    [
      ['p', 2, 0, 6, 0],
      ['n', 2, 2, 6, 0],
      ['w', 2, 4, 6, 0],
    ],
    ['R', 'G', 'KO', 'F', 'T', 'TI'],
  );
  prog('b', VB, FB, [['p', 2, 0, 2, 0]], ['R', 'B', 'K']);
  prog('a', VA, FA, [['p', 2, 0, 2, 0]], ['R', 'q', 'K', 'J', 'T', 'TI']);
  const quad = new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]);
  bN = bQ = mk(quad);
  bC = mk(GR, gl.DYNAMIC_DRAW);
  prog(
    'c',
    VC,
    FC,
    [
      ['v', 2, 0, 2, 0],
      ['a', 4, 0, 12, 1, 1],
      ['b', 4, 4, 12, 1, 1],
      ['c', 4, 8, 12, 1, 1],
    ],
    ['R', 'P', 'C', 'S', 'RED'],
  );
  prog('g', VG, FG, [['p', 2, 0, 2, 0]], ['R', 'P', 'K', 'RED']);
  bO = mk(OUT, gl.DYNAMIC_DRAW);
  bT = mk(new Float32Array(TUBE));
  const lo = [],
    hi = [],
    s = [];
  for (let i = 0; i < N; i++) {
    const y = (hy[i] * 61) | 0;
    if (!(lo[y] < hx[i])) lo[y] = hx[i];
    if (!(hi[y] > hx[i])) hi[y] = hx[i];
  }
  for (let y = 0; y < 61; y++) if (lo[y] != null) s.push(lo[y], (y + 0.5) / 61, hi[y], (y + 0.5) / 61);
  bodyN = s.length / 2;
  bB = mk(new Float32Array(s));
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const tex = gl.createTexture(),
    put = (im) => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    };
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 1, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, new Uint8Array([225]));
  const im = new Image();
  im.onload = () => put(im);
  im.src = 'img/atlas.jpg';
}
