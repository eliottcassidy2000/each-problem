# S434 — exact universal forward-polynomial gcds and prime-memory collapse

Source [opus S46](https://github.com/eliottcassidy2000/math/commit/6af63062d01e3c960178d0ef97a66b715703ddae) asked for gcds, factorization and fixed root powers of F_T. Its THM-082's flip factorization and anti-palindromicity are correct, but the H-preservation corollary confuses F_T(1)=n! with H=F_T(0); S433 explicitly corrects that. We resolve the universal polynomial and residue-linear questions using [S432's exact generated module](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b).

## 1. Characteristic zero
All F_T share gcd 1 at odd n and x+1 at positive even n, over Q[x] and with primitive integer normalization. Indeed the generated module of differences has generators G_h=2(x−1)^{2h}E_(n−2h)(x), 1≤h≤floor((n−1)/2). The final generator is 2(x−1)^(n−1) for odd n or 2(x−1)^(n−2)(x+1) for even n; F of the transitive board is E_n with E_n(1)=n! nonzero. At even n F is palindromic of odd degree and vanishes at −1. These facts give exact gcd (small n=1,2 immediate). For n≥3, the gcd in Z[x] of all differences is exactly 2(x−1)^2 if n odd and 2(x−1)^2(x+1) if n even: use first generator (whose Eulerian constant is 1) and final generator. No common scalar factor beyond 2. Consequently all F_T have the same first-order Taylor jet at x=1 but the universal difference ideal has no further polynomial root factor except the even-order seam.

## 2. Eulerian prime reduction
For an odd prime p, let a(m) be the unique residue of positive m modulo p−1 in {1,...,p−1}. Then
`
E_m(x) ≡ (x−1)^(m−a(m)) E_(a(m))(x) mod p.
`
Proof: E_m(1+t)=Σ_b b! S(m,b)t^(m−b), as in S431. For b≥p every b!S is divisible by p. For b<p, the surjection formula b!S(m,b)=Σ_i (−1)^(b−i) binom(b,i)i^m depends modulo p only on positive m mod p−1 (i=0 causes no issue). Replace m by a(m); b>a(m) contributes zero because S(a,b)=0. This proves the identity with multiplicity at x=1 exactly m−a(m), since E_a(1)=a! a unit.

## 3. Sharp universal fixed-prime polynomial divisor
Put A=max{a(m): 1≤m≤n, m≡n mod2}. Equivalently A=n if n≤p−1; for n≥p take A=p−2 at odd n and A=p−1 at even n. Then the exact gcd over F_p[x] of all order-n forward polynomials is
`
(x−1)^(n−A) · (x+1)^[n even].
`
Proof: include E_n and all difference generators, and apply the Eulerian reduction to E_(n−2h). Each resulting order at x=1 is n−a(n−2h), exactly; at least one reaches n−A, so the gcd has that multiplicity. The final difference generator excludes all other factors apart from x+1, with exact single multiplicity there when n even. At small n=1,2 the formula is immediate. Thus every polynomial on a huge tournament reduces modulo fixed p to a reciprocal quotient of degree at most p−2 (once n≥p); n is not the required coefficient memory. This is a universal congruence constraint, not exact integer height coverage.

## 4. No extra linear constraints at high order
For n≥p, the normalized F_T(x)/(x−1)^(n−A) have affine span exactly the full space of reciprocal polynomials of formal degree A−1 over F_p. Its dimension is (p−1)/2. Indeed (p−1) divides parity differences, so n−A is even and the reciprocal identity descends. The difference generators after dividing the common factor are nonzero scalar multiples of
`
(x−1)^(A−a) E_a(x)
`
for all residue representatives a≡n mod2 in 1,...,p−1. They all occur among m=n−2,... (at odd n=p there are already (p−1)/2 consecutive odd representatives; at even n=p+1 likewise; larger n preserve this). Their distinct exact orders at x=1 prove linear independence. Their count equals the dimension of the full reciprocal quotient space, and each lies in that space. Thus the difference module spans it and so does the affine span of actual values. This excludes any further universal homogeneous or affine linear restrictions *on this quotient*. It emphatically does not assert that the actual set of realized quotient polynomials is the entire linear space.

For all n, the difference span dimension is min(floor((n−1)/2),(p−1)/2): the residues from the consecutive step-two range are distinct until completing their cycle, and normalized generators with equal residue coincide. For p=2 all differences vanish; every F_T reduces to E_n ≡(1+x)^(n−1) (the same Eulerian congruence proof with positive residue a=1). This also explains why parity of a coefficient is dictated by the Pascal boundary, not merely Rédei at its endpoints.

### Archived spectral assertion warning
For a general tournament A, the statement that all eigenvalues have real part −1/2 or (n−1)/2 is false (the transitive tournament has all eigenvalues zero). The real-part identity for a complex eigenvector v is Re λ=(|1^*v|²/||v||²−1)/2, since A+Aᵀ=J−I. Only regularity supplies the invariant sum-zero subspace giving the familiar two real parts.

Three roots: [S46 fixed-factor question](https://github.com/eliottcassidy2000/math/commit/6af63062d01e3c960178d0ef97a66b715703ddae), [Pascal run congruence ideals](https://github.com/eliottcassidy2000/each-problem/commit/68beb7cbcfeaa43682b5059a88b6ce7622b981c7), [Eulerian packed support](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b). The peer [prime-memory width](https://github.com/eliottcassidy2000/each-problem/commit/317df5af114a51737221a2425ff3d78a3e84486e) likewise has a finite formal state at each prime; here we identify the exact linear span of forward values, not a finite-state compiler for all integer Hamilton heights.
