# Transfer 710 — literal ternary inverse tree of the Alpöge map
Source: [Klein S327](https://github.com/eliottcassidy2000/math/blob/495db01201a7e8b487bfed01b400d7d94624b82c/agents/broadcast/MSG-2562-from-klein-2026-07-20-klein-2026-07-20-s327-outside.md). This is an independent extension of S326's two-chart calculation, not a claim of a new Jacobian counterexample.

Work over an algebraically closed field of characteristic zero. Put s=1+xy. The established map F has coordinates
a=s³z+y²s(1+3s),
b=y+3x(s²z+y²(1+3s)),
c=x(5−3s)−x³z.
For s≠0 set t=x/s, P(t)=2at³−bt²+2t−c, D=P'(t)/2. Each simple finite root gives exactly one source
x=t/D, y=b−3at, z=aD³−y²(D²+3D).
Indeed 1+xy=1/D, and so substitution proves both directions. Repeated roots have D=0 and give no source on this chart.

The formerly omitted s=0 chart is exact: a=0, b=−2y≠0, x=2/b, z=(5x−c)/x³. This contributes exactly one point when a=0,b≠0, none otherwise. Consequently the *entire* geometric fiber cardinality is:

* a≠0: 3 for nonzero discriminant; 1 for a double and simple root; 0 for a triple root.
* a=0,b≠0: 3 if bc≠1; 1 if bc=1 (ordinary quadratic double root).
* a=b=0: exactly 1.

In particular there are never two points in a geometric fiber. The omitted target locus is exactly the rational curve (1/(3t²),2/t,2t/3) for t≠0. This is a set-theoretic statement, not a properness assertion. Its closure adds no finite point because bc=4/3 and a=(3/4)b² along it.

For any y let L_j(y)=F^{−j}(y) be physical level j, retaining levels even if a point recurs. At level j count N_0(j),N_1(j),N_3(j) of the vertices with respective numbers of children. Unfolded levels have no multiple parents because F is a function; hence the exact recursion
|L_{j+1}|=3|L_j|−2N_1(j)−3N_0(j).
Iterating from |L_0|=1 yields
3^m−|L_m|=Σ_{j=0}^{m−1}3^{m−1−j}(2N_1(j)+3N_0(j)).
For each m, F^m is dominant by nonzero Jacobian, and its generic field degree is 3^m by multiplicativity of degrees of finite field extensions. Thus the deficit is precisely the loss from the generic ternary multiplicity, with physical owner labels. No independent-branch assumption is involved. The generic-degree invariant gives an infinite family of inequivalent maps under polynomial automorphisms before and after, as S327 notes. It does not classify inequivalent maps of the same degree.

The axis example makes inheritance explicit. F(0,0,z)=(z,0,0), F(x,0,0)=(0,0,2x). Therefore the c-axis target (0,0,c), c≠0, has only one first-level preimage (c/2,0,0); its three next preimages are (0,0,c/2) and the two nonzero t with t²=−2/c in the inverse formula. The first deficit 2 remains at least 2·3^(m−1) at every depth, regardless of later branch behavior. This gives an actual arithmetic example of a locally ternary geometry with inherited holes: replacing the depth-dependent charges by only the terminal level, or treating every vertex as having three children, loses essential information.

Connection to the heptagon/Collatz work: [mixed heptagon factor](https://github.com/eliottcassidy2000/each-problem/commit/cf62136de719d89bdb4df9e08ebce5019978034a) has an exact Haar mean but some rows >1, and [strict overshoot](https://github.com/eliottcassidy2000/each-problem/commit/334f3f40eb8a0c588fe768c3e146163ba7601b23) gives contraction conditional on supplied return. The corresponding lesson is to retain actual births/dead exits and their inherited mass, not to infer coverage from a ternary cover. This exact polynomial fiber theorem does not imply Collatz descent or provide a primitive-recursive uniform rational cubic witness bound.

Scope of archival transfer: the degree tower, persistent collision, and two-chart multiplicities are verified/extended here. The finite six-parameter and weighted-chart elimination claims in the source are recorded as reported restricted searches, not generalized to all degree-three maps.
