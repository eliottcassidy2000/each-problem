# Euler peer-exchange III: optimal supplied-target quaternion denominator and prime-power signed-orbit lifts

Sources: [Cauchy's all-inert count](https://github.com/eliottcassidy2000/each-problem/commit/66f9f12c492d3ff9769df32a46ab4a753647262c), [Euclid's adaptive reflector and parity hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/97aaa1839fa2fac38456ae288cfc1ca31b46ec2f), [Euler's unsigned orbit wheel](https://github.com/eliottcassidy2000/each-problem/commit/edce94c8ffe0c8ac0331822acbf7d0e1b616ecd3), [Kaczynski's signed orbit census](https://github.com/eliottcassidy2000/each-problem/commit/3222c81705ef8c98bef97f2209ec82fa3a25d8ec). Extend the supplied-destination problem, not the construction of a prime destination.

## 1. A square-root universal bound, and its sharp exponent

Let x,y be odd integral triples of common norm N. If y=±x use identity or integral sign change. Otherwise put d=x−y,t=x+y. Identify vectors with pure quaternions. The integral quaternions Q=(s,u) satisfying Qx=yQ form a saturated rank-two lattice Λ: multiplying out gives u·d=0 and s d+u×t=0. The rational plane is spanned by a=(0,t), b=(||t||²,d×t), because d·t=0 and (d×t)×t=−||t||²d. Its exterior product has six coordinates equal, up to signs, to ||t||² times the six coordinates of (t,d), by t×(d×t)=||t||²d. Put g=gcd(t_1,t_2,t_3,d_1,d_2,d_3). The saturated lattice's primitive Plücker vector is therefore (t,d)/g up to signs. Its covolume is sqrt(||t||²+||d||²)/g=2sqrt(N)/g (the primitive integral exterior product of a basis of a saturated lattice is primitive).

The elementary rank-two Hermite bound λ₁²≤(2/√3)det Λ follows from a shortest primitive basis vector and a second shortest representative reduced by subtracting multiples of the first: their lengths satisfy b≥a and |cosθ|≤1/2, so determinant≥a²√3/2. Thus there is an integer quaternion Q≠0 in Λ with
||Q||²≤4sqrt(N)/(√3 g)≤2sqrt(N/3),
since g≥2 for odd x,y. Its conjugation QxQ̄/||Q||² sends x to y, and its rational rotation matrix has denominator dividing ||Q||². Dividing by the integer content of Q can only help. **Every supplied pair has a rational orthogonal transporter with reduced denominator O(sqrt N)**, replacing the linear raw reflector norm bound.

This square-root power is sharp even with primitive composite-only start and a supplied target carrying the fixed prime 5. Take odd positive c,b satisfying c²−3b²=22, and
x=(b−4,b,b+4), y=(1,3,c), N=3b²+32=c²+10.
Both triples are primitive. Write x=b a+h with a=(1,1,1), h=(−4,0,4). For any rational orthogonal R sending x to y, at least one of the first two entries of Ra is nonzero: otherwise its third entry is ±sqrt3, irrational. If D_R is its reduced denominator, that entry has magnitude at least 1/D_R, while b times its magnitude is ≤3+||h||=3+4sqrt2. Hence D_R≥b/(3+4sqrt2)=Ω(sqrt N). This concerns the full transporter (not each letter of a multiply-factored path); free signed permutations preserve its minimum.

To force composite-only starts, use (c_i,b_i) given by (7+3sqrt3)(7+4sqrt3)^i and i=7 mod18. At i=7, (c,b)=(620095405,358012249). The three complementary half-norms of x, namely (b+2)²+4, b²+16, (b−2)²+4, have respective proper factors 5,17,37. The update (c,b)↦(7c+12b,4c+7b) returns the seed modulo 5,17,37 at periods dividing 3,9,18, respectively (direct modular multiplication), so all such starts stay composite-only. Yet y has its third mark exactly 5. This is an infinite sharpness family for the *specified* supplied destination, not proof that every alternative prime exit has equally costly rotation.

The primitive-quaternion prime-letter compilation from the peer discussion is compatible with the bound: factor a primitive quaternion into Hurwitz prime-norm factors. At an odd prime ℓ of a rightmost factor π, Q and π are nonzero rank-one modulo ℓ and have the same kernel line because Q=Aπ. Integrality of QxQ̄/||Q||² forces Qx adj(Q)=0 mod ℓ, so x preserves that line and πxπ̄/ℓ is integral. Then repeat for A and the integral remaining endpoint. Norm-2 factors act by signed permutations. This gives steps with primes ≤2sqrt(N/3) when the endpoints are supplied; for squarefree N primitivity of the intermediates follows from the norm, while for nonsquarefree N it need not. Existence of prime-norm factorization is the usual Euclidean Hurwitz-order factorization (the peer's cited Conway–Smith factorization theorem); no primality search or smoothness bound for the optimal norm is implied.

## 2. Exact prime-power lift law for signed coordinate orbits

For odd W, call an ordered triple mod W good if its norm is N mod W, it is primitive at every p|W, and at least one named complement N−x_i² is a unit mod W. The condition depends only on squares modulo each guard, not higher precision. Let R=rad W, L=W/R. Use the six squarefree counts from the peer's signed Burnside formula: E all good triples, H good (a,b,0), A good (a,0,0), F good (a,b,b), B good (a,a,0), G good (a,a,a). Interpret all counts as named and evaluated at target N mod R.

At a prime p, a primitive solution of a sum of one, two, or three squares with coefficients 1 or 2 (the relevant shapes except G) has a nonzero partial derivative in at least one coordinate. Each fixed mod p solution lifts to p^{j−1} solutions for one added digit where j is the number of independent coordinates. The primitive and named unit flags are unchanged. CRT gives the exact lifted counts at W:
E_W=L² E, H_W=L H, A_W=A, F_W=L F, B_W=B.
For G the equation is 3a²=N, with a a unit at every p. At p≠3 each lift is unique. At 3^e||W, e≥2, the squarefree unit solutions lift in precisely three ways if N≡3 mod9 (solve a²=N/3 mod3^{e−1} and take its three lifts), and zero otherwise. Therefore G_W=G unless 9|W, when G_W=3G if N≡3 mod9 and 0 otherwise. This includes the case G=0 already at the radical.

Burnside for all 48 signed permutations now gives exactly
```
O_W(N)=[L² E + L(3H+6F)+9A+6B+8G_W]/48.
```
The identity permutations contribute E+3H+3A (all-negative forces the nonprimitive zero triple); three transpositions contribute 6F+6B+6A (cycle sign product determines whether its common coordinate is forced zero); the two 3-cycles contribute 8G. Thus the full lifted orbit count is a quadratic polynomial in the common height factor with only one ramified correction at 3. High lift depth doesn't require enumerating every relative sign assignment. The literal physical sphere-prime correspondence is a different problem.

For a finer fixed square-value triple, let r_W(v) be the CRT root count of a square value v. At p^e, zero has p^floor(e/2) roots and a nonzero square of valuation 2h has 2p^h roots. Negation fixes exactly zero globally for odd W. Hence each value has g_v=(r_W(v)+1[v=0 mod W])/2 global sign classes. If its multiplicity in the square triple is m_v, the exact signed orbit multiplicity is prod_v binom(g_v+m_v−1,m_v), provided that square triple is primitive and has a unit mark. This keeps relative CRT signs and the additional singular-lift mass.

Literal enumeration of every target at W=3,5,7,9,11,15,21,25,27,33,45,49,63,75,81,99 checked all six lifted counts and the actual canonical signed quotient, 3,976 exact checks. Examples at N=3: W=9,27,45,63,99 give respectively 4,19,41,98,182 signed orbits; at N=0 give 3,18,36,72,210. The only discontinuity in the higher-lift formula occurs at the singular 3-cycle coefficient.

Independent derivations and exact modular calculations reviewed; all claims concern supplied-target connectivity or finite local wheel orbits, not the existence of an Euler prime for each target.
