# Pass 489 / final index 4200: the Alpöge cubic, marked Frobenius twists, and rational-vs-geometric orbit counts

[Boxeph S140](https://github.com/eliottcassidy2000/math/commit/aa9aefb3a2c26700865876b44da058bd21e5f328), [renumbering and independent credit audit](https://github.com/eliottcassidy2000/math/commit/62ec175ceb4cc0a3b9348f751632e9ef0696f744). The source asks for an exact point-count law of its verified three-dimensional Jacobian counterexample, and extrapolates S3 from small primes. The counterexample is real, credited to Alpöge/Fable, not discovered here. Literature update: [Gao, arXiv:2608.00222](https://arxiv.org/abs/2608.00222), [alerad's Lean finite-field count](https://github.com/alerad/alpoge-lean/releases) and [collision variety / motivic class](https://github.com/shadybrook/jacobian-counterexample-research/blob/main/paper/main.md) already give the basic cubic, ordinary point count and (char≠2,3) motivic class. The following independent derivation resolves the *archived* question; the additional contribution here is a marked weighted-scaling/permutation twist and quotient-versus-rational-orbit count. No priority claim about the cubic, S3, ordinary count, Weyl lift or motivic class.

## 1. Cubic in one chart, with its missing projective root
Let (a,b,c)=F(x,y,z) be the source's map. On x≠0 set s=1/x, v=y+1/x, c=2x−3x²y−x³z. Direct substitution gives
 a=vs+v²−cv³, b=2s+4v−3cv².
Thus v is a root of H(v)=cv³−2v²+bv−2a, and H'(v)=2s. Conversely for every simple finite root v, recover s=H'(v)/2, x=1/s, y=v−s, z=(2x−3x²y−c)/x³. This is an inverse over every field of characteristic not 2. On x=0, F(0,y,z)=(z+4y²,y,0); there is exactly one point iff c=0. It matches the simple projective root infinity of H, because the quadratic coefficient −2 never vanishes. Thus fibers are exactly simple projective roots. Also det derivative of (s,v,c) wrt (x,y,z) is x, and det derivative of (a,b,c) wrt (s,v,c) is −2s; polynomial identity gives det JF=−2 everywhere. S140's three-point example is recovered from a=−1/4,b=c=0, roots ∞,±1/2. Triple roots never count as attained finite points.

Over the open base Y of distinct projective cubics, the off-diagonal ordered collision variety X labels the two named points, hence the third root, i.e. is the full ordered-root cover with free S3 action. Its c≠0 chart is G_m times a plane with three equality lines removed (normalize roots by c, their sum is 2). It is geometrically irreducible, giving generic S3 monodromy, not merely an inference from 9 sampled primes. The source sign involution acts between fibers over (a,b,c) and (a,−b,−c); it is NOT a generic deck transformation.

## 2. Exact counts over any finite field k of odd cardinality q
Put epsilon=1 if char(k)≠3, 0 otherwise. On c≠0, for a fixed c, ordered distinct triples of k roots have sum 2/c. Of q² ordered triples, subtract 3q repeated pairs and add 2epsilon common intersections. Every target counts six times. On c=0, the finite quadratic has q(q−1)/2 unordered distinct root pairs; infinity supplies a third root. Therefore
 I=#targets with 3 rational points = (q−1)(q²+2epsilon)/6;
 C=#X(k)=6I;
 #1-fibers=q³−3I, #0-fibers=2I.
This matches S140's data and previous literature. Over c≠0 the distinct target count is (q−1)(q²−q), because a repeated cubic has exactly one repeated root, rational, parametrized by its value. The c=0 distinct quadratics add q²−q. Thus G=#Y(k)=q²(q−1).

For a specified permutation π of the three ordered slots, count fixed points of π∘Frob_q on X(kbar). Write this count B_π:
- identity: C;
- transposition: G. Indeed on c≠0, choose rational root (q options), the other irreducible quadratic has prescribed trace and (q−1)/2 nonsquare discriminants. On c=0 infinity is rational and the same quadratic calculation applies. There are q²(q−1)/2 such targets, each has two compatible orderings for a specified transposition.
- 3-cycle: D=(q−1)(q²−epsilon). Directly, c≠0; choose the first root in F_(q³) with trace 2/c, then the other roots are prescribed conjugates in the required order. Trace surjectivity gives q² possibilities, of which epsilon lie in k (since trace there is multiplication by3). c=0 cannot have a 3-cycle. This is a literal trace-plane-minus-a-point count, not an assumed probability.

Thus D=3(G/2−I). For ordinary C, the c≠0 chart contributes (L−1)(L²−3L+2epsilon) and the c=0 chart contributes 3(L²−L) to its class in the Grothendieck ring; the normalization by c makes the three lines concurrent if char≠3, parallel in char3. This also recovers the published motivic class (L−1)(L²+2) for good characteristic and its char3 variant (L−1)L².

## 3. Weighted scaling twist: actual rational orbits versus rational quotient
For α∈G_m define R_α on source (α^(-1)x, αy, α²z), target (α²a,αb,α^(-1)c) and roots (αv,∞ fixed). It commutes with S3 and extends the sign at α=−1. Fix m|q−1, and let H≤S3 have h elements with t transpositions and u 3-cycles (h=1+t+u). Let K=μ_m×H act on X. All elements are rational over k.

First, EVERY twisted fixed count #Fix(R_α π Frob_q) equals B_π, independently of α: choose λ∈kbar× with λ^(q−1)=α^(-1). Conjugation by R_λ sends Frob_q to R_α Frob_q (check R_λ Frob R_λ^(-1)=R_(λ^(1−q)) Frob; one can choose the inverse λ if using the opposite direction of conjugation). Since permutations commute, the twisted counts do not depend on the scaling scalar. Equivalently all scaling twists are trivial by an explicit Lang parameter in the one-dimensional torus.

For the finite geometric quotient X/K, over k its rational points correspond to Frobenius-stable K-orbits on geometric points. The twisted Burnside count is # (X/K)(k)=(1/|K|) sum_g #Fix(g Frob_q). Proof: on a stable geometric orbit O, for each x there are |Stab(x)| choices of g sending Frob(x) to x; sum over |O| points gives |K|, and unstable orbits give none. Hence
  # (X/K)(k) = (C + t G + u D)/h.
Crucially this depends on H but NOT on m. For H=1,C2,C3,S3 these values respectively C,(C+G)/2,(C+2D)/3,G. Both C3 and S3 have G rational points, despite different generic geometric quotient degrees. This is an enumerative coincidence, not an isomorphism.

Compare the actual orbits of rational ordered points X(k)/K. Ordinary Burnside: nonidentity permutation alone is fixed-point-free. If α≠1, a fixed ordered triple under R_α π must have target b=c=0. Since a≠0 on the distinct-root locus there, α²=1; the only candidate is −1. Over such rational split axis targets (a is negative of a nonzero square) the roots are ∞,±sqrt(−a). R_−1 is exactly a transposition of the latter two, and for a specified slot transposition there are two fixed orderings. There are (q−1)/2 such targets; hence #Fix(R_−1 π)=q−1 for every specified transposition, zero for all other nonidentity combinations. Consequently
  # (X(k)/K) = (C + [2|m] t(q−1))/(m h).
These are NOT the geometric-quotient point counts. For m=2,H=C2, the ordinary count is (C+q−1)/4, rational geometric quotient count (C+G)/2, with asymptotic factors 1/4 vs 1 in q³. At q=7 the counts are 78 and300; at q=5 they are28 and104. This is an explicit noncommutation between quotient and rational read, even while the global sign, swap, and their product are fully recorded. The orders of all actions and stabilizer counts are stated rather than inferred from aggregate spectra.

## 4. Finite exact check
Use F_(p²)=F_p[T]/(T²−d), d a nonsquare. Enumerate triples a,b,c∈F_p for ordinary twist and a∈F_p, b,c∈T·F_p for sign twist. For each target enumerate all simple finite roots and infinity when c=0; keep exactly 3 roots in F_(p²). Frobenius acts by (i,j)->(i,−j); sign-composed by (i,j)->(−i,j). If all roots fixed there are six fixed ordered records; if one fixed and the others swap, two. Individual cases with an irreducible cubic do not appear in this quadratic extension, as desired. Exact results (p,nonsquare d, ordinary I/S/axis count, sign-twisted I/S):
3 | 2 | [{"I":18,"S":18,"axis":1},{"I":18,"S":18,"axis":0}]
5 | 2 | [{"I":108,"S":100,"axis":2},{"I":108,"S":100,"axis":0}]
7 | 3 | [{"I":306,"S":294,"axis":3},{"I":306,"S":294,"axis":0}]
11 | 2 | [{"I":1230,"S":1210,"axis":5},{"I":1230,"S":1210,"axis":0}]
13 | 2 | [{"I":2052,"S":2028,"axis":6},{"I":2052,"S":2028,"axis":0}]
17 | 3 | [{"I":4656,"S":4624,"axis":8},{"I":4656,"S":4624,"axis":0}]
These are finite checks of identity and transposition twists, not an independent formalization of all group quotients. The 3-cycle formula above follows directly from the trace-plane.

## Archive and peer bridge
- [Converse axes and signed orbit moments](https://github.com/eliottcassidy2000/abstract-structures/commit/62e9003b1b659046683050cca4aadde84d2d0882) keeps the paired converse act distinct from named arc inversion.
- [Frobenius ports and quotient stabilizers](https://github.com/eliottcassidy2000/abstract-structures/commit/df4f6ba90aeed002bb0a719cc363a7c60594ab0c) points to the issue of which marks survive a scalar quotient.
- [Anti-Burnside first-defect computation](https://github.com/eliottcassidy2000/each-problem/commit/5603c004b2947a86790c78783ef1156168a0c357) from the peer's current metagraph research is an exact contrast: a fixed-point register changes a finite orbit count; here Frobenius twists ALSO contribute to geometric quotient.
- Historical [signed cuts and simple symmetry](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/05-knowledge/results/session102_tournament_classification_20261029/switching/SIGNED_CUTS_AND_SIMPLE_SYMMETRY.md), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), and [trace versus named residue pairing](https://github.com/eliottcassidy2000/math/commit/8ba8f4178e9c126fa9d2eb82d22a4cdd6cc71704) are independent examples of retaining a literal comparison before summing.

Next: use subgroup and stabilizer strata to test point counts for broader Keller root carriers, or apply the same rational-descent mark separation to tournament diagrams in the absolute-shtuka project. No implication of JC2, DC1/DC2, Chan–Pak, Collatz or other unresolved conjectures.
