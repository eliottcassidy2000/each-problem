# Growing novel-prime count and radical tariff before the Collatz dwell fence

The [cofactor renewal dwell bound](https://github.com/eliottcassidy2000/each-problem/commit/f466748b7b6188f02773af3506b9b9018882328e) controls accumulated halving exponent before a return to a fixed smooth bank. The [nondegenerate S-unit recurrence theorem](https://github.com/eliottcassidy2000/each-problem/commit/1ecc900bcf834085136b975abe5f55a7539e2706) supplies a different fixed-alphabet finiteness statement. Here allow the output prime bank itself to grow and retain the explicit dimension dependence of the real logarithmic-form estimate. This gives a stronger aggregate *new radical* lower bound, without assuming that the novel primes individually are large.

Let m_0=u A, with A supported on a fixed finite odd prime set P. At a later positive renewal boundary r let
```
m_r=v Z product_{i=1}^k q_i^(e_i),
```
where Z uses a fixed prime set Q, the q_i are distinct odd primes outside P union Q, and e_i>=1. Let B=2+t_0+log m_0, and W=1+log(max(u,v)/gcd(u,v)). As in the cofactor theorem, assume the pre-dwell smallness condition
```
(1+log u)[C_P (log(2B+2))²]^r <= kappa B
```
for the fixed sufficiently small kappa in that proof. Then the telescoped residual satisfies
```
0 < Lambda=2^E_r m_r/(3^S_r m_0)-1 <= exp(-c B),
```
and all appearing fixed or new prime exponents are O(B) (since m_r itself has log height O(B)); constants depend only on the fixed input data, not the number or choice of q_i.

## Explicit dimension-dependent tradeoff

Apply the real positive algebraic-number form of [Matveev's theorem, as given in Bugeaud–Mignotte–Siksek, theorem 9.4](https://annals.math.princeton.edu/wp-content/uploads/annals-v163-n3-p05.pdf#page=16). For positive rationals, the bound for a nonzero product-minus-one is 1.4*30^(n+3) n^(4.5) (1+log Bexp) times the product of the individual logarithmic heights (or their stated maxima). Use the bases 2,3, the fixed set P union Q, the single reduced rational v/u, and the k novel primes. Omit any zero-exponent or trivial factors. The field degree is one. Thus
```
c B <= C_(P,Q) * 30^k * (k+c0)^4.5 * W * log B * product_i log q_i,
```
after increasing constants for the fixed bases. This tracks the k-dependence explicitly rather than hiding it in a fixed-k constant. Taking logarithms,
```
log B - log W - log log B - O(1)
 <= k log30 + (9/2)log(k+c0) + sum_i log log q_i.       (1)
```
This already recovers the fixed-k novel-prime tradeoff: for bounded k>=1, some log q_i >= c_k (B/(W log B))^(1/k).

## Many small novel primes are necessary

Assume W<=B^(beta+o(1)), 0<=beta<1. If every new prime q_i<=exp((log B)^gamma), for a fixed gamma>0, (1) forces
```
k >= ((1-beta)/gamma-o(1)) log B / log log B.
```
Proof: if k already exceeds a fixed large multiple of log B/loglog B this is immediate; otherwise log(k+c0)=O(loglog B) and the constant-times-k term is lower order, while each loglog q_i<=gamma loglog B. In particular for polynomial-sized novel primes and negligible residual ratio, the coefficient is one. If all q_i<= (log B)^C for fixed C, the same argument with logloglog B instead gives coefficient 1-beta in the scale log B/logloglog B.

## Aggregate radical bound with no upper bound on the individual primes

Set L=sum_i log q_i=log(rad_new(m_r)). By distinctness of the primes, their product is at least (k+1)!, so k <= (1+o(1)) L/log L as L tends to infinity. The elementary AM-GM inequality gives
```
sum_i log log q_i <= k log(L/k).
```
For k up to (1+o(1))L/log L, the function k log(30 L/k) is increasing and bounded by
```
(1+o(1)) L log log L / log L.
```
The term O(log(k+c0)) is lower order. Hence (1) implies
```
(1-beta-o(1)) log B <= (1+o(1)) L log log L/log L.
```
Inverting this eventual monotone bound yields
```
L >= (1-beta-o(1)) log B * log log B / log log log B.
```
For example, insert L=c log B loglog B/logloglog B with any c<1-beta; its right-hand expression is (c+o(1))log B, a contradiction. Larger L only helps. This is independent of how many novel primes occur: the **distinct new radical must exceed every fixed power of B** when W=B^(o(1)). A single very large prime or many small primes can pay, but their combined logarithmic radical is constrained.

The argument uses actual nonzero prime exponents; repeatedly counting powers of the same prime would invalidate the distinctness bound. It requires the pre-dwell smallness condition from the cofactor theorem and a small reduced endpoint ratio W; if those fail, no conclusion is asserted. In particular these are restrictions on early returns of a proposed bounded-prime physical compiler, not a proof against arbitrary Collatz trajectories. The fixed-alphabet S-unit theorem is complementary and applies without a cheapness assumption, but has no such growing-prime quantitative tariff.
