# S92w — integral odd-partition interaction algebra, cut torsion and prime-only failure

**Proved formal and finite-exact results.** [Archived S92w](https://github.com/eliottcassidy2000/math/commit/d77f497d1015520d276e9c8ad0b255a64bb6d5d8) proposed a graded multiplier and prime Euler product for the tournament automorphism deficit. The genuine cycle-index interaction is not prime-factorwise multiplicative. The gcd factorization and Gaussian field are inherited from [THM-516 and THM-4845, summarized in the connected-diagram compiler](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/sequence_gf_20261110/burnside/README.md). We give the exact integral multiplication obstruction and the minimum mixed-divisor read budget.

## 1. The twisted algebra and its indecomposable torsion

Let lambda, mu be multisets of positive odd cycle lengths, including 1. Put

    e(lambda)=sum_i (l_i-1)/2 + sum_{i<j} gcd(l_i,l_j),
    C(lambda,mu)=sum_{l in lambda,m in mu} gcd(l,m).

Here e counts free unordered-edge orbits of a permutation of this type (all orbit lengths odd), so q^e counts fixed q-choice orientation assignments, at q=2 the tournament count. In the free Z-module on named multiset types, define

    X_lambda * X_mu = q^C(lambda,mu) X_(lambda union mu)

for integer q>=2. The identity is X_empty. Bilinearity of C in cycle multiplicities proves associativity:
C(lambda,mu)+C(lambda union mu,nu)=C(mu,nu)+C(lambda,mu union nu).
The multiplication is commutative. Its formal star-exponential on the one-cycle generators with weight q^((l-1)/2)/l is exactly the cycle-index coefficient q^e(lambda)/z_lambda, keeping every partition's indeterminate (z_lambda=prod_l l^m_l m_l!). Over Z[1/q] the diagonal change X_lambda -> q^(-e(lambda)) x^lambda identifies this algebra with the ordinary polynomial algebra in *all odd lengths*, not only primes. Over Z at q=2, positive-degree products vanish modulo 2, so the diagonal equivalence is not integral.

More precisely, write A_+ for span of nonempty multisets. The lambda component of A_+/A_+^2 is Z if lambda has one part; for at least two parts it is

    Z / q^kappa(lambda) Z,
    kappa(lambda) = min_{nonempty proper submultiset S}
                    sum_{i in S,j not in S} gcd(l_i,l_j).

Indeed all products in that component are exactly q^cut times its basis element; sums of such products generate the ideal (q^minimum-cut). This is a literal complete weighted graph minimum cut, not an analogy to the tournament's arc-flip graph. In particular for q=2 and lambda=(3,3,5,5) a split by lengths costs 4 while every single-cycle cut costs at least 5. The indecomposable torsion thus has order 16, not 32. A complete exact cut census for odd partitions through total size 15 gives no strict nonsingleton-cut advantage; the first is total size 16, witness above. The paired clusters hide the interaction retained by the integral multiplication.

## 2. Exact response observability, not a prime Euler product

Let a_l be the number of cycles of odd length l<=L and c_d=sum_{d|l}a_l. On adjoining one cycle of length b, the cross exponent is

    R_b=sum_l gcd(b,l)a_l=sum_{d|b} phi(d)c_d.

The gcd matrix on all odd lengths up to L factors as U diag(phi(d)) U^T with U_{b,d}=1[d|b]. U is integral lower unitriangular. These are unimodular operations: the integer response cokernel is the direct sum of Z/phi(d), with actual Smith factors obtained by prime-wise sorting. Exact full named response recovers the cycle vector by Möbius inversion. This statement uses the inherited gcd factorization but records its integral observer cost.

Knowing cycle count c_1 and every prime-power probe R_(p^a) is precisely knowing c_1 and each c_(p^a), by subtracting successive powers and dividing by phi(p^a). It does not recover composite-divisor incidences. Even the size n=sum_d phi(d)c_d only provides one further equation. Let C be the number of odd d<=L divisible by at least two distinct primes. With size, cycle count and all prime-power probes read, exactly max(0,C-1) additional scalar linear probes are necessary and sufficient to recover arbitrary nonnegative integral cycle multiplicities (total size unbounded). Sufficiency: read R_d in increasing divisor order for all but the largest omitted composite d, invert each proper-divisor term, then solve the single remaining dimension by size. Necessity: the divisor change of coordinates is invertible over Q and integral; with fewer probes there is a nonzero rational null direction; clear denominators and separate its integer signed cycle coefficients into positive and negative parts. They yield two nonnegative multisets of the same size with identical readings. This remains valid for arbitrary scalar linear responses, not just individual composite probes. It does not assert that each small fixed n requires that number.

## 3. Minimal concrete collisions and the false totient identification

At equal total size and equal cycle count, the first collision under *prime-only* readings is n=25:

    (1,3,21) versus (7,9,9).
    R_9 = 7 versus 19; e(lambda)=16 versus 22.

The first collision under *all prime-power* readings is n=48:

    (1,5,21,21) versus (3,3,7,35).
    R_21 = 44 versus 20; e(lambda)=48 versus 36.

The latter pair agrees at all prime powers, not merely below an arbitrary numerical cutoff (longer prime powers divide none of the parts). Its fixed-orientation counts therefore differ by 2^12. These are permutation cycle types, each with physical tournament realizations; they are not asserted to determine the full automorphism group.

At n=7, Burnside's actual deficit nT(n)-P(n) is 152. The four nontrivial types (3),(5),(3,3),(7), with fixed points filled, contribute 256/3,16,128/3,8 respectively. This follows from formula k*2^e/z_lambda with k=moved vertices. Thus D(7)/2=76, central binomial 70, excess 6; the pure seven-cycle contributes 8 to D, i.e. 4 to D/2, *not six*. In general the pure odd length l at n=l contributes 2^((l-1)/2), not phi(l). The numerical totient echo alone neither creates a Hecke layer nor explains prohibited Hamilton counts.

## 4. Reproducible exact finite bank

Generate all nondecreasing odd partitions through 48 with a recursive minimum part. For each size, store tuples (number of parts, counts divisible by each odd prime or prime power) and record the first repeated tuple. Enumerating 24,660 total partitions gives the first hits above. For the cut census, enumerate all proper submultisets (binary masks, fix the final occurrence outside to remove complementary duplicate cuts) through n=16 and compare to singleton minima. Both collision responses and cut weights are direct integer gcd sums; no floating computations.

Three fresh roots providing the mechanism: [primitive-subset connected-diagram compiler](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/sequence_gf_20261110/burnside/README.md) keeps additive pair interactions, [Burnside core kernel](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-516-burnside-core-kernel-phi-reframe.md) keeps divisor incidence, and [unit tail kernel](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-514-the-a000568-unit-tail-core-kernel-and-prime-tail-ladder.md) retains fixed-point padding. Gauss's [first nonmonic packing equality](https://github.com/eliottcassidy2000/each-problem/commit/c20e9e62b8451c25b8c0aab317124d06e696d85e) shows another literal interaction ledger: one must distinguish independent packet multiplication from a mixed-cycle correction. The present exact algebra is not a Hamilton-path spectrum proof or an automorphic L-function.
