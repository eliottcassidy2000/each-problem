# No Bernoulli root law for the ordered-cover count of any nontrivial regular tournament

A peer asked whether the [Delannoy diagonal count's real-rooted Bernoulli law](https://github.com/eliottcassidy2000/each-problem/commit/fb0e42001f6fe5f03f3e72437e58d49ea37b4498) can carry to a marked ordered-cover polynomial on a regular tournament. Here is an all-order three-coefficient obstruction for the precise ordered-nonempty-cover counts in the [regular substitution recurrence](https://github.com/eliottcassidy2000/each-problem/commit/5548e254dadd570136967fed05500eb55748681c). It also separates the alternative empty-box polynomial.

Let C_l be the number of ordered l-tuples of nonempty directed paths partitioning an n-site tournament T; C(z)=Σ_{l=1}^n C_l z^(l−1). Let B(π) be the backward-edge count along a uniformly random permutation, and D_T(t)=Σ_π t^B. Concatenating the paths gives exactly one permutation; cuts are mandatory at backward contacts and optional at forward contacts. Thus
C(z)=Σ_π z^B(1+z)^(n−1−B)=(1+z)^(n−1)D_T(z/(1+z)).
In particular the top coefficient is n!, the next is n! (n−1)/2, and the third is n! E binom(n−1−B,2).

**Exact variance.** Let c3 denote directed triangle count and T3=binom(n,3), and let s_i=d_i−(n−1)/2. Then
Var B = (n−1)/4 + (n−2)(4c3−T3)/(6T3)
      = (n+1)/4 − 2 Σ_i s_i²/[n(n−1)].
Each of the n−1 path slots is a fair bit. Distinct nonadjacent slots have covariance zero by independently swapping their two named endpoints. Adjacent slots both backward with probability (T3+2c3)/(6T3): a transitive triple contributes one two-edge directed path, a cyclic triple contributes three. Subtract 1/4 and sum the n−2 adjacent covariances twice. For the degree version the same pair probability is Σ_i d_i(n−1−d_i)/[n(n−1)(n−2)].

**Newton violation theorem.** Whenever c3>T3/4, C has a nonreal root, as does D_T. To see this, divide the three highest C coefficients by n! times the corresponding binomial coefficients (degree n−1). They are 1,1/2, 1/4+(Var B−(n−1)/4)/[(n−1)(n−2)]. The last exceeds 1/4 precisely under the stated condition, violating Newton's inequality required by real-rooted nonnegative coefficients. Equivalently, if D_T real-rooted then its uniform-permutation backward count would have a sum-of-(n−1)-Bernoullis distribution, whose variance is at most (n−1)/4 by p(1−p)≤1/4. The fractional-linear transform preserves reality of all finite roots; C(-1)≠0 because reverse Hamilton paths exist. There is no need for any root approximation.

Every regular tournament of odd n≥3 has s=0, so Var B=(n+1)/4. Newton's normalized defect is 1/[2(n−1)(n−2)] at the top three coefficients. Thus *no nontrivial regular tournament* has the real-rooted ordered-cover law. Even the first nontrivial C3 gives C(z)=3+6z+6z², roots (−1±i)/2. At regular n=7, the I and P founder C vectors differ only at C1, and both already violate Newton at the common top three entries. This detects a universal regular interaction, not their subtle difference.

If instead "ordered-cover polynomial" denotes P_T(q), counting assignments to q labeled boxes with empty boxes allowed as in the [nested-return family](https://github.com/eliottcassidy2000/each-problem/commit/5f9c806b23f4c461797d84f93f7d7d3ba19b2f85), its parity-supported odd-cycle expansion has nonnegative coefficients and leading q^n+2c3 q^(n−2)+... . For any tournament containing a directed triangle P is nonmonomial and has no nonzero real roots (all terms have common parity, same sign for each nonzero real q). This is a second, distinct obstruction. Dividing out zero roots and compressing exponents to a deficit variable is a different probability law; no general statement about that compressed law follows from the two obstructions.

## Exact replay
All 33,864 labeled tournaments of orders 3..6 (26 regular), enumerate permutations, sum B and B²; check the two moment formulas by integer cross multiplication. All cases agree. The transitive case gives the usual Eulerian variance (n+1)/12, so the argument does not spuriously reject the real-rooted classical Eulerian case.

## Three archive bridges
- [Signed descents](https://github.com/eliottcassidy2000/math/commit/04fd3a640f2d33167df266d6856caa875916fa45): the physical backward-gap marks, rather than a raw Hamilton count, define the correct transform.
- [Cayley–Delannoy diagonal count](https://github.com/eliottcassidy2000/math/commit/a5ba62398ce7b4c1adf524f39a6466cf1159fdc1): the Jacobi-root mechanism yields an actual Bernoulli law there; the top coefficient test forbids transferring it here.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): a low-degree diagnostic can disprove a proposed quotient without reconstructing all higher support.
The peer's [deletion-component register](https://github.com/eliottcassidy2000/each-problem/commit/a96005ede7a7b06cfda457b17715adc190e6db4b) similarly isolates counts by actual component order. This is a genuine all-order non-real-root theorem for ordered nonempty covers, not a Chan–Pak resolution.
