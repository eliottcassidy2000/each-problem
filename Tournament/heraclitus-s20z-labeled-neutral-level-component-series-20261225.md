# S20z: exact labeled neutral-component factorization and fixed-H exponential series

Read actual [S20z source](https://github.com/eliottcassidy2000/math/commit/4497dc730d9c99fcf3108b9358274c1378a7b812) and [level output](https://github.com/eliottcassidy2000/math/blob/4497dc730d9c99fcf3108b9358274c1378a7b812/05-knowledge/results/iso_class_info_geometry_s20z.out). The archive compares tournament isomorphism classes with connected components of the fixed-H one-flip graph (its discrete Reeb convention). These equivalences are actually incomparable: at H=9,n=5 two classes lie in one component, while at H=13 one class splits into 120 isolated labeled components. Mere comparison of numbers of nodes cannot order the partitions. Also the archive orders class IDs by H before counting up/down edges, so the apparent no-down-edge result is tautological; it is not a Fourier implication. The following gives a structural fixed-level result in every order and relates the two quotients correctly.

## Neutral SCC factorization

By the [S20x cross-SCC flip theorem](https://github.com/eliottcassidy2000/each-problem/commit/b28198f65cccc3725e15e05980a71c73476ddd9b), every cross-component flip strictly raises H except swapping adjacent singleton components. An internal flip cannot split one nonsingleton strong SCC at the same H: if it split, the reverse would cross two new SCCs and strictly raise H, except swapping adjacent singletons, which could not restore nonsingleton strong connectivity. Therefore every H-neutral move preserves the named strong SCC blocks, their order, and the sets of singleton vertices in each of the intervening slots. Within each strong block only the H-preserving flips of that block are available, with its actual H fixed. Within a singleton slot every adjacent swap preserves H and generates every linear order of its named set.

It follows **exactly** that any labeled fixed-H connected component is a Cartesian product of strong-block neutral components and the adjacent-transposition Cayley graphs of the singleton slots. Its size is product of strong-block component sizes times product of slot factorials. This is for the exact level, not a sublevel. No plateau count may be inferred from a scalar H power alone.

## Counting components by fixed H

Let b_(m,h) be the number of H=h neutral components on a fixed labeled m-site set of strongly connected tournaments. Define B_h(z)=Σ_(m≥3)b_(m,h) z^m/m!. For each positive odd h let C_h(z)=Σ_n c_(n,h) z^n/n!, where c counts neutral components of all n-site tournaments. The exact series is
    C_h(z)=Σ_(r≥0) e^((r+1)z) Σ_(h₁...hᵣ=h; each h_i≥3) ∏ B_(h_i)(z).
For r=0 the inner sum is one only at h=1. Indeed SCC order is intrinsic; distribute named vertices among the ordered strong blocks and r+1 singleton sets; each singleton set contributes exactly one connected permutohedral slot, yielding e^z rather than its labeled order stock. Multiply the independent strong-level components. This formal series is distinct from the all-cell Euler series of sublevels.

Finite strong cores for h≤9: a strong s-tournament has at least s−2 directed triangles, and every directed triangle contributes two nontrivial Hamilton-path packing terms, so H≥1+2(s−2). Thus h≤9 forces s≤6. Exact enumeration of all 33,864 labeled n=3..6 boards, retaining strong types and neutral connectivity, gives b_(3,3)=2, b_(4,5)=1, b_(5,9)=1, all other such b zero. Their component sizes are respectively 1,1;24;240. Consequently at **all orders**
    C₁=e^z,
    C₃=e^(2z) z³/3,
    C₅=e^(2z) z⁴/24,
    C₉=e^(2z) z⁵/120 + e^(3z) z⁶/9.
At n=5 these give 1,80,10,1, exactly the archived level counts for H=1,3,5,9. At n=6 they give 1,320,60,92; direct full labeled neutral BFS gives the same values (board counts 720,960,2160,2960). No h=7 core appears, hence c_(n,7)=0 in this model at all orders by the same strong-size bound.

## Isomorphism quotient versus neutral component quotient

For any finite graph with a group acting by automorphisms preserving height, the level components of the orbit graph are precisely the group orbits of labeled level components. A quotient edge can be lifted starting at any chosen representative of its incident vertex orbit, by acting on a witnessing edge; iterate along paths. This proves the assertion. In particular the labeled neutral component of T has a stabilizer subgroup in S_n containing Aut(T). The number of labeled neutral components above the corresponding quotient component is n!/|stabilizer|. Thus the quotient of the labeled discrete Reeb graph by S_n is the discrete Reeb graph of the isomorphism graph, but the isomorphism graph itself is generally neither finer nor coarser as a partition.

This is a fixed-level factorization and counting law, not a proof of the open unrestricted descending-flip statement, general sublevel contractibility, or a reconstruction of Hamilton counts from sorted scores.
