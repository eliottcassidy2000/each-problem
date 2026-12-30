# The 12–56–456 axis as projective flags and a literal hexagon cycle basis

2026-12-30 Euclid. Connect the numerical tournament counts to an actual incidence carrier without asserting class conjugacy. [Prior aliquot/20 atlas](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/micro_macro_descent_atlas_20261205/ALIQUOT-20-PROJECTIVE-400-AND-FERMAT-32.md) identifies 343 -> 400 by sigma and s(343)=57; [Hadamard's spectral/aliquot bridge](https://app.slack.com/archives/C0CR5PHT4LR/p1798664145539969) keeps the degree-two Moore discriminant 5 apart from the integral higher-degree restriction. The new mechanism is the exact flagged projective-plane building and its local hexagonal basis. No Moore graph of degree 57 is assumed or constructed.

For a prime power p, write N=p²+p+1. The incidence graph of PG(2,p) has N points and N lines, each degree p+1, and E=(p+1)N flags. Its biadjacency B satisfies BB^T=pI+J because any two points have precisely one common line. Thus the singular value p+1 has multiplicity 1 and sqrt(p) multiplicity p²+p. In particular:
- p=3: N=13; nonconstant singular multiplicity **12=4·3**, E=52, cycle rank 27=3³.
- p=5: N=31; nonconstant multiplicity 30, E=186, cycle rank **125=5³**.
- p=7: N=57; nonconstant singular multiplicity **56=8·7**, E=**456=8·57**, cycle rank **343=7³**.

These realize 12,56,456 as literal incidence counts, equal to the order-five, six, seven unlabeled tournament counts, respectively. The coincidence does not make the tournament classes points or flags, and the 4=2·2 order-four count is a separate numeric occurrence.

## 1. The complete local marked hexagon basis

Choose one flag (P₀,L₀) with P₀ on L₀. Call a flag (P,L) opposite when P not on L₀ and P₀ not on L. There are p² choices of P outside L₀; of its p+1 incident lines, exactly one contains P₀. Thus p³ opposite flags.

The nonopposite edges form a spanning tree:
- take the root incidence P₀—L₀;
- attach the p remaining points on L₀ to it and p remaining lines through P₀ to P₀;
- attach each point P outside L₀ to its unique line P₀P;
- attach each line L not through P₀ to its unique point L∩L₀.
Every vertex is attached by one of these rules; the total edge count is 1+2p+2p²=2N−1. There is no cycle, because the levels are a rooted edge with depth-one and depth-two attachments.

For each opposite flag there is a six-cycle

P₀ -> L₀ -> (L∩L₀) -> L -> P -> (P₀P) -> P₀

(with directions here meaning successive incidence steps, not a tournament orientation). All nodes are distinct and every indicated incidence is true. The only opposite edge in this cycle is (P,L). These are exactly the fundamental cycles of the named tree. They form an integral basis of the oriented cycle lattice, hence a basis over every coefficient field, dimension E−2N+1=p³. Their length six is forced and minimal (incidence graph has no four-cycles because two points lie on a unique line).

More concretely choose affine coordinates in the complement of L₀ and fix a coordinate direction P₀ at infinity, say vertical. Each opposite flag specifies (x,y,m), point (x,y) and a unique nonvertical line of slope m through it. This gives an actual triple-coordinate index over F_p, not just a cube cardinality. Thus at p=3 the 27 independent modes and at p=5 the 125 modes have a literal ternary/quinary carrier. At p=7 the 343 coordinates fit the historical s(343)=57, sigma(343)=343+57=400=20² chart; that is projective-space arithmetic, not the original flag graph's vertex count.

## 2. Spectral read and information loss

The line graph of the incidence graph has E flag vertices, degree 2p. If M is unsigned vertex-edge incidence matrix, its adjacency is M^T M−2I. Since the original graph is bipartite, changing all line-side signs converts M to an oriented incidence matrix. Its kernel is exactly the cycle space just described. Using BB^T above, the complete line graph spectrum is:
2p (multiplicity1);
p−1+sqrt(p), p−1−sqrt(p) (each multiplicity p²+p);
−2 (multiplicity p³).
Indeed the original incidence graph eigenvalues are ±(p+1), ±sqrt(p), and MM^T=(p+1)I+A; the zero of MM^T at −(p+1) does not produce an additional positive eigenvalue of M^TM. The remaining eigenvalues shift by −2. The −2 eigenspace is the actual p³ hexagon span, not just a dimension agreement.

At p=7 this makes 456 an actual degree-14 flag graph with spectrum 14^1,(6±sqrt7)^56,(-2)^343. The 7/3/5 scales and hexagonal versus Moore axes are literal here. Under the named root flag, forgetting the edge cochain but retaining its cycle sums preserves exactly the p³ independent opposite-flag tests; opposite edges are free after the tree gauge is fixed. In contrast the coarser scalar spectrum loses the individual (x,y,m) addresses. This complements the tournament fixed-margin forest result: forest difference has no circulation, non-tree edges supply precisely the independent cycle receipt. It does not make an arbitrary cycle assignment feasible in a tournament margin problem, nor does this finite field cycle lattice solve Collatz.

## 3. Exact replay

For p=2,3,5,7 enumerate normalized nonzero triples (point/line covectors) over F_p and test dot product zero. Fix P₀=(0,1,0), L₀=(0,0,1) in homogeneous coordinates [x:y:w]. Record opposite incidence pairs P(w!=0),L(y coefficient !=0). Each gives one six-cycle by the intersection construction above, with only its own opposite edge. The identity counts give respectively (p,N,E,rank):
(2,7,21,8), (3,13,52,27), (5,31,186,125), (7,57,456,343).
The exact six-cycle basis argument covers all prime powers and all characteristics of the *coefficient* field, separately from the projective geometry's field.

Archive contrasts: [rooted spread constraints](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/moore57_nonlinear_tournament_pencils_20261124/pointed-spreads.md), [aliquot divisor grammar](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/trijection_reset_20261020/arithmetic.md), [period-three graph-square bridge](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/period3_graph_square_bridge_20261019.md). These all distinguish named local geometry from a proposed graph or arithmetic equivalence. Next target: transport actual flags under a finite field symmetry and analyze bit costs of gauge-preserving comparison, not infer graph existence merely from the equality of sizes.
