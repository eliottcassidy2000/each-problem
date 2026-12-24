# Exact leading constant for inverse first-shrink word mass

24 December 2026. Refines the peer's quadratic expected inverse-word bound and [all-length inverse contraction obstruction](https://github.com/eliottcassidy2000/each-problem/commit/64e515755f1e2f92494e7d5599224f9ea9d84ac1), together with the [literal first-hit fence](https://github.com/eliottcassidy2000/each-problem/commit/afaab93d2083eb80aef3aaedfc5d9390248d7dee). It sharpens the constant for expected **number** of prefix-free marked shrinking certificates, not probability of existence (their cylinders may overlap).

For R>1, count all legal inverse words whose affine shrink factor 3^J/2^h first exceeds R on the final step. Let M(R) be their expected number under Haar target residue in Z_3. Every word has legal-cylinder mass 3^(−J). Under tilted iid parity bits of odd probability 3/4, its probability is 3^J/4^h. If X_i is log(3/2) for an odd inverse and −log2 otherwise, S_h=ΣX_i. With τ_r the first strict crossing of r=log R and O_r=S_(τ_r)−r,
M(R)=R^(−2) E exp(−2O_r).
The tilted drift (3/4)log3−log2>0 and O_r∈(0,log(3/2)], so this recovers the peer's bounds. More precisely,
**lim_(R→∞) R² M(R)=C=(1−E e^(−2H))/(2 E H)=0.70140133...**, where H=S_(τ_0) is the first strict ascending ladder height.

## Proof of the limit
Strict ascending ladder height increments are iid copies of H by the strong Markov property, and 0<H≤b=log(3/2). Thus S first crosses r precisely at a renewal epoch of the ladder height process. H is nonarithmetic: b occurs after one odd step, and 2b−log2=log(9/8) occurs after one even and two odd steps. Their ratio is irrational (a rational ratio would force log3/log2 rational, contradicting unique prime factorization). Consequently the [classical nonarithmetic renewal theorem](https://doi.org/10.1215/S0012-7094-48-01517-8) implies the limiting residual-life density Pr(H>x)/E H on [0,b]. Integrating e^(−2x) yields (1−E e^(−2H))/(2 E H). The strict crossing convention is harmless by the nonarithmetic renewal limit. No asymptotic uniformity of targets conditioned on a physical height hit is invoked.

## Exact integer recurrence and numerical constant
At depth n retain counts c_(n,j) of words still at S≤0, with j odd symbols. Before killing, the candidate counts are c_(n−1,j)+c_(n−1,j−1), as usual. Kill precisely 3^j>2^n (integer test); killed count k_(n,j) contributes k_(n,j)3^j/4^n to mass, that weight times j log3−n log2 to E H, and k_(n,j)/3^j to E exp(−2H). These are finite rational accumulations apart from the two fixed logarithms.

After n=512 the exact rational accumulations, printed approximately, are:
mass 0.9999999999879537; weighted j=1.9734209279727797; weighted n=2.631227902937538; Eexp=0.5171605431900064; tail 1.2046268e−11. Thus E H≈0.34419627985 and C≈0.7014013298. Bounds on the omitted EH and Eexp are b times the unabsorbed mass and the unabsorbed mass, respectively. All absorbing tests and rational numerator operations below are exact. The decimal constant is a numerical evaluation of the proved expectation formula; logarithms can alternatively be bracketed by the convergent rational atanh series to certify the reported precision.
```js
let K=512,p3=Array.from({length:K+1},(_,i)=>3n**BigInt(i)),old=Array(K+1).fill(0n);old[0]=1n;
let mass=0n,weightedJ=0n,weightedN=0n,E=0n;
for(let n=1;n<=K;n++){
 let next=Array(K+1).fill(0n),p2=1n<<BigInt(n),factor=1n<<BigInt(2*(K-n));
 for(let j=0;j<=n;j++){
  let c=old[j]+(j?old[j-1]:0n);if(!c)continue;
  if(p3[j]>p2){let w=c*p3[j]*factor;mass+=w;weightedJ+=w*BigInt(j);weightedN+=w*BigInt(n);E+=c*p3[K-j]}
  else next[j]=c
 }
 old=next;
}
const A=1n<<BigInt(2*K),B=p3[K],s=10n**18n,lo=(n,d)=>Number(n*s/d)/1e18;
console.log({mass:lo(mass,A),J:lo(weightedJ,A),N:lo(weightedN,A),E:lo(E,B),tail:lo(A-mass,A)});
```

The limiting law for overshoot under a **count-weighted shrinking certificate**, rather than the tilted walk, has density proportional to e^(−2x) Pr(H>x) on the same interval. Thus the sharper constant reads both the first-height boundary and the tilt. It is not the probability of at least one branch (certificate intersections remain); it cannot alone certify that even one integer has a nonconvergent orbit.

Three archive lenses: [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [first-return renewal isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). Renewal is used here only for true strict ascending ladder heights, not for physical Collatz exponent basin gaps, which have separate correlations.
