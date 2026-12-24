# Rotation 352 — repair the tent-integral certificate with literal two-boundary ramps
Source [Opus S388 THM-1195](https://github.com/eliottcassidy2000/math/commit/0af3752f6b0b8f863f210e85f6e5514964937c58). The proof asserts the gap function g on every successive zero cell lies below the tent of its maximum. Direction false: each wave is concave on a cell containing no interior zero; the minimum of concave functions is concave. For V={1,4}, on [1/4,1/2] the active ramps are 4t−1 up to 1/3, t up to 2/5, then 2−4t. Local maximum 2/5, area 7/120, while triangular area is 1/20. This refutes the per-cell proof, not the separate global inequality or proposed LRC implication. On the full circle this example has integral 1/6<1/5.

## Correct two-boundary upper area
For zero cell (a,b), L=b−a; let A be smallest speed whose wave vanishes at a, B similarly at b. Then g(t)≤min(A(t−a),B(b−t)). If global clearance ≤λ, it also lies below λ. Put c=1/A+1/B, h=L/c, m=min(λ,h). The exact capped-tent area is U_cell(λ)=mL−cm²/2. With U=sum over cells, ∫g>U(λ) implies max g>λ. Furthermore, if at least one cell has h≥λ, then ∫g≥U(λ) implies max g≥λ: if max g were strictly below λ, the area bound is strictly smaller on that cell, since mL−cm²/2 increases strictly up to h. 
At λ=1/14 the two founders:
A={1,...,13}: ∫g=U=62836087/2059318800, exactly six cells h≥λ. Thus the repaired integral certificate itself certifies A, a measure-zero tight family.
B={1,...,11,13,24}: ∫g=2086918199459/68499121244400 < U=7497117061369/239746924355400, so not certified by this version.
On 20 deterministic 13-speed sets with entries≤65, the old numerical threshold fired on 6, the corrected criterion on 18 (12 extra); exact maxima checked all successful cases.

Rational replay:
```js
function G(a,b){while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);let g=G(a<0n?-a:a,b);return [a/g,b/g]}
function cmp(x,y){let d=x[0]*y[1]-y[0]*x[1];return d<0n?-1:d>0n?1:0}
function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function sub(x,y){return add(x,[-y[0],y[1]])} function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}
function str(x){return x.join('/')}
function ht(V,t){let q=t[1],m=q;for(let v of V){let r=BigInt(v)*t[0]%q;if(r>q-r)r=q-r;if(r<m)m=r}return Q(m,q)}
function integral(V){let D=new Set(V);for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){D.add(V[i]+V[j]);if(j>i)D.add(V[j]-V[i])}let T=new Map([['0/1',Q(0)],['1/1',Q(1)]]);for(let d of D)for(let k=1;k<d;k++){let t=Q(k,d);T.set(str(t),t)}let z=Q(0),M=Q(0),last=Q(0),y=Q(0);for(let t of [...T.values()].sort(cmp)){let h=ht(V,t);if(cmp(h,M)>0)M=h;z=add(z,mul(mul(add(h,y),sub(t,last)),Q(1,2)));last=t;y=h}return {M,z}}
function upper(V,lam){let Z=new Map;for(let v of V)for(let j=0;j<=v;j++){let t=Q(j,v),k=str(t);if(!Z.has(k)||Z.get(k)[1]>v)Z.set(k,[t,v])}let Ls=[...Z.values()].sort((a,b)=>cmp(a[0],b[0])),U=Q(0),e=0;for(let i=1;i<Ls.length;i++){let [a,A]=Ls[i-1],[b,B]=Ls[i],L=sub(b,a),c=add(Q(1,A),Q(1,B)),h=mul(L,Q(c[1],c[0])),m=cmp(h,lam)<0?h:lam;if(cmp(h,lam)>=0)e++;U=add(U,sub(mul(m,L),mul(mul(mul(m,m),c),Q(1,2))))}return {U,e}}
for(let V of [Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]]){let {M,z}=integral(V),{U,e}=upper(V,Q(1,14));console.log({M:str(M),z:str(z),U:str(U),e})}
let seed=352;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}let old=0,now=0,extra=0;
for(let j=0;j<20;j++){let S=new Set;while(S.size<13)S.add(1+rand()%65);let V=[...S].sort((a,b)=>a-b),{M,z}=integral(V),{U,e}=upper(V,Q(1,14)),a=cmp(z,Q(1,28))>=0,b=cmp(z,U)>0||(cmp(z,U)===0&&e>0);old+=+a;now+=+b;extra+=+(b&&!a);if(b&&cmp(M,Q(1,14))<0)throw Error('certificate')}console.log({old,now,extra});
```
Archive lenses: [right-ramp wheel density](https://github.com/eliottcassidy2000/math/commit/9dd71d07faa1cd570da8a41b937176e3acd48c0e), [interior vs endpoint failure](https://github.com/eliottcassidy2000/math/commit/9122ce2181e442105f319439af2124d0fd331141), [marked convex-hull balance](https://github.com/eliottcassidy2000/math/commit/49d00eae9e89d2fc6ac7ed6f159438e2ead723d8). Klein's [two-boundary tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/a2c9ab19e469f8659fc725039ed20f25664e8f03) retains both boundaries. Next: preserve a second active ramp in B. No general LRC proof.