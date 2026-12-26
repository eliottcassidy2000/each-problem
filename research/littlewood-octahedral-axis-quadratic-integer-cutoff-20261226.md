# S90f transfer: the marked axis of the octahedral quotient and the exact quadratic integer cutoff

Pass 677, index 413/raw 414. [Source S90f](https://github.com/eliottcassidy2000/math/commit/84a158352c2cc537e42afbdb45160607e436cad2). The source correctly identifies the octahedron's six vertices and a dihedral subgroup, but conflates axes, function equations and the full rotation group. An exact quotient gives a genuinely arithmetic 12/21 cutoff and a golden 343 value.

## Three actual axis choices

Let Q(z)=(1+z)/(1−z), N(z)=−z, R(z)=iz. D=<Q,N> has order 8, NQN=Q⁻¹, and fixes the antipodal axis {i,−i} as a set. The subgroup V=<N,z↦1/z> of order 4 has invariant y=z²+z⁻². Under Q, y goes to 2(y+6)/(y−2), an involution. Define

    h(z)=(y²+12)/(y−2) = (z⁸+14z⁴+1)/(z²(z²−1)²).

It is the sum of y and its Q-image. Its degree is 8, hence C(z)^D=C(h). The generators Q,R are rotations of the stereographic unit sphere through right angles about two perpendicular axes and generate the full 24-element octahedral rotation group O≅S4. One can see the order from its faithful action by determinant-one signed permutations of three coordinates. D stabilizes one unordered axis pair, of which there are three.

The classical [Klein octahedral quotient](https://webspace.science.uu.nl/~beuke106/Fermatlectures.pdf) in normalization with branch values 0,1,∞ is

    J(z)=(z⁸+14z⁴+1)³/[108 z⁴(z⁴−1)⁴]
        = h(z)³/[108(h(z)+4)].

The identity follows from (y+2)²/(y−2)=h+4. It proves Q-invariance and R-invariance follows directly from the powers of z in J. Degree 24 proves C(z)^O=C(J). The intermediary degree-three map is not a mere numerical echo: it forgets *which antipodal axis* was selected. Its three lifts at a given J are the roots of

    t³−108J t−432J=0.

Those marked roots are h(z), h(iz), h(iQ(z)), since the corresponding left cosets of D mark the three different antipodal axes. In terms of y they are

    h₁=h, h₂=−h(y−2)/(y+2), h₃=−4h/(y+2).

They sum to 0. The cubic discriminant is (1296J)²·3(J−1), and the intermediate map's branch sets are t=0 (index 3 over 0), t=−6 (index 2 over 1), t=∞ (index 2 over ∞); t=12 also maps to 1 and t=−4 to ∞, both unramified. These agree with factorization t³−108t−432=(t−12)(t+6)² and the derivative. Full octahedral ramification has indices (3,2,4) over (0,1,∞).

On the real axis apart from poles, y>2, h≥12 since h−12=(y−6)²/(y−2). The other two lifts are negative, so the positive root h of the cubic is unique even at J=1. Thus equality of J on real points is already equality of h and exactly D-orbit equivalence; a complex axis mark can be necessary, but the real restriction supplies it for free. This is why the eight real orbit points in the archive lie on one great circle, not in eight octant interiors.

## An all-order arithmetic classification at degree two

**Theorem.** For real algebraic z of degree at most 2 over Q, with h(z) finite, h(z) is an integer exactly on the two D-orbits

    z=√2−1: h=12, J=1 (four distinct real points);
    z=(√5−1)/2: h=21, J=343/100 (eight distinct real points).

No rational z gives finite integer h. Moreover J(z) is an integer on this same degree≤2 real domain exactly on the √2−1 orbit, where J=1.

Proof of the h claim. If h(z)=H∈Z, multiply denominators to obtain a monic integral polynomial of degree 8 with constant term 1,

    z⁸−H z⁶+(14+2H)z⁴−H z²+1=0.

Thus z is an algebraic unit; rational units are ±1, poles. If deg z=2 its other conjugate is ±1/z (norm ±1). Therefore y=z²+z⁻² is a rational algebraic integer, hence integer (>2). From h=(y²+12)/(y−2) we have

    y²−H y+2H+12=0,
    (H−4)²−(2y−H)²=64.

H≥12. The factor pairs of 64 with positive same-parity factors are (2,32),(4,16),(8,8); they give H=21,14,12 respectively and y=3,18; 4,10; 6. (The pair 1,64 has opposite parity.) For a real unit of degree 2, if norm +1 then y+2=(z+1/z)² is an integer square; if norm −1 then y−2=(z−1/z)² is an integer square. For y=4,10 neither test succeeds. For y=6,3,18 the latter squares are 4,1,16; solving the monic quadratics gives precisely ±(√2±1) and ±(φ,φ⁻¹,√5+2,√5−2). The two orbit identifications follow from D's explicit transformations (h constant and degree 8). Conversely those roots have the asserted values by substitution.

At the golden point the three axis marks are 21,−21/5,−84/5, with J=21³/[108·25]=343/100=7³/10². At the silver point the three marks are 12,−6,−6, so the axis overlap is a genuine branch, not an orbital coincidence. The octahedral quotient on the real quadratic integer h locus therefore selects precisely two real orbits. This is not a claim about arbitrary degree or arbitrary normalization.

For the J claim, if J(z)=I∈Z its defining degree-24 polynomial is again monic with integral coefficients and constant 1. For rational z it forces a pole; for quadratic z we again have y∈Z,y>2. The relation

    I=(y²+12)³/[108(y²−4)²]

implies all prime factors of y²−4 divide 16, since gcd(y²−4,y²+12) divides 16. Thus y−2 and y+2 are powers of 2 differing by four. The only possibility is 4 and 8, or y=6, giving J=1. All four corresponding silver points do have degree two. The theorem is an arithmetic explanation of a finite cutoff on this specific quotient, not a proof of a finite cutoff for Fermat primes or Hamilton values.

## Sharper degree-four cutoff and no cubic carriers

For H=h(z)>12 rational, the fiber consists of eight distinct real points, all rational Möbius transforms of z. Hence the number field ℚ(z) is a splitting field over Q of the degree-eight equation, with Galois group a subgroup of D4 acting freely: its degree is 2, 4 or 8, never 3 (or any other odd degree).

There is an exact test for degree at most four. The two radicals

    s=(y+2)/(z−z⁻¹),     t=(y−6)/(z−z⁻¹)

have squares H+4 and H−12. Q acts by (s,t)↦(−s,t); N acts by (−s,−t). Their common sign kernel is <Q²>, the center of D4. If neither H+4 nor H−12 nor their product is a rational square, the two radicals generate a biquadratic field and the Galois subgroup must surject onto the full four-element sign group. It cannot have order four: every subgroup of order four in D4 contains Q² (cyclic rotations, or either reflection Klein group). Hence the field has degree eight. Conversely a square among those three quantities makes the sign image at most order two, forcing a subgroup of order at most four. For integer H>12 the product-square case is only H=14 or 21 by the factor-pair calculation above. H=21 gives degree two; H=14 and all other H>12 with H−12 or H+4 a square give degree four. H=12 is the separate branched quadratic locus. Thus the explicit infinite degree-four integer values are the two square shifts, H=k²+12 (k≥1) and H=k²−4 (k≥5), omitting 21 and adjoining 14. This is a complete cutoff below degree eight, not just a finite census.

## The unmarked integral cutoff in degree at most four

In fact J integer has no new real degree-four solution. Suppose J=I>0 integer and [Q(z):Q]≤4. The marked cubic splits in Q(z), because the three h-values are rational functions of y. It must have a rational root t (an irreducible cubic factor would force degree divisible by 3). This root is integral since its equation is monic. Therefore t+4 divides 64, and I=t³/[108(t+4)] must be a positive integer. The possible positive root candidates are 12,28,60 (real positive h≥12); negative candidates are −5,−6,−8,−12,−20,−36,−68. Direct integer divisibility leaves only I=1 (t=12 or −6) and I=2 (t=−12). I=1 is already the silver orbit. I=2 has marked roots −12 and 6±6√3. For a real z choose w=z or Q(z) such that h(iw)=−12. Then Y=w²+w⁻²>2 obeys (Y²+12)/(Y+2)=12, hence Y=6+4√3. Put s=w+w⁻¹, t'=w−w⁻¹. Then s²=8+4√3 so s=±(√6+√2) and Q(s)=Q(√2,√3), of degree four. But (t')²=4+4√3 becomes negative under the conjugation √3↦−√3 in this totally real field, so t' is not in Q(s). Therefore Q(w) has degree at least eight (indeed exactly eight since adjoining t' suffices), and Q(w)=Q(z) as Q is rational Möbius. This excludes I=2 at degree≤4. Thus the unmarked finite integral cutoff is still only J=1 even though infinitely many marked integer h values arise in degree four.

## Spectral-family correction: the 125 and 11² echo

For the source transfer family f_x(λ)=λ³−λ²−xλ−x, its discriminant is 4x(x²−11x−1). The real ramification parameters are x=0 and (11±5√5)/2 = φ⁵,−φ⁻⁵. The golden values φ−1,−φ are *critical λ coordinates*, not x coordinates: solve x=λ²(λ−1)/(λ+1) and differentiate, obtaining derivative 2λ(λ²+λ−1)/(λ+1)². At the actual two nonzero branch parameters y=φ¹⁰+φ⁻¹⁰=123, the D-invariant is

    h=15141/121 = 125 + 16/121.

Thus the user's 5³ and 11² appear together in the literal marked quotient of the actual branch parameters. This connects the golden critical values to the cubic transfer without claiming the unrelated spectral/Platonic structures are identical. The archive's finite positive-x scan did not reach the positive degeneracy (≈11.09); its listed branches as x were incorrect.

The source's D4 subgroup poset is also not a Tits building just because subgroups commute; the symmetry lines do not establish a unique theory, and a product of a real 3-dimensional octahedron with an (n−2)-cube has dimension n+1, not n (using only the surface would not be a convex octahedral polytope). No tournament reconstruction from an adjacency characteristic polynomial is inferred.

## Reproducibility and links

Exact rational replay for all 3,930 reduced positive fractions a/b with a,b≤80, a≠b: invariance under Q, no h or J integer, all three roots of the marked cubic and zero sum checked by integer fraction arithmetic. The proofs are unbounded and include algebraic quadratic inputs, not extrapolations of this rational scan.

- [Level 11 golden crystalline defect](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/05-knowledge/results/riemann_level11_crystalline_golden_defect_etale_all_depth_pentagon_20261211.md) keeps golden cross-ratios separate from rational Frobenius data. The present real-rational orbit obstruction parallels that distinction.
- [Platonic prime symmetry archive](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/04-computation/platonic_primes_s116k.py) distinguishes (2,3,4) and (2,3,5) spherical symmetry; this quotient's explicit order 24 is the former group.
- [Pivot-six spherical/flat transition](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/04-computation/pivot_six_s90w.py) gives another finite change of regime; here the cutoff comes from a difference-of-squares divisor bank rather than angle deficit.
- [Peer's two-portal spectral alias](https://github.com/eliottcassidy2000/math/commit/07f5b61fb68bb0393bb3c2150bf66a3445ec125a) similarly keeps a named axis/fan when an unmarked invariant merges distinct contexts. This is a comparison of observer architecture, not a theorem identifying the two constructions.

Next question: classify real degree-eight integral J values. The first new value J=2 has an explicit degree-eight orbit; the rational-root test still gives a strong restriction when the cubic splits in a 2-power degree field.
