# Summing the entire geometric ladder to the half-rate error

Extend [the fixed-cutoff sign-cube formula](https://github.com/eliottcassidy2000/each-problem/commit/653e078e25447296ac8c81758eed4c64b8cd0ee8) and the [half-ladder](https://github.com/eliottcassidy2000/each-problem/commit/2d062ff56522f55bd5d593f7271a4224c603f0e2). Two facts make the cutoff removable: a **bounded witness** for joint acceptance at most half, and an exponential rather than doubly exponential count of the surviving completion sets.

Let W⊆{0,1}^d have density ≥α>0. For independent uniform x∈(Z/h)^d and u∈Z/h let Z count v∈W with v·x=u. Put λ=|W|/h≤Λ, w=z−1. Use labelled t inputs, and let C be an unordered set of distinct noncoordinate real linear forms of coefficient sum one using all t inputs collectively. Define p(C) as the probability all outputs are bits on one uniform bit column, p_W(C) as the probability all outputs on t iid W rows are in W using ordinary real arithmetic, and b(C) as the number of bases in the t unit rows augmented by C. The empty pattern on zero inputs has all three quantities one.

**Theorem.** In coefficient ℓ¹ in z, uniformly in h and W,

    E z^Z = exp(λw) Σ_{t,C:p(C)>1/2} (λw)^t w^|C| p_W(C)/(t! b(C))
               + O_{α,Λ}(2^(−d)).

The sum is absolutely convergent. This is a probability law for the finite experiment, not an assertion that prime events are independent. The error includes the boundary itself and does not label every boundary contribution as torsion.

## 1. Rigidity at large size

Whenever a single form has success >1/2, toggling any given bit preserves acceptance on at least one adjacent pair. Hence its nonzero coefficients are ±1. Their count f is odd and ≥3. Complementing the negative bits gives success 2 binom(f,(f−1)/2)/2^f, so f∈{3,5,7}.

There is an absolute B such that **every** family of more than B such forms either has a bounded-size subfamily of acceptance ≤1/2, or is one of these stars (a,b are the two core coordinates and the x_i are distinct outside coordinates):

    I.   x_i + ε_i(a−b),   ε_i∈{1,−1} independently,
    II.  a+b−x_i.

Here and below we may increase B by a constant. To see this, choose a same-size sunflower of ten supports with identical signs on the common core. This is possible for large enough B: for each f there are at most 2^f signings per support, and more than f!(l−1)^f distinct f-sets force l sets with pairwise identical intersection (take l=10·2^f). Indeed a maximal disjoint family either suffices or supplies a transversal of size ≤f(l−1); keep the sets through one popular point and induct after deleting that point.

Given the core bits, if there are at least two fresh bits per petal, condition on all but two: the acceptance chance per petal is ≤3/4. Independence gives ≤(3/4)^10<1/2. For one fresh bit the petal sign is fixed. The probability that both choices work is a single atom of a signed core sum. For four or six core bits it is at most 3/8, giving joint success ≤3/8+2^(−10). Thus the only unresolved sunflower has a two-bit core.

Its free half is either a=b or a+b=1. Outside it the ten tests admit mass at most 2^(−11). Any further form not automatic on the free half removes at least 2^(−9) of the full space (at most seven labels plus the two core labels), so those eleven forms suffice as a witness. Automatic forms are exactly those listed in the corresponding star: substitute b=a or b=1−a. A binary affine function on the entire remaining cube is constant, one coordinate or its complement, by the range width. In the first case the two core coefficients must cancel to allow a noncoordinate form. In the second case they must both be +1 and the outside coefficient −1. Opposite signs on the same outside coordinate in I force a=b and are themselves a half-rate witness. This proves the dichotomy.

In particular a family of any real forms with p≤1/2 has a witness of size at most max(B,11): first remove the case of a single failing form, then apply the preceding argument. Conversely the number of acceptable families on subsets of s axes, even weighted by 2^|C|, is ≤C₀^s: small families give a fixed polynomial, and for stars choose two axes and at most two signs or omission on each remaining axis.

## 2. The summed ladder

Both types on m≥2 petals have p_m=1/2+2^(−m−1) and b=(m+1)2^m. A basis must touch each petal pair. With both core rows choose one from each pair; with one core row double one pair and choose one from every other. With no core row, all double pairs supply only one common direction a−b or a+b, insufficient. The two core labels are recovered by intersecting supports. Thus there are binom(m+2,2)(2^m+1) labelled stars, counting both types and all signs. In the full cube **the entire star contribution to the bracket** is

    Σ_{m≥2} [(1+2^(−m))/(2(m+1)!)] λ^(m+2) w^(2m+2) p_m^d.

Everything else above 1/2 is a finite list. This formula includes the remaining sign choices, not just the all-positive petal orientation. For m=1 count rectangles separately, since their core is not unique. In particular for m≥ceil(log₂ d), p_m^d≤e·2^(−d); the summed lagging tail is o(2^(−d)) by the factorial. The transition is not an assertion of independence in arithmetic height.

## 3. Uniform error proof

Use augmented rows (1,v) and real independence, with K=ceil(3d/log d) for large d. Sum over independent subsets S of the hit set with |S|=s<K, assigning

    w^s Σ_{C on subsets of S, p(C)>1/2, outputs in W} w^|C|/b(C).

Here inactive rows are coloops in the enlargement. All counted outputs are automatically hits since the forms are integral of coefficient sum one. For a full hit basis call it bad if all the extra binary points in its affine span, written in basis coordinates, have joint column acceptance ≤1/2. If one full hit basis is good then every change to a different hit basis sends its accepted binary columns injectively to accepted binary columns of the new basis, so the latter is good too. Any basis of any subset extends to a hit basis, and the forms for its enlargement ignore the unused coordinates. Therefore every subset of hits is counted exactly once over all its bases, as in the linked fixed-cutoff argument. At rank <K error is possible only when every whole basis is bad. Charge each smaller independent subset to a containing basis, or to a containing K-set at rank ≥K. Section 1 bounds the norm per charged basis by C₁^s, including the missing monomial z^Z.

Here are the strengthened probabilistic estimates needed at the boundary. For s iid uniform full-cube rows, restricted to real independence:

* A bad basis with a witness involving only forms of individual support ≤8 costs at most P(s)2^(−d) for a fixed polynomial. In fact even a real form on f≤8 inputs completing into the cube comes from a finite menu: choose f invertible columns of the f augmented rows; both the matrix and the prescribed outputs are binary. Enumerate their **values**, not their positions. With boundedly many such forms the number of possible witnesses is polynomial in s. For each witness the d random columns pass with probability ≤2^(−d).
* If any extra point uses f≥9 inputs, expose an invertible augmented pivot of s columns including the constant column. At most 2^s possible outputs there determine the form. On each untouched column the acceptance is ≤63/128: append an independent bit with coefficient −1 and double the zero atom. After complementing negative bits this atom lies in an antichain, so the bound is twice the middle binomial proportion on f+1≥10 bits (random maximal chains prove the antichain bound). Hence cost ≤binom(d+1,s)2^s(63/128)^(d−s), exponentially below half for s≤K.
* Conditioning the rows to belong to W costs at most α^(−s). The probability of real dependence is bounded by mod-two dependence, ≤s2^s 2^(−d) α^(−s), using sequential exposure and coordinate projection.

For independent rows the conditional hit probability is h^(−s) times a Smith multiplier ≤s^(s/2) by Hadamard. A nontrivial multiplier requires loss of rank at a prime dividing h. For the prime 2 use the preceding mod-two bound. For odd primes the following improvement prevents a growing divisor cost. Each candidate prime is ≤s^(s/2), as it divides a nonzero s-minor. For any fixed odd prime take a minimally dependent subset of j rows mod that prime. It has j≥3 (distinct binary rows with initial 1 cannot be proportional). Choose j−1 columns certifying rank j−1 there. They determine a unique relation up to scale with all coefficients nonzero. On each untouched random column the probability of the relation is ≤3/8: expose all but three bits, and among the eight choices no value has more than three preimages. Indeed the sum of two nonzero bit multiples has maximum multiplicity two, with at most one doubled atom in odd characteristic, and the third bit shifts by a nonzero amount. Thus the probability for all odd primes combined is at most

    α^(−s) s^(s/2) 2^s binom(d+1,s) (3/8)^(d−s)

for large d (s≤K<d/2). The estimate is used only for real-independent sets. The pivot columns may include the deterministic constant column; at least d−s random columns remain.

Finally conversion to unordered iid sampling costs λ^s/s!. The entire K-set charge, using even the crude multiplier, is exp(−(3/2+o(1))d) by Stirling. The mod-two charge sums to O(2^(−d)) since Σ C^s s^(s/2+1)/s! converges. The odd-prime charge includes two factors s^(s/2), but s^s/s!≤e^s and binom(d+1,s)=exp(o(d)) uniformly to K, so it is (3/8)^(d+o(d)). We may thus remove Smith multipliers in both the error and the approximating polynomial. The small-witness costs now sum to O(2^(−d)); the large-support cost is (63/128)^(d+o(d)). Insert the real-dependent iid tuples at cost O(2^(−d)), with formal patterns on indices. The norm bound C₀^s lets us complete the exponential series beyond K at cost exp(−(3+o(1))d). Each pattern on t indices occurs on binom(s,t) subsets with mean p_W(C), giving the theorem.
