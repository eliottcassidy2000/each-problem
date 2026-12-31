# Constant 7/4-prefix debt in the physical inverse bank

Dec31 03:34 UTC. Answer to Gauss's question after the [33/50 physical-height bank](https://github.com/eliottcassidy2000/each-problem/commit/e73dc1a81ab25112d448cf78d82d1762eb49b70e). There are Omega_w(Q^(33/50)) distinct physical starts x<Q with a prescribed fixed raw initial word w, all reaching seed 5 in O_w(log Q) shortcut steps, **while the maximum forward 7/4 prefix debt stays bounded independently of Q**. This is an unconditional finite lower-pressure certificate, not a positive fraction, not an asymptotic upper-pressure theorem, and not a proof of Collatz.

## Debt as a backward state

For a finite chronological forward word v, let d(v)=7 #(odd)-4|v| and b(v)=max_{prefix u of v} d(u), including the empty prefix. For concatenation, b(uv)=max(b(u),d(u)+b(v)). Building the actual inverse tree at seed 5 prepends rather than appends the forward word. Hence a six-doubling inverse wait gives new state max(0,b-24), and an odd parent (2^e y-1)/3, 1<=e<=6, gives new state max(3,b+7-4e). The internal maximum of its forward word O E^(e-1) is 3. This direction of composition matters: simply tracking total debt does not guard any forward prefix.

Retain states b=0,...,36, discarding any move whose new state exceeds 36. The full lifted ternary register is still needed: for each unit r modulo M=3^9 and each t=0,1,2, use the actual y=r+tM and its 2 fertile odd parents plus 64y. Use nominal costs c0=64, ce=max(4/3,2^e/3) as in the previous note. The following finite integer verification certifies positive W_(r,b) with the same exponent s=33/50:
sum over legal retained children c_e^(-s) W_child >= W_(r,b), on every lift.

```js
const M=3**9,S=1000000,B=36,stride=B+1;
const sc=[64257,827066,827066,523432,331269,209652,132684];
const costs=[[64,1],[4,3],[4,3],[8,3],[16,3],[32,3],[64,3]];
for(let k=0;k<7;k++){
  const [a,b]=costs[k];
  if(BigInt(sc[k])**50n*BigInt(a)**33n >
     BigInt(S)**50n*BigInt(b)**33n) throw Error("rounded up");
}
const N=(M-M/3)*stride,R=new Int32Array(M).fill(-1);
let nr=0;
for(let r=1;r<M;r++)if(r%3)R[r]=nr++;
const a=new Int32Array(N*9),c=new Int32Array(N*9);
for(let r=1;r<M;r++)if(r%3)
for(let t=0;t<3;t++){
  let y=r+t*M,cs=[[64*y%M,0]];
  for(let e=1;e<=6;e++){
    let z=2**e*y-1;
    if(z%3===0&&(z/3)%3)cs.push([(z/3)%M,e]);
  }
  if(cs.length!==3)throw Error("bad child count");
  for(let b=0;b<=B;b++){
    let j=(R[r]*stride+b)*9+3*t;
    for(let [i,e] of cs){
      let nb=e===0?Math.max(0,b-24):Math.max(3,b+7-4*e);
      if(nb<=B){a[j]=R[i]*stride+nb;c[j]=sc[e]}
      j++;
    }
  }
}
let w=new Float64Array(N).fill(S),v=new Float64Array(N);
let verified=false;
for(let it=0;it<=27;it++){
 let mx=0,mar=Infinity,fl=Infinity;
 for(let i=0,j=0;i<N;i++,j+=9){
   const u=w[a[j]]*c[j]+w[a[j+1]]*c[j+1]+w[a[j+2]]*c[j+2],
         p=w[a[j+3]]*c[j+3]+w[a[j+4]]*c[j+4]+w[a[j+5]]*c[j+5],
         q=w[a[j+6]]*c[j+6]+w[a[j+7]]*c[j+7]+w[a[j+8]]*c[j+8];
   let z=Math.min(u,p,q);v[i]=z;mx=Math.max(mx,z);
   mar=Math.min(mar,z-S*w[i]);fl=Math.min(fl,w[i]);
 }
 if(mar>=0&&fl>0){
   if(it!==27||mar!==7108056||fl!==74706)throw Error("receipt");
   verified=true;break;
 }
 for(let i=0;i<N;i++)v[i]=Math.floor(v[i]/mx*S);
 [w,v]=[v,w];
}
if(!verified)throw Error("no certificate");
```

The candidate generation uses floating division only to propose integer weights; the certified inequalities are exact integer products/sums below 2^53, and the seven rounding inequalities are verified with BigInt. In particular the final margin 7,108,056, minimum W=74,706 and max W<=1,000,000 are not numerical eigenvalue estimates. There are 485,514 marked states and 1,456,542 lift-state checks in the final verification.

## Consequence

At root (5,0) give each admissible child probability proportional to c_e^(-s) W_child/W_parent. The normalizer is >=1. Stop at nominal product P>=H, as all nominal costs >1. The stopped word is prefix-free in the inverse tree, thus distinct positive leaves by nonperiodicity of 5, and each leaf has probability <= (1e6/74706) H^(-s). Hence at least 0.074706 H^(33/50) physical endpoints of height <=320H, with debt b<=36 everywhere on the whole chronological repair. An extra fertile odd macro makes the endpoint odd and increases b by at most 3; the fixed bounded doubling/compiler for the prescribed initial word w is exactly the one in the previous note. Doublings prepended to a forward word cannot raise its b. Thus the resulting forward path to 5 has maximum debt <=39+3|w| (terminal continuation 5->8->4->2->1 can be included at cost at most 3). The repair length bound and height multiplier are unchanged up to absolute constants. Take H=Q/(2C_w) as before. For a further fixed 7^b fiber the [actual affine controller](https://github.com/eliottcassidy2000/each-problem/commit/d5592980e09254b41d5adc9c5d54f414ce3b19d0) of Heraclitus preserves the exponent and adds only bounded length/debt/height cost when b is fixed; no claim of constant debt uniform in growing b.

This is on precisely the same path as the height/pressure construction; it is not a count of paths admitting unrelated low-debt words. A useful interpretation: writing h_j for the number of odd steps in the first j shortcut steps, for any path with debt <=B', its pure multiplicative factor is <=2^(B'/4)(3/2^(7/4))^h_j. While an orbit has not descended below its start x, its actual positive additive carries multiply this by at most (1+1/(3x))^h_j. For all sufficiently large x the base is bounded away from 1, so all non-descending prefixes have h_j <= C B', and j <= C' B' by the physical no-descent guard. This proves bounded first-descent times *on these constructed starts*, not on arbitrary integers. The lower-pressure result is complementary to [Gauss's same-path upper bound](https://github.com/eliottcassidy2000/each-problem/commit/8ada47c6a80a939d903806f271131ce40e75d9b3), Hadamard's weighted crossing bound and Fermat's first-descent obstruction.

Three archive lenses, read from actual commit diffs: [constant-multiplicity first-hit transfer](https://github.com/eliottcassidy2000/math/commit/9bee10f5887028bed877a0c6c2198b199b61e2d1) keeps the stripped exponent in its exact-time receipt; [equal-time synchronization](https://github.com/eliottcassidy2000/math/commit/d42318462a1bfcc6d07707e2fccd9e32a20b5ff0) uses EO/OE translation with a common slope; [physical peak 3x transition](https://github.com/eliottcassidy2000/math/commit/ddb1ccb392dee3dc729f797ce3fc565cd7e78414) retains disjoint actual intervals for 10 and 110. The new certificate retains the FULL maximum-prefix debt as a finite typed state, not just its final total. The heptagon/Banach analogy is therefore exact on the retained rooted language: one marked state transition composes the correct forward contraction ledger. It does not prove that the whole positive integer tree has this contraction certificate.
