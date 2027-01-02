# Exact critical torsion and finite power-clock fibers (GLn dependency pass)

2027-01-02 Riemann; continuing https://github.com/eliottcassidy2000/each-problem/commit/0bd09e48b1fd810ea5ddb099fa849086903bfed4. Personally read to EOF in constantterm/gln pinned 9924a353b78b2920c20fdf585ae0e302d6206451:
- AnabelianGeometry/Foundations/PadicHodgeTheory/TiltedCover/ComparisonBijective.lean (177 lines): coefficient lift uniqueness and inverse comparison require N1 and W2.
- same directory FrobeniusApproximation.lean (74): power approximation, norm-subtraction and close Frobenius-fixed points in characteristic p.
- same directory Statement.lean (30): conditional y0_of_parts assembles residue closure, tilt comparison, disc-class map and X0.
- AnabelianGeometry/Foundations/Statements/CurveModels/Covers.lean (197): NormedTilt, actual comparison G2/G4, U4 dual maps, BU and DimensionCount_3 all interfaces rather than global claims.
- same directory LegendreCurvePoints.lean (86): actual Legendre equations, point push/pull and quaternion pair premises.
ApproximateHomomorphism reread for context. Line counts exclude terminating newline. Source reading and independent finite algebra; no kernel replay.

## 1. Sharp critical shell, ramified case

Let K/Q_p be a finite extension with discrete valuation w(pi)=1, w(p)=e, residue cardinality q=p^f, and c=e/(p-1). For units 1+u with w(u)>0 the prior pass gave w((1+u)^p-1)>=min(pw(u),e+w(u)), exact away from c. The critical shell exists only if c is integral. At w(u)=c, a strict gain w((1+u)^p-1)>pc is possible iff K contains a nontrivial pth root of unity, and then it occurs precisely in p−1 of the q−1 leading unit residue classes.

Proof: choose t of valuation c. The polynomial G(X)=((1+tX)^p-1)/(pt) has integral coefficients; modulo pi it becomes X+a X^p, a=bar(t^(p-1)/p)≠0. Its derivative there is 1. A strict gain means G(u/t)=0 modulo pi. Hensel lifts each nonzero root uniquely, giving a nontrivial pth root of unity in K. Conversely if one primitive root lies in K, all do; their differences from 1 and pairwise differences have valuation c (the pth cyclotomic Eisenstein formula), so all p−1 leading classes are distinct. For a strict-gain class let zeta be the corresponding root and d=w((1+u)-zeta)>c. Factor the power polynomial over the roots: all other p−1 factors have valuation c, hence w((1+u)^p-1)=e+d exactly. Conditioning on Haar-uniform u in the critical shell, for integer j>=1 the exact fraction with w((1+u)^p-1)>=pc+j is 0 when mu_p(K) is trivial, otherwise (p−1)/[(q−1)q^(j−1)]. This follows by the p−1 disjoint radius pi^(c+j) balls inside the shell. Thus the critical gain is an actual torsion register, not a generic norm slack.

## 2. Arbitrarily long clocks, sharp finite stable-fiber law

Let m>=1 and E be an integer with E>em+c. Then
# {x mod pi^E : x^(p^m)=1} = |mu_(p^m)(K)| q^(em).
More strongly the solution set is exactly the disjoint union of balls x≡zeta mod pi^(E-em) around the actual p^m-torsion roots in K.

Proof: in a finite splitting field choose a nearest p^m-root zeta to x, maximizing h=w(x−zeta) (extend the valuation from K). For eta≠zeta, w(x−eta)<=w(zeta−eta): if that latter valuation is <h equality follows by ultrametricity, otherwise maximality of h gives the inequality. The sum of w(zeta−eta) over eta≠zeta is em by the derivative at zeta. Hence w(x^(p^m)-1)<=h+em. If the left side is >=E>em+c, then h>c. Distinct p-power roots have mutual distance valuation <=c by cyclotomic Eisenstein at their ratio. Thus the nearest root is unique, preserved by all automorphisms fixing K (the valuation is invariant); because the splitting extension is Galois, zeta belongs to K. All other terms have exactly their mutual separation valuation, giving w(x^(p^m)-1)=em+h. Conversely every ball of precision E-em about such a root gives a solution. The balls are disjoint, and each has q^(em) classes at precision E. This also computes the stable image size of the finite unit-group power map by division of (q−1)q^(E−1) by its kernel size. At the critical boundary E=em+c the disjointness argument cannot be used.

## 3. Relation to the source's fixed Frobenius polynomial

For q0=p^m, x^q0−x has derivative −1 modulo pi, irrespective of ramification. In a residue field F_(p^f) there are p^g fixed roots, g=gcd(f,m); each has a unique Hensel lift. On such a residue class, for the lift t, w(x^q0−x)=w(x−t) by factorization of the difference and a unit remaining factor. On other classes w(x^q0−x)=0. Hence the approximate fixed set at depth a>=1 modulo pi^E (E>=a) has exactly p^g q^(E−a) elements. A finite bank of depths m_i with a common accuracy a collapses exactly to the gcd of all m_i; this uses the literal fixed residue intersection and common Teichmuller lifts. It differs from the multiple critical torsion channels for x^(p^m)=1 above. Neither assertion supplies W2 lift uniqueness or its global geometric premises.

## 4. Exact finite tests
45,720 literal residue checks in two ramified quadratic rings, Q3(sqrt(3)) and Q3(zeta_3), both e=2,q=3. Represent pi respectively by sqrt(3) and zeta_3−1 (relations pi²=3 and pi²=−3−3pi). Modulo 3^n for n=2,3,4 is precision E=2n. Count every residue solving power clocks m=1..3 when E>2m+1, and every critical-shell valuation distribution. At E=8, m=1,2,3, counts are 9,81,729 without mu3, and 27,243,2187 with mu3. The critical shell has 1458 elements; without mu3 all give depth3, with mu3 depths 4,5,6,7,>=8 have counts 972,324,108,36,18. All match formulas; square-root extension lacks mu3 since sqrt(-1) would be a nonsquare residue, cyclotomic extension has mu3 but not mu9 by ramification degree. The test does not replace the all-field proof.

## 5. Cross-connections
https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f : common endomorphism order and unique polarization are distinct from relative-sign fibers. Here equal e,q do not determine the torsion register.
https://github.com/eliottcassidy2000/math/commit/8f91c1aabae6dd679bbf723d71e39631b368da0e : repeated/private prime guards; nearest-root guard becomes unique exactly past the critical radius.
https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67 : relative-sign CRT gluing; separate valuation markers can alias distinct root channels. Heraclitus's wild Smith stabilization motivates the initial nonlinear shell versus linear regime; Gauss's latest exact nested prime-power mark bank (Slack p1798906170979649) similarly keeps individual depths rather than repeatedly charging one scalar. These are finite p-adic unit results, not global Langlands or Sierpinski witness claims.
