# The cubic Weyl extension: exact skew degree, S3 closure, and prime-center fibers

Transfer 547 from [Klein S323 exact Jacobian and Weyl checks](https://github.com/eliottcassidy2000/math/commit/f8d020bf320614858617dc555d993b10e861ba6a) and [close letter](https://github.com/eliottcassidy2000/math/commit/63055ce03d2117655cc14e9c7a037ab89ed086b4). The source's initial inverse-transpose error was caught by automorphism controls and fixed: the derivations use COLUMNS of the inverse Jacobian. The direct map, cubic elimination, nonimage coordinate x and finite-field base histogram were independently established in [transfer 515](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6). This note extends them to the noncommutative division rings and all odd-prime central reductions. No claim about dimension two or arbitrary automorphism towers.

## Setup

Let F be the Alpöge–Fable map, written u=1+xy,
```
 F1 = u^3 z + y^2 u(4+3xy)
 F2 = y + 3x u^2 z + 3xy^2(4+3xy)
 F3 = 2x-3x^2 y-x^3 z .
```
Its Jacobian determinant is -2, as follows from the previous exact cubic-coordinate proof. Write J_{ij}=∂F_i/∂x_j, and D_i=sum_k (J^{-1})_{ki}∂_k. These polynomial derivations satisfy D_i(F_j)=delta_ij. The commutator [D_i,D_j] is a derivation annihilating every F_l, hence vanishes because J is invertible. Thus x_i -> F_i, ∂_i -> D_i defines a Weyl algebra homomorphism over characteristic zero and any odd prime field. In char zero the Weyl algebra is simple so the map is injective; the explicit noninjective base map shows it is not onto, as already proved in transfer 515.

## 1. Both skew degrees are exactly three

More generally let K/L be a finite separable extension of differential fields of characteristic zero, L=k(t_1,...,t_n) with the coordinate derivations and K finite over L. Derivations extend uniquely across separable algebraic extensions, and their extensions commute by uniqueness. Let D(L)=L[∂_1,...,∂_n] be the ring of commuting differential operators with rational-function coefficients; D(K) uses the same ordered derivations. They are filtered domains with polynomial associated graded rings, hence admit their ordinary Ore division rings Q_L and Q_K. The formal PBW normal forms follow by commuting the derivations past coefficients, or by the iterated polynomial derivation construction. Localizing rational function coefficients in the Weyl algebra produces these differential operator rings; no new fraction division ring is obtained by that initial localization.

Let e_1,...,e_r be an L-basis of K, r=[K:L]. PBW expressions with all coefficients on the left identify D(K) as the free RIGHT D(L)-module sum e_i D(L). After commuting coefficients to the right, the same argument identifies the free left D(L)-module sum D(L)e_i. Work now in Q_K. The e_i remain right-linearly independent over Q_L by clearing a common right Ore denominator and using PBW. Set V=sum e_i Q_L. Every a in D(K) multiplies V on the left into V, as a e_i is in D(K). For nonzero a, that linear endomorphism of the finite-dimensional right Q_L vector space is injective (ambient division ring), hence surjective. Thus a^{-1} also acts on V, and 1 belongs to V. Consequently V contains every a^{-1}b, and hence all Q_K. The mirror proof works on the left.

**[Q_K:Q_L]_left = [Q_K:Q_L]_right = [K:L].**

Here L=k(F_1,F_2,F_3), K=k(x,y,z); the prior simple-root coordinate chart has generic root T and cubic cT^3-2T²+bT-2a over L=k(a,b,c). Irreducibility follows because the polynomial is linear in the algebraically independent variable a with unit leading coefficient, while it is primitive in T over k[a,b,c] (the constant T² coefficient is a unit). Alternatively the extension k(b,c)(T)/k(b,c)(a) has degree exactly three for the degree-three polynomial a=(cT³-2T²+bT)/2. The chart recovers x=2/P'(T), y=T-P'(T)/2, z=(2x-3x²y-c)/x³ generically, so K=L(T). Thus the extension of the image Weyl division ring has degree **3 on each side**, not degree six or a matrix factor of dimension nine. This statement is about fraction skew fields, not finite generation of the original global Weyl algebra as a module.

## 2. S3 closure and rigidity of deck automorphisms

Over characteristic zero the discriminant of the cubic, divided by 4, is b²-cb³-16a-27c²a²+18abc. As a quadratic in a, it has nonzero discriminant over k(b,c) (specialize b=0,c=1 to get -16a-27a² with distinct roots). Hence it is not a square in k(b,c)(a), even with algebraically closed k. The irreducible separable cubic therefore has normal closure M/L with group S3, degree six. K fixes a subgroup H of order two.

Uniquely extend the coordinate derivations to M. Every element of S3 commutes with them by uniqueness, so acts coefficientwise on D(M) and its fraction ring Q_M. The right vector space identification above is M tensor_L Q_L. For any subgroup G of S3 the averaging projection onto its fixed subspace is the extension of the usual field averaging projection. Therefore
```
 Q_M^S3 = Q_L,   Q_M^H = Q_K,
 [Q_M:Q_L]_(left,right) = 6,
 [Q_M:Q_K]_(left,right) = 2.
```
These are actual fixed division subrings, not merely numerical analogies. The finite-field splitting proportions 1/6,1/2,1/3 from pass 515 are the proportions of the respective S3 permutation types, with boundary corrections counted explicitly there.

To see that there is no hidden extra deck symmetry, the following elementary centralizer fact is useful. Give Q_M the order valuation inherited from the differential-order filtration. For a nonzero fraction A B^{-1}, the order is ord A-ord B and its leading rational symbol is sigma(A)/sigma(B) in M(ξ_1,...,ξ_n); this is well-defined by Ore common multiples and commutative associated graded. For t_i in L, [A,t_i] has principal component at order ord A-1 equal to ∂_{ξ_i}sigma(A), by the ordinary PBW commutation. The identity [B^{-1},t_i]=-B^{-1}[B,t_i]B^{-1} and Leibniz show the same derivative rule for fractions. If a nonzero fraction commutes with every t_i, all ξ derivatives of its leading rational symbol vanish. In characteristic zero its symbol is therefore an element of M, so its order is zero. Subtract that multiplication element; if the remainder were nonzero and still commuted with all t_i, it would have negative order while its leading symbol again had degree zero. Contradiction. Thus the centralizer of L in Q_M is exactly M; likewise in Q_K it is K.

An automorphism of Q_M fixing Q_L pointwise must preserve this intrinsic centralizer M and restrict to an L-automorphism of M. As it also fixes the derivations, that restriction completely determines it. Conversely each S3 element extends, so Aut_{Q_L}(Q_M)=S3. For the cubic Q_K itself, Aut_{Q_L}(Q_K)=Aut_L(K)=1 (a nonnormal separable cubic with S3 normal closure has trivial deck group). This is a concrete one-versus-six distinction on a named noncommutative cover; not a general automorphism-tower or halting theorem.

## 3. Prime center is exactly the cotangent map

Work over F_p with p odd; extend scalars to F_q, q=p^h. Denote the Weyl generators x_i,∂_i. PBW commutators immediately give its center as k[X_1,...,X_n,Theta_1,...,Theta_n] with X_i=x_i^p, Theta_i=∂_i^p: commutation with x_i forces every ∂ exponent divisible by p and commutation with ∂_i forces each x exponent divisible by p.

Let E_i be D_i acting as a derivation of k[x]. In characteristic p, E_i^p is again a derivation (intermediate binomial coefficients vanish). It annihilates all F_j because E_i(F_j)=delta_ij, and J is invertible, so E_i^p=0 as a derivation. In the abstract Weyl algebra, [D_i^p,x_j]=(ad D_i)^p(x_j)=E_i^p(x_j)=0. The order-p element D_i^p commutes with every x_j, so its PBW form consists only of multiplication plus coefficients times ∂_j^p. Its degree-p symbol is (sum_j (J^{-1})_{ji}ξ_j)^p=sum_j (J^{-1})_{ji}^p ξ_j^p. The multiplication term vanishes because applying the whole expression to the constant 1 gives zero. Therefore the exact identities in the abstract Weyl algebra are
```
 F_i(x)^p = F_i(X),
 D_i^p = sum_j (J(X)^{-1})_{ji} Theta_j.
```
The coefficient formulas use the fact that F and J inverse are defined over F_p; in general twist coefficients by Frobenius. This proves that the characteristic-p homomorphism maps center to center, and its contravariant map on center points is precisely the cotangent lift
**(X,Theta) -> (F(X),J(X)^(-T)Theta).**

For any field point of the target center and a source preimage X of its base point, exactly one covector solves the invertible linear matrix equation. Hence the fiber-size histogram of the 2n-dimensional center map is exactly the base histogram multiplied by q^n. For n=3 here the previous exact base formula gives
```
 C3 = q^3 (q-1)(q²+2)/6  if p != 2,3,
 C3 = q^5 (q-1)/6        if p = 3,
 C0 = 2C3,  C1 = q^6-3C3,  C2 = 0.
```
No p=2 claim: the determinant -2 is then zero, so this Weyl construction using inverse J is unavailable; the earlier characteristic-two polynomial base map still has its separate Mersenne fibers.

## 4. Each central matrix fiber is an isomorphism

For k=F_q or an algebraically closed perfect field of characteristic p, every rational center point has a unique pth-root vector (alpha,beta). The central reduction of A_n at X=alpha^p,Theta=beta^p acts on k[t_1,...,t_n]/(t_i^p) by x_i=alpha_i+t_i and ∂_i=beta_i+∂/∂t_i. It is the full matrix algebra M_{p^n}(k): the commuting operators t_i∂_{t_i} have the distinct eigenvalues 0,...,p-1 along that coordinate, giving spectral projectors onto the monomial basis, and multiplication/differentiation connects adjacent basis vectors by nonzero scalars. Hence all matrix units occur. The dimension p^{2n} of the PBW central quotient confirms injectivity.

At any source central character, the induced map from the target central matrix algebra into the source one is unital, and both are M_{p^n}(k); simplicity and equal dimension force an isomorphism. Thus the global nontriviality is entirely visible in the map of central characters: at an individual marked matrix fiber the quantum observer can recover everything. Over finite F_q, a target simple module with specified rational central character has exactly the number of source central-character lifts above calculated (0,1 or3). This is not an assertion about arbitrary non-rational simple modules or nonperfect fields. Over algebraic closure the triple-root boundary similarly misses exactly the base missing locus cross all covectors.

## 5. Direct replay of the cotangent finite-field census

Independently enumerated 4,023 source base triples and verified det J and J^T J^(-T)=I at each. Then enumerated every covector, a total **6,732,373 physical six-coordinate inputs**, not just base counts times an asserted factor. The target histogram matched the proof on all five fields:

p | C0 | C1 | C2 | C3
3 | 162 | 486 | 0 | 81
5 | 4500 | 8875 | 0 | 2250
7 | 34986 | 65170 | 0 | 17493
11 | 545710 | 952996 | 0 | 272855
13 | 1502748 | 2572687 | 0 | 751374

Replay with exact modular integer JS or other integer arithmetic: for each base x,y,z compute the displayed polynomial F and literal Jacobian partials; compute the cofactor matrix C and divide by -2 modulo p to get J^(-T); for each covector X,Y,Z increment the bucket (F,J^(-T)(X,Y,Z)); count size bins and include zero buckets. The direct checks evaluated each entry of the inverse product, not just determinant. This is a check of the center geometry; the noncommutative identity and matrix-fiber theorem were proved symbolically above.

## Numerical interpretation

There are three distinct appearances of small integers here, and they can be kept literal: cubic/degree3, S3 order6 of the closure (subgroup order2), and symplectic six coordinates obtained by cotangent doubling. The middle two towers coincide as an abstract finite group degree and a geometric dimension only numerically; neither yields the other. The matrix fiber over p=3 has size 27 by 27, while the center has 729 points and exactly 81 three-lift points. At p=7 the matrix is 343 by 343. These are the actual 3³ and 7³ arising from central reduction; the user's historical 27-versus-125 Moore/Pollock planes have different mechanisms. A named spectral or tiling aggregate may forget which sheet survives; the center retains the source character, while a single matrix fiber forgets the three-to-one structure. No inference about Fermat-prime exhaustion, Collatz, or unrestricted automorphism towers.
