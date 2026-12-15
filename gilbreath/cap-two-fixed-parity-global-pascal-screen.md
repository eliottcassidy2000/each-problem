# Exact global Gilbreath screens at cap two with fixed seed parity

Suppose a seed row of n heights is certified to lie in {0,1,2}, and its parity word p is fixed. Later cells may carry arbitrary allowed height sets. One binary linear system computes the exact feasible heights at every cell, using the same seed for all the masks. This extends [binary-only syndrome elimination](https://github.com/eliottcassidy2000/math/blob/e6d471164cae93e88806973a8e52628fb89eddaf/research/gilbreath_exact_global_binary_screen_by_pascal_syndrome_20261215.md) using the [cap-two hull law and streaming observer](https://github.com/eliottcassidy2000/math/commit/352f1006226578b5214557c62e7abe787976b8b2). The dependence on the specified parity word is essential to the algorithm.

Write an odd seed as 1 and each even seed as 2e_i. An all-even hull has value twice the Pascal XOR of its e_i. A hull that contains a 1 has value equal to the Pascal XOR of the *fixed* parity word, with no dependence on e. For completeness, induct up the triangle for this second claim. If both parents are mixed, both are already binary. If only one is mixed, the sole odd source lies at its exposed endpoint, so the mixed parent's parity and height are 1. Distance between 1 and any height in {0,1,2} is binary. The base case is a single seed.

Check each mixed-hull mask against the fixed value. For an all-even hull, intersect the mask with {0,2}; empty rejects, both values impose nothing, and a singleton gives a binary linear constraint. These equations involve only variables in the same maximal even run. Thus the full feasible seed set is a product of affine binary spaces, one per even run. Gaussian elimination chooses a coherent seed (or gives a dependency certifying infeasibility). A queried even-hull value is fixed exactly when its Pascal vector lies in the row span of the equations; otherwise both 0 and 2 occur, with each witnessed by a coherent seed. The algorithm takes polynomial time in the size of the screened triangle, even with arbitrary masks and all depths included. It does not need to retain every boundary state of a parity-agnostic streaming observer.

This particular linearization stops at cap three. With parity (0,1), inputs 2e and 1+2f yield height 1+2((1−e)f). The height-1 mask allows precisely three assignments of (e,f), which is not an affine binary set. Fixed parity by itself no longer makes the screen problem linear.

Replay (deterministic): 12,000 screened cap-two cases of seed width 2 through 9. Of them, 4,968 were feasible; all 86,896 output supports among feasible cones matched full enumeration, including 52,738 mixed hulls. In a centered prime screen, parity is already a fixed datum. The extra prerequisite here is a certified cap of two across the whole seed hull. This computes the exact remaining screened relaxation; it does not supply that cap or prove Gilbreath's conjecture.

```js

function run(){
let seed=78183;const next=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)%n;};
function fold(v){return v.slice(1).map((x,i)=>Math.abs(x-v[i]))}
function triangle(v){const T=[v];while(v.length>1)T.push(v=fold(v));return T}
function linear(A,S){
 const p=A.map(x=>x&1);const parity=triangle(p),n=A.length;
 const forms=[];let row=p.map((b,i)=>b?null:1<<i);
 for(let d=0;d<n;d++){forms.push(row);row=row.slice(1).map((v,i)=>v===null||row[i]===null?null:v^row[i]);}
 const basis=Array(n).fill(null);
 function reduce(m,b,insert=false){for(let j=n-1;j>=0;j--)if((m>>j)&1){if(basis[j]){m^=basis[j][0];b^=basis[j][1];}else if(insert){basis[j]=[m,b];return [0,0];}}return [m,b];}
 for(let d=0;d<n;d++)for(let i=0;i<S[d].length;i++){let F=forms[d][i],B=S[d][i];
  if(F===null){if(!B.includes(parity[d][i]))return null;}
  else{B=B.filter(v=>v===0||v===2);if(!B.length)return null;if(B.length===1&&reduce(F,B[0]>>1,true)[1])return null;}
 }
 return forms.map((r,d)=>r.map((F,i)=>{if(F===null)return [parity[d][i]];const [m,b]=reduce(F,0);return m?[0,2]:[2*b];}));
}
let viable=0,cells=0,mixed=0;
for(let rep=0;rep<12000;rep++){
 const n=2+next(8),A=Array.from({length:n},()=>next(3)), p=A.map(x=>x&1), T=triangle(A);
 const S=T.map(row=>row.map(h=>{let vals=[0,1,2].filter(x=>x%2===h%2&&next(10)>2);if(rep%3===0&&!vals.includes(h))vals.push(h);return vals.sort()}));
 const expect=T.map(r=>r.map(()=>new Set()));
 let count=0;
 for(let v=0;v<(1<<n);v++){
  const V=triangle(p.map((b,j)=>b?1:2*((v>>j)&1)));
  if(V.every((r,d)=>r.every((h,i)=>S[d][i].includes(h)))){
   count++;V.forEach((r,d)=>r.forEach((h,i)=>expect[d][i].add(h)));
  }
 }
 const got=linear(A,S);if(!!count!==!!got)throw Error('feasible');
 if(got){viable++;for(let d=0;d<n;d++)for(let i=0;i<got[d].length;i++){
  cells++;if(got[d][i].length!==expect[d][i].size||got[d][i].some(h=>!expect[d][i].has(h)))throw Error('support');
  if(p.slice(i,i+d+1).includes(1))mixed++;
 }}
}
return {viable,cells,mixed};}

console.log(run());
```
