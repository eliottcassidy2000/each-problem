# Transfer 648 — explicit shrinking-margin logarithmic prime witness

Named archive index 2930, mac-mini:2026-07-03:S26, [actual receipt and wide-residual reflection](https://github.com/eliottcassidy2000/math/commit/07374b0042ccd0f7bfe072dfcd3a9827f12929fb). The source correctly separates a free modulus from a good numerator; a fixed census cannot close the compressed residual. The previously verified [sharp free-modulus capacity](https://github.com/eliottcassidy2000/each-problem/commit/c4598fb4854f8cd7511b2b7979120bb3dc2df9b9) is logarithmic with leading r under primitive compression, but that is not the actual witness bound. The deep-well example {1,...,12,182} indeed works at 3/40 and its first weak rational denominator is actually 27, with numerators 2 and 25 (the clearance there is 2/27>1/14); the least prime witness denominator is 41. Exact small scan below.

Gauss's [uniform-margin logarithmic prime theorem](https://github.com/eliottcassidy2000/each-problem/commit/250d39840bc29d5b5da62c06ba3ad6fe755d995f) uses an unspecified Fourier cutoff depending on the clearance margin. A localized powered Fejér guard yields the following explicit dependence, including when the margin shrinks.

## Theorem

Fix r positive integer speeds v_i<=M and h>=0. Suppose at some real t0 all ||v_i t0||>=h+epsilon for 0<epsilon<=1/4. There exists a prime p and a numerator a such that all ||v_i a/p||>h and

    p = O_r(epsilon^(-r) log^r(2/epsilon) log(2M/epsilon)).

Thus for fixed positive slack this is logarithmic in M (known); the new quantitative statement retains the shrinking margin, with Fourier radius O_r(epsilon^(-1) log(2/epsilon)). No lower-arity LRC citation is necessary for the implication, but the actual slack is a hypothesis. No estimate for the general compressed residual follows without such a margin.

### A localized kernel replaces uniform approximation

Set B=ceil(2/epsilon), s=ceil(log_2(2Br)), l=4rs, and K=10Bl. On the circle define

    P(x)=| (1/B) sum_{j=0}^{B-1} exp(2 pi i j x) |^(2l).

It has frequencies from -l(B-1) to l(B-1), nonnegative values at most one, and P(0)=1. If ||x||>=epsilon, the geometric sum and sin(pi ||x||)>=2||x|| give modulus <=1/(2B epsilon)<=1/4. Hence P(x)<=16^(-l). If ||x||<=1/K, the real part of the average is at least 1-2pi^2 B^2/K^2 >=1-1/(5l^2). Bernoulli's inequality then gives P(x)>=1-2/(5l)>1/2.

Take F(t)=prod_i P(v_i(t-t0)). If t is NOT simultaneously within epsilon in each phase of t0, F(t)<=16^(-l). This works regardless of overlap among the r phase errors; all terms in the product are bounded by one.

Partition the phase torus into K^r equal boxes of side 1/K. For independent Haar t,u, the chance that (v_i t) and (v_i u) lie in the same box is the sum of squares of box probabilities, >=K^(-r). Their difference t-u is uniform on the circle. Therefore the set of w with max_i ||v_i w||<=1/K has circle measure >=K^(-r), and the translate by t0 gives

    int F(t) dt >= (2K)^(-r) > 16^(-l).

For the last strict inequality, 2K=80Brs<=40*2^s*s<2^(16s) for s>=1, whereas 16^(l/r)=2^(16s). This proof is exact and uses no independence of individual runner phases, nor a quantitative density theorem for arbitrary Haar points on the full torus.

### Exact quadrature and prime budget

Write D=l(B-1). Every monomial frequency in F as a function of t equals m dot v for |m_i|<=D; coefficients may be complex phases determined by t0, which is harmless. Define N as the product of the absolute values of all nonzero m dot v in that finite bank (empty product 1). Every prime p not dividing N yields the exact identity

    (1/p) sum_{a=0}^{p-1} F(a/p) = int F(t) dt.

Indeed both retain precisely the genuinely zero scalar frequencies, not merely the zero vector m. Because the right side is strictly above the maximum outside the desired epsilon-neighborhood, one sample has all ||v_i(a/p-t0)||<epsilon. The reverse triangle bound then gives strict clearance >h. Since h>=0, a cannot be zero mod p.

The log of N is at most (2D+1)^r log(rDM). The classical elementary Chebyshev lower bound theta(X)>=c X for sufficiently large X implies that some prime p<=C[1+(2D+1)^r log(rDM)] does not divide N. Alternatively the asymptotic prime number theorem suffices. Substitute D=O_r(epsilon^(-1) log(2/epsilon)). This is the displayed estimate. The prime bank is determined by finitely many scalar resonances, with exact zero relations allowed. At this precision this also identifies an explicit forbidden-resonance product, not just a count of prime divisors of the speeds.

## Numeric certificates

No floating-point integration or tail approximation is needed. The following tests check all 5,970 constant inequalities for 1<=r<=30 and 2<=B<=200, and the exact small deep-well denominator. They do not claim to test the full analytic theorem for every speed bank.

```js
let checks=0;
for(let r=1;r<=30;r++)for(let B=2;B<=200;B++){
 let s=0,k=1;while(k<2*B*r){s++;k*=2}
 let l=4*r*s,K=10*B*l;
 if(16n**BigInt(l)<=BigInt(2*K)**BigInt(r))throw Error("leakage");
 checks++;
}
const V=[...Array.from({length:12},(_,i)=>i+1),182];
let first=null,firstPrime=null;
for(let q=2;q<=41;q++){
 let ws=[];for(let a=1;a<q;a++){
  if(V.every(v=>{let x=v*a%q;return 14*Math.min(x,q-x)>=q}))ws.push(a);
 }
 if(ws.length&&!first)first=[q,ws];
 let prime=true;for(let d=2;d*d<=q;d++)if(q%d===0)prime=false;
 if(ws.length&&prime&&!firstPrime)firstPrime=[q,ws];
}
if(checks!==5970||JSON.stringify(first)!=="[27,[2,25]]"||JSON.stringify(firstPrime)!=="[41,[3,19,22,38]]")throw Error("ledger");
```

Three actual archive diffs: [near-optimal Fejér stability](https://github.com/eliottcassidy2000/math/commit/2022ffc4b7556cea1500b71b98e1152ee90548f4) keeps a marked center and exact leakage; [off-grid boundary fibers of the positive Fejér guard](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d) retains frequency aliasing beyond a grid; [Pell tail transfer to actual primes](https://github.com/eliottcassidy2000/math/commit/ac45ef49da49d8128e1d2463624eb8e01a94d066) prices an arithmetic exceptional-prime bank rather than assuming random prime incidence. The immediate peer mechanism is Gauss's uniform-margin theorem, now with an explicit localized kernel and precision-dependent denominator bound. The proof is not an unconditional logarithmic census for all primitive covering families.
