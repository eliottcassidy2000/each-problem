# S20cb: complement-merged metagraph needs signed holonomy; exact spanning-tree factorization
2026-12-24, chronological arc 46 (reconciled index 847/raw848). Read the actual [kind-pasteur S20cb code and output](https://github.com/eliottcassidy2000/math/commit/b3fa1f17509aa9754683b58a1d26e91967008c3e) (complement-pair merging plus simple blue/black edge sets). This extends the unweighted simple quotient, NOT the earlier weighted hypercube adjacency spectrum.

Let G be the simple arc-flip tournament isomorphism-class metagraph, with involution R taking converse. It is connected because the underlying labeled cube is connected. Let F be fixed classes and P the pairs. Between fixed classes an edge is a single edge; between a fixed class and a pair, both lifted edges must exist together; between distinct pairs the 2×2 adjacency block is either zero, the parallel matching, the crossed matching, or both. A pair can also have an edge connecting its two members. Call these counts ss, sn (PHYSICAL fixed-pair edges), S single matchings, D double matchings, and I within-pair edges. The exact bookkeeping is
    E = ss+sn+2S+4D+I,
    E_merged_simple = ss+sn/2+S+D.
The archived statement 'subtract collapsed edges' alone misses both the two-to-one orbit merging and the double-match merges. Between pairs every edge is blue under the actual code's SC-status rule; black is precisely fixed-pair (not pair-pair).

## Exact signed quotient
Choose one representative of each pair. Mark each single matching with + if parallel, − if crossed. Changing representative at a pair switches its incident signs; double matchings and internal edges are invariant. The quotient with all types and this sign gauge determines G together with R up to pair swapping. Let H be the simple graph of single matchings on P, with c components including isolates. Its signed cycle holonomies (one sign product per fundamental cycle) classify the gauge: switch along a spanning forest to make its signs positive; remaining edges then equal the cycle signs. Thus there are exactly 2^(S−|P|+c) abstract involution-preserving lifts of a NAMED quotient with those type marks. No assertion is made that these lifts all arise from tournaments. Simple merged colors cannot read these bits.

For ordinary adjacency, the R-odd block in orthonormal difference coordinates has off-diagonal sign on single matchings; zero on double matchings; diagonal -1 on an internal edge, else zero. Therefore tr(A_-²)=2S+I. The weighted even block has off-diagonal adjacency C_ij/sqrt(m_i m_j) for physical edge counts C_ij between distinct quotient fibers of size m_i=1,2; internal-pair diagonal 1. These are simple-graph adjacency blocks, not cube-multiplicity eigenvalues.

## Exact Laplacian tree factor
Let C be the weighted merged graph with conductances physical inter-fiber edge counts, no internal loops. Its weighted tree count τ(C) counts an edge according to its conductance. Let L_- be the R-odd Laplacian. In signed single-matching coordinates
    L_- = Σ_single (e_i−sign_ij e_j)(e_i−sign_ij e_j)^T + diag(w_i),
    w_i = (number of fixed-fiber neighbors of pair i)
          + 2(number of double-matching neighbor pairs)
          + 2 indicator(internal edge).
This follows by literal orthogonal restriction; e.g. a double matching contributes degree two at both pair nodes and zero signed adjacency. The even Laplacian is M^(-1/2) L_C M^(-1/2) with M=diag(m_i). Its kernel is sqrt(m), with squared norm N=|G|. Matrix-tree cofactors give product of its nonzero eigenvalues = N τ(C)/prod m_i. Applying the ordinary matrix-tree theorem to the complete spectrum therefore gives
    τ(G)=τ(C) det(L_-)/2^|P|.
The odd determinant is a signed rooted-forest sum: use Cauchy–Binet on the signed incidence columns and √w_i e_i. For a square selection of columns, components must have exactly as many selected columns as vertices. Each connected component is either a tree with exactly one selected root column, or an unrooted unicyclic graph. A rooted tree has determinant magnitude √w_root by leaf expansion. A unicyclic component has determinant zero for balanced cycle and magnitude 2 for unbalanced cycle (peel leaves, then determinant of cyclic signed incidence). Thus the contribution is product of root weights times 4 for every unbalanced unicyclic component. This determines the exact correction the merged graph's simple counts forget.

## Exact new census
Independently traversed labeled masks using adjacent vertex transpositions as generators of S_n. Their signed coordinate permutations act on the upper triangle; mark every orbit by BFS, then reverse each representative arc to obtain neighboring classes. The original n≤6 counts match the historical table; n7 is new in this passage.
|n|classes|fixed|physical E|ss|sn|I|D|S|simple merged E|cycle bits|unbalanced components of H|tr A_-²|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|3|2|2|1|1|0|0|0|0|1|0|0|0|
|4|4|2|5|1|4|0|0|0|3|0|0|0|
|5|12|8|30|12|16|0|0|1|21|0|0|2|
|6|56|12|290|13|90|5|6|79|143|58|1|163|
|7|456|88|4086|174|1100|0|7|1392|2123|1209|1|2784|
At size 6 the old simple merged count 143 hides 6 double matchings, 5 internal edges, and 58 gauge-invariant cycle coordinates. At size 7, the actual H is connected and unbalanced and has 1209 independent possible cycle signs.

Bareiss exact integer determinants for small sizes verify the spanning-tree formula (all denominators divide):
|n|τ(G)|τ(C)|det L_-|pairs|
|---:|---:|---:|---:|---:|
|3|1|1|1|0|
|4|8|8|2|1|
|5|2347680|469536|20|2|
|6|3526864181675081874174169917584190129799277843904512|3415906226699616896883859519279464448|4330546438609055406776|22|

Replay algorithm (fully integer): enumerate n choose 2 pairs (u,v), u<v in lexicographic order. Encode forward arc as bit1. On a vertex transposition, each coordinate is moved to sorted image pair and XORed by 1 iff its image order reverses. Use these n−1 generators for BFS of each unassigned mask, assigning one class to all reached bits. For each class representative b, set converse class=class[b XOR (2^m−1)]; for each k add symmetric adjacency class[b XOR 2^k], ignoring self. Iterate all edges for ss,sn,I; for each two nonfixed pairs i,j with chosen least-ID representatives, the two booleans adjacency[i,j], adjacency[i,Rj] identify S,D and sign. BFS of H assigns signs along a spanning forest and identifies inconsistent cycle signs. For τ(G) take any principal cofactor of its degree-minus-adjacency matrix, for τ(C) aggregate each physical edge between different fibers as unit conductance before taking cofactor, and for L_- use matrix entries L[i,j]−L[i,Rj]. Bareiss fraction-free elimination uses a_ij ← (a_kk a_ij−a_ik a_kj)/previous_pivot. All Laplacian cofactors and L_- are positive definite here, so no pivoting is required. This replay checked the exact equality τ(G) 2^|P|=τ(C)det(L_-) through n6.

Historical/sibling distinction: [THM-584 weighted antipodal spectrum](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/01-canon/theorems/THM-584-complement-is-antipodal-map-level-parity-spectrum.md) is the cube-induced multiplicity operator, not this simple graph; [complement port CRT recovery](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/05-knowledge/results/complement_port_crt_20261028/RECOVERY.md) retains port labels; [named boundary frontier](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/05-knowledge/results/metagraph_owned_boundary_frontier_20261023.md) distinguishes boundary holonomy from scalar count. The new result is an exact structure theorem for the complement quotient of the simple graph, not a solution to Chan–Pak.
