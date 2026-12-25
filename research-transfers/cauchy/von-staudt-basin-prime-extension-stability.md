# Von Staudt prime extensions preserve the entire eventual orbit with relative density one

Write T(n)=product of primes p with p−1 dividing n, as in the [1806 triangular-support theorem](https://github.com/eliottcassidy2000/each-problem/commit/64388bc1e9b12a5317ec48db95651a9b712356bf) and [finite-time basin compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798219890945699).

Fix a positive integer m and a positive integer r. Choose r distinct primes q_1,…,q_r uniformly from [X,2X]. Then
```
Pr[T(mq_1…q_r)=T(m)] → 1.
```
On that event the entire subsequent integer itinerary agrees, not just a finite prefix of the prime support. In particular for m=1806, this is a relative-density-one family hitting 1806 after exactly one step for all sufficiently large X on the event. For arbitrary m it gives relative-density-one agreement with its own basin membership. This is not a natural density assertion among all integers and does not prove the existence of an escaping seed.

**Proof.** For large X the distinct q_i are prime to m. An extra prime in T(mq_1…q_r) must have form p=1+a∏_(i∈I)q_i with a|m and I a nonempty subset; all old primes remain by divisibility. Fix one such a,I. Take any finite set of odd primes ℓ not dividing m and let W be their product. For all sufficiently large X an actually prime p in this form is larger than every ℓ and hence avoids 0 modulo each ℓ. By the prime number theorem for each of the finitely many reduced classes modulo fixed W, the sampled q_i are jointly asymptotically independent and uniform on (Z/W)*. Sampling without replacement has the same limit since r is fixed. Under that limit, for each ℓ the product of a nonempty subcollection of independent uniform units is uniform, and the different primes ℓ have independent local coordinates. Thus
```
limsup Pr[1+a product_(i∈I) q_i is prime]
    ≤ product_(ℓ|W) (1−1/(ℓ−1)).
```
As the finite set increases, the product tends to zero by divergence of the prime harmonic series; removing the fixed factors of m does not affect this. A union bound over finitely many a,I proves the assertion. Equivalently, for each requested error first choose the finite wheel, then choose the prime-sampling scale; no uniform growing-modulus estimate or interchange of those limits is used. By a purely diagonal choice it also holds for some r(X)→∞ arbitrarily slowly for a fixed m, without an explicit growing rate.

This is a multiplicative perturbation complement to the finite-time divisibility compiler: for a fixed old input, a finite new support may create many possible predecessor forms, but each is killed on a fixed wheel with relative probability arbitrarily close to one. Archive lenses: [split and inert cases](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) motivate keeping the local unit class; [finite tile blockers versus inflation](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c) separates a fixed bank from the actual scaling limit; [noninteger-base controls](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) serves as a contrast between varying the carrier and testing a fixed observer.
