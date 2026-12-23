# S216: matching multiplicities, exact permanent readout, and module-run coefficient lower bounds

The [archived S216 matching-degree theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/star/PROOF.md) establishes that for a marked vertex v with outneighbors A and inneighbors B, the support of the module-run coefficients c_j is exactly 0<=j<=nu+1, nu the maximum matching size of A->B arcs. That theorem intentionally discards multiplicities. We now retain them, and identify an exact permanent computation inside a physical tournament observer.

## Theorem

For every j>=1,

    c_j >= (j-1)! sum_(M: matching of size j-1 in A->B)
                         H(G[A minus left(M)]) H(G[B minus right(M)]),

with H(empty)=1. In particular c_j >= (j-1)! times the number of matchings of size j-1, and c_(nu+1) >= nu! times the number of maximum matchings.

If |A|=|B|=m, then the top possible coefficient satisfies the exact equality

    c_(m+1) = m! permanent(C),

where C is the m by m binary A->B incidence matrix. This includes permanent zero (coefficient vanishes). All internal orientations in A and B may be arbitrary.

Thus ANY binary square matrix can be physically encoded in a tournament on 2m+1 vertices, such that its permanent is obtained from the Hamiltonian-path counts of at most m+1 actual module expansions, all of order at most 3m+1.

## Proof

Use the S216 run skeleton: a word in which the root v occurs j times, each occurrence separated by a nonempty directed outside path, and all outside vertices used once. Let M be a matching of size j-1. Choose any ordering of its edges a_i->b_i, any Hamilton word P_B of B excluding the matched right endpoints and any Hamilton word P_A of A excluding the matched left endpoints. Then a literal valid skeleton is

    P_B, v, a_1,b_1,v, a_2,b_2,v, ..., a_(j-1),b_(j-1),v, P_A.

Indeed every B vertex beats v, and v beats every A vertex. The internal paths exist by Redei or the empty-path convention. Every selected connector is a real A->B arc. The nontouching matching ensures disjointness. The complete skeleton recovers the ordered matching from its length-two separators, and recovers the exterior words from its prefix and suffix. Thus it is an injection of all the stated objects, proving the lower bound even at ν (not just one fixed matching).

For |A|=|B|=m and j=m+1, there are 2m outside vertices and m nonempty separators. Each separator must start in A and end in B, so has length at least two. Therefore all separators have length exactly two and no outside vertex remains in prefix or suffix. Each skeleton is therefore exactly an ordered perfect matching. A perfect matching is precisely a permanent term of C, and every ordering of its m edges works. This proves equality independently of internal orientations.

For the physical matrix translation choose transitive A and B, root v→A, B→v, and cross arcs from C. Inflate v by the transitive k-vertex tournament U=TT_k. Ordered nonempty cover counts of U are F_U(j)=j! S(k,j), since splitting transitive vertices among j named nonempty paths is exactly an onto function. The archived module formula gives

    h_k = H(G[TT_k]) = sum_(j=1)^k c_j j! S(k,j).

For k=1,...,m+1 this is triangular with diagonal k!. Hence sequentially recover all c_j exactly by integer division, and return c_(m+1)/m! as permanent(C). The largest tournament order is 2m+(m+1)=3m+1. Only actual Hamilton counts appear. The integer postprocessing uses polynomially many operations on factorial-bounded integers. This is a direct reduction, not an efficient general permanent-evaluation algorithm, or a reduction to mere membership in the H spectrum.

## Exact checks

I independently enumerated all labeled G on 1..5 vertices and every mark. Enumerated every cross matching and counted leftover induced-side Hamilton paths by subset DP. Separately inflated the marked root by TT_k and inverted the triangular Stirling system to obtain c_j. All 10,435 comparisons satisfy the weighted lower bound; 2,469 attain equality. Balanced cut top-coefficient equality follows from length even without these checks.

Reproduction: for each root, recurse through A, either skip its vertex or select an unused B neighbor and continue. At each leaf accumulate H(surviving A)H(surviving B) in the corresponding matching-size bin R_k. Compute H(G[TT_1]),...,H(G[TT_(nu+1)]) by subset endpoint DP, subtract known previous c_j j! S(k,j), divide by k!, and compare c_k>=R_(k-1)(k-1)!. This test uses literal path counts rather than implementing the skeleton injection.

## Cross-topic dictionary

- The opening project hypothesis identifies two tournament tilings with a square binary board. Here arbitrary m by m binary incidence matrices are literally encoded in the root cut, with the permanent recovered from true tournament Hamilton counts. This is a faithful operation-specific bridge, not an equivalence of every matrix invariant or a map between bare tournament isomorphism classes.
- S208's polynomial of actual marked spanning trees and S211's path-matching factorization use determinants or rook coefficients, respectively. Here the highest module-run coefficient reads a *permanent*, distinguishing pairwise legal separators from aggregate counts.
- Arithmetic tensor geometry's resource-budget idea: this physical observer requires at most m+1 real H reads for the permanent, with output orders linear in matrix dimensions. Lowering the read count or proving any hardness result for a restricted observer remains separate.
- Gauss's prime-level affine incidence Smith loss and Fermat's multiway physical splice both show why the actual matching labels matter. Recovering only ν cannot substitute for their entire multiplicity bank.

Next: sharp lower coefficients for bare balanced cuts and quantitative consequences when the permanent is large (e.g. uniformly regular cross incidences). This is a positive structural dictionary, not a Chan-Pak solution.
