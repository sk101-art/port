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

// the light theme spreads from him as a circle: LT is its middle and radius in screen dots. Everything drawn here checks which side of it it is on
const LTG = 'uniform highp vec3 LT;float lt(){return clamp((LT.z-distance(gl_FragCoord.xy,LT.xy))*.5+.5,0.,1.);}\n';

// a grain is a cursor in flight and a small picture tile once it lands
const VN = `precision highp float;attribute vec2 v;attribute vec4 a,b;uniform vec2 R;varying vec2 u,uv;varying vec4 k;varying float ac,bd;void main(){float C=cos(a.w),S=sin(a.w),e=1.25;vec2 q=v*e;u=q;vec2 xy=a.xy+vec2(q.x*C-q.y*S,q.x*S+q.y*C)*a.z;bd=step(255.5,b.z);ac=step(127.5,b.z-256.*bd);float n=mod(b.z,128.);uv=(vec2(mod(n,16.),floor(n/16.))+clamp(v*.62+.5,.03,.97))/vec2(16.,8.);k=vec4(b.x,b.y,b.w,a.z);gl_Position=vec4(xy.x/R.x*2.-1.,1.-xy.y/R.y*2.,0.,1.);}`;
const FN = `precision highp float;varying vec2 u,uv;varying vec4 k;varying float ac,bd;${LTG}uniform sampler2D A;uniform float RED;
float sg(vec2 p,vec2 a,vec2 b){vec2 e=b-a,w=p-a;return length(w-e*clamp(dot(w,e)/dot(e,e),0.,1.));}
float ar(vec2 p){p.x=abs(p.x);vec2 a=vec2(0.,-1.1),b=vec2(.78,.95),n=vec2(0.,.5);float d=min(sg(p,a,b),sg(p,b,n));return (b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x)>0.&&(n.x-b.x)*(p.y-b.y)-(n.y-b.y)*(p.x-b.x)>0.?-d:d;}
void main(){vec2 q=abs(u)-.86;float bx=max(q.x,q.y),d=mix(ar(u),bx,k.y),x=.55/max(k.w,.4),al=clamp(.5-d/x*.5,0.,1.)*k.z;if(al<.01)discard;
 float t=mix(1.,mix(.92,texture2D(A,uv).r*1.13,smoothstep(2.5,7.,k.w)*.45+.35),k.y*smoothstep(1.3,3.,k.w)),f=mix(1.+.42*sign(u.x)*-1.,1.,k.y);vec3 glow=mix(vec3(.18,.92,1.),vec3(1.,.16,.14),RED);vec3 base=mix(vec3(.965,.98,1.),glow,ac);vec3 c=base*k.x*t*f;c=mix(c,mix(vec3(.97,.975,.985)-dot(c,vec3(.333))*vec3(.87,.855,.82),pow(c,vec3(1.45))*mix(.86,1.,ac),bd),lt());gl_FragColor=vec4(c,1.)*al;}`;
const VT = `precision highp float;attribute vec2 p,n;attribute vec2 w;uniform vec2 R;uniform vec4 G;uniform vec2 KO;varying vec3 u;varying vec2 h;varying float z;void main(){vec2 x=G.xy+(p+(p.x>1190.?KO:vec2(0.)))*G.zw+n*(max(1.1,w.x*.46*G.w)+.7);u=vec3(n,w.y);z=max(1.1,w.x*.46*G.w)+.7;h=p;gl_Position=vec4(x.x/R.x*2.-1.,1.-x.y/R.y*2.,0.,1.);}`;
const FT = `precision highp float;varying vec3 u;varying vec2 h;varying float z;uniform float F,DS;${LTG}${ENV}void main(){float r=dot(u.xy,u.xy);if(u.z>F||r>1.)discard;
 // it dissolves from left to right, speck by speck
 if(DS>0.&&fract(sin(dot(floor(h*.22),vec2(12.99,78.23)))*4375.5)<(DS-h.x/1728.*1.3)/.9)discard;float al=clamp((1.-sqrt(r))*z,0.,1.);float q=h.x*.0046+h.y*.0085-T*.22+TI.x*2.5,s=.5+.5*sin(q);
 float v=mix(.66,.94,smoothstep(.1,.9,s))-.22*smoothstep(.07,.0,abs(fract(q*.159+.1)-.5));v+=dot(u.xy,vec2(-.45,-.85))*.13;v+=.45*pow(max(0.,cos(h.x*.0031-h.y*.0012-T*.6)),50.);vec3 c=v*vec3(.965,.985,1.02);c=mix(c,vec3(1.)-c*vec3(1.,.98,.94),lt());gl_FragColor=vec4(c,1.)*al;}`;

const VB = `precision highp float;attribute vec2 p;uniform vec2 R;uniform vec3 B;varying float y;void main(){y=p.y;vec2 x=B.xy+p*B.z;gl_Position=vec4(x.x/R.x*2.-1.,1.-x.y/R.y*2.,0.,1.);}`,
  FB = `precision mediump float;uniform float K;varying float y;void main(){float k=K*smoothstep(1.,.96,y);gl_FragColor=vec4(0.,0.,0.,k);}`;
const VA = `precision highp float;attribute vec2 p;uniform vec2 R;uniform vec4 q;varying vec2 u;void main(){u=p*1.75;float C=cos(q.z),S=sin(q.z);vec2 x=q.xy+vec2(u.x*C-u.y*S,u.x*S+u.y*C)*q.w;gl_Position=vec4(x.x/R.x*2.-1.,1.-x.y/R.y*2.,0.,1.);}`;
const FA = `precision highp float;varying vec2 u;uniform vec4 q;uniform float K,J;${ENV}
float sg(vec2 p,vec2 a,vec2 b){vec2 e=b-a,w=p-a;return length(w-e*clamp(dot(w,e)/dot(e,e),0.,1.));}
float sd(vec2 p){p.x=abs(p.x);vec2 a=vec2(0.,-1.1),b=vec2(.78,.95),n=vec2(0.,.5);float d=min(sg(p,a,b),sg(p,b,n));bool in1=(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x)>0.,in2=(n.x-b.x)*(p.y-b.y)-(n.y-b.y)*(p.x-b.x)>0.;return in1&&in2?-d:d;}
void main(){float d=sd(u)-.07,x=1.3/q.w,al=smoothstep(x,-x,d);vec2 e=vec2(.03,0.);vec2 g=vec2(sd(u+e)-sd(u-e),sd(u+e.yx)-sd(u-e.yx))/.06;
 float bv=smoothstep(-.24,.0,d);vec3 n=normalize(vec3(g*bv*1.25+vec2(sign(u.x)*.42*(1.-bv),u.y*.22),.85));float C=cos(q.z),S=sin(q.z);n.xy=vec2(n.x*C-n.y*S,n.x*S+n.y*C);n.xy+=vec2(sin(J*7.),cos(J*5.))*.10;
 vec3 c=env(refl(normalize(n)));c=mix(c*1.05,vec3(.02),smoothstep(-.035-x,.0,d)*.75);float sh=.55*smoothstep(.42,.0,sd(u-vec2(.10,.16)));float a=al+sh*(1.-al);float z=smoothstep(6.,11.,q.w);c=mix(vec3(.95,.97,1.)*(u.x<0.?1.:.62),c,z);a=mix(al,a,z);gl_FragColor=vec4(c*al,a)*K;}`;

// grains from his hands or chest: each has a place to land. They ride the beam in a tight line, break out of its end as arrows, then close onto the shape they are making
const VC = `precision highp float;attribute vec2 v;attribute vec4 a,b,c;uniform vec2 R,P0,P1,P2,F;uniform float C,S;varying vec2 u;varying vec4 k;
void main(){float q=clamp((C-b.x)/(b.y-b.x),0.,1.),al=smoothstep(0.,.05,q)*(1.-smoothstep(b.z,b.z+.24,C));if(C<b.x||C>b.z+.25){gl_Position=vec4(3.,3.,0.,1.);u=v;k=vec4(0.);return;}
 vec2 P=c.w<.5?P0:c.w<1.5?P1:P2;float e=q*(.80+.20*q);vec2 g=a.xy-vec2(0.,S*(1.-c.z)),B=F-P;float len=max(length(B),1.);vec2 ax=B/len,nr=vec2(-ax.y,ax.x);
 vec2 ct=P+B*(.62+c.y*.4)+nr*c.x*len*.16;
 if(c.w>2.5){float o=1.-q*q*(1.6-.6*q);vec2 G=g-P2,t=vec2(-G.y,G.x)*c.x*.9;vec2 xy=P2+G*o+t*o*(1.-o)*1.6,vl=-G-t*(1.-2.*o)*1.6;float r=atan(vl.x,-vl.y),z=(1.3+b.w*1.6)*(.45+.55*o);
  u=v*1.25;xy+=vec2(u.x*cos(r)-u.y*sin(r),u.x*sin(r)+u.y*cos(r))*z;k=vec4(.8+.2*b.w,0.,al*step(q,.995),z);gl_Position=vec4(xy.x/R.x*2.-1.,1.-xy.y/R.y*2.,0.,1.);return;}
 vec2 xy=mix(mix(P,ct,e),mix(ct,g,e),e)+nr*c.x*9.*(1.-e)*smoothstep(0.,.08,e),vl=(1.-e)*(ct-P)+e*(g-ct)+vec2(1e-3);float m=smoothstep(.80,1.,e),z=mix(1.7+b.w*1.7,a.z,m)*mix(.55,1.,min(1.,e*4.)),r=atan(vl.x,-vl.y)*(1.-m);
 u=v*1.25;xy+=vec2(u.x*cos(r)-u.y*sin(r),u.x*sin(r)+u.y*cos(r))*z;k=vec4(mix(.78+.22*b.w,a.w,m),m,al,z);gl_Position=vec4(xy.x/R.x*2.-1.,1.-xy.y/R.y*2.,0.,1.);}`;
const FC = `precision highp float;varying vec2 u;varying vec4 k;${LTG}void main(){vec2 q=abs(u);float bx=max(q.x,q.y)-.9,ar=max(u.y-.75,q.x*.92-(u.y+1.1)*.42),d=mix(ar,bx,k.y),al=clamp(.5-d*k.w*1.1,0.,1.)*k.z;vec3 c=vec3(.95,.97,1.)*k.x*1.08;gl_FragColor=vec4(mix(c,vec3(.97,.975,.985)-dot(c,vec3(.333))*vec3(.87,.855,.82),lt()),1.)*al;}`;
// repulsor light where it leaves the suit: a white core, a silver halo and thin rays. H above 0 draws rings inward, for charging up. Q above 0 draws only a shock ring of that radius. X adds a wide lens streak
const VG = `precision highp float;attribute vec2 p;uniform vec2 R,P;uniform float Z;varying vec2 u;void main(){u=p;vec2 xy=P+p*Z;gl_Position=vec4(xy.x/R.x*2.-1.,1.-xy.y/R.y*2.,0.,1.);}`,
  FG = `precision highp float;varying vec2 u;uniform float K,T,H,Q,X;${LTG}void main(){float d=length(u),a=atan(u.y,u.x);
 if(Q>0.){d=length(u*vec2(1.,1.9));float w=.006+.016*(1.-Q),e=(d-Q)/w,g=min((exp(-e*e)+.12*exp(-max(0.,Q-d)*14.)*step(d,Q))*(1.-Q)*K,1.);float l=lt();g*=1.-.62*l;gl_FragColor=vec4(mix(vec3(.93,.96,1.),vec3(.30,.38,.52),l)*g,g);return;}float ray=pow(abs(cos(a*3.+.4)),26.)*.55+pow(abs(cos(a*5.-T*.7)),40.)*.35;float c=exp(-d*d*70.)*1.25+exp(-d*d*13.)*.42+ray*exp(-d*5.2)*.7;
 float q=fract(d*2.2+T*1.9),ring=smoothstep(.16,.0,abs(q-.5))*d*(1.-d)*2.4,dash=step(.35,fract(a*4.+floor(d*2.2+T*1.9)*.37));c+=ring*dash*H;c*=1.-.93*X;c+=X*(exp(-abs(u.y)*95.)*exp(-abs(u.x)*3.2)*.95+exp(-abs(u.y)*30.)*exp(-abs(u.x)*6.)*.25);c*=(1.-smoothstep(.7,1.,d))*K;vec3 o=mix(vec3(.80,.85,.93),vec3(1.),clamp(c*1.4,0.,1.))*c;float b=min(c,1.);gl_FragColor=mix(vec4(o,b),vec4(mix(vec3(.36,.52,.74),vec3(1.),smoothstep(.35,.85,b)),1.)*b*mix(.55,1.,smoothstep(.2,.8,b)),lt());}`;
// a beam from A to B: solid light near the suit that breaks into square grains further out. W is its half width at each end, E how early it breaks up.
// J 0 widens evenly. J 1 leaves the suit as a dense burst and narrows at once into a beam. J 2 is the chest beam, with two strands wound round it
const VR = `precision highp float;attribute vec2 p;uniform vec2 R,A,B,W;varying vec3 u;void main(){vec2 d=B-A;float L=max(length(d),1.);d/=L;float wide=max(W.x,W.y)*3.4,s=p.x*.5+.5,o=mix(-W.x*1.2,L,s);vec2 xy=A+d*o+vec2(-d.y,d.x)*p.y*wide;u=vec3(o,p.y*wide,L);gl_Position=vec4(xy.x/R.x*2.-1.,1.-xy.y/R.y*2.,0.,1.);}`;
const FR = `precision highp float;varying vec3 u;uniform vec2 W;uniform float K,T,E,J;${LTG}
float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
void main(){float s=clamp(u.x/u.z,0.,1.),near=exp(-max(u.x,0.)/(W.x*2.4)),r=J>.5&&J<1.5?mix(W.y,W.x,near):mix(W.x,W.y,s),lead=u.x<0.?exp(-u.x*u.x/(W.x*W.x)*3.):1.;
 float wob=(ns(vec2(u.x*.035-T*17.,1.5))-.5)*.30,d=abs(u.y)/(r*(1.+wob));
 float core=smoothstep(.78,.18,d),body=exp(-d*d*1.5),fil=ns(vec2(u.x*.03-T*24.,u.y/r*3.+4.));
 float light=core*1.05+body*(.30+.55*fil*fil);
 if(J>.5&&J<1.5)light+=near*(body*.9+core*.5);
 if(J>1.5){float w=u.x*.045-T*26.,y=u.y/r,a=sin(w)*1.45,b=sin(w+3.14159)*1.45;light+=(smoothstep(.30,.0,abs(y-a))*(.55+.45*cos(w))+smoothstep(.30,.0,abs(y-b))*(.55-.45*cos(w)))*.9*smoothstep(0.,.12,s);
  float p=fract(u.x/150.-T*5.);light+=smoothstep(.10,.0,abs(p-.5))*exp(-y*y*.55)*.55;}
 vec2 c=vec2((u.x-T*780.)/6.,u.y/4.2),id=floor(c),f=abs(fract(c)-.5);float sq=smoothstep(.42,.26,max(f.x,f.y)),on=step(1.-.62*exp(-d*d*.32),h2(id+7.));
 float gr=sq*on*(.55+.45*h2(id+31.)),m=smoothstep(E,min(1.,E+.42),s),v=mix(light,gr*.95,m);v=max(v,gr*.5*smoothstep(.05,.3,s)*(1.-core));if(J>.5&&J<1.5)v=max(v,gr*near*1.1);
 v*=lead*(1.-smoothstep(.80,1.,s))*K;v*=1.-smoothstep(2.6,3.4,d);float b=min(v,1.);
 // on a light page the core stays white and its edge turns to steel, so it still reads as a beam
 gl_FragColor=mix(vec4(mix(vec3(.74,.79,.87),vec3(1.),clamp(v*1.25,0.,1.))*v,b),vec4(mix(vec3(.24,.33,.47),vec3(1.),smoothstep(.62,1.,b)),1.)*b,lt());}`;
// the wave that changes the theme: rays from behind him in every direction, and a bright rim where light meets dark
const VW = `precision highp float;attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FW = `precision highp float;uniform vec3 LT;uniform vec2 O;uniform float K,E,T,D;void main(){vec2 q=(gl_FragCoord.xy-O)/D;float d=length(q),a=atan(q.y,q.x),r=distance(gl_FragCoord.xy,LT.xy)/D-LT.z/D;
 float s=.5+.5*cos(a*7.+T*.5)*cos(a*11.-T*.8),y=pow(s,5.)*1.1+pow(.5+.5*cos(a*23.+sin(T*1.3)*2.),14.)*.5;
 float v=K*(exp(-d*d/9000.)*1.3+y*exp(-d/420.)+.16*exp(-d/260.))+E*(r>0.?exp(-r/(34.+90.*y)):exp(r/120.))*(.75+.4*y);v=clamp(v,0.,1.);gl_FragColor=vec4(vec3(.97,.985,1.)*v,v);}`;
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
  if (P.u.LT) gl.uniform3f(P.u.LT, LITE.x * dpr, (h - LITE.y) * dpr, LITE.r * dpr);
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
    ['R', 'A', 'RED', 'LT'],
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
    ['R', 'G', 'KO',
      'DS', 'F', 'T', 'TI', 'LT'],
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
    ['R', 'P0', 'P1', 'P2', 'F', 'C', 'S', 'LT'],
  );
  prog('g', VG, FG, [['p', 2, 0, 2, 0]], ['R', 'P', 'K', 'Z', 'T', 'H', 'Q', 'X', 'LT']);
  prog('r', VR, FR, [['p', 2, 0, 2, 0]], ['R', 'A', 'B', 'W', 'K', 'T', 'E', 'J', 'LT']);
  prog('w', VW, FW, [['p', 2, 0, 2, 0]], ['LT', 'O', 'K', 'E', 'T', 'D']);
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
