import{C,D as e,E as s,F as t,P as i,S as a,T as o,_ as n,a as c,c as l,h,i as w,j,k as p,l as m,n as b,o as g,r as _,s as v,t as S,u,w as r,y}from"./shapes-mjhkN1ej.js";import{a as ee,c as x,d,g as te,i as T,n as ne,o as E,p as re,s as D,t as O}from"./index-C47Yq4zW.js";var k=te(re(),1),A=d(),f=k.memo(function({count:e,extent:t,color:n=`#cfd9e6`,size:r=.018,opacity:i=.5}){let a=k.useRef(null),[o,s,c]=t,l=k.useMemo(()=>{let t=ee(7),n=new Float32Array(e*3);for(let r=0;r<e;r++)n[r*3]=(t()*2-1)*o,n[r*3+1]=(t()*2-1)*s,n[r*3+2]=(t()*2-1)*c;return n},[e,o,s,c]);return m(({clock:e})=>{if(!a.current)return;let t=e.elapsedTime;a.current.rotation.y=Math.sin(t*.05)*.12,a.current.position.y=Math.sin(t*.13)*.18}),A.jsxs(`points`,{ref:a,children:[A.jsx(`bufferGeometry`,{children:A.jsx(`bufferAttribute`,{attach:`attributes-position`,args:[l,3]})}),A.jsx(`pointsMaterial`,{color:n,size:r,transparent:!0,opacity:i,depthWrite:!1,sizeAttenuation:!0})]})}),M=9,N=Math.PI*2;function ie(){let e=[],t=[];for(let n=0;n<=14;n++){let r=n/14,a=.6+r*.72,o=.62*r**1.25,s=C.lerp(.13,.05,r**.8)/a;e.push(new i(Math.cos(o+s)*a,Math.sin(o+s)*a)),t.push(new i(Math.cos(o-s)*a,Math.sin(o-s)*a))}return _(new j([...t,...e.reverse()]),.12,.018)}function P(){return new a([[.085,-.12],[.085,.09],[.078,.112],[.066,.12],[.056,.114],[.036,.1],[.03,.104],[.024,.1],[.02,.03],[0,.03]].map(([e,t])=>new i(e,t)),28)}var ae=.62,F=1.345;function oe(){let e=w(()=>.7,()=>.43,72);for(let t=0;t<6;t++){let n=t/6*N+.26;e.holes.push(b(Math.cos(n)*.565,Math.sin(n)*.565,.048,14))}return _(e,.2,.022,3)}function se(){let e=[...c(1.32,2.24,-.4,.4,16).slice(0,17),new i(Math.cos(.45)*2.02,Math.sin(.45)*2.02),new i(Math.cos(.44)*1.62,Math.sin(.44)*1.62),...c(1.38,2,-.28,.28,12).slice(13),new i(Math.cos(.44)*1.62,-Math.sin(.44)*1.62),new i(Math.cos(.45)*2.02,-Math.sin(.45)*2.02)];return _(new j(e),.24,.05,4)}function ce(){return _(new j(c(2.08,2.26,-.3,.3,12)),.7,.03,2)}function le(){let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=new h(e);t.colorSpace=p,t.anisotropy=8;let n=()=>{let n=e.getContext(`2d`);n&&(n.clearRect(0,0,1024,256),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`900 190px "Anybody Variable", "Arial Black", sans-serif`,n.letterSpacing=`10px`,n.save(),n.translate(512,138),n.scale(Math.min(1.5,960/n.measureText(`ASERY`).width),1),n.fillText(`ASERY`,0,0),n.restore(),t.needsUpdate=!0)};return n(),document.fonts.load(`900 190px "Anybody Variable"`,`ASERY`).then(n,()=>{}),t}var I=[-.2,.2],L=[[2.05,.33],[2.05,-.33]],R=k.memo(function({state:e}){let t=g(se,[]),n=g(ce,[]),r=g(P,[]),i=g(le,[]),a=g(()=>new o({color:`#1b1e22`,metalness:.85,roughness:.36}),[]),s=k.useRef(null),c=k.useRef(null),l=k.useRef(null);return m(()=>{let t=e.spread,n=e.braking?.035:0;if(c.current&&(c.current.position.z=.29-n+t*1.7),l.current&&(l.current.position.z=-.29+n-t*.5),s.current){let e=t*.45;s.current.position.set(Math.cos(O)*e,Math.sin(O)*e,0)}}),A.jsx(`group`,{ref:s,children:A.jsxs(`group`,{"rotation-z":O,children:[A.jsx(`mesh`,{geometry:n,material:a}),A.jsxs(`group`,{ref:c,children:[A.jsx(`mesh`,{geometry:t,material:a}),I.map(e=>A.jsx(`mesh`,{geometry:r,position:[Math.cos(e)*1.6,Math.sin(e)*1.6,.04],"rotation-x":Math.PI/2,scale:[1.65,1,1.65],children:A.jsx(`meshStandardMaterial`,{color:`#c9ced4`,metalness:1,roughness:.2})},e)),L.map(([e,t])=>A.jsxs(`mesh`,{position:[Math.cos(t)*e,Math.sin(t)*e,.14],"rotation-x":Math.PI/2,children:[A.jsx(`cylinderGeometry`,{args:[.06,.06,.09,6]}),A.jsx(`meshStandardMaterial`,{color:`#e2b26a`,metalness:1,roughness:.22})]},t)),A.jsxs(`mesh`,{position:[1.95,0,.128],"rotation-z":-Math.PI/2,children:[A.jsx(`planeGeometry`,{args:[.98,.245]}),A.jsx(`meshBasicMaterial`,{map:i,transparent:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2})]})]}),A.jsx(`group`,{ref:l,children:A.jsx(`mesh`,{geometry:t,material:a})})]})})}),z=k.memo(function({state:e}){let t=g(()=>_(S(.98),.3,.085,1),[]),n=k.useRef(null);return m(({clock:t})=>{if(!n.current)return;let r=Math.sin(t.elapsedTime*.9)*.025;n.current.position.z=.42+r+e.spread*2.1,n.current.rotation.y=e.pointerX*.28+e.spread*Math.PI*2,n.current.rotation.x=-e.pointerY*.2}),A.jsx(`group`,{ref:n,children:A.jsx(`mesh`,{geometry:t,children:A.jsx(`meshStandardMaterial`,{color:`#f4f6f8`,metalness:1,roughness:.14,envMapIntensity:1.15})})})}),B=`
  varying vec2 vPos;
  void main() {
    vPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,V=`
  varying vec2 vPos;
  uniform float uHeat;
  void main() {
    float d = abs(length(vPos) - 1.7);
    float glow = exp(-d * d * 5.5) * 0.55 + exp(-d * 1.9) * 0.3;
    float edge = 1.0 - smoothstep(2.6, 3.6, length(vPos));
    vec3 color = mix(vec3(0.9, 0.12, 0.01), vec3(1.0, 0.42, 0.08), uHeat);
    // Strength goes into alpha: the canvas is transparent, so writing alpha 1
    // here would paint a black disc over the page behind it.
    gl_FragColor = vec4(color, glow * edge * uHeat * uHeat);
  }
`,H=k.memo(function({state:e}){let t=k.useRef(null),n=k.useRef(null);return m(()=>{t.current&&(t.current.uniforms.uHeat.value=e.heat),n.current&&(n.current.intensity=e.heat*e.heat*26)}),A.jsxs(A.Fragment,{children:[A.jsxs(`mesh`,{"position-z":-.12,renderOrder:-1,children:[A.jsx(`circleGeometry`,{args:[3.6,48]}),A.jsx(`shaderMaterial`,{ref:t,vertexShader:B,fragmentShader:V,uniforms:{uHeat:{value:0}},transparent:!0,depthWrite:!1,blending:2})]}),A.jsx(`pointLight`,{ref:n,color:`#ff5a1c`,position:[0,0,1.3],distance:6,intensity:0})]})});function U({innerRadius:e,outerRadius:t,color:n=`#aeb4bb`,roughness:r=.3,tint:a=0,groove:s=.4,density:c=150,dome:l=.25}){let h={value:0},w=new o({color:n,metalness:1,roughness:r});return w.onBeforeCompile=n=>{Object.assign(n.uniforms,{uHeat:h,uTint:{value:a},uGroove:{value:s},uDensity:{value:c},uDome:{value:l},uRange:{value:new i(e,t)}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec2 vDisc;
        varying vec3 vDiscX;
        varying vec3 vDiscY;
        varying float vFlat;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vDisc = position.xy;
        vDiscX = normalMatrix * vec3(1.0, 0.0, 0.0);
        vDiscY = normalMatrix * vec3(0.0, 1.0, 0.0);
        vFlat = abs(normal.z);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vDisc;
        varying vec3 vDiscX;
        varying vec3 vDiscY;
        varying float vFlat;
        uniform float uHeat;
        uniform float uTint;
        uniform float uGroove;
        uniform float uDensity;
        uniform float uDome;
        uniform vec2 uRange;

        float grooveHash(float n) { return fract(sin(n * 91.345) * 47453.5453); }

        vec3 titanium(float t) {
          vec3 raw = vec3(0.42, 0.44, 0.47);
          vec3 straw = vec3(0.74, 0.45, 0.14);
          vec3 bronze = vec3(0.50, 0.15, 0.03);
          vec3 plum = vec3(0.28, 0.035, 0.17);
          vec3 cobalt = vec3(0.035, 0.10, 0.52);
          vec3 c = mix(raw, straw, smoothstep(0.02, 0.24, t));
          c = mix(c, bronze, smoothstep(0.26, 0.46, t));
          c = mix(c, plum, smoothstep(0.46, 0.64, t));
          return mix(c, cobalt, smoothstep(0.64, 0.95, t));
        }

        vec3 blackBody(float t) {
          vec3 c = mix(vec3(0.0), vec3(0.42, 0.012, 0.0), smoothstep(0.05, 0.4, t));
          c = mix(c, vec3(1.5, 0.17, 0.008), smoothstep(0.35, 0.75, t));
          return mix(c, vec3(3.4, 0.86, 0.09), smoothstep(0.75, 1.15, t));
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float discR = length(vDisc);
        float band = clamp((discR - uRange.x) / (uRange.y - uRange.x), 0.0, 1.0);
        float ripple = 0.035 * sin(atan(vDisc.y, vDisc.x) * 9.0 + discR * 5.0);
        vec3 tint = titanium(clamp(1.0 - band + ripple, 0.0, 1.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, tint, uTint);
        // Hot metal oxidises: it stops mirroring the room and shows its own light.
        float hotCore = exp(-pow((band - 0.52) / 0.38, 2.0));
        diffuseColor.rgb *= 1.0 - 0.85 * smoothstep(0.1, 0.9, uHeat) * hotCore;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec2 dir = vDisc / max(discR, 0.001);
          vec3 radial = normalize(vDiscX * dir.x + vDiscY * dir.y);
          float g = discR * uDensity;
          float fade = 1.0 - smoothstep(0.6, 2.2, fwidth(g));
          float cell = mix(grooveHash(floor(g)), grooveHash(floor(g * 0.27) + 7.0), 0.35) - 0.5;
          float bend = cell * uGroove * mix(0.35, 1.0, fade) + (band - 0.5) * uDome;
          normal = normalize(normal + radial * bend * vFlat);
        }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        {
          float scar = 0.82 + 0.18 * grooveHash(floor(discR * 46.0));
          totalEmissiveRadiance += blackBody(uHeat * hotCore * 1.08) * scar;
        }`)},{material:w,heat:h,dispose:()=>w.dispose()}}var W=new r,G=new y,K=new e,q=new t,J=new t(1,1,1),Y=k.memo(function({state:e,detail:t}){let n=g(()=>function(e){let t=w(e=>2+.05*Math.cos(M*e)+.018*Math.sin(18*e),e=>1.36+.045*Math.cos(M*e+.9),e===`high`?288:162),n=e===`high`?14:8;for(let e=0;e<M;e++){let r=e/M*N,i=(e,i,a,o,s)=>{for(let c=0;c<e;c++){let e=a+c*o,l=r+i+c*s;t.holes.push(b(Math.cos(l)*e,Math.sin(l)*e,.036+c*.0045,n))}};i(4,.02,1.5,.115,.075),i(3,.3,1.55,.125,.07),i(2,.52,1.62,.13,.06)}return _(t,.13,.016)}(t),[t]),r=g(ie,[]),i=g(oe,[]),a=g(()=>function(e){let t=w(e=>{let t=Math.cos(38*e);return 1.17+.055*Math.sign(t)*Math.abs(t)**.55},()=>.76,38*(e===`high`?10:6));for(let e=0;e<8;e++){let n=e/8*N;t.holes.push(new s(c(.85,1,n,n+.52,8).reverse()))}return _(t,.08,.012)}(t),[t]),o=g(P,[]),l=g(()=>U({innerRadius:1.34,outerRadius:2.05,tint:.92,groove:.42,dome:.18}),[]),h=g(()=>U({innerRadius:.43,outerRadius:.7,color:`#59606a`,groove:.22,density:190,dome:.5}),[]),j=g(()=>U({innerRadius:.76,outerRadius:1.2,color:`#c98a38`,roughness:.34,groove:.3,density:110,dome:.45}),[]),p=k.useRef(null),v=k.useRef(null),S=k.useRef(null),u=k.useRef(null),C=k.useRef(null),y=k.useRef(null);return k.useLayoutEffect(()=>{for(let e=0;e<9;e++){let t=e/9*Math.PI*2;u.current?.setMatrixAt(e,W.makeRotationZ(t));let n=t+ae;K.setFromEuler(G.set(Math.PI/2,0,0)),q.set(Math.cos(n)*F,Math.sin(n)*F,0),C.current?.setMatrixAt(e,W.compose(q,K,J))}for(let e=0;e<6;e++){let t=e/6*Math.PI*2+.26;K.setFromEuler(G.set(Math.PI/2,0,0)),q.set(Math.cos(t)*.565,Math.sin(t)*.565,.1),y.current?.setMatrixAt(e,W.compose(q,K,J))}for(let e of[u.current,C.current,y.current])e&&(e.instanceMatrix.needsUpdate=!0)},[]),m(()=>{let t=e.spread;p.current&&(p.current.rotation.z=-e.angle,p.current.position.z=t*.25),v.current&&(v.current.rotation.z=-e.angle,v.current.position.z=.04+t*1.1),S.current&&(S.current.rotation.z=e.angle*.55,S.current.position.z=-.3-t*1.2),l.heat.value=e.heat}),A.jsxs(A.Fragment,{children:[A.jsx(`group`,{ref:p,children:A.jsx(`mesh`,{geometry:n,material:l.material})}),A.jsxs(`group`,{ref:v,children:[A.jsx(`instancedMesh`,{ref:u,args:[r,void 0,9],children:A.jsx(`meshStandardMaterial`,{color:`#2f343a`,metalness:.95,roughness:.38})}),A.jsx(`mesh`,{geometry:i,material:h.material}),A.jsx(`instancedMesh`,{ref:C,args:[o,void 0,9],children:A.jsx(`meshStandardMaterial`,{color:`#d8dde3`,metalness:1,roughness:.18})}),A.jsxs(`instancedMesh`,{ref:y,args:[void 0,void 0,6],children:[A.jsx(`cylinderGeometry`,{args:[.058,.058,.09,6]}),A.jsx(`meshStandardMaterial`,{color:`#e2b26a`,metalness:1,roughness:.22})]})]}),A.jsx(`group`,{ref:S,children:A.jsx(`mesh`,{geometry:a,material:j.material})})]})}),ue=new t(1,0,0),X=new r,Z=new t,Q=new t,$=new e,de=new t,et=new n,tt=k.memo(function({state:e,count:t}){let n=k.useRef(null),r=k.useMemo(()=>({position:new Float32Array(t*3),velocity:new Float32Array(t*3),life:new Float32Array(t),span:new Float32Array(t).fill(1),next:0,budget:0,alive:!1}),[t]);return m((i,a)=>{let o=n.current;if(!o||!e.braking&&!r.alive)return;let s=Math.min(a,.05);for(e.braking&&(r.budget+=s*340*T(e.speed/1.2,.16,1));r.budget>=1;){--r.budget;let e=r.next;r.next=(r.next+1)%t;let n=O-.4-Math.random()*.08,i=1.45+Math.random()*.6,a=2.4+Math.random()*5.4,o=(Math.random()-.62)*.62;r.position.set([Math.cos(n)*i,Math.sin(n)*i,(Math.random()-.3)*.25],e*3),r.velocity.set([Math.sin(n+o)*a,-Math.cos(n+o)*a,(Math.random()-.2)*2.6],e*3),r.span[e]=.4+Math.random()*.9,r.life[e]=r.span[e]}let c=!1;for(let e=0;e<t;e++){if(r.life[e]<=0){o.setMatrixAt(e,X.makeScale(0,0,0));continue}c=!0,r.life[e]-=s;let t=e*3;r.velocity[t+1]-=6*s;let n=Math.exp(-1*s);for(let e=0;e<3;e++)r.velocity[t+e]*=n,r.position[t+e]+=r.velocity[t+e]*s;let i=T(r.life[e]/r.span[e]);Q.fromArray(r.velocity,t);let a=Q.length();Z.fromArray(r.position,t),$.setFromUnitVectors(ue,Q.normalize());let l=.006+i*.012;o.setMatrixAt(e,X.compose(Z,$,de.set(.02+a*.045,l,l))),o.setColorAt(e,et.setRGB(2.6*i+.5,.62*i*i+.05,.16*i**3))}r.alive=c,o.visible=c,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}),A.jsxs(`instancedMesh`,{ref:n,args:[void 0,void 0,t],frustumCulled:!1,visible:!1,children:[A.jsx(`boxGeometry`,{args:[1,1,1]}),A.jsx(`meshBasicMaterial`,{toneMapped:!1})]})});function nt({state:e,detail:t,still:n}){let r=k.useRef(null),i=k.useRef({x:0,y:0,scroll:0,power:0}),a=u(e=>e.scene);return m(({viewport:t,clock:o},s)=>{if(!r.current)return;let c=Math.min(s,.05),l=i.current;l.x=E(l.x,e.pointerX,3.2,c),l.y=E(l.y,e.pointerY,3.2,c);let h=l.scroll;l.scroll=E(l.scroll,e.scroll,7,c);let w=Math.abs(l.scroll-h)/Math.max(c,.001);l.power=n?1:E(l.power,1,1.5,c);let j=n?1:T(o.elapsedTime*1.6-.15);a.environmentIntensity=l.power*j,a.environmentRotation.set(l.y*.35,l.x*.7+l.scroll*1.6,0);let p=n?0:ne+w*5;e.speed=E(e.speed,e.braking?.22:p,e.braking?1.5:1.1,c),e.angle+=e.speed*c;let m=e.braking?1.05:l.scroll*.72+T(w*.25,0,.3);e.heat=E(e.heat,m,e.braking?1.7:.9,c);let b=t.width/t.height,g=x(.75,1.45,b),_=Math.min(t.height/D(6.1,5.35,g),t.width/D(3.7,6.4,g)),v=l.scroll,S=r.current;S.position.x=D(t.width*.08,t.width*.17,g)*(1-v*.9),S.position.y=D(t.height*.15,t.height*.05,g)*(1-v),S.position.z=v*2.2,S.scale.setScalar(_*(1+v*.12)),S.rotation.x=D(-.2,-.08,v)+l.y*-.13,S.rotation.y=D(-.62,.72,x(0,1,v))+l.x*.24,S.rotation.z=D(.04,-.1,v),e.spread=x(.02,.85,v)}),A.jsxs(`group`,{ref:r,children:[A.jsx(Y,{state:e,detail:t}),A.jsx(R,{state:e}),A.jsx(z,{state:e}),A.jsx(H,{state:e}),A.jsx(tt,{state:e,count:t===`high`?260:100})]})}function rt({state:e,tier:t,still:n,onReady:r}){return A.jsxs(v,{className:`hero__canvas`,camera:{fov:30,position:[0,0,9.5],near:.1,far:40},onReady:r,"aria-hidden":`true`,children:[A.jsx(l,{resolution:t===`high`?256:128}),A.jsx(`directionalLight`,{position:[-4,5,6],intensity:1.6,color:`#eaf2ff`}),A.jsx(nt,{state:e,detail:t,still:n}),A.jsx(f,{count:t===`high`?220:80,extent:[6,3.6,3]})]})}export{rt as default};