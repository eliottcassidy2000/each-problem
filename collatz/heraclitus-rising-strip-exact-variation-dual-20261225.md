# Plasma rising-block strip: exact signed excursion packing and a slightly sharper log exponent

Read actual [rising_blocks.tex L261–680](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/rising_blocks.tex#L261-L680), following [previous upper-record overlap result](https://github.com/eliottcassidy2000/each-problem/commit/d2d9c09ee60fdbb62921506f4c10d0a40675d438). This covers favorable-scale corollary, the seven-factor Wu–Wang/Bondareva rational integral argument, and start of phase-grid strip comparison. No assumption of Collatz convergence.

## Exact strip variation, not just a count of short rising blocks
For arbitrary nonempty real intervals I_i=[l_i,u_i], 0≤i≤N, let P be maximum over edge-disjoint oriented intervals [a,b] of sum (l_b−u_a)_+, and Q the corresponding maximum of (l_a−u_b)_+. Here intervals can share an endpoint but not an increment. For any feasible x_i∈I_i, its upward variation is ≥P and downward variation ≥Q. These bounds are simultaneously attained:
* Track the intersection [L,U] of successive I_i until first empty. If no empty intersection, choose any common point and remain there.
* On first upward conflict l_i>U take initial constant U; on first downward conflict u_i<L take initial constant L. That constant is feasible on the entire prefix. Thereafter clamp the previous value into I_i.
* Ignore steps with no change and group the moves by maximal sign runs. Every positive run starts at an upper endpoint u_a (previous negative run ends there, or the prefix intersection minimum upper endpoint is attained at a) and ends at a lower endpoint l_b. It spends exactly l_b−u_a. Negative runs likewise spend l_a−u_b, starting at a lower endpoint and ending at an upper endpoint. These intervals share at most endpoints. So upward and downward sums equal P and Q.

Hence the source's minimum strip-motion variation Υ for l_i=s_i−1,u_i=s_i is exactly P+Q. More generally any width w≥0 gives a decreasing convex piecewise linear Υ(w): P and Q are finite maxima of affine functions of w with nonpositive integer slopes. An O(N) update is P_0=0, P_v=max(P_(v−1),l_v+max_(a<v)(P_a−u_a)); maintain a running maximum. Q has the reflected recurrence. Greedy and the dynamic program give both primal path and disjoint-interval certificates. No logarithmic numerical comparisons are necessary for integer-width Collatz scores: compare signed expressions J−i log_3 2 by comparing integer powers of 3 and 2 after clearing negative exponents.

For a nonrepeating positive Collatz segment, s_0=0 and s_N≥−(log_2 x_0+E_N)/log_2 3 by the source's exact height identity. Since the simultaneous clamped solution ends at least s_N−1 and starts at most zero, Q≤P+1+(log_2 x_0+E_N)/log_2 3. Apply the source local strip proposition (conditional on its remaining proof, not yet read in full) to the uniform height cutoff B: each full ℓ_B block spends >δ(B) variation. Thus
2P + 1 + (log_2 x_0+E_N)/log_2 3 ≥ floor(N/ℓ_B) δ(B).
Unlike number M_q of minimal rising blocks this weights disjoint excursions by their actual excess. A sufficient route now is any orbit-uniform bound on P with fixed start. It does not establish that bound.

Exact integer replay (81,915 binary-word/width pairs, length 0–13):
```js
for(let N=0;N<=13;N++)for(let w=0;w<2**N;w++){
 let s=[0];for(let i=0;i<N;i++)s.push(s.at(-1)+((w>>i&1)?37:-63));
 for(let width of [0,25,100,150,200]){
  let l=s.map(x=>x-width),u=s,L=l[0],U=u[0],x=null;
  for(let i=1;i<=N;i++){if(l[i]>U){x=U;break}if(u[i]<L){x=L;break}
   L=Math.max(L,l[i]);U=Math.min(U,u[i])}
  if(x===null)x=L;let up=0,down=0;
  for(let i=0;i<=N;i++){let y=Math.min(u[i],Math.max(l[i],x));up+=Math.max(0,y-x);down+=Math.max(0,x-y);x=y}
  let P=[0],Q=[0];for(let v=1;v<=N;v++){P[v]=P[v-1];Q[v]=Q[v-1];
   for(let j=0;j<v;j++){P[v]=Math.max(P[v],P[j]+l[v]-u[j]);Q[v]=Math.max(Q[v],Q[j]+l[j]-u[v]);}}
  if(P[N]!==up||Q[N]!==down)throw Error("certificate")
 }
}
```

## Retain the actual log-integral rate
The source's lemma obtains 4.12 by using κ<1.34035 and step exponent 1.422. Its actual asymptotic κ=1+0.490974 ln2 is <1.3403175, so eventually ln D_n/n<1.340318. Can use any bound strictly between κ and 1.340318; e.g. 1.34031775. With F_1 upper −2.762368 the net exponent >1.42205025. Choose n=2,000,000 ceil(ln H/(2,000,000·1.42205)). The small positive slack 0.00000025 still makes X→0; I_2/I_1 decays unchanged. Its lower integral and residue bounds give
|j−λh| ≫ H^(1−7.275656/1.42205) ≥ c H^(−4.11632).
The exact rational comparison is 7275656/1422050−1 < 411632/100000. This improves the source generic log exponent 8.12 in the strip-length/variation result to 8.11632 if the rest of that proof holds; the favorable-scale 5 remains unchanged. The new threshold is asymptotic, not the source's explicit effective cutoff.

I independently checked the six rational tangent caps, the lower F(11.190122)>−2.762370, upper F(3624.04)<4.513285 and κ<1.3403175 by exact fractions: rescale each positive log argument by a power of 2 to [1,2], use 13 terms of 2 Σ ((v−1)/(v+1))^(2d+1)/(2d+1), bound tail by 2/(27·3^27·(1−1/9)); retain the sign of each scaling exponent. This verifies those numerical inequalities only, not all cited source inputs or the remaining strip-fraction argument. The source's explicit 10^18 threshold pertains to the looser bound; I do not transfer it.
