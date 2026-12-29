# The three-to-five transition: exact cubic fibers, a quintic obstruction and a Mondrian finite guard

Eliott's Dec 29 prompt joins [William Thompson's pinned cubic-homogeneous reduction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9) and [Freeman Slaughter's perfect Mondrian construction](https://github.com/FreemanSlaughter/perfect-mondrian). These are explicit and checkable breakthroughs, but the Jacobian construction is in dimension three (stabilized to 24), not a resolution of the dimension-two case.

## 1. Direct check and exact fiber coordinates

For the Alpöge–Fable map set r=1+xy and write the targets a,b,c as in Thompson's derivation:

    a=r³z+y²r(4+3xy)
    b=y+3x r²z+3xy²(4+3xy)
    c=2x−3x²y−x³z.

I independently expanded its sparse integer 3x3 determinant to the single term −2; then reconstructed all seven stable degree reductions over exact rational polynomials, verified the 17 coordinate identities R3=B gamma, all 54 monomials of the final 24-variable map are cubic, its last nonlinear coordinate is zero, and both 24-coordinate images equal the displayed point. In particular the stable equivalence plus the source's scaling identity proves det DG=1 without reliance on a numerical nilpotence estimate. I did not independently calculate the precise minimal nilpotence index 17; that sharper source claim is separate. Credit the original map to Alpöge, Mathew (question), Fable (construction), and the explicit cubic-homogeneous reduction to Thompson, not to this note.

On r≠0 let u=x/r. Direct substitution yields

    b=y+3au,
    c=2u−bu²+2au³.
    y=b−3au,  x=u/(1−uy),
    z=(a−y²r(4+3xy))/r³.

Thus every simple root of the cubic P(u)=2au³−bu²+2u−c gives exactly one preimage on this chart. Conversely its derivative is P'(u)=2(1−uy)=2/r, so precisely the repeated roots fail this chart. The map (x,y,z)->(u,y,a) has determinant r, and (u,y,a)->(a,b,c) has determinant −2/r; hence determinant −2 directly, extending polynomially over r=0. The familiar three-preimage target (−1/4,0,0) has u=0,±2, giving the three stated rational points. This is a global failure of injectivity despite an everywhere-invertible derivative.

On r=0, necessarily a=0, b=−2y≠0, x=2/b, and c=5x−x³z, yielding exactly one additional point for each target with a=0,b≠0. Over a=0,b=0 the remaining equation is linear. This fiber description is well known in the analysis of the example; see [Gao, 2608.00222](https://arxiv.org/abs/2608.00222) and [OpenMaths](https://openmaths.org/courses/jacobian-conjecture-and-affine-spaces/a-counterexample-in-dimension-three.html).

## 2. Exact finite-field fiber histogram (new deduction here)

Over any finite field F_q of characteristic >3, the number N_j of targets with exactly j distinct rational preimages is

    N_3=(q−1)(q²+2)/6,
    N_0=2N_3,
    N_1=q³−3N_3,
    N_2=0.

Proof: for a≠0 the cubic with leading coefficient normalized to 1 is arbitrary subject to its linear coefficient 1/a being nonzero. A fiber of size 3 corresponds to three distinct roots x,y,z with xy+xz+yz≠0. Of q(q−1)(q−2) ordered distinct triples, the number with xy+xz+yz=0 is (q−1)(q−5). Indeed choose x≠y, x+y≠0 in (q−1)² ways and set z=−xy/(x+y). Exclude z=x when x=0 or x=−2y and z=y when y=0 or y=−2x, four disjoint sets of q−1 each for char>3. There are no solutions with x+y=0 and x≠y. Dividing by 6 counts unordered triples, each giving precisely one target with a≠0. Cubics with repeated roots contribute at most one simple root, and a cubic with two distinct simple rational roots necessarily has three. For a=0,b≠0 the quadratic has two simple roots for exactly (q−1)/2 choices of c for each b; the r=0 point makes those fibers size 3, and all other such fibers size 1. For a=b=0 the fiber is size 1. Summing gives N3, and double-counting q³ source and q³ target points forces N0=2N3 and N1=q³−3N3.

In characteristic 3 exactly two rather than four exclusion sets survive, since −2=1; N3=(q−1)q²/6 and the other relations hold unchanged. The limiting proportions (0,1,3) are (1/3,1/2,1/6), the fixed-point histogram of S3 permutations, with an explicit finite correction. These are point counts, not a statement that each individual finite-field target has all algebraic roots rational. Exact replay of 385,019 source points over primes 5..47 and 27 over F3 verified the formulas; at q=5 the counts are (36,71,0,18) and at q=7 (102,190,0,51).

## 3. A precise 3-to-5 obstruction within this chart grammar

It is tempting to replace the cubic root carrier by a quintic while retaining the same 3-variable architecture. There is an exact obstruction in an explicitly delimited class.

Over characteristic zero take u=x/(1+xy) and any integer e, with a=r^e z+A(x,y), b=y+a h(u), c=p(u)+q(u)y+a k(u), where h,p,q,k are univariate polynomials over Q. Assume the three maps are polynomial in x,y,z and det D(a,b,c)=−2. (The symbol q(u) in this section is a polynomial, not field size.) Assume no other dependencies on y,a in c. Then e≤3; in fact only e=2 or 3 is possible, and for e=3 the elimination equation in u has degree at most 3.

Indeed, the chart determinant is −r^(e−2) times the derivative of c with respect to u at fixed a,b. With y=b−a h(u) that derivative is p'+q'y+a(k'−q h'). Hence it is exactly 2(1−uy)^(e−2). Treat u,y,a as independent rational variables. If e<2, the right hand side has a pole in y, impossible for an affine polynomial in y,a; if e>3 it has y-degree >=2, equally impossible. At e=2 coefficient matching gives p'=2, q'=0, k'=q h'; thus c after substituting b is an affine function of u plus a scalar multiple of b and constant times a, so generic degree 1.

At e=3 coefficient matching gives p'=2, q'=−2u, k'=q h'. Thus q=q0−u². Polynomiality of the z coefficient of b and c forces deg h,deg k≤3: r³ h(x/r), r³ k(x/r) cannot lose a pole from the highest-degree term at the generic divisor 1+xy=0. If h is nonconstant, k'=q h' forces deg k=deg h+2, so deg h≤1. Substituting y=b−a h yields c=p(u)+q(u)b+a[k(u)−q(u)h(u)] of degree ≤3. Constant h is harmless. This proves a rigid finite ceiling in this grammar: a quintic would require changing the guard r, allowing nonlinear source-target dependence, changing the affine z chart, or adding coordinates. It does NOT rule out a different planar counterexample or a three-variable degree-five cover in another grammar.

Compare prior [3–5–15 Moore interpolation](https://github.com/eliottcassidy2000/math/commit/c7deb62c1db4b68bd3d16a2d3552d5103dc0429a): three local choices versus five global colors and a missing integral digit are separate layers. The present obstruction says exactly which local polynomial chart cannot widen to five roots. It does not identify these objects.

## 4. Mondrian: finite contact guard versus global equality

Independently checked the linked [24-rectangle coordinates](https://github.com/FreemanSlaughter/perfect-mondrian/blob/main/construction/rectangular24_coordinates.csv), blob e9386d851af74b5c11b45cdc098ccc87fd8a9491. All areas are 8,870,400, canvas area is 212,889,600, all 276 interior-overlap comparisons pass, and no square or congruent pair occurs. Total area and disjoint interiors inside the canvas prove coverage. The source's global minimum-piece computation through 23 is a separate upstream claim not rerun here. The primitive integral pattern has gcd of horizontal coordinates and widths 1, and vertical gcd 2, giving 16128×6600.

For any primitive integer equal-area pattern of N rectangles with distinct widths w_i and common area A, changing axis scales to positive integers s,t gives a square or a rotated-congruent pair iff

    s/t = A/(w_i w_j) for some i<=j.

This follows from the two crossed side equalities and wh=A; i=j is the square condition. Ordinary same-orientation equality is impossible by distinct widths. Hence perfectness is a finite forbidden-ratio guard of at most N(N+1)/2 values, and every such pattern has a perfect integer realization by choosing s among the first N(N+1)/2+1 integers and t=1. This is sufficient only when an equal-area pattern of distinct widths already exists; not a proof of the minimal number of tiles for squares.

For the actual primitive 24-piece pattern, the 300 square/rotation contact tests give exactly 262 distinct forbidden ratios, max multiplicity 3. Ratio 1 is forbidden by pairs (1,11),(2,18); ratio 2 is forbidden by (4,14); ratio 1/2 is allowed. Thus minimum integral axis-scale product is two and the vertical doubling is the only scaling of product two that works. This is a direct exact independent calculation, not a global area-minimality assertion.

The common proof move is to preserve the named local invariant while making the lost global information explicit: the Jacobian stabilization preserves determinant AND transports an actual collision via reversible extensions, whereas the Mondrian scaling preserves equal areas and contacts but removes a finite set of aspect-ratio collisions. Distinguish those opposite effects. Both have dimension/size 24 in these published examples, but 24 is not a common invariant of the two problems.

Additional archive anchors: the [equivariant TRAP determinant factorization](https://github.com/eliottcassidy2000/math/blob/6e3ac8f6630914846d468973a347fc09cbb6993c/01-canon/theorems/THM-1320-trap-stratum-druzkowski-det-factorization.md) gives a different restricted planar safety theorem; [HYP-9261 graph carriers](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md) distinguishes a local transfer from a global orbit property. A finite certificate falsifying a universal statement is decisive only when its hypotheses are precisely those of that statement. This does not prove Collatz, the degree-57 Moore problem, the planar Jacobian conjecture or a five-Fermat-prime cutoff.
