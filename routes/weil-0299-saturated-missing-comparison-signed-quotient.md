# S98 transfer — classification and signed quotient test for maximal missing-comparison symmetry

Chronological 299/5415, index4944. Source [S98 missing comparison grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/defects/MISSING_COMPARISON_GRAMMAR.md) proved v2(|Aut X|)<=d for d missing edges, and attained it using disjoint twins. The equality case has a much sharper forced geometry, allowing non-twin pairs and a signed switching obstruction.

## Theorem 1: equality geometry
If v2(|Aut X|)=d then its missing edges form a matching. Every ordinary singleton has identical orientation to the two endpoints of each missing pair. Between any two missing pairs the 2x2 matrix of directed signs is either constant or checkerboard. More strongly, for any Sylow 2-subgroup P of Aut X, its vertex orbits give a quotient tournament with uniform arcs between orbits, and P is the direct product of its restrictions to the orbits. Every nontrivial orbit has 2^a vertices, an internal perfect matching of missing edges, and an induced transitive 2-group of order 2^(2^(a-1)). The checkerboard graph (on missing-pair labels) has components of power-of-two size.

Proof. Let X_i be the induced partial tournament on a vertex orbit O_i of P, with d_i missing edges internal to it. The archive's free-completion-action bound on each restriction P_i gives
  2^d=|P| <= product |P_i| <= 2^sum d_i <= 2^d.
Every step is equality. There are no cross-orbit missing edges, and P is the entire direct product of its restrictions since the restriction map is injective and its image has product size. Independent transitivities imply all arcs between two orbits are uniform. In any nontrivial orbit m=2^a, the missing graph is regular of degree t, so d_i=mt/2. Because |P_i| divides m!, d_i<=v2(m!)=m-1. The group is nontrivial, so d_i>0; thus t=1 and d_i=m/2. This proves the matching assertion.

Within that orbit the restriction acts transitively on missing pairs, and its image in S_(m/2) has 2-adic exponent at most m/2-1. Its endpoint-swap kernel is therefore nontrivial. Transitivity on pair labels gives, for each pair, some element of the kernel swapping that pair. For two pairs consider their 2x2 sign matrix A. Kernel conditions are: swapping just pair i interchanges rows, just pair j interchanges columns, and swapping both interchanges rows and columns. If some allowed swaps activate each coordinate, either both single swaps are legal (A constant), or the simultaneous swap is legal (A constant or checkerboard). Indeed if the simultaneous swap is not legal, the two individual swaps must each exist, forcing constancy. This proves the claimed sign geometry. Across orbits arcs are already uniform. Checkerboard edges stay within a vertex orbit; transitivity on pairs makes the checkerboard components equicardinal there, so their size divides m/2 and is a power of two. QED.

This is a necessary structural theorem, not a claim that a matching of compatible pairs always saturates.

## Theorem 2: exact residual quotient test
Suppose a partial tournament consists of d missing pairs and ordinary singleton vertices, with the compatible constant/checkerboard geometry above (not necessarily saturating). Let H have missing-pair labels as vertices and an undirected edge at each checkerboard matrix. Let c be the number of components of H, including isolates.

The kernel of the action on pair labels and ordinary singleton names consists precisely of binary assignments constant on each H component. Thus its order is 2^c. For the quotient, preserve the pair/singleton types, all singleton incidences, all constant-block arcs, and H. For each checkerboard edge, orient its sign sigma_ij according to fixed endpoint ordering in each pair; sigma_ji=-sigma_ij. A candidate quotient permutation pi lifts exactly when there exists x_i∈F2 such that
  (-1)^(x_i+x_j) = sigma_pi(i),pi(j) / sigma_ij
on every checkerboard edge. Equivalently each graph cycle has product of these signed ratios +1. A spanning forest gives an explicit lift when possible and tests each remaining chord. There is no arbitrary extra sign choice: precisely 2^c lifts for every admissible permutation. If L is the group of quotient permutations passing this test,
  |Aut X| = 2^c |L|,
  v2(|Aut X|)=c+v2(|L|).
Consequently the equality criterion for **all** partial tournaments is: test the forced geometry of Theorem 1; if it fails, equality is impossible; if it holds, test v2(|L|)=d-c using this smaller signed quotient. This keeps gauge data that the graph H alone forgets.

An example already at d=2 has a checkerboard between two missing pairs and no other sites; rotation of the four sites gives a cyclic group of order4, so the kernel need not split into independent missing-pair swaps. At d=3 the all-compatible geometry is not sufficient: a connected checkerboard triangle on three pairs cannot saturate, since c=1 and v2(|L|)<=v2(3!)=1<2. This exhibits the exact quotient obstruction.

## Finite controls
Fixed a canonical missing matching and enumerated all compatible and incompatible orientations of all other edges, for n<=6 and 1<=d<=floor(n/2). For each, enumerated actual vertex automorphisms preserving the missing matching. All 29,493 tested boards respected the forced geometry at equality (counts below). On the 1,311 compatible boards, a separately solved spanning-forest gauge system computed 2^c |L| and agreed with the full automorphism count.

(n,d) : total, compatible, saturating
(2,1): 1,1,1
(3,1): 4,2,2
(4,1): 32,8,8
(4,2): 16,4,4
(5,1): 512,64,64
(5,2): 256,16,12
(6,1): 16384,1024,1024
(6,2): 8192,128,80
(6,3): 4096,64,20

(The abstract necessity proof handles nonmatching unknowns; these finite controls fix matchings.)

## Cross-structure
[Projective recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/recurrence/PROJECTIVE_RESPONSE.md) removes conserved mass but not named ports; [partial star classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/partials/PARTIAL_STAR_CLASSIFICATION.md) is the d-star special case; [marked odd graph voltage defects](https://github.com/eliottcassidy2000/math/commit/61db41fe94c26a13da73b9e496112613c3a83333) is the natural switching counterpart. Peer [near anti-converse quotient](https://github.com/eliottcassidy2000/each-problem/commit/34b431a041a9190aa845e44b0f67a29833dad623) needs the original orbit types before folding. No formula for unrestricted A000568 without an actual enumeration, and no theorem about arbitrary metagraph loops, follows here.
