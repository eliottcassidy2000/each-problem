# Exact minimum of the two-term carry cost via monodromy

**Theorem.** For coprime positive integers a,b, d=a+b and every prime p,

    min_{k≥1} v_p binom(dk,ak) = v_p(d).

Equivalently the gcd of the indicated binomial coefficients is d. If p divides d there is a witness with k≤binom(d,a)/d. This answers the [two-term question in the weighted carry graph](https://github.com/eliottcassidy2000/each-problem/commit/fe625e04dc05e26012427f2dc0afcf7f356ac8e6). It does not extend to a general multinomial by the same proof.

## Easy direction and the unit primes

We have (a/d)binom(dk,ak)=binom(dk−1,ak−1), and gcd(a,d)=1. For p not dividing d take L with d dividing p^L−1 and k=(p^L−1)/d. The top is all p−1 digits, so there are no borrows. This shortcut **cannot** just be rescaled at bad primes: for (a,b,p)=(1,9,2), k=(2^4−1)/5=3 gives v₂ binom(30,3)=2 instead of 1.

## A bad prime: the marked small-root sum

Fix p|d, so a,b are both units at p. Exchange the two if necessary to have a≤b. If a=1 take k=1, so assume 2≤a<b. Consider the roots of

    W^a(1−W)^b = t.

First work in characteristic zero. The small branch w(z)=z(1−w(z))^(−b/a) has coefficients in Z_(p): equate (w/z)^a(1−w)^b=1 successively with initial value w/z=1, dividing only by a. Sum w(ζ t^(1/a)) over all a-th roots of unity. These are the a roots approaching zero. Their sum S(t) is an ordinary power series. By Lagrange inversion for k≥1,

    [t^k]S = a[z^(ak)]w(z)
            = binom(dk−2,ak−1)/k
            = ab · (binom(dk,ak)/d) / (dk−1).

Both ab and dk−1 are p-units. Thus the question is exactly whether this particular sum of roots is nonzero after reduction mod p. The recurrence and p∤a show that reduction gives the sum of the corresponding small roots over the algebraic closure of F_p, with no inseparability at zero.

## Why it cannot vanish

Over K=algebraic closure of F_p, the polynomial W^a(1−W)^b−t is irreducible over K(t) by linearity in t and Gauss's lemma, and separable since its W-derivative is a W^(a−1)(1−W)^(b−1). Its Galois group is transitive on d distinct roots. At t=0 the two clusters have sizes a,b. More explicitly, expand the small branches as above and the other branches by exchanging a,b and replacing W by 1−W. Rotating t^(1/(ab)) by a primitive ab-th root permutes the two families as disjoint cycles of lengths a,b. It restricts to the splitting field since it permutes all roots.

This group is primitive. A block meeting both cycles is fixed setwise by the a-th power of that permutation (it fixes a point in the first cycle) and by its b-th power (it fixes a point in the second). Hence it contains both full cycles. If no block in a block system meets both, the common block size divides a and b, so is one.

The group contains a single b-cycle fixing a points, by taking the a-th power. [Marggraff's theorem](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/CEEEA0BAB23BDD8620DB3B4087B09D29/S0004972700036832a.pdf/div-class-title-the-theorem-of-marggraff-on-primitive-permutation-groups-which-contain-a-cycle-div.pdf#page=1) makes it (a+1)-transitive. If the sum of the a small roots vanished, every a-subset would have sum zero. Subtract two such sums differing in one root. This contradicts separability. Hence some coefficient is nonzero modulo p, proving the minimum.

## Finite witness cutoff at the bad primes

Multiply the sums over **all** a-subsets of the d roots. Over K(t) this is a nonzero polynomial in t by symmetry and the preceding argument. Its degree is at most binom(d,a)/d: the symmetric polynomial has total root degree binom(d,a), and only the degree-d elementary symmetric coefficient depends on t, linearly. Equivalently every root has pole order 1/d at infinity in the normalized base valuation. All factors have nonnegative valuation at t=0, so ord₀ S is at most that degree. This proves the stated finite cutoff. One can divide the witness by every factor of p without changing the valuation, by digit shifting.

No large arithmetic conjecture or assumption on the distribution of primes is used. The group argument applies to the splitting field of this specific polynomial in a formal indeterminate, not to a claim about generic arithmetic Galois images.
