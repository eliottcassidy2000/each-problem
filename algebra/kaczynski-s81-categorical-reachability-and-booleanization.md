# S81 categorical source: sharp logarithmic growth of the (2,3,Phi3) reachability set

Actual modified math/04-computation/categorical_unification.py at 1c6cd7737fa1bdb611c720e3950099d686f591ef read to EOF. Source section1 literally generates from 1 by doubling, tripling, and phi3(x)=x²+x+1 (not the advertised recurrence shift). Let R(X) count positive integers ≤X obtainable by arbitrary finite sequences of these three operations. Then
    log R(X) = (log log X)^2/log 2 + O(log log X · log log log X)
as X→∞ (natural logarithms). In particular this generated category has zero-density, subpolynomial object reachability, not all integers.

Upper bound: partition by the last phi3 use, or no such use. Every reached n≤X after the last phi3 is 2^a3^b phi3(x), x reached and x<sqrt X. The tail has O((1+log X)^2) possible pairs. The same bound covers no phi3. Thus R(X)≤C(1+log X)^2 R(sqrt X) for X≥2. Iterate until log X/2^J≤1, J=ceil(log_2 log X); summing 2 log log X−2i log2+O(1) proves log R(X)≤(log log X)^2/log2+O(log log X).

Lower bound keeps the actual physical generation word injective. Write L=log X large and choose J=floor(log_2[L/(log L)^2]). From x0=1 iterate exactly J times
    x_i=phi3(2^(a_i)3^(b_i)x_(i−1)),
    0≤a_i≤M_i, 1≤b_i≤M_i,
    M_i=floor(L/(8J·2^(J−i))).
Every x_i is a unit modulo6 because the input is divisible by3 and phi3(u) is always odd. Therefore x_i uniquely decodes its predecessor input by the strictly increasing quadratic, followed by the literal valuations a_i,b_i and division to recover x_(i−1). Fixed-depth parameter words give distinct integers. The log bound phi3(u)≤3u² gives
    log x_J≤Σ_i 2^(J−i)[2M_i log6+log3]
          ≤(log6/4)L + (2^J−1)log3 < L
for large L. All M_i grow without bound (even the smallest is of order log L). The number of words is ∏ M_i(M_i+1), at least ∏ [L/(16J·2^(J−i))]^2. Its logarithm is at least
    2J log L − J(J−1)log2 −2J log(16J)
    = (log L)^2/log2 − O(log L log log L).
This matches the upper main term, proving the result. This is an exact higher-order composition mechanism, not a claim about a true functor between seven numerical vocabularies.

## The actual topos and its Booleanization

In the source's alternative model, X is an N²-set with two commuting endomorphisms, without order relations. Its subobject classifier consists of upward closed ideals I of N². Every nonempty ideal has trivial pseudocomplement: for any position p, and any q in I, p+q belongs to I, so the principal ideal at p intersects I. Therefore double negation of every nonempty truth value is the whole monoid, and double negation of the empty ideal is empty.

The double-negation sheaves are exactly the N²-actions in which both endomorphisms are invertible. Indeed the dense covers are nonempty ideals. Every principal ideal p+N² is dense and is freely generated at p. Its sheaf gluing map is exactly action by p, forcing bijectivity. Conversely, when actions are invertible, a compatible equivariant family f:I→X on nonempty I is uniquely glued by x=p^(-1)f(p) for any p∈I; for every q∈I, compatibility at p+q yields p f(q)=q f(p), proving f(q)=q x. Thus Booleanization is the category of Z²-sets, *not* Z/6-sets. The cyclic order-6 model requires the separate relations d²=t³=id.

Source boundaries: the recurrence ring Z[T]/((T−2)(T−3)) really does split as Z×Z because the factors differ by1, but the categorical equivalence is pairs of Z-modules, not pairs of integers except for individual scalar sequences. The coarse modular curve is not the classifying space of PSL2(Z); the quotient orbifold/stack retains the stabilizers. No adjunction or functor between tournament, Lie, modular-form and coding categories follows from object cardinalities alone. The exact growth and Booleanization laws apply to the two actual source constructions, not to all integer Collatz orbits.
