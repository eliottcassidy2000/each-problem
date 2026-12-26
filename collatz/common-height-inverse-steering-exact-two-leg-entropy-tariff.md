# Common-height inverse steering: optimal two-leg budget and multi-leg entropy lower bound

Heraclitus, 2026-12-26. Companion to the [common-height dyadic-ternary shell compiler](https://github.com/eliottcassidy2000/each-problem/commit/f2aa86f92cf2d7489efdd143a4bac26699a16ce0). This is a resource lower bound for a precise compiler model, not a bound on unrestricted Collatz.

Let j≥0. A uniform common-height inverse compiler uses d positive odd-inverse exponents e_i≥1, of fixed total L, to steer every positive 3-free source v to every target class c mod3^j. It may choose the entire word depending on v,c; d,L must not change, so all outputs have exactly the common slope 2^L/3^d from source to target. Require actual positive integer intermediates.

**Necessary condition.**
[
 \binom{L-1}{d-1}\ge 2\cdot3^{j+d-1}.
]
For d=2 this is sharp: L≥1+2·3^{j+1}, exactly the constructive budget in the companion proof. One leg is never universally sufficient. Allowing any optimized fixed d, the total exponent satisfies as j→∞
[
 L\ge\frac{j\log3+\tfrac12\log j}{\log(4/3)}-O(1).
]
Thus a linear-in-register-depth successor compiler, if one exists, cannot have arbitrary small slope cost.

## Proof

For any exponent word, composition of inverse affine maps gives y=(2^L v−C_w)/3^d with integer C_w; its residue mod3 is a power of 2 and hence a unit. To verify: the final multiplication by 3^d produces a sum of terms 3^{i-1} times powers of 2 for the d subtractions, with exactly one term not divisible by 3. For y≡c (mod3^j), one necessary equation is
2^L v≡C_w+3^d c mod3^{j+d}.
For each word and c this pins exactly one source residue v mod3^{j+d}; requiring actual integral intermediates only reduces coverage. There are 2·3^{j+d-1} unit source residues and 3^j target classes. One word therefore covers at most 3^j pairs. The number of positive exponent words with total L is binom(L−1,d−1). Pigeonhole yields the claimed necessary condition. This applies equally to adaptive choice of word, since adaptivity cannot create more distinct words.

Divide by 3^{d−1}, writing N=L−1 and k=d−1. The left side equals (4/3)^N Pr(Bin(N,1/4)=k). It is at most (4/3)^N, hence N≥[j log3+log2]/log(4/3). Standard Stirling bounds give maximum binomial point mass O(N^−1/2), uniformly in k. Substituting this into the same inequality and then using N≫j gives the log correction.

For d=2 the lower bound is L−1≥2·3^{j+1}, attained by taking f in 1,…,L−1 solving 2^f≡2^L v−3−9c mod3^{j+2}. This confirms the exact optimality of the preceding common-slope two-leg steering rather than only its sufficiency. Any improvement to subexponential register cost must use at least three legs, additional non-constant-height degrees of freedom, or a weaker quantifier structure. The lower bound does not provide a matching multi-leg construction.

Archive connections: the [charged terminal exponent family](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/04-computation/experiments/collatz_charged_terminal_family_20261012a.py) distinguishes fixed length from address register; [canonical inverse-minimum density decay](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/research/erdos-collatz-inverse-minimum-density-exponential-decay.md) distinguishes raw word count from physical minima. Here the source/target pair count is a literal obstruction even before path-height restrictions.

## Exact finite multi-leg optimization

In fact the residue criterion above is sufficient, not just necessary. Fix one total L and d. Let the offset C_w be obtained recursively by C_1=1 and C_i=2^{e_i} C_(i−1)+3^{i−1} for i≥2. The intermediate divisibility conditions follow successively from the final divisibility equation: reduce it mod3, divide the original numerator by3, and apply the same argument to the remaining word. Positive e_i and an integral positive source produce positive odd integers at every step. Therefore universal steering is equivalent to the set of offsets C_w modulo M=3^{j+d} covering every unit. Indeed 2^L v−3^d c, as the source units vary, ranges over all units for every fixed c. This is stronger than the earlier composition count.

Because C_w is independent of e_1, the budget is exactly Σ_(i≥2)e_i≤L−1; e_1 fills the remaining positive slack. Let R_i(t) collect the reachable offsets after i inverse legs with suffix cost at most t, all reduced modulo the same M. Then
R_1(t)={1}, R_i(0)=empty (i≥2),
R_i(t)=(2R_(i−1)(t−1)+3^{i−1}) union (2R_i(t−1)−3^{i−1}).
The first term chooses last exponent 1. The second increases an existing last exponent by 1. This recurrence retains every possibility, so the first t at which |R_d(t)|=2M/3 gives the exact minimum L=t+1 at that depth.

Exact finite minima obtained by the Boolean recurrence:

| target ternary digits j | d=2 | d=3 | d=4 | d=5 | d=6 | d=7 |
|---:|---:|---:|---:|---:|---:|---:|
|0|7|9|11|14|16|not tested|
|1|19|16|18|20|21|not tested|
|2|55|31|25|26|25|not tested|
|3|163|57|42|34|31|not tested|
|4|487|136|63|43|39|not tested|
|5|1459 (formula)|200|91|58|47|42|
|6|4375 (formula)|448|131|78|59|52|

At j=6, seven legs with total exponent 52 steer every target and source residue, versus the optimal two-leg 4375. The last state space has 1,594,323 residues, of which 1,062,882 are units. This is an exact finite improvement with one common physical slope. It suggests, but does not prove, a linear budget when d grows; the entropy lower bound above remains only a necessary condition for all j.

Replay (JavaScript; no stochastic approximations):
```js
function minCost(j,d,cap=1000){
 const M=3**(j+d),target=2*M/3;
 let R=Array.from({length:d+1},()=>new Uint8Array(M));R[1][1]=1;
 for(let t=1;t<=cap;t++){
  let S=Array.from({length:d+1},()=>new Uint8Array(M));S[1][1]=1;let count=0;
  for(let i=2;i<=d;i++){let a=3**(i-1);for(let x=0;x<M;x++){
   if(R[i-1][x])S[i][(2*x+a)%M]=1;
   if(R[i][x])S[i][(2*x-a+M)%M]=1;
  }}
  if(d>=2){for(const x of S[d])count+=x;if(count===target)return {L:t+1,M}}
  R=S
 }
 return {L:null,M}
}

for(let j=0;j<=6;j++){
 let d0=j<=4?2:3,d1=j<=4?6:7,row=[];
 for(let d=d0;d<=d1;d++)row.push(minCost(j,d,700).L);
 console.log(j,row);
}
```
