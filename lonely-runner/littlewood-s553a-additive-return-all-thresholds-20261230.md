# Transfer 1755 (S553a): all-threshold additive-return mass and exact maximizing phases

The archived [S553a, THM-393](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57898-L57906) already proves the exact threshold-1/4 additive-return formula via moving windows. The [independent coarea/Bernoulli proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e563fb1566e4f0b0ecd31b73da97aa57cb985f1) was transferred and audited in S552. Here we extend the named family to arbitrary threshold and determine exact maxima, not duplicate the archived result.

For coprime positive a,b let c=a+b. For 0≤h≤1/3 set L=1−3h and

    L0=(b−a)h, L2=L0−aL, L1=L0+bL.
    M_h=L² − B2({L2})/(ac) + B2({L0})/(ab) − B2({L1})/(bc).

For h>1/3 the safe set is empty. B2(x)=x²−x+1/6, made periodic. The formula quantifies mass, including measure-zero limiting witnesses.

**Proof.** The safe region in the two-coordinate torus for (a,b,c) is the two reflected triangles with lower vertices (h,h),(1−2h,h),(h,1−2h). The side length is L, so their total area is L². The normal bx−ay pushes the lower triangle to a continuous tent with specified ends and apex, height L/c, slopes 1/(ac),−1/(bc). Periodizing and sampling at integers gives the displayed B2 formula by exactly the earlier distributional second-derivative proof. For h=1/3 use continuity (two degenerate points), h=0 gives full torus measure, and h>1/3 the triangles are disjointly infeasible.

## Exact maximum and binding owners
Let R=(b−a) mod3, chosen in {0,1,2}. The maximum attained clearance is

    h* = 1/3                               if R=0,
    h* = 1/3 − 1/[3(b+2a)]                 if R=1,
    h* = 1/3 − 1/[3(a+2b)]                 if R=2.

The safe set at h* consists of exactly two reflected time phases, even if the speeds a,b coincide (the primitive equal case is a=b=1). At R=0 all three speeds bind. At R=1 the speeds a and c bind; at R=2 the speeds b and c bind.

Proof: write u=(b−a)/3. The normal projection interval of the lower triangle at h=1/3−ε is [u−(b+2a)ε,u+(a+2b)ε]. A witness exists iff that interval contains an integer. If u is integral it is hit at ε=0. Otherwise the nearest integers on either side enter at ε={u}/(b+2a) and ε=(1−{u})/(a+2b). For residue 1 the former is strictly smaller since a>0; for residue 2 the latter is strictly smaller since b>0. Thus only one extreme vertex of the lower triangle is hit. In residue 1 this is (h*,1−2h*), and in residue 2 it is (1−2h*,h*). In residue zero it is (1/3,1/3). Each vertex determines exactly one phase t because gcd(a,b)=1 and the torus kernel is parametrized once. Reflection gives the second phase; they are distinct because neither lower vertex equals its reflection. The third coordinate at either nondegenerate vertex is 1−h*. This proves the binding-owner statement.

A phase can be recovered by a single Bézout read: choose integers u_a,u_b with a u_a+b u_b=1, then t≡u_a x+u_b y mod1 for the selected vertex (x,y). No phase search is required. For (1,2,3) the maximum 1/4 is achieved only at 1/4 and 3/4; for (1,6,7) the maximum is 4/13 and exactly two phases, despite having the least positive measure at threshold 1/4. This separates extremal mass from maximal clearance.

## Replay
9,879 exact integer breakpoint checks: coprime 1≤a≤24, a<b≤30, thresholds H/D, 3≤D≤13, 0≤H≤floor(D/3). The formula was compared using B2 numerator 6s²−6sD+D² and integer common denominators, with every check agreeing.

Three lenses: [actual S553a](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57898-L57906), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), and [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Peer [upper-tail two-phase law](https://github.com/eliottcassidy2000/each-problem/commit/b66305d8c3016485f11592ed8ae243346de8c0c4) preserves binding sites in a related but different Farey family. Here the exact maximizing pair follows by first integer contact with a shrinking interval rather than by total mass. This is a complete additive-return result, not a proof for unrestricted triples.
