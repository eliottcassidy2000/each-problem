# Integral group-algebra gluing: the carousel Fibonacci square and its local Smith law

[Opus March 13 S67f](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) asks for an exact proof of the carousel group-algebra determinant. Here it is at every odd order, with the odd-prime Smith information when the chart splits integrally. This concerns the determinant, not an asymptotic formula for Hamilton paths.

Let n=2m+1, C generate the cyclic translation action on the free Z-module of rank n, E=C+⋯+C^m, and M=I+EEᵀ. Then

    det M = (1+m²) F_n².

Fourier characters give the trivial eigenvalue 1+m² and the double list 1+Q_1,…,1+Q_m from the nontrivial conjugate pairs. The [mixed path transfer](archive-mar12-kind-pasteur-s59c-fibonacci-mixed-path.md) gives ∏(1+Q_j)=F_n. This already proves the determinant for composite orders as well.

## Two reciprocal boundary charts and the resultant seam

A stronger calculation uses the Laurent variable t with t^n=1. Write D=2−t−t⁻¹ and D_m=2−t^m−t^(−m). On the group ring D·(M−1)=D_m by the geometric-sum identity, including at t=1 where both sides are zero. The augmentation component has M=1+m². On the augmentation-zero component D is invertible after inverting n: the product over nontrivial roots of D is n². Since gcd(m,n)=1, permute roots first by t↦t^m; using 2m≡−1 mod n then makes D correspond to a second-difference two steps apart. In this new chart

    D ≡ (2−t−t⁻¹)(2+t+t⁻¹),   D_m ≡ 2−t−t⁻¹,

so on augmentation zero the map M is equivalent, up to a unit automorphism, to multiplication by 3+t+t⁻¹. The two-step factor is invertible there because its determinant is n², and its quotient factor 2+t+t⁻¹ is consequently a unit there as well.

For a prime ℓ not dividing n, work over Z_ℓ. Augmentation and its complement split by the projector J/n. The full quotient by 3+t+t⁻¹ and t^n−1 is the cokernel of the companion relation T^n−I on rank two, with T satisfying T²+3T+I=0: eliminate t² by its monic relation and t⁻¹ by its unit constant. The augmentation contribution for this comparison operator is 5. If ℓ also differs from 5 this contribution vanishes in the cokernel and the comparison yields the entire augmentation-zero quotient.

For odd n=2m+1 the integral factorization is
`T^n−I = (-1)^m F_n T^m (T−I)`.
To verify it, divide the Laurent expression by T−I using the geometric sum and center it at T^m. The centered sum r_m=Σ_(j=−m)^m T^j is scalar by T+T⁻¹=−3; it obeys r_0=1,r_1=−2 and r_m=−3r_(m−1)−r_(m−2), hence r_m=(-1)^m F_(2m+1). Here det(T−I)=5 and det T=1, so both are units at ℓ≠5. Thus for ℓ∤5n:

    coker(M over Z_ℓ) ≅ Z_ℓ/(1+m²) ⊕ (Z_ℓ/F_n)².

This is an actual local group decomposition, including primes dividing both factors. The prime 5 when 5∤n has valuation zero in F_n (from the recurrence modulo 5); the general integral computation at primes dividing n is not supplied by this argument and cannot be inferred from the determinant alone.

Three archive roots: S59c's path-matrix transfer, S67c's one-generator Smith effect, and S67d's distinction between golden ramification and a local split. The extra trivial-sector factor and paired Fibonacci torsion explain the determinant square without treating the carousel Hamiltonian count as a determinant.