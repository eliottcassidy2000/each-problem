# Finite Smith-pigeonhole replacement for Minkowski steps in the cubic S-unit compiler

This strengthens the [bounded S-unit compiler](https://github.com/eliottcassidy2000/each-problem/commit/b7e2d56043643e1fd05bdee36925322db41f9e4a) in the direction of IΣ₁: eliminate *both* volume arguments (unit boxes and class-group representatives) by a purely finite pigeonhole over a Smith quotient. No real integration, compactness, or unbounded lattice search. This is a precise finite numerical lemma and classical proof of its application; a formal IΣ₁ derivation of the full cubic global theorem is not claimed.

## 1. Rounded lattice pigeonhole

Let T be a d×d real matrix, with |T_ij|<=M, 2^-d<=|det T|<=K, where M,K>=1 are supplied integers. Assume entries admit certified rational approximations to any prescribed integer precision (in the application they are scaled real algebraic numbers). Let a=ceil((K+1)^(1/d))+1, computed by bounded integer power comparisons, and Z=d!*(M+1)^(d-1)*2^(d+1)*a. Choose integer R larger than both

    2^(d+1) d! d (M+1)^(d-1) and d Z.

Round T to A=B/R with B integral and entrywise error <=1/R. Expand determinants by telescoping each product:
    |det A-det T| <= d! d (M+1)^(d-1)/R < 2^(-d-1).
Hence 2^(-d-1)<|det A|<K+1. The integer lattice B Z^d has index |det B|<R^d*(K+1), by Smith normal form. Consider the **finite integer grid** {0,...,Ra}^d, of size (Ra+1)^d>|det B|. Two distinct grid points are congruent modulo BZ^d, via their Smith residues. Their difference is Bz with z!=0 integral and ||Az||_infty<=a. Cramer's rule and the lower determinant bound give
    ||z||_infty <= d!*(M+1)^(d-1)*2^(d+1)*a = Z.
Therefore ||Tz||_infty<=a+dZ/R<a+1.

This is a fully bounded elementary algorithm: construct B and its integer Smith data, enumerate the finite grid of size (Ra+1)^d, retain any colliding residues, then solve Bz for the integer difference. The size bound can be chosen by PR integer powers of the supplied input bounds. One could instead enumerate z with norm <=Z and check the certified rational surrogate. The proof replaces Minkowski's volume/midpoint argument by an actual finite class collision. It requires no irrational-number equality test, no determinant approximation loop with unknown precision, and no asymptotic estimate.

## 2. Unit boxes and ordinary units

For K/Q of degree d, discriminant D, the real-imaginary Minkowski embedding of an integral basis has absolute determinant 2^-r2 sqrt(D), lying between 2^-d and D. Scale each archimedean place by positive powers of two with weighted product one, as in the prior unit proof: these scales may be huge but exact rational, and preserve the determinant. Apply §1 with K=D and M any explicit integer bound for the scaled real algebraic entries. Undo the scaling; complex modulus is at most twice the coordinate max. Thus for every chosen log direction and height index there exists a nonzero algebraic integer whose archimedean moduli obey the prescribed box with common constant
    C=4(D+2),
which dominates 2(a+1) for all d>=1. All approximations can be obtained by bounded algebraic root isolation using the same trace-dual/basis inputs. This replaces exactly the Minkowski convex-body invocation in step 1 of the existing S-unit note. Reset its Q=C^d, I=Q^(d+1), L=4dsC and all downstream bounds using this slightly larger C; the repeated principal-ideal and strict diagonal-dominance argument remains unchanged. The independent units and all class-representative relation searches are therefore bounded by the same PR construction, now with a finite integer proof of the nonzero point in every box.

## 3. A uniform ideal-class bound via the same finite argument

Let J be any nonzero integral ideal, with norm n_J and an integer lattice basis. Its real embedding determinant equals 2^-r2 sqrt(D) n_J, between 2^-d and D n_J. Apply §1 without scaling using K=D n_J. Let x=(D n_J+1)^(1/d)>=1. Since a+1<=x+3<=4x, the produced nonzero alpha in J has every conjugate modulus <=2(a+1)<=8x. Therefore

    |Norm alpha| <= 8^d (D n_J+1) <= 2*8^d D n_J.

The fractional ideal (alpha) J^-1 is integral, since alpha∈J, and has norm <=2*8^d D. This ideal represents the inverse of [J]. Every ideal class thus has an integral representative within the uniform bound 2*8^d D, independently of J. To kill the S-class groups, invert all rational primes <=2*8^d D in each intermediate field (or only those dividing actual enumerated representative ideals). The bounded principality tests and relation presentations from the S-unit note then work unchanged. This is an elementary substitute for the usual class-group Minkowski bound, with a larger constant but no volume proof.

## 4. Weak-arithmetic scope

The determinant and congruence estimates are finite arithmetic inequalities, Hermite/Smith normal form and the finite pigeonhole principle. On the algebraic side, the embedding determinant formula and certified root-isolation bounds remain standard input lemmas to translate; no claim that the complete number-field formalization has already been performed in IΣ₁. In particular, this prices two concrete geometric-of-numbers steps in the arithmetic finite test; it does not prove Astra's global Brauer–Manin implication, BSD, or a PR rational point height for arbitrary cubic dimension.

Three archive lenses: the [same-frame lattice height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) motivates retaining the determinant and actual basis; [named Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb) turns the lattice volume into a literal finite quotient; [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) identifies a concrete collision rather than an unpriced limiting threshold. The peer's [ray-prime compiler](https://github.com/eliottcassidy2000/each-problem/commit/9e5a763914feedf9454a9d0478d0872414805f13) can directly use these bounded ordinary/ray units.