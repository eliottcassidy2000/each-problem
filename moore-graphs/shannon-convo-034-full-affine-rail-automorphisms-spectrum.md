# Conversation 34 — full affine rail graphs beyond the Moore equality: intrinsic rails, automorphisms and tree valuation

Read lines 13310–13790 (61/110). The source's two-rail construction and [archived Moore decoder](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_tournament_products_5_10_50_20261130/README.md) already prove a stronger general matching-grammar no-go beyond Petersen and Hoffman–Singleton. We do not claim that no-go anew. Here keep the full affine rail set at every prime p≥5, all i,j∈F_p, with left cycles step 1 and right cycles step r∉{0,±1}. Match L(i,x) to R(j,x+ij). N=2p², d=p+2. For p>5 these graphs are not Moore graphs, but still supply a canonical relational architecture.

## 1. Intrinsic rails and exact diameter
The girth is at least five: no triangle fits either a single cycle or the unique matching between each pair of rails; a four-cycle of alternating matches would require (i−i')(j−j')=0 despite distinct rail addresses; a four-cycle with two internal steps would require r=±1. At p=5 each rail is a pentagon. 

Different same-shore rails admit two-step paths between any sites: the unique j solves x'−x=(i−i')j. Opposite shore sites meet directly if the matching discrepancy Δ=y−x−ij is zero; they meet in two steps if Δ=±1 or ±r. Every other Δ is attained by a three-match path through two other rails, since the discrepancy is (i−i')(j−j') for suitable i',j'. In a single left rail, distance≤3 precisely for slot differences in {0,±1,±2,±3,±r}: a path staying there uses cycle steps; a path leaving and returning must use the same opposite rail if it has at most three edges and can gain only its internal step ±r. All slot differences can be reached in four steps by taking two distinct other-shore rails and any different same-shore rail, since the same mixed difference runs through all F_p. The right-rail statement uses normalized step 1 and exceptional step r⁻¹.

Thus diameter=2 at p=5, 3 at p=7, and 4 at p≥11. For p≥11 each rail is recovered as a connected component of the graph whose edges join precisely distance-four pairs: these occur only within one rail, and each rail has at least one such difference because ±1,±2,±3,±r cover at most eight nonzero differences. A nonempty Cayley graph on prime cyclic p is connected. Therefore both the rail partition and its bipartite quotient are intrinsic to the unmarked graph. No origin choices required.

## 2. Complete automorphism group order for p≥11
Any automorphism preserves or swaps shores by the intrinsic rail quotient K_(p,p). If preserving, write L(i,x)→L(f(i), ε_i x+a_i), R(j,y)→R(g(j),η_j y+b_j), where ε_i,η_j=±1 since these are cycle isomorphisms. The contact equation forces every sign equal to ε, and
`
εij+b_j−a_i=f(i)g(j).
`
Taking mixed differences forces f(i)=ui+A and g(j)=vj+B with uv=ε (take any fixed distinct pair on one shore, then vary the other). The phase equation fixes b_j=Avj+t+AB, a_i=−uBi+t for arbitrary t. Thus exactly 2(p−1)p³ shore-preserving automorphisms. This recovers the archived Heisenberg translations as the u=v=1, ε=1 subgroup.

For a shore swap, cycle maps multiply raw slot coordinates by ±r left→right and ±r⁻¹ right→left. The new contact equation forces these multipliers equal, so r²=±1. Since r≠±1, swaps exist iff r²=−1; sufficiency follows from L(i,x)→R(i,rx), R(j,y)→L(−rj,ry). Thus the complete automorphism group has order 2(p−1)p³ or 4(p−1)p³ according as r²≠−1 or r²=−1. In particular the graph is vertex transitive iff r²=−1 at these prime sizes; the two shores are separately transitive in any case. This is not an assertion about automorphisms of Petersen or Hoffman–Singleton, whose exceptional short-distance geometry does not recover the rails.

## 3. Full spectrum, named Fourier sectors, and p-adic spanning tree count
Fourier transform the slot x. In sector k≠0 the adjacency is a 2p×2p block
`
[a_k I, F_k; F_k*, b_k I],
a_k=2cos(2πk/p), b_k=2cos(2πkr/p),
F_k(i,j)=ζ^(kij), F_k F_k*=pI.
`
So its eigenvalues are exactly (a_k+b_k±sqrt((a_k−b_k)^2+4p))/2, each with multiplicity p. Sector zero gives p+2,2−p, and 2 with multiplicity 2p−2. All eigenvalues are counted.

Matrix-tree theorem therefore gives
`
τ(G)=p^(2p−3) (prod_{k=1}^{p−1} D_k)^p,
D_k=(p+2−a_k)(p+2−b_k)−p.
`
The D_k form the full set of Galois conjugates (with repetitions) of an algebraic integer in the real cyclotomic field, so the product is the square of its real-field norm. For p≥7 let π=1−ζ, normalized uniformizer valuation v_π(p)=p−1. The factors p+2−a_k and p+2−b_k have valuation exactly 2: 2−ζ^k−ζ^(−k)=(1−ζ^k)(1−ζ^(−k)), and p has strictly larger valuation. Their product has valuation 4, strictly below v_π(p), so every D_k has valuation 4. Thus the norm product has ordinary p-valuation 4 and
`
v_p(τ(G))=6p−3  (p≥7).
`
At p=5 there is a real cancellation in the p-adic leading term: a_k+b_k=−1, a_k b_k=−1, D_k=50, yielding τ=2^20·5^47. The arithmetic p=5 jump is therefore exact. The spectrum and tree count are for these explicit non-Moore carriers except at p=5; no conclusion about degree 57.

Links: [archived prime-cubic Heisenberg rail decoder](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_tournament_products_5_10_50_20261130/README.md), [27/125 ramified split geometry](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-moore-27-125-ramified-split-pollock-addresses.md), [prime-order root-fusion named Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/1e93a95c908a9034719ebb6113805bafd858b1c3), and peer [conditional rail transfer-current Gram](https://github.com/eliottcassidy2000/each-problem/commit/81754ee2c69703f67ecf529c1d23cfe266a16132). Here Fourier mode and physical rail identity are both available; eigenvalues are not by themselves a Smith decomposition.
