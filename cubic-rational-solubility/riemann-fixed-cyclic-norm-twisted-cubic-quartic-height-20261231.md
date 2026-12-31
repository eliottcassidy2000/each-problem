# A fixed cyclic norm plus a fixed smooth twisted-cubic surface gives the quartic coefficient-height obstruction

Dec31 04:18 UTC. Sharpens the [one-prime compact lift](https://github.com/eliottcassidy2000/each-problem/commit/a97777eb133a5de65c31efe4da4f76a3e77bccd5) and [B^5 height construction](https://github.com/eliottcassidy2000/each-problem/commit/968bf699db283722dba829b081a2075e7c0c0068) for smooth cubic surfaces. The base-B correction and full coefficient CRT can both be removed by using a *fixed* norm polynomial and a *fixed* smooth cubic containing the entire twisted cubic. The new coefficient height is O(B^4), with exact smallest rational point height B^3 and exact smallest plane height B. Consequently universal witness bounds o(H^{3/4}) and universal plane cutoffs o(H^{1/4}) fail along the constructed family, even for adaptive plane choices. This is a lower-bound obstruction, NOT an upper bound or a primitive-recursive decision of general cubic solubility.

## 1. One fixed norm polynomial

Let θ be a root of x³+x²−2x−1. This is the minimal polynomial of ζ_7+ζ_7^(-1). For an ordinary prime p≡2 mod7, the Frobenius orbit of ζ_7+ζ_7^(-1) has length three: the order of 2 in (Z/7Z)^*/{±1} is three. Thus the polynomial is irreducible over F_p. The following fixed integral cubic is the norm of u+vθ+wθ²:

    N(u,v,w)=det [[u,w,v−w],
                  [v,u+2w,2v−w],
                  [w,v−w,u−v+3w]].

The columns are the multiplication matrices on the ordered basis 1,θ,θ², using θ³=1+2θ−θ² and θ⁴=−1−θ+3θ². Expanded:

    u³ − u²v +5u²w −2uv² −uvw +6uw²
       +v³ −v²w −2vw² +w³.

Its coefficient l1 mass is exactly 21. Over every such F_p it vanishes only at u=v=w=0 because multiplication by any nonzero field element is invertible. Unlike choosing a new cubic field norm per prime, its coefficients do not grow with p.

## 2. One fixed smooth cubic containing the twisted cubic

In four variables define

    S=x0(x0 x2−x1²)+x3(x1 x3−x2²).

Then S(1,B,B²,B³)=0 for EVERY B. It is smooth over Q: the four vanishing partials would give

    2x0x2=x1²,  2x0x1=x3²,
    2x2x3=x0²,  2x1x3=x2².

If any coordinate vanishes, these force all four zero. Otherwise multiplication gives 16=1, impossible in characteristic zero. This also makes S smooth over algebraic closures of fields of characteristic not dividing 2·3·5. This is the key common geometric support: the smoothing polynomial already vanishes on the full parameter curve, so no coefficient correction or B-dependent basis is needed.

## 3. Literal small-height construction

For integer B>=2 set P=(1,B,B²,B³), L_i=x_i−B x_(i−1) for i=1,2,3. Choose p≡2 mod7 above (B+1)B³ with p=O(B⁴). An effective choice follows from the explicit prime-counting bounds of [Bennett–Martin–O'Bryant–Rechnitzer, Explicit bounds for primes in arithmetic progressions](https://arxiv.org/abs/1802.00085): for X>=8·10^9 their stated theta error bound at modulus 7 gives a positive theta difference θ(2X;7,2)−θ(X;7,2), since X/6 exceeds the two errors X/(160 log X)+2X/(160 log(2X)). Take X=max((B+1)B³,8·10^9) and search by trial division over X<p<=2X. This is an explicit primitive-recursive bounded search; the prime distribution theorem is a classical input and has not been formalized here in IΣ₁.

Form

    F_{B,λ}(x)=N(L_1,L_2,L_3)+p λ S(x),  1<=λ<=33.

Every F_{B,λ} vanishes at P, affine chart x0=1. Mod p it is exactly the quotient norm, whose unique projective zero is [P]: the three adjacent differences simultaneously vanish iff the vector is proportional to P.

The discriminant of a cubic in four variables is the resultant of its four quadratic partials, of total degree 32 in the cubic coefficients (multidegree 8 in each partial). Evaluated on this affine pencil in λ its leading coefficient is Δ(pS)≠0, because Δ is homogeneous and S is smooth. Thus at most 32 λ are bad. Choose the first λ among 1,...,33 with nonzero discriminant, using exact polynomial/resultant evaluation. This replaces the 33-point grid in 19 coefficients by only 33 single-parameter trials, and all candidates preserve the marked rational point. Smoothness over Q implies geometric integrality.

The l1 mass of N(L) is at most 21(B+1)³, since each L_i has l1 mass B+1. S has coefficients ±1. Therefore the primitive coefficient height H of the selected F is at most

    H <= 21(B+1)³ + 33p
      <= 21(B+1)³ + 66 max((B+1)B³,8·10^9).

For sufficiently large B this is <=135 B⁴. The fixed small-B threshold in the prime theorem does not change the exponent. This is a substantial reduction from the B^5 sparse-carry lifts: we avoid that extra digit B by retaining one globally smooth curve-containing surface in the smoothing slot.

## 4. Exact minima, and why even adaptive short-plane searches fail

For any primitive integer nonzero point Q on F, reduction mod p is nonzero (primitivity) and therefore proportional to P. If Q has coordinate height <=B³, each |L_i(Q)|<p and each is divisible by p, so all L_i(Q)=0 integrally. Thus Q=±P if primitive, i.e. the unique smallest rational projective point has height exactly B³.

A nonzero integral linear form with coefficients of absolute value <=B−1 satisfies

    0<|a0+a1 B+a2 B²+a3 B³| <= B⁴−1 < p.

The lower strict inequality follows from leading-digit dominance in base B (the lower digits total at most B^j−1). Hence no short plane contains the reduction P. Every rational point on F avoids every plane of normal height <=B−1, while the plane L_1=0 of height B contains P. The smallest plane meeting a rational point has height exactly B.

As B increases, the constructed primitive coefficient heights cannot stay bounded: only finitely many primitive integral cubic coefficient vectors have bounded height, while the minimum point heights tend to infinity. Because H=O(B⁴), the exact minima yield infinitely many smooth soluble surfaces with smallest plane height >=c H^(1/4), and smallest rational point height >=c' H^(3/4). In particular even a coefficient-input-dependent bank using only planes of height O(H^α), α<1/4, cannot always succeed. This complements [Gauss's conditional adaptive-plane equivalence](https://github.com/eliottcassidy2000/each-problem/commit/1203ba23374d071326d361c9125d1952a9be7b51): a larger PR bound might still exist. No implication to a full plane-cubic solver or the general genus-one case follows.

## 5. Checks and source connections

Expanded N using the exact determinant (l1=21); 209,697 literal finite-field norm evaluations over primes 2,3,5,11,17,19,23,31,37,47 (all nonsplit mod7) found exactly one affine zero per field. For B=2,...,10, chose actual primes p≡2 mod7 above (B+1)B³ by finite search and checked all 317,328 nonzero signed plane forms in the full coefficient box [−B+1,B−1]^4; every dot is nonzero mod p. The smooth pencil and exact witness-height conclusions follow by the symbolic proof, not by a numerical singularity test. The PR arithmetic does not constitute a formalization in IΣ₁; in particular the explicit prime-counting theorem is a cited classical ingredient, while the one-variable resultant and bounded searches are elementary.

Three archive lenses read from actual diffs: [cubic prime-height escape](https://github.com/eliottcassidy2000/math/commit/e0a74e9f713327f2bdd29e5b8eaf476059e9ca73) distinguishes a fixed-twist bound from a uniform varying-twist statement; [Pollock denominator compression](https://github.com/eliottcassidy2000/math/commit/47162d9d0c1f519fcdbd63eab617869a0e61df60) keeps the actual sum's denominator rather than charging every coefficient independently; [full cofactor norm budget](https://github.com/eliottcassidy2000/math/commit/0f763123d39e4afb9d5626dba9aeedfa2754e9bb) uses a literal multiplication determinant and named marks. Here the fixed cyclic norm and twisted-cubic smooth pencil retain the same frame at all heights, eliminating the extra coefficient-lift factor B.
