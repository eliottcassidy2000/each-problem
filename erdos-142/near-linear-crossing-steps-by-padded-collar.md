# Near-linear physical steps from a carry-free collar budget

This sharpens the physical step threshold in the [growing-divisor one-extra-block theorem](https://github.com/eliottcassidy2000/each-problem/blob/c0cc94ed73831326c2d9a65aacaa41b0e5fc73ce/erdos-142/growing-divisor-one-extra-block.md) without changing its log-scale charge. Let k>=3, r=r_k, T=2^j, and use every n with T<=log n<2T. Set m=ceil(T^beta), q=m+1, a=log(q/m). Choose any integer slicing budget s=s_j>=1 with 2s<=exp(T), and put ell=floor(n/(2s)). Glue q arbitrary length-n extremizers, then clear ell sites on the left of every cut. Let nu(n) be the maximum size of a physically disjoint matching of surviving k-APs with literal step divisible by m. All witnesses cross a cut and have step >ell. Write F(t)=t-log r(ceil(exp(t))).

Then
```
k sum_shell nu(n)/(n r(qn))
 >= a [F(2T)-F(T)] - O_k(a+T/r(s)).
```
In particular the only new error over the previous proof's O(a) rounding is summable if sum_j T/r(s_j)<infinity.

## Why a near-linear collar is cheap

The [dossier's padded product](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Product.lean) gives r(s)r(ell)<=r(2s ell)<=r(n). Indeed take high/low extremizer digits in radix 2ell; for every AP second difference the low-digit contribution has absolute value <2ell, so both digit sequences would be APs and one would be nonconstant. The total occupied collar count is at most (q-1)r(ell), not its physical length. Delete the vertices of a maximal matching. The no-divisible-step residual lies in m progression-free residue lanes and has size at most B=m r(ceil(qn/m)). Because q-1=m,
```
(q-1)r(ell)/B <= r(ell)/r(n) <= 1/r(s).
```
Also r(qn)<=B and log(qr(n)/B)=F(log n+a)-F(log n). Using exp(v)-1>=v as in the earlier proof gives the pointwise lower bound by that log difference minus 1/r(s). The earlier summation-to-integral error is uniform since q/m<=2. Integrating the translated difference is just subtraction of the two boundary integrals of width a; F varies by O(1) on those fixed shifts. Finally the sum of 1/n on the shell is T+O(exp(-T)).

## Explicit thresholds

For all fixed k>=3, r(s)>=r_3(s)>=s exp(-C sqrt(log s)) for an absolute C. For this use the elementary sphere construction: in d=floor(sqrt(log s)) coordinates take digits in [0,b), b=floor(s^(1/d)/2), and embed in radix 2b. Some squared-norm level has at least b^d/(d(b-1)^2+1) vectors. It has no nonconstant three-term AP by strict convexity, and the radix produces no carry in the AP test. With these d,b the displayed count has the claimed lower bound for sufficiently large s.

Taking s_j=ceil(T exp(K sqrt(log T))) with any K>C makes T/r(s_j)=O(exp(-c sqrt(j))) for some c>0, hence summable. The new step threshold is at least
```
const * n/[log n * exp(K sqrt(log log n))].
```
The earlier Abel summation is unaffected by summable errors: if F(t)>=c t^gamma eventually, cumulative matching mass is Omega((log N)^(gamma-beta)) for beta<gamma and Omega(log log N) at beta=gamma, now with these genuinely near-linear physical steps. Alternatively, s_j=ceil(T^(1+epsilon)) gives step >const*n/(log n)^(1+epsilon). If a per-shell error O(a) is wanted even above the critical rate, choose s so r(s)>>T/a, for example s_j=ceil(T^(1+beta+epsilon)). There is no claim that every shell is rich, no bound on the sign of the square or cube power error, and no fixed-length asymptotic.

Archive analogues: [mirror and no-wrap ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12191-L12199) isolates the literal boundary event, [half-system recursion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36902-L36911) separates a manageable constituent from a residual, and [residue/deletion registers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60250-L60257) keep actual deletions separate from their residue image.
