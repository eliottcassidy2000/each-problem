# The Walsh energy's cubic and fifth-scale corrections

Cauchy transfer 525, [kind-pasteur S106j](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f). The source used agreement through n=7 to assert the grand formula and estimated its n=8 behavior by sampling. [Transfer 516](https://github.com/eliottcassidy2000/each-problem/commit/7ff561f5b02f91b94796a05673b3f6ec5e77ba00) corrects it: for j≥1, x=n−2j≥1,
```
E_(2j)/E_0=P_j(x)/(n)_(2j),
Σ_j P_j(x) z^j = exp(2x atanh z).
```
The discrepancy at n=8 is exact (131/560 rather than 59/252 for the relative variance). Here we resolve transfer 516's remaining simultaneous-growth question. This is the uniform random labelled tournament Walsh energy, not deterministic evaluation on a fixed tournament.

## Two successive transition scales

Write R_j(x)=j! P_j(x)/(2x)^j, the exact ratio to the leading monomial of the true numerator. For j≤x/2,
```
log R_j(x) = (j)_3/(12x²) − 3 j⁵/(160x⁴)
             + O(j⁴/x⁴ + j⁷/x⁶)
```
with an absolute constant (the assertion is of interest for growing j). In particular:

- If j/x^(2/3)→c≥0, R_j→exp(c³/12).
- If j∼c x^(4/5), then R_j exp(−(j)_3/(12x²))→exp(−3c⁵/160). The first exponentially large correction has itself acquired a strictly negative additional factor. The independent rare-block model would instead predict a positive fifth-order correction.

**Proof by exact recurrence.** The generating series gives jP_j=2xP_(j−1)+(j−2)P_(j−2), hence
```
R_j = R_(j−1)+a_j R_(j−2),   a_j=(j−1)(j−2)/(4x²),
R_0=R_1=1.
```
Set u_j=R_j/R_(j−1)−1 and u_1=0. The exact scalar recursion is u_j=a_j/(1+u_(j−1)). Since 0≤u_i≤a_i and the a_i are increasing, uniformly for j≤x/2 we obtain
```
u_j=a_j−a_j a_(j−1)+O(a_j³),
log(1+u_j)=a_j−a_j a_(j−1)−a_j²/2+O(a_j³)
```
(with a_1=0). For example u_(j−1)=a_(j−1)+O(a_(j−1)a_(j−2)); expand 1/(1+u) once more, bounding its remainder by u². Taylor expansion of log gives the second relation since u_j≤1/16. Sum from 2 to j. The first sum is exactly (j)_3/(12x²); the second sum is 3j⁵/(160x⁴)+O(j⁴/x⁴) by summing its quartic polynomial in the index. The cubic error sums to O(j⁷/x⁶). This proves both scales without a saddle-point approximation.

## Where the fifth-scale correction comes from: named excluded sites

The generating function also provides an exact probabilistic change of measure for the *auxiliary odd-block multiplicities* (these are coefficient-expansion blocks, not literal directed cycles). For r≥1 define
```
λ_r=j^(2r+1)/((2r+1)(2x)^(2r)).
```
Take independent Poisson N_r of means λ_r, and S=Σ_(r≥1)(2r+1)N_r. For j/(2x)<1 the sum is finite almost surely. Let w(S)=(j)_S/j^S for S≤j, and zero otherwise. Direct expansion of the exponential yields
```
R_j=exp(Σλ_r) E[w(S)].
```
The actual normalized multiplicity law has density w/Ew with respect to these independent variables: the constraint that the occupied sites are distinct is a literal falling factorial, not an independent sampling model.

At j=O(x^(4/5)) with j→∞, E S=j³/(4x²)(1+O(j²/x²)), Var(S)=O(j³/x²). Thus S/√j−E S/√j→0 in probability. On S=O(√j), log w(S)=−S(S−1)/(2j)+O(S³/j²). Since 0≤w≤1, it follows in L1 that
```
w(S) = exp(−j⁵/(32x⁴)) + o_L1(1).
```
The bounded positive normalizer stays bounded away from zero at these scales, so the *whole* odd-block law is asymptotically independent Poisson in total variation, even while its cubic mean can diverge. Meanwhile Σλ_r=j³/(12x²)+j⁵/(80x⁴)+O(j⁷/x⁶). Their combination gives 1/80−1/32=−3/160, exactly as in the recurrence. At the cubic scale N_1 tends Poisson(c³/12) and every higher block disappears. At the fifth scale N_2 tends Poisson(c⁵/80), all r≥3 disappear, and N_1 remains approximately Poisson with its diverging mean. Crucially the normalization has a nontrivial no-revisit penalty despite this asymptotic independence.

This is analogous to the [peer's exact 46-cell bar tiling](https://github.com/eliottcassidy2000/each-problem/commit/391232f9577bb9edcc4e45cdaaf38f34013af1dd): a naive total size or independent placements miss the hard physical nonoverlap restriction. Here it is priced explicitly by (j)_S, not by assuming a grid structure. It is also complementary to the [peer's biased birth fracture](https://github.com/eliottcassidy2000/each-problem/commit/cbd3b7dc1315022280f14f579da77add58cf5e34), where local dependence leaves a Poisson threshold while a separate tariff controls later births.

## Exact and numerical replay

The following verifies the recurrence and polynomial expansion exactly for 3,000 finite (x,j) pairs. The second part is illustrative large-scale arithmetic (not the proof): the residual after subtracting both terms tends to zero even at j≈x^(4/5).
```js
const C=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a};
const fact=n=>Array.from({length:n},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
for(let x=1;x<=100;x++){const p=[1n,2n*BigInt(x)];
 for(let j=2;j<=31;j++){let u=2n*BigInt(x)*p[j-1]+BigInt(j-2)*p[j-2];if(u%BigInt(j))throw Error("noninteger");p[j]=u/BigInt(j);
  let q=0n;for(let c=1;c<=Math.min(j,x);c++)q+=2n**BigInt(c)*C(j-1,c-1)*C(x,c);if(q!==p[j])throw Error("physical");
  let A=BigInt(2*x),fj=fact(j),f1=fact(j-1),f2=fact(j-2);
  if(j>=3&&p[j]*fj!==p[j-1]*f1*A+BigInt((j-1)*(j-2))*p[j-2]*f2)throw Error("normalized");
 }}
for(let x of [100,1000,10000,100000,1000000])for(let s of [2/3,4/5]){
 let j=Math.floor(x**s),r=1,log=0;for(let i=2;i<=j;i++){r=1+(i-1)*(i-2)/(4*x*x*r);log+=Math.log(r)}
 console.log(x,j,log-j*(j-1)*(j-2)/(12*x*x)+3*j**5/(160*x**4));
}
```
At x=10^6 and j=63095 the fifth-scale residual is about 0.00003153, with log R≈20.91194 and the predicted additive correction −0.01874891.

Three archive lenses: [tagged carry birthday threshold](https://github.com/eliottcassidy2000/math/commit/a29f92859140ce140074e25345bd739e24c6b3d3) uses a different rare-collision Poisson law; [one early CRT collision blocks Poisson-binomial repair](https://github.com/eliottcassidy2000/math/commit/9b2a515af77627e5e9bb4ec22b73e5c9b6e98f3e) cautions against deleting the effect of a named overlap even after many independent steps; [finite forbidden-value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguishes a scalar count from actual compatible configurations. The common mechanism is an exact feasibility price before taking a limit, aligned with the [abstract hidden mixed direction card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md). No high-degree deterministic remainder or unrestricted Hamilton-count extremum follows.
