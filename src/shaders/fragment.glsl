uniform float u_time;
uniform vec2 u_resolution;
varying vec2 vUv;

vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}

float snoise(vec2 v){
  const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
  vec2 i=floor(v+dot(v,C.yy));
  vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
  vec4 x12=x0.xyxy+C.xxzz;
  x12.xy-=i1;
  i=mod289(i);
  vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
  vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);
  m=m*m;m=m*m;
  vec3 x=2.0*fract(p*C.www)-1.0;
  vec3 h=abs(x)-0.5;
  vec3 ox=floor(x+0.5);
  vec3 a0=x-ox;
  m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
  vec3 g;
  g.x=a0.x*x0.x+h.x*x0.y;
  g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.0*dot(m,g);
}

void main(){
  vec2 uv=vUv;
  float t=u_time*0.15;

  float n1=snoise(uv*1.8+vec2(t,t*0.6));
  float n2=snoise(uv*3.2-vec2(t*0.7,t*0.4));
  float n3=snoise(uv*5.0+vec2(-t*0.3,t*0.9));
  float n=n1*0.55+n2*0.3+n3*0.15;

  vec3 black=vec3(0.01,0.02,0.05);
  vec3 deep=vec3(0.02,0.08,0.16);
  vec3 blue=vec3(0.25,0.72,0.95);
  vec3 ice=vec3(0.75,0.92,1.0);
  vec3 white=vec3(0.95,0.98,1.0);

  float f=smoothstep(-0.4,0.7,n);
  vec3 col=mix(black,deep,f);
  col=mix(col,blue,smoothstep(0.1,0.75,n));
  col=mix(col,ice,smoothstep(0.45,0.95,n)*0.55);
  col=mix(col,white,pow(max(n,0.0),4.0)*0.35);

  float vig=1.0-smoothstep(0.25,1.15,length(uv-0.5));
  col*=mix(0.55,1.0,vig);

  gl_FragColor=vec4(col,1.0);
}