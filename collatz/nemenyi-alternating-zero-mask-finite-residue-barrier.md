# Alternating-zero Grundy mask: finite-residue upper certificates and the 4/3 barrier

Read [Plasma's actual Grundy corollary](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2403-L2492) and [the binary-observer trichotomy](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd). The latter has an analytical upper bound sqrt(4/3) conditional on the cited weighted block estimate. Here we improve the purely elementary local recurrence bound, and show why this family of finite local majorants cannot go below that analytical exponent.

Read the ordinary inverse path in two-letter blocks, after the initial EE at root 1. At a zero-labelled even y, every block is D=EE, y→4y, or B=OE, y→2(y−1)/3, when valid and not returning to 1. Once y≠1 mod3 only D remains. Call y≡1 mod3 active; B is active precisely at y≡7 mod9. We may overcount by ignoring first-visit restrictions.

## Three-lift operator

Fix k≥2 and N=3^k, m=N/3. On the m active residues y=3j+1, define
L_k V(y)=V(4y mod N)+1_{y≡7 mod9} max_{z≡2(y−1)/3 (mod N/3), 0≤z<N} V(z).
The three choices of z are actual possible upper-digit lifts, but the maximum only bounds, rather than identifies, each physical branch. If L_k V≤rV pointwise for strictly positive V, active weighted counts at block depth n are ≤r^n V(start). Sterile exits contribute at most one per previous active path and thereafter deterministic doubling; hence all alternating-mask starts at ordinary depth p have an upper bound O(r^(p/2)). An odd final letter adds at most a factor two.

At k=2 the recurrence gives r³=r²+1. At k=3 a ready residue y≡7 mod9 has three phases 7,16,25 mod27 under D³, which rotates them. B sends them to 4,1,7 mod9, requiring one, two, zero D blocks respectively to be ready again. Among the first three waits, the return costs are bounded in descending r-weight by 1,5,9; this repeats every nine blocks. Thus the sum of r^(-cost) over all first B-to-ready children is ≤(r^-1+r^-5+r^-9)/(1-r^-9). Setting this equal to one gives r≈1.3983477437. Weighted antichain counting then bounds macro nodes at each depth by r^n; all final wait segments and sterile exits contribute a convergent geometrically weighted linear factor. This gives ordinary base 1.182518 instead of 1.210608.

At k=10 the following reproducible integer certificate proves r=133561/100000; all 19,683 active inequalities have positive integral margin, and min V=281200768. The resulting ordinary base is 1.155685944, slightly above the analytical sqrt(4/3)≈1.154700538. Floating arithmetic merely selects the candidate; the final integer comparisons prove the bound (every integer product below 2^53).

```js
const N=3**10,m=N/3;
let v=new Float64Array(m).fill(1),w=new Float64Array(m);
function row(V,j){
  const y=3*j+1;
  let a=V[(4*y%N-1)/3];
  if(y%9===7){
    const u=(2*(y-1)/3%m-1)/3;
    a+=Math.max(V[u],V[u+m/3],V[u+2*m/3]);
  }
  return a;
}
for(let z=0;z<400;z++){
  let M=0;for(let j=0;j<m;j++){w[j]=row(v,j);M=Math.max(M,w[j]);}
  for(let j=0;j<m;j++)w[j]/=M;
  [v,w]=[w,v];
}
const V=Array.from(v,x=>Math.ceil(1e9*x));
let margin=Infinity;
for(let j=0;j<m;j++){
  if(V[j]<=0)throw Error('zero');
  const gap=133561*V[j]-100000*row(V,j);
  if(gap<0)throw Error('failed');
  margin=Math.min(margin,gap);
}
console.log(margin); // 18674848
```

## Sharp obstruction to this certificate family

Sum the first term of L_k over active residues: D permutes them, so the sum is Σ V. For the B term, y=9i+7 ranges over exactly m/3 inputs, and its lower digit output 6i+4 modulo m permutes the active residues modulo m. Each triple of output lifts appears exactly once. Therefore Σ L_k V≥Σ V+Σ V/3. A positive pointwise certificate must have r≥4/3. Equality forces the maximum of each triple to equal its average, so V factors through mod 3^(k−1). Equality also forces every row tight. The same relation then descends recursively (for k≥3) to k=2. There V constant on the three active residues would be required, but only one has an active B option, so the rows cannot all be equal. Thus r>4/3 for every finite k≥2. This is a rigorous barrier for these particular positive three-lift inequalities.

In fact the Haar-averaged active population on the active 3-adic ball is exactly (4/3)^n: D preserves Haar probability; B is a measure-preserving affine bijection from the active phase of relative mass 1/3 onto the active ball with normalized conditional measure. Integrate the true recursion. Depth n depends on only finitely many digits, so one can choose an arbitrarily large positive even root realizing at least the mean (also large enough to avoid 1 in n blocks). Hence no uniform-over-arbitrary-roots upper exponent below 4/3 is possible even without a finite-state restriction. This is not a lower bound at fixed root 1.

The new elementary rate is genuinely proved without the weighted block input. It does not improve the prior analytical fixed-root upper bound, and neither proves its sharpness at root 1 nor addresses all masks or Collatz convergence. The remaining problem is to exploit the fixed arithmetic address rather than a worst-case or Haar-averaged root.

Three source lenses: [separate Lucas/Mersenne return rails](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [clopen address language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352).
