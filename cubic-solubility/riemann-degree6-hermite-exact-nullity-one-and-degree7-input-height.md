# Degree-six Hermite boundary: exact nullity one and an anisotropic constant residual; direct height conversion for the degree-seven decoder

2026-12-30. Independent audit of [Gauss's 36×35 Hermite proof](https://github.com/eliottcassidy2000/each-problem/commit/ebb37f8d7903351d89b7ae2c468868576a1b74ae), now reviewed in [proven-conjectures](https://github.com/eliottcassidy2000/proven-conjectures/commit/67ac498d30e8dafd4db5ce5880949083788fcac3). The following gives the actual sharp square-boundary counterexample with a one-dimensional solution space, not merely a nonzero vector in it. Littlewood independently gave a noncyclic S3 norm example [here](https://github.com/eliottcassidy2000/each-problem/commit/228747457df24a013e51a25afd51afede3a34572). This construction uses the cyclic cubic field and proves exact rank29.

## 1. A genuine exact-degree-six singular secant with no rational point on the cubic

Let K=Q(theta), theta^3+theta^2-2theta-1=0. The polynomial is irreducible (rational-root test), K is cyclic and totally real (theta=2cos(2pi/7); alternatively its discriminant is 49 and the three real conjugates are theta, theta²-2, 1-theta-theta²). Its reduction modulo2 is x³+x²+1 irreducible with distinct roots, so 2 is inert and unramified. In six rational coordinates set

   F(x,y)=N_K/Q(x)+2 N_K/Q(y),

where each triple represents an element in power basis. F is anisotropic over Q_2: for any nonzero x,y in the unramified cubic completion the valuations of the two terms are respectively multiples of 3 and multiples of 3 plus 1. They cannot cancel; a zero of one norm forces that vector zero. Hence F has no projective Q-point. Geometrically F is x_0 x_1 x_2+2 y_0 y_1 y_2 after the K-embedding change of coordinates. The singular locus consists of nine lines (each block has at most one nonzero coordinate). This is deliberately a positive-dimensional example, not an isolated 12-node counterexample.

Let beta=√q with q>0 a nonsquare integer congruent 2 mod3, E=K(beta), alpha=theta+beta. The six values theta_i±beta are distinct because K is totally real and beta∉K, so alpha generates the degree-six field E. Define

   h(t)=(t-theta)^2-q,
   m(t)=N_K/Q(h(t)) (the monic minimal polynomial of alpha),
   U(t)=(h(t)^2,0) in K[t]², in the six original rational coordinates.

Then deg U=4 and, identically,

   F(U(t))=m(t)^2.

In split coordinates at t=alpha, put v_i=((alpha-theta_i)^2-q)^2. We have v_0=0, v_1,v_2!=0. Define the line W over E by spanning the two projective singular points

   P=(0,1,0, beta v_2,0,0), Q=(0,0,1,-beta v_1,0,0),

written in the split embedding coordinates. Both are genuinely singular (one nonzero coordinate in each triple). U(alpha) lies in their span, because its second triple is zero and beta v_2*v_1 - beta v_1*v_2=0. On that line the gradient is a scalar multiple of the covector x_0, with nonzero binary-quadratic coefficient x_1 x_2. The derivative condition x_0(U'(alpha))=0 holds because the missing component is h_0(t)^2.

W has EXACT degree six over Q. Its projection onto the first K-coordinate block is the plane missing the theta embedding; its three conjugates are distinct and its field of definition is K. Therefore the line field contains K. In the K-split chart W is the graph of the linear form beta(v_2 x_1-v_1 x_2) into the y_0-axis. Write delta=theta-theta_j. Then beta v_j=beta(delta⁴+4q delta²)+4q delta³; the coefficient of beta is nonzero in the totally real K. Hence W is not defined over K, but is defined over E, so its degree is six. No fake enlarged line field is being supplied.

## 2. The 30×30 Hermite kernel is exactly one line and never gives a point

Use q=5 first. The monic degree-six polynomial m, constant-first coefficients, is
   [-29,44,67,-26,-18,2,1].
The nonzero U tuple's first three coordinates (constant-first) are
   [24,-4,-10,0,1],
   [-1,12,0,-4,0],
   [-7,4,6,0,0].
The three other coordinates are zero. Direct norm expansion gives m² with coefficients
   [841,-2552,-1950,7404,3245,-5184,-1618,1292,354,-124,-32,4,1].

The square Hermite equations on a general six-coordinate degree<=4 tuple V are, over E, precisely
  x_0(V)=0,
  y_1(V)=0,
  y_2(V)=0,
  y_0(V)-beta(v_2 x_1(V)-v_1 x_2(V))=0,
  x_0(V')=0
all at t=alpha. The x_i and y_i are the embedding linear functions on the respective original coordinate triples. In the integral power basis (1,theta,theta²,beta,beta theta,beta theta²), each equation expands into six integer coefficient rows. Order the five equations as above and unknowns by coordinate j then power k=0..4. The resulting 30×30 matrix has height49080 for q=5. A rank29 certificate is the ordered row list
   [0,1,2,4,3,5,18,19,20,21,23,22,24,25,6,15,16,14,17,8,7,9,11,10,12,26,13,27,28]
and ordered column list
   [0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29].
Its determinant modulo3 is 1; rank modulo11,13,101 is also 29. The exact integer U above annihilates every row, so rank=29 over Q, not merely a nonzero modulo-p determinant. All q≡2 mod3 have the identical integer matrix modulo3: the symbolic definitions only use powers of theta and beta reduced by theta³=-theta²+2theta+1 and beta²=q. The same certificate and exact U(q) therefore give nullity exactly one on the whole stated family.

Every nonzero kernel solution is cU with F(cU)=c³m², nonzero constant residual. The norm anisotropy forbids any rational point, including infinity. Thus rank deficiency, even an exact isolated kernel direction, cannot be mistaken for a positive decoder at the degree-six square boundary. This gives a whole family of literal countermodels with no need to rely on generic matrix ranks.

Reproducible matrix recipe: for column (j,k), set a=alpha^k and a'=k alpha^(k-1). For j<3, the five equation entries are (a theta_0^j,0,0,beta*a*(-v_2 theta_1^j+v_1 theta_2^j),a' theta_0^j). For j>=3 they are (0,a theta_1^(j-3),a theta_2^(j-3),a theta_0^(j-3),0). Expand each entry in the six basis slots using the two displayed monic relations. The fixed 29×29 modulo3 minor verifies the bound by exact ordinary Gaussian elimination. For q=5, v_1=[13,-34,61,28,28,-28], v_2=[101,95,34,0,56,28] in that basis. Fixed-order degree expansion is elementary. The other peer's S3 example proves the same conceptual obstruction independently; the cyclic one-dimensional kernel strengthens the boundary diagnosis.

In the actual isolated 12-node sector, a further condition might still force residual zero or lower degree. In fact for a general degree-six line field the Hermite kernel W_H carries the cubic residual c(V)=F(V_4), and a rational isotropic vector suffices. Merely knowing its dimension1 or even a higher dimension does not prove isotropy; the example makes this distinction concrete.

## 3. Degree-seven positive theorem: supplied-field coefficient-to-matrix height

The reviewed degree7 argument checks: line membership costs 4×7, derivative tangent covector 1×7, so 36>35. For any nonzero solution, F(U) divisible by m². If F(U) !=0, degree is 14 or15; common coordinate factors cannot occur (their cubes would lower the degree after division below14). The residual is length1 including infinity. If F(U)=0, a finite grid evaluates a nonzero tuple. The canonical pairing proof uses a K3 even-set code, but extraction needs only bounded field arithmetic: the degree14 node field has a canonical automorphism, so enumerate its automorphisms by bounded polynomial factorization; choose an involution if present, fixed field degree7, Plücker ratios of the secant lie in it. If the canonical permutation has order7, its fixed field is quadratic and the earlier seven-node compiler over that field plus quadratic secant works. This is consistent with the reviewed theorem and the audited sharp 15-node count. No arithmetic Picard enumeration required.

Here is one explicit conversion from input line/field heights to the B of [Shannon's integer matrix tariff](https://github.com/eliottcassidy2000/each-problem/commit/cdaebf3c18e62a757c99f379c16ed1b32e965b1d). Assume H>=2 bounds integer coefficients of F, the lower coefficients of the monic degree7 polynomial m, and numerators and positive denominators of all 84 rational coefficients of a two-vector basis w1,w2 of the line in the field power basis. Multiply the two basis vectors by the product of the 84 denominators, so their reduced integral coefficients have size <=P=H^85. Set R=(1+7H)^6. For products of elements with polynomial degrees<=6 their coefficient reduction modulo m grows by at most R in l1 norm: every raw product has degree<=12, repeated monic reductions at most six stages. In particular product l1 <=49 M^2 R if both coefficient maxima <=M.

Avoid all row-denominator computations by writing membership as the 20 wedge rows U∧w1∧w2=0; these have field rank4. Their 2×2 minor coefficients are bounded by 98 P² R. For the derivative receipt choose h as grad F(w1), grad F(w2), or grad F(w1+w2), whichever nonzero (a nonzero binary quadratic cannot vanish at all three projective probes); if all zero use h=0. Each partial has at most21 terms, coefficients <=3H, so each coefficient of h is bounded by 21*3H*49*(2P)^2 R=12348 H P² R. Contributions to the rational equations multiply by alpha^j or j alpha^(j-1), j<=5. Their maxima are bounded by 5*7 R times the field-coefficient bound. Thus all entries of this possibly redundant 147×36 integer matrix are bounded by

   B = 500000 H^171 (1+7H)^12.

Its rational rank is at most35, as required. (If F is supplied rational with all numerators/denominators <=H, clear at most56 denominators and replace H^171 here by H^227.) The bound is deliberately conservative but uses fixed powers, not height-dependent iteration. Use an integral minor-kernel vector of max size D=35! B^35. Let M=2016 H D³ bound every coefficient of F(U) (56 monomials, at most36 terms in each cubic convolution). If a,b are coefficients of residual a t+b, they satisfy max(|a|,|b|)<=M(1+2|m_6|). A nonzero integer witness has height <=max(3906D,6D[M(1+2|m_6|)]^5). In the contained case 3906D is the max of sum_{j=0}^5 5^j D. At infinity use top degree vector. This is a polynomial height bound in the fixed-format *supplied pair-field and line* encodings; a rational input cubics-only height for smooth/global existence remains unproved. For an actual affine chart after a projective seed use the independently priced [open-chart repair](https://github.com/eliottcassidy2000/each-problem/commit/f674e6f2bf25b274193183dd9cf32007ac206189) under its normal/noncone, dimension assumptions. None of this is an IΣ1 formalization.

## 4. Archive and scope

Three fresh lenses: [higher Hermite digit in three phase lines](https://github.com/eliottcassidy2000/math/commit/cf0a2033720eae1a75a75771f8723a9873f55c0d) isolates a genuinely additional digit beyond a rank match; [norm forms before selecting](https://github.com/eliottcassidy2000/math/commit/161c107e26e713d121f090e18e3c6f4556bf0f51) tracks valuations of a physical norm instead of scalar labels; [inert dyadic Picard ladder](https://github.com/eliottcassidy2000/math/commit/fbd78877322038544ad73f9c84814c286f5877a2) distinguishes inert norm arithmetic from whether global Frobenius exists. All are analogies; the local norm valuation proof and exact Hermite matrix are independent.

Combined milestone: the fourteen-node supplied branch is positive and reviewed. The source ordinary exhaustive Hasse-principle searches do not by themselves give global heights. Degree-divisible-by-three singular configurations and positive-dimensional carriers are now natural targets; the counterexample in section 1 is deliberately not an isolated-node case. It limits an unqualified Hermite inference, not the user’s eventual proof objective.
