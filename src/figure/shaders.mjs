// Sample in view space so outline width and occlusion scale consistently
// between orthographic and perspective lenses.
export const quadVertex = /* glsl */
'varying vec2 st; void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }'

// A fixed disk instead of a noisy per-pixel kernel keeps cast-shadow edges
// readable at drawing scale. Three's PCF depth textures use hardware compares.
const taps = 25
const samples = Array.from({length:taps}, (_,i)=>{
  const u=(i+.5)/taps, theta=i*2.39996323
  const x=(Math.sqrt(u)*Math.cos(theta)).toFixed(6)
  const y=(Math.sqrt(u)*Math.sin(theta)).toFixed(6)
  return `visibility+=texture(map,vec3(p.xy+radius*vec2(${x},${y}),p.z+bias))*${((1.5-u)/taps).toFixed(6)};`
})
const shadowKernel = /* glsl */ `
#if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
float studioShadow(sampler2DShadow map, vec2 size, float strength,
                   float bias, float softness, vec4 coord) {
  vec3 p=coord.xyz/coord.w;
  if(any(lessThan(p,vec3(0.))) || any(greaterThan(p,vec3(1.)))) return 1.;
  vec2 radius=softness/size;
  float visibility=0.;
  ${samples.join('\n')}
  return mix(1.,visibility,strength);
}
#define getShadow studioShadow
#endif
`

export function filterShadows(material) {
  material.onBeforeCompile=shader=>{
    const include='#include <shadowmap_pars_fragment>'
    shader.fragmentShader=shader.fragmentShader.replace(include,include+'\n'+shadowKernel)
  }
  return material
}

export const composite = /* glsl */ `
varying vec2 st;
uniform sampler2D picture, distances;
uniform vec2 pixel;
uniform mat4 unproject;
uniform float ao, ink, lineScale;
uniform bool transparentOutput;
uniform vec3 backdrop;
uniform int mode;

vec3 at(vec2 xy) {
  vec4 v = unproject * vec4(xy*2.-1.,texture2D(distances,xy).r*2.-1.,1.);
  return v.xyz/v.w;
}
vec3 tangent(vec3 a, vec3 b) {
  return abs(a.z)<abs(b.z) ? a : b;
}
float shade(vec3 p, float scale) {
  vec2 dx=vec2(pixel.x,0.), dy=vec2(0.,pixel.y);
  vec3 x=tangent(at(st+dx)-p,p-at(st-dx));
  vec3 y=tangent(at(st+dy)-p,p-at(st-dy));
  vec3 n=normalize(cross(x,y));
  float sum=0.;
  vec2 d = vec2(1.,0.);
  float radius = clamp(.052/scale,3.,80.);
  for(int i=0; i<16; ++i) {
    float u=(float(i)+.7)/16.;
    vec3 delta = at(st+d*pixel*(1.5+u*u*radius))-p;
    float r = max(.00001,length(delta));
    sum += max(dot(n,delta)/r-.10,0.) * (1.-smoothstep(.015,.09,r));
    d=mat2(-.73737,.67549,-.67549,-.73737)*d;
  }
  return 1. - min(.80,ao*sum*.19);
}
float edge(vec3 p, float scale) {
  vec2 dx=pixel*lineScale;
  float dz=0.;
  for(int i=0; i<4; i++) {
    vec2 d=dx*vec2(cos(float(i)*.785398),sin(float(i)*.785398));
    float a=at(st+d).z-p.z;
    float b=at(st-d).z-p.z;
    dz=max(dz,abs(a+b)/(scale*.7+.2*abs(a-b)));
  }
  return smoothstep(.36,1.8,dz);
}
void main(){
  vec4 c=texture2D(picture,st);
  bool subject = texture2D(distances,st).r < .999999;
  if(subject && c.a>.01) {
    vec3 p=at(st);
    float scale=max(.000001,abs(unproject[1][1])*2.*pixel.y*(unproject[2][3]==0. ? 1. : -p.z));
    if(ao>0.) c.rgb*=shade(p,scale);
    if(mode==1) {
      float light=dot(c.rgb,vec3(.2126,.7152,.0722));
      float bands=.15+.26*smoothstep(.18,.195,light)+.32*smoothstep(.48,.50,light)+.22*smoothstep(.79,.81,light);
      c.rgb=c.rgb*bands/max(.08,light);
    }
    if(ink>0. || mode==2) {
      float stroke=edge(p,scale);
      if(mode==2) {
        c.a*=stroke;
        c.rgb=vec3(.021,.027,.029)*c.a;
      } else c.rgb=mix(c.rgb,vec3(.018),ink*stroke);
    }
  }
  if(!transparentOutput) {
    float grad = .95 + .08*st.y - .16*dot(st-.5,st-.5);
    vec3 bg=mode==2 ? vec3(1.) : backdrop*grad;
    c=vec4(c.rgb+bg*(1.-c.a),1.);
  } else if(c.a>.001) {
    c.rgb/=c.a;
  }
  gl_FragColor=c;
  #include <colorspace_fragment>
  gl_FragColor.rgb*=gl_FragColor.a;
}
`

export const floorVertex = /* glsl */ `
varying vec3 location;
void main(){
  vec4 coord=modelMatrix*vec4(position,1.);
  location=coord.xyz;
  gl_Position=projectionMatrix*viewMatrix*coord;
}
`
export const floorFragment = /* glsl */ `
varying vec3 location;
uniform vec3 tint;
uniform float opacity;
float grid(vec2 uv) {
  vec2 width=fwidth(uv);
  vec2 d=abs(fract(uv-.5)-.5)/width;
  return (1.-min(1.,min(d.x,d.y)))*(1.-smoothstep(.36,1.,max(width.x,width.y)));
}
void main() {
  vec2 pos=location.xz;
  float lines=max(.53*grid(pos*10.),grid(pos*2.));
  float fade=1.-smoothstep(.35,2.3,length(pos));
  gl_FragColor=vec4(tint,lines*fade*opacity);
}
`
