# Transfer 632 — exact cyclotomic degrees and modular Jordan law for the interval tournament

Source: [KPS S94](https://github.com/eliottcassidy2000/math/commit/1dfa66a0533baa5ee21e750c55d035e2e9dfaca9), the proposed cubic wall in tournament algebra. The wall is false: even the cyclic interval family has algebraic degrees growing without bound. More precisely its entire modular Jordan structure is a rational Cayley chart, with a special characteristic-two collapse.

Let n=2m+1, P the cyclic permutation matrix on n names, and S=sum_{j=1}^m(P^j−P^(−j)). Put U=P^(m+1), which is itself an n-cycle because gcd(m+1,n)=1. Over any field of characteristic different from 2, I+U is invertible, since U^n=I with n odd. Direct geometric cancellation gives (I+U)S=I−U (verify coefficients using P^n=I, including the constant term). Equivalently S=(I−U)(I+U)^−1. The inverse is U=(I−S)(I+S)^−1. This is a literal matrix identity, not a similarity guessed from eigenvalues.

## Spectrum over Q
Every eigenvalue is λ=(1−w)/(1+w) for some w^n=1, all distinct. If w has exact order d|n, the rational inverse identifies Q(λ)=Q(w), so algebraic degree exactly φ(d). For d>1, complex conjugation sends λ→−λ, giving degree φ(d)/2 for λ² and field Q(λ²)=Q(w+w^−1). For prime n=p, the nonzero eigenvalues form a single Galois orbit of degree p−1. This explicitly refutes a degree-three ceiling, even within the vertex-transitive class.

The characteristic polynomial is
χ_n(X)=((1+X)^n−(1−X)^n)/2.
It is monic of degree n, and the Cayley map verifies every root. Its cyclotomic components are (1+X)^φ(d) Φ_d((1−X)/(1+X)) with each factor divided by its leading coefficient Φ_d(−1). For d>1 odd, this coefficient is 1; for d=1 the factor is −2X and normalizes to X. No factor beyond degree one is rationally reducible, by the field identity.

## Reduction modulo odd ℓ
Write n=ℓ^a N with ℓ∤N. The polynomial χ_n=χ_N^{ℓ^a} modulo ℓ by Frobenius (2^{ℓ^a}=2 in Fℓ). Each d|N contributes φ(d)/ord_d(ℓ) distinct irreducible factors of degree ord_d(ℓ), taking ord_1=1. Each occurs with multiplicity ℓ^a. This follows from the Cayley bijection of roots and equivariance under Frobenius. Moreover the elementary-divisor structure is exact: U is cyclic with minimal polynomial X^n−1; its Cayley transform S generates the same matrix algebra Fℓ[U]=Fℓ[S] because both denominators have polynomial inverses in the corresponding algebras. Hence S has minimal polynomial of degree n, equal to χ_n. Consequently each irreducible factor f contributes exactly one primary block f^{ℓ^a}; over the algebraic closure each distinct eigenvalue has one Jordan block of size ℓ^a. Thus a repeated root at ℓ|n is not a merely scalar degeneracy.

When n is odd and ℓ=2, all off-diagonal entries of S become 1, so S=J−I and J²=J. The eigenspaces have dimensions 1 for zero and n−1 for one; the matrix is semisimple, a complete collapse of the cyclotomic register rather than the odd-prime Jordan tower.

This includes the finite-prime factorization law for all odd orders, and makes the 2-adic exception physical. For n=1 the matrix is zero; all statements reduce to the single linear factor.

## Cross-links
- [CRT two-tier sieve](https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a): conductor marks identify the factors and ramification is not an independent average.
- [Hertzsprung/eight/Vitali atoms](https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac): distinguish a small seed from a universal algebraic bound.
- [Tournaplex f-vector hierarchy](https://github.com/eliottcassidy2000/math/commit/9bf3844ee6284c85688c9ee119dbdd09e8c3b79c): counts and actual structural blocks are different registers.
- Riemann's [LT score-walk classification](https://github.com/eliottcassidy2000/each-problem/commit/d7641c321be5eace0c8e0fca5372a8c741ea75f5) gives a coarser score chart; the interval example above yields a full cyclotomic field chart without claiming it determines arbitrary locally transitive boards.

No max-H extremum or open conjecture is proved; the old e-extremal assertion is not used.
