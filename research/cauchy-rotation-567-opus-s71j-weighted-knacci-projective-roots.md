# Transfer 567 — exact integral Perron roots of weighted k-nacci and projective point counts

[Opus S71j](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) relates a weighted k-step recurrence's positive root to simplex/cuboid counts, and the base-2 geometric strand to projective points. The archive correctly distinguishes the finite weighted root from its limit. Here is an exact all-order classification of when the root is an integer and a second, joint-limit regime where the fixed-weight convergence cannot be extrapolated.

For integers k>=2 and weight a>=1, let λ>0 be the unique positive root of

```
λ^k = sum_(j=0)^(k−1) a^j λ^(k−1−j).
```

Equivalently λ=sum_(j=0)^(k−1)(a/λ)^j, whose right side decreases in λ. The answer is:

* λ is integral iff a=k (then λ=k), or
* for some integer s>=2, λ=1+s+...+s^(k−1), a=sλ.

This also classifies all positive rational roots because the characteristic polynomial is monic integral. In the second family, when s is a prime power, λ is literally the number of points of PG(k−1,F_s): its summands count the points grouped by their first nonzero homogeneous coordinate after normalization. In base 2, the projective root 2^k−1 occurs at weight 2(2^k−1), **not** weight 2. E.g. the Fano count 7 is the positive root for k=3,a=14.

## Proof of the classification

Multiplying the geometric sum by 1−a/λ gives

```
a+1−λ = (a/λ)^k.
```

If λ=a, the original equation (not the multiplied one) gives a=k. Otherwise, if a,λ are positive integers, (a/λ)^k is an integer, so the rational ratio a/λ is itself an integer s. The case s=1 is already handled. Thus s>=2; substituting a=sλ into the original equation gives λ=sum_(j=0)^(k−1)s^j. Conversely those values satisfy the original equation, hence are its unique positive roots. The multiplied equation's spurious root a for general a is why retaining the original finite recurrence matters.

The sign of λ−a is decided by comparing a with k in the original equation: λ>a iff a<k, λ<a iff a>k, and λ=a iff a=k. In the first regime λ<a+1 (the displayed exact identity shows this); no integer root can lie there.

## Joint width-weight crossover

Let k,a tend to infinity with k/a→τ∈(0,infinity), not necessarily a fixed weight. Write λ=a+u. Then u converges to the unique real solution u_τ of

```
integral_0^τ exp(−u_τ t) dt = 1.
```

If τ=1 this solution is zero. Otherwise it is the nonzero root of u=1−exp(−τu), positive for τ>1 and negative for τ<1. This limiting phase is **not** the fixed-a convergence λ→a+1.

To prove it, for each fixed real u set F_a(u)=(a+u)/a−(1/a)sum_(j=0)^(k−1)(1+u/a)^(-j). On bounded u the Riemann sum converges uniformly to 1−the displayed integral; the original finite F_a is strictly increasing on u>−a. The limiting function is strictly increasing from minus infinity to 1, so bracket its unique root by fixed finite numbers and take limits. No assumption that u was bounded is needed before that bracketing argument.

At the critical window a=k+b for bounded integer b, λ−a=−2b/k+O(k^−2). Indeed the unnormalized equation difference at u=0 is b and its derivative there is 1+k(k−1)/(2a). First bracket the root at u=O(1/k) by monotonicity and this derivative uniformly on that interval; the second derivative has magnitude O(k) there, giving the Taylor estimate. Thus the transition is sharper than a mere sign comparison.

## Controls and translations

Enumerated every possible positive integer root <=a+1 for 2<=k<=10, 1<=a<=250 by exact integer evaluation of the original polynomial. All 2,250 parameter pairs agree; 31 integral roots. The all-order proof is independent of the search.

Three historical lenses: [four-point marked projective Frobenius read](https://github.com/eliottcassidy2000/math/commit/e3444bec4a053fa07d443f4245acc20c4a9c1768) retains a projective coordinate rather than identifying a quotient by its size; [two-state Perron root three](https://github.com/eliottcassidy2000/math/commit/c2e51f943f6f9575fda26318dc67cbefb24264e2) has a different literal branching matrix with the same root; [variance birth-versus-limit audit](https://github.com/eliottcassidy2000/math/commit/bfb3b4d52955f38093268592f4c5ce115f2bd466) distinguishes an initial numerical identity from its large-size limit (its old grand-energy formula was corrected in transfers 557–559). The [peer's growing-palette refresh crossover](https://github.com/eliottcassidy2000/each-problem/commit/450f467b032eaa543ef001b3f6de3816ac4e5d3b) likewise changes when two scale parameters grow together; no equality of the two stochastic models is asserted. The preceding [path cyclotomic/Baer carrier](https://github.com/eliottcassidy2000/each-problem/commit/db8d711939c354bbaa98d10b18401d2cc88e14ab) is a distinct exact projective-count relation. None proves that a projective point number is itself a tournament Hamilton count, or settles Gilbreath, Fermat or Collatz.
