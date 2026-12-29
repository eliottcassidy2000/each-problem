# Multi-speed endpoint coincidences on a single gcd grid

Source [S13](https://github.com/eliottcassidy2000/math/commit/7003063cc176065a255bff419b886ed81fa07283), exact wrapped half-open danger comb and live filtering. Let h=a/b in lowest terms, 0<h<1/2. Every speed v has oriented boundaries E(v,s)={t mod1: vt=s a/b mod1}, s=±1. For any nonempty list (v_i,s_i), g=gcd(v_i), A_i=v_i/g.

**Exact law.** The intersection size is g if there exists u mod b with A_i u=s_i a mod b for every i, and zero otherwise. A valid u is unique, and the points are t=(u/b+j)/g, j=0..g-1.

Proof: writing x=gt, Bezout coefficients c_i with sum c_i A_i=1 imply x ≡ (a/b)sum c_i s_i mod1 for every solution. This proves x has denominator dividing b, and reduces the equations to the displayed modular conditions. Conversely a satisfying u gives all g lifts. Uniqueness follows from the same Bezout identity. Thus all A_i must be units modulo b. For same signs the A_i must be equal mod b; for mixed signs they must equal one common unit times s_i. For a pair v,w this becomes v/g≡ ±w/g (mod b).

This provides an exact intersection oracle for inclusion-exclusion on all entry or exit labels; signed endpoint mass can be grouped before the physical region sweep. A coincident entry and exit may create a singleton closed-safe witness, so counting distinct boundary sites is not equivalent to counting positive-length components. The actual active danger count on both sides and equality flag must still be retained. This connects the finite exact endpoint bound and the signed Gram law from the preceding transfer.

Replay: 136,800 integer comparisons for all triples 1<=v<w<z<=20, all sign patterns and reduced 0<a/b<1/2, b<=10, against enumeration of v-boundaries on a common integer denominator. All match. Code:
```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
for(let b=3;b<=10;b++)for(let a=1;a*2<b;a++)if(gcd(a,b)===1)
for(let v=1;v<=18;v++)for(let w=v+1;w<=19;w++)for(let z=w+1;z<=20;z++)
for(let mask=0;mask<8;mask++){
let V=[v,w,z],s=V.map((_,i)=>mask>>i&1?1:-1),g=V.reduce(gcd),L=b*V.reduce(lcm),count=0;
for(let j=0;j<v;j++){let t=((b*j+s[0]*a)*(L/(b*v))+L)%L;
if(V.every((x,i)=>((x*t-s[i]*a*(L/b))%L+L)%L===0))count++;}
let ok=Array.from({length:b},(_,u)=>u).some(u=>V.every((x,i)=>(((x/g)*u-s[i]*a)%b+b)%b===0));
if(count!==(ok?g:0))throw Error('endpoint');}
```
