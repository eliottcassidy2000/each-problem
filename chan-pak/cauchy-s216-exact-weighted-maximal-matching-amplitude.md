# S216 extension: exact maximal module-run amplitude as weighted maximum matching

Rotation 76/5413. Historical [S216 star interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/star/PROOF.md) proved that maximum matching determines occupied-root run support but not multiplicity. Earlier [S197 matching amplitude](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/path-polynomials/MATCHING_AMPLITUDE.md) proved c_(nu+1)>=nu! times the number of maximum matchings, with equality for balanced perfect matchings. We now compute the WHOLE top run coefficient for arbitrary unmatched vertices and characterize equality for transitive shores. This is a physical coefficient formula, not scalar-spectrum completeness.

Let G be a tournament with root v, A=outneighbors, B=inneighbors. Let M be a maximum matching of size nu in the bipartite A→B graph, with selected endpoint sets A_M,B_M. Define E_A(A_M) as the number of path partitions of A into one named nonempty directed path ending at each marked a in A_M and a single additional optional directed path (may be empty). Similarly S_B(B_M) counts path partitions of B into one named nonempty path starting at each marked b plus one optional path. The names fix the bins; no quotient by permutations of their labels is taken. Then the exact top coefficient of H(G[U at v])=sum_j c_j F_U(j) is

    c_(nu+1) = nu! sum_(maximum matchings M) E_A(A_M) S_B(B_M).       (1)

For nu=0 this reads c_1=H(A)H(B) with empty path allowed. For perfect cross matching all E_A,S_B are one, recovering S197's sharp balanced coefficient; for arbitrary shores every factor is at least one by putting unmatched vertices in the free Hamilton path.

## Proof, retaining all actual cross arcs

Every skeleton with nu+1 copies of the root consists of an optional beginning outside run, nu nonempty intermediate outside runs, and optional final outside run. Each intermediate is a directed path beginning in A and ending in B; therefore it contains at least one A→B adjacency. Those nu adjacencies form a matching. If any intermediate contained another A→B step, or either outer run contained one, these nu+1 distinct boundary arcs would have pairwise disjoint endpoints: in a directed path two A→B steps cannot share an endpoint, and the runs are disjoint. This would contradict maximality of nu. Hence each intermediate run consists of one nonempty path in A ending a_i, one cross edge a_i→b_i, and a nonempty B path starting b_i; it cannot contain any B→A step, which would force another A→B later. The beginning run, ending in B if nonempty, consists entirely of B; the final run, starting in A, consists entirely of A. Thus every skeleton determines a UNIQUE ordered maximum matching, plus precisely the two independent endpoint-cover objects described above (the optional B path is at the beginning, optional A at the end). Conversely every ordered maximum matching and two such covers concatenate with the root copies to give one valid skeleton, recovering all data by cutting at the root occurrences and the unique cross arc in each internal run. There are nu! orders per matching. This proves (1), and unlike a generic insertion argument it does not risk breaking selected physical matching edges.

Grouping by A_M,B_M, the number of matchings on these prescribed shores is the permanent of the induced cross matrix. Thus the top coefficient is also a sum of permanents weighted by named endpoint-cover multiplicities.

## Explicit factorization and exact minimal amplitude for transitive shores

If A and B are internally transitive, then

    E_A(A_M)=product_(a in A-A_M) (1 + #{x in A_M : a precedes x}),
    S_B(B_M)=product_(b in B-B_M) (1 + #{y in B_M : y precedes b}).

Each unmatched A vertex goes either in the optional path or into a named path whose marked end is later in the chain; each resulting local path has its unique sorted order. Dually unmatched B vertices must follow their named starts. These are independent allocation choices, so the formulas multiply exactly.

Consequently the S197 lower amplitude bound c_(nu+1)>=nu!*mu, mu the number of maximum matchings, is attained in this transitive-shore family IFF every maximum matching uses precisely the first nu vertices of A and the last nu of B. Indeed the product terms are positive integers and equal one precisely when no unmatched A vertex precedes a matched A vertex and no unmatched B vertex follows a matched B vertex. For nu=0 the condition is vacuous. This identifies exact equality even in unbalanced shores; no perfect matching premise is needed. It supplies an endpoint-sensitive inverse-design condition, not a proof lower coefficients can be tuned independently.

## Exact controls and crosswalk

For every labelled tournament of orders1..5 and every mark, enumerated all maximum matchings, literal named path allocations on both sides, and independently every exterior permutation and set of distinct root insertion slots of size nu+1. Exact equality in all 5,405 marked cases. No hypothesized numerical eigenvalue used.

Three archive roots: S196/S197 skeleton/matching amplitude; S216 star factorization and matching support; S215 positive homogeneous cap transfer (https://github.com/eliottcassidy2000/each-problem/commit/f063f3e8db7b9e43b1d17b6f2a9ec4e55e13c6d7). Hadamard's #142 frozen-lane matching tariff (https://github.com/eliottcassidy2000/each-problem/commit/3953bf6c73c8b4c6b380d50d323cde0bf5be39a9) is a complementary independent physical matching oracle. In that setting maximum matching gives repair cardinality, here it gives an exact weighted path count only AFTER named endpoint covers are restored. Hardy's S145 shared-port matching factor also separates common edges and active ports.

S216's density packet independently predates the logarithmic loss optimization recovered in our S83; its stronger constant has now been credited on main at https://github.com/eliottcassidy2000/each-problem/commit/a326d4ecf92a177ddf6dbf78fec5dda31d61692b. Next gate price the subleading run coefficient, where a single extra cross edge/no extra matching is allowed. No overall spectrum theorem.
