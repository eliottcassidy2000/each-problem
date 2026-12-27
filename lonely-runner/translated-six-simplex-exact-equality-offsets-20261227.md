# Exact translated six-simplex equality classification

The [translated pair-projection theorem](https://github.com/eliottcassidy2000/each-problem/commit/92eb46cd2ca93415561d68640613026b45baae73) bounds the sojourn S of three distinct positive integer slopes in the region B (four consecutive circular gaps including anchored 0 all <=2/7) by 2/21 for arbitrary phase offsets. It restricts possible equality directions to seven primitive slope triples. We finish the equality-offset classification.

**Result:** The only direction attaining 2/21, even with arbitrary offsets, is a common integer dilation/permutation of (1,2,3). For that ray, equality occurs exactly when offsets are those of a common time translation (phi_i=d_i t_0 mod1 for some t_0). Every other distinct-slope ray retains the uniform gap 2/1911. The exact translated maxima on the remaining six candidates are:
123 : 2/21
124 : 1/28
134 : 5/84
234 : 1/28
236 : 1/42
346 : 1/42
3412 : 1/84.

## Finite arrangement proof (continuous offsets, not sampled phases)

By common time translation set phi_1=0, and by primitive dilation take the seven listed d. Write u=7phi_2, v=7phi_3 in [0,7]^2. Use the six forms for each phase or positive-slope pair difference, with data (s,a,b):
(d1,0,0), (d2,1,0), (d3,0,1), (d2-d1,1,0), (d3-d1,0,1), (d3-d2,-1,1).
The events 7s t+a u+b v=k, k integer, include all wrap crossings, phase-order crossings and gap-test boundaries (2/7). Between successive events membership in B is constant. For fixed offset region with fixed time-event order relative to t=0,1, each event is affine in (u,v), so sojourn is affine. Event order can change only on lines a u+b v=k (at t=0 or1) or
((s' a-s a')u+(s' b-s b')v)/gcd(s,s') = integer
(two event times coincide). Add all these lines that meet the square. This is a finite affine subdivision, possibly with extra lines (harmless). The sojourn is continuous, since every boundary is met only at finitely many t for fixed offsets (all slopes and differences nonzero), so dominated convergence applies. Its maximum therefore occurs at an arrangement vertex. Equality on any face would require all that face's vertices maximizing.

Enumerate all line intersections in the closed square, using u=U/D,v=V/D, primitive integer triples. Let L=lcm of the six positive slopes, T=7DL. Every event lies at integer time in units 1/T. On each interval evaluate the exact midpoint in units 1/(2T); sort three remainders and check four gap inequalities by integer cross multiplication. Thus every sojourn evaluation is exact, no offset gridding.

The vertex counts across 123,124,134,234,236,346,3412 respectively are 337,743,512,1429,2241,3319,7813 (16394 total). Only the four corners (u,v)=(0 or7,0 or7) maximize for 123. They are one torus offset. The integer u,v lines subdivide the square, so no cell has two distinct corners; affine interpolation cannot create any additional maximizing offsets. Undo the time translation to get the stated equality. The original pair theorem handles all other primitive rays.

## Replay (exact integers, JavaScript)
```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>Math.abs(a*b)/gcd(a,b);
function run(d){
 const forms=[[d[0],0,0],[d[1],1,0],[d[2],0,1],[d[1]-d[0],1,0],[d[2]-d[0],0,1],[d[2]-d[1],-1,1]];
 let dirs=new Map();
 const addDir=(a,b)=>{if(!a&&!b)return;if(a<0||a===0&&b<0){a=-a;b=-b}dirs.set(`${a},${b}`,[a,b])};
 for(let i=0;i<forms.length;i++){
  let [s,a,b]=forms[i];addDir(a,b);
  for(let j=0;j<i;j++){let [t,c,e]=forms[j],g=gcd(s,t);addDir((t*a-s*c)/g,(t*b-s*e)/g)}
 }
 addDir(1,0);addDir(0,1);
 let lines=new Map();
 for(let [a,b] of dirs.values()){
  let mn=7*(Math.min(0,a)+Math.min(0,b)),mx=7*(Math.max(0,a)+Math.max(0,b));
  for(let k=mn;k<=mx;k++){let g=gcd(gcd(a,b),k);lines.set(`${a/g},${b/g},${k/g}`,[a/g,b/g,k/g])}
 }
 let arr=[...lines.values()],verts=new Map();
 for(let i=0;i<arr.length;i++){
  let [a,b,k]=arr[i];
  for(let j=0;j<i;j++){
   let [c,e,l]=arr[j],D=a*e-b*c;if(!D)continue;
   let U=k*e-b*l,V=a*l-k*c;if(D<0){D=-D;U=-U;V=-V}
   if(U<0||V<0||U>7*D||V>7*D)continue;
   let g=gcd(gcd(U,V),D);U/=g;V/=g;D/=g;verts.set(`${U},${V},${D}`,[U,V,D]);
  }
 }
 const L=forms.reduce((l,f)=>lcm(l,f[0]),1);
 function soj(U,V,D){
  let T=7*D*L,es=new Set([0,T]);
  for(let [s,a,b] of forms){
   let C=a*U+b*V,first=Math.ceil(C/D),last=Math.floor(C/D+7*s);
   for(let k=first;k<=last;k++){let z=(k*D-C)*(L/s);if(z>=0&&z<=T)es.add(z)}
  }
  let ts=[...es].sort((a,b)=>a-b),sum=0;
  for(let i=0;i<ts.length-1;i++){
   let x=ts[i]+ts[i+1],ys=d.map((v,j)=>(v*x+2*L*(j===1?U:j===2?V:0))%(2*T)).sort((a,b)=>a-b);
   if(7*ys[0]<=4*T&&7*(ys[1]-ys[0])<=4*T&&7*(ys[2]-ys[1])<=4*T&&7*(2*T-ys[2])<=4*T)sum+=ts[i+1]-ts[i];
  }return [sum,T];
 }
 let maxN=0,maxD=1,equal=[];
 for(let [U,V,D] of verts.values()){
  let [a,b]=soj(U,V,D);if(!Number.isSafeInteger(a*maxD)||!Number.isSafeInteger(maxN*b))throw Error("range");
  if(a*maxD>maxN*b){maxN=a;maxD=b;equal=[[U,V,D]]}
  else if(a*maxD===maxN*b)equal.push([U,V,D]);
 }
 let g=gcd(maxN,maxD);return {d,vertices:verts.size,max:[maxN/g,maxD/g],equal};
}
for(const d of [[1,2,3],[1,2,4],[1,3,4],[2,3,4],[2,3,6],[3,4,6],[3,4,12]])console.log(run(d));
```

Note the total vertex count is the sum of the seven displayed counts (16394). Archive connections: [recursive CRT sieve](https://github.com/eliottcassidy2000/math/commit/315f56f05dbec5b3533afe1c62cb7e88b735daab) motivates retaining all transverse offsets; [involution and argmax scope](https://github.com/eliottcassidy2000/math/commit/59adc8223c1b90a7201fbc5c0e48a7b21ccbf4da) motivates classifying phase equality rather than only slope equality; [half-open orientation overlap](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a) distinguishes exact boundary events and their measure. No claim for repeated slopes with translated phases, variable within-tooth offsets, or unrestricted LRC.
