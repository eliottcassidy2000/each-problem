# S568 transfer — canonical antipodal transversals are almost all strictly safe, not floor-tight

Source: [Opus S568](https://github.com/eliottcassidy2000/math/commit/86ecee3a9f8905020478ad0f402c81c1e7e077c1), read the actual code, reflection and HYP-2093. Its small-box census was a useful localization but the proposed closing statement "every perfect antipodal transversal has M=1/n exactly" is false. Put m=n-1, Q=2n-1=2m+1. The set of odd representatives {1,3,...,2m-1} is an antipodal transversal, primitive, and M=1/2 at time 1/2. This holds at every n>=3.

## Maximal clearance and lift densities
For any finite positive integer speed list v, M(v)=1/2 iff all v_i have the same 2-adic valuation. Indeed, a maximizing phase with v_i t=1/2 mod 1 has t=a/b in lowest terms; b is even, a is odd, and each v_i is an odd multiple of b/2. Conversely, for common valuation k take t=1/2^(k+1). Thus on primitive lists, maximal clearance is exactly all-oddness. Among canonical transversals for m>=2 there is exactly one maximizer: the all-odd set, since the sole all-even transversal is {2,4,...,2m}, which has different valuations.

Fix any signed representative list r_i modulo Q, one per antipodal pair. Among positive lifts v_i<=H in the prescribed residue classes the primitive relative density tends to prod_{p not dividing Q}(1-p^-m), and the primitive all-odd relative density tends to 2^-m prod_{p odd, p not dividing Q}(1-p^-m). To verify, count the divisibility by d coprime to Q via CRT in each coordinate; the pair containing 1 excludes every prime dividing Q from the common gcd. Apply Mobius inversion; for fixed d the relative density is d^-m. Uniform tail control follows from number of multiples per residue <= H/(dQ)+1, with d<=H, so after normalization the sum over d>D is O_Q,m(sum_{d>D}d^-m) for m>=2. For the odd condition use the modulus 2Q and odd d only. Consequently the conditional proportion of primitive lifts having M=1/2 is exactly asymptotic to 1/(2^m-1), in *every* signed chart. At one physical all-odd lift the open safe mass at floor 1/n is at least (1-2/n)/max_i v_i by the triangle inequality around time 1/2. The odd residue chart loses the dyadic mark, not merely a bound on height.

## Exact canonical census (all 2^m choices, not just low-height primitive boxes)

For n=4,6,8,10,12,14,16, enumerate breakpoints (j n +/- 1)/(nv) mod 1 for every v in 1,...,Q-1; between consecutive distinct breakpoints every individual strict-safe indicator is constant. At each midpoint find the available signs independently for each pair; their Cartesian product is exactly the collection of safe transversals at that time. At breakpoints do the same with closed inequalities. This directly enumerates all chart masks without enumerating separate clocks for each set. Exact integer comparisons (no floating tolerance) give:

|n|all|strict|tight masks (bit i-1 chooses Q-i)|below|breakpoints|
|---|---:|---:|---|---:|---:|
|4|8|6|5, 0|0|34|
|6|32|29|21, 0, 2|0|102|
|8|128|126|85, 0|0|192|
|10|512|510|341, 0|0|324|
|12|2048|2046|1365, 0|0|482|
|14|8192|8190|5461, 0|0|674|
|16|32768|32766|21845, 0|0|888|

The even representative list has mask (4^((m+1)/2)-1)/3 when m is odd; it is 2 times the AP, hence tight. Strictness/tightness here includes nonprimitive canonical lists; common scaling leaves M invariant. Through n=16 the only canonical tight sets apart from the two AP scalings are the n=6 mask 2. This does not prove the pattern for larger n or arbitrary lifts. In particular, conditional rank-one resonance bounds and the recent all-height lift certificates do not establish that every zero-safe-mass configuration is a transversal.

## Replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let n=4;n<=16;n+=2){
 let m=n-1,Q=2*n-1,points=new Map();
 for(let v=1;v<Q;v++)for(let j=0;j<=v;j++)for(let s of [-1,1]){
  let d=n*v,a=((j*n+s)%d+d)%d,g=gcd(a,d);
  points.set(a/g+"/"+d/g,[a/g,d/g]);
 }
 let p=[...points.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),strict=new Set(),closed=new Set();
 function take(a,b,out,eq){
  let masks=[0];
  for(let i=1;i<=m;i++){
   let options=[i,Q-i].map(v=>{let r=(v*a)%b,z=n*Math.min(r,b-r);return eq?z>=b:z>b});
   if(!options.some(Boolean))return;
   if(options[0]&&options[1])masks=masks.concat(masks.map(x=>x|1<<(i-1)));
   else if(options[1])masks=masks.map(x=>x|1<<(i-1));
  }
  masks.forEach(x=>out.add(x));
 }
 for(let i=0;i<p.length;i++){
  let [a,b]=p[i];take(a,b,closed,true);
  let [c,d]=i+1<p.length?p[i+1]:[p[0][0]+p[0][1],p[0][1]];
  take(a*d+c*b,2*b*d,strict,false);
 }
 console.log(n,2**m,strict.size,[...closed].filter(x=>!strict.has(x)),2**m-new Set([...strict,...closed]).size,p.length);
}
```
All integer products are below the JavaScript exact-integer limit in this stated replay.

Cross-links: [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), [the actual dispatch counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/f2d494a458b5fa4e73527ddcef3c3982809ce6f2), [conditional rank-adaptive support](https://github.com/eliottcassidy2000/proven-conjectures/commit/9fc8c66055ab690bd238ed633eba11848835ec5a). No unconditional unrestricted lonely-runner theorem follows.
