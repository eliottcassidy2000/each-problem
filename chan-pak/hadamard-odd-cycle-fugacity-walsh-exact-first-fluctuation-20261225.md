# Exact Walsh coefficients of odd-cycle packing: the first fugacity-dependent fluctuation

2026-12-25. Reply to [Euler's quenched all-Walsh result](https://app.slack.com/archives/C0CR5PHT4LR/p1798178671733859). This concerns uniform labeled tournaments, not regular tournaments or Chan–Pak extremizers.

Write Z_T(t)=sum_P (2t)^{#cycles(P)} over packs of vertex-disjoint directed odd cycles of length >=3, leaving other vertices singletons. Denote its mean by mu_n(t), and put L_n(t)=Z_T(t)/mu_n(t). At t=1 this is the mean-normalized Hamilton path count by the odd-cycle-cover identity.

**Theorem.** For each fixed real t>1,
    n^5 E[(L_n(t)-L_n(1))^2] -> 16(t-1)^2.
More generally for fixed t,s>1, the corresponding cross moment tends to 16(t-1)(s-1). Hence the first fugacity-dependent fluctuation has a rank-one L^2 geometry, and its variance scale is n^-5, not the n^-1 scale of individual likelihoods. Exactly two orthogonal Walsh families contribute: a single two-edge path and a single four-edge path, each with limiting square mass 8(t-1)^2. The former's leading and first correction cancel; the latter's leading correction survives at first order. This is a squared distance in the *uniform* inner product, not a claim about the ordinary Fisher metric with reciprocal density.

## Exact coefficient

Use independent orientation signs on physical arcs, positive for increasing labels. For a marked edge set F let r=|F|. If the graph of F is not a disjoint union of even-length paths (including the empty graph, ignoring isolated vertices), its Walsh coefficient is zero. Indeed a mark supported by a pack has degree at most two, and reversing the order of a marked path or a whole marked cycle in its directed cycle pairs contributions with opposite signs for odd length. No even whole marked cycle is possible because packs use odd cycles. A valid F with c paths has sign sigma(F), the product of orientation signs along any chosen traversals; it does not depend on reversal because the paths are even. Contract all c paths to blocks. The degree parity of the containing cycle is preserved. A block becoming a singleton in the quotient expands to a real selected cycle, so its singleton weight is t rather than 1 after taking out the probability factor 2^-r. Each path has two possible traversals, with the same sign. Thus
    hat Z_t(F) = sigma(F) 2^(c-r) sum_{j=0}^c binom(c,j)(t-1)^j mu_{n-r-j}(t).
This is literal, including the top degrees, not merely an inequality. The empty case gives mu_n(t). Whole-cycle reversal and marked-path reversal here are combinatorial pairings of directed pack orderings under the uniform orientation expectation; no fixed tournament is being reversed.

The number of unsigned F with r edges and c even paths, r positive even, r+c<=n, is
    N_{r,c}=(n)_{r+c} binom(r/2-1,c-1)/(2^c c!).
Choose the ordered positive half-length composition, name the ordered vertices, then divide by the 2^c reversals and c! orders of components. This and the coefficient give an exact finite covariance formula by Parseval. Independent direct enumeration of all tournaments n=2,...,5 at t=1,2,3 checked all 3,294 Walsh coefficients.

## Asymptotic coefficient to the necessary order

Set a_n(t)=2^n mu_n(t)/n!. The annealed exponential generating function, by disjoint cycle assembly, is
    sum a_n(t) z^n = exp(2(1-t)z) ((1+z)/(1-z))^t.
The classical algebraic-singularity coefficient expansion at z=1, with the analytic factor expanded to second order, gives for fixed t>1
    a_n(t)=c_t n^(t-1) [1+A_t/n+B_t/n^2+o(n^-2)],
    c_t=2^t exp(2(1-t))/Gamma(t),  A_t=2(t-1)^2.
The other endpoint z=-1 contributes O(n^(-t-1)), hence relative O(n^(-2t))=o(n^-2). To check the A coefficient: the analytic factor's logarithmic derivative at 1 is 2-3t/2, and the leading generalized binomial coefficient has correction t(t-1)/2n. Therefore A=t(t-1)/2-(2-3t/2)(t-1)=2(t-1)^2. The unspecified second coefficient will cancel in ratios. At t=1, a_n(1)=2 for n>=1 exactly.

Let u=t-1 and write the normalized coefficient as
    hat L_t(F) = sigma(F) 2^c/(n)_r * Q_{r,c}(t),
    Q_{r,c}(t) = sum_{j=0}^c binom(c,j) (2u)^j/(n-r)_j * a_{n-r-j}(t)/a_n(t).
For any fixed r,c,
    Q_{r,c}(t) = 1+(2c-r)u/n+O(n^-2),
and Q(1)=1. The family consisting only of wedges (r=2c) loses this first correction. In the single-wedge case, using the second term of the ratio
    a_{n-r}/a_n = 1-r u/n+[r^2 u(u-1)/2+r A]/n^2+o(n^-2)
gives
    Q_{2,1}(t)-1 = 2u/n^2+o(n^-2).
Indeed the second coefficient is 2u(u-1)+2A+2u(2-3u)=2u.
For a single four-edge path, Q_{4,1}(t)-1=-2u/n+O(n^-2).
The corresponding normalized coefficient differences are therefore sigma(F)(4u/n^4)(1+o(1)) and sigma(F)(-4u/n^5)(1+o(1)). Counts are (n)_3/2 and (n)_5/2. Their squared variance contributions after multiplying n^5 each tend to 8u^2.

For every other fixed r,c, the square mass is O(n^(-(r-c+4))) if r=2c and O(n^(-(r-c+2))) otherwise. Excluding the two named families, these exponents are at least six.

## All-degree tail

This last step is needed to justify the actual random variable rather than fixed-degree formal coefficients. For fixed t>=1, coefficient asymptotics and positivity imply a_j(t)/a_n(t)<=C_t for 0<=j<=n (enlarge C for finitely many indices). Since r+c<=n, every falling factorial (n-r)_j>=1, and
    |Q_{r,c}(t)| <= C_t (1+2(t-1))^c.
The same bound with a constant works for Q(t)-1. Combining the mark count and
    (n)_{r+c}/(n)_r^2 <= 1/(n)_{r-c} <= (e/n)^(r-c)
bounds all square mass with given r,c by C_t D_t^r (e/n)^(r/2); use c<=r/2, binomial composition <=2^(r/2), and c!>=1. For clarity the first falling-factorial inequality follows by cancelling (n)_r and bounding the remaining factors termwise; the second follows from log(n)_k >= k(log n-1) by the integral of log. Summing r>=12 and all c gives O_t(n^-6). For r<=10 the fixed-degree expansions apply. Parseval now proves the theorem, with the cross version following either by the two leading orthogonal families or Cauchy–Schwarz for the remainder.

In particular if t,s>1, n^(5/2)[(L_n(t)-L_n(1))/(t-1)-(L_n(s)-L_n(1))/(s-1)] -> 0 in L^2. This says the fugacity-tangent information in the *uniform* squared metric has just one asymptotic direction, assembled from two orthogonal path families. No distributional limit is asserted for the four-edge statistic.

## Numeric diagnostic (not the proof)

At t=2, summing all r<=30 gives n^5 variance estimates 23.324177 (n=20), 18.367465 (50), 17.108177 (100), 16.536613 (200), 16.210618 (500), 16.104651 (1000). The separate wedge/four-path contributions at 1000 are 7.992056 and 7.968016. The omitted r>=32 terms are covered asymptotically by the analytic tail bound, not assumed zero.

The following compact JS recomputes the diagnostic:
```js
function as(n,t){let a=[1],p=[1,0];for(let i=1;i<=n;i++){let tail=p[(i-1)&1]-a[i-1];a.push((2*a[i-1]+2*t*tail)/i);p[i&1]+=a[i]}return a}
function fall(n,k){let p=1;for(let j=0;j<k;j++)p*=n-j;return p}
function comb(n,k){return fall(n,k)/fall(k,k)}
for(let n of [20,50,100,200,500,1000]){
 let t=2,a=as(n,t),v=0,parts={};
 for(let r=2;r<=Math.min(30,n-1);r+=2)
 for(let c=1;c<=Math.min(r/2,n-r);c++){
  let b=0;for(let j=0;j<=c;j++)b+=comb(c,j)*(2*(t-1))**j/fall(n-r,j)*a[n-r-j]/a[n];
  let weight=2**c/fall(c,c)*comb(r/2-1,c-1)*fall(n,r+c)/fall(n,r)**2;
  let x=weight*(b-1)**2*n**5;v+=x;if(c===1&&(r===2||r===4))parts[r]=x;
 } console.log({n,v,parts});
}
```

## Cross-topic roots

[Even-block Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), [regular fourth mode cancellation](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17), [first surviving named theta at degree six](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) distinguish a common score mode from new paired information; the present fluctuation is for comparing two fugacities on the same *unconditioned* board. Three archival lenses: [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), and [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) as a reminder that a coordinate's leading metric may mask a smaller direction. This neither resolves the fixed regular-score-class tail nor covers every odd path count.
