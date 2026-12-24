# S20by: Strong level edges with automorphisms, exact first census, and unbounded connectivity

Chronological source [S20by](https://github.com/eliottcassidy2000/math/commit/40f46cca5c39fb04df8035d317cbdbbc41fe1ebc), including the actual level-edge code and output. It verified one neutral isomorphism-class edge at n=5 and fifteen at n=6; each endpoint at those orders had trivial automorphism group. The source's proposed general rule fails on strong tournaments already at n=7. Here a level edge is a single arc reversal changing the ordinary isomorphism class but not the number H of directed Hamilton words, not merely a self-loop.

## 1. Exact strong n=7 census

Use increasing lexicographic unordered pairs (0,1),(0,2),..., as bit order, with bit 1 denoting lower-to-higher direction, and minimum integer code over relabelings as canonical representative. Exhaustively inspect tournaments fixed by a conjugacy representative for each possible prime-order automorphism. Nontrivial automorphism implies a prime-order element by Cauchy; an involution is impossible because it swaps the endpoints of some directed edge. The possible prime-order cycle types at 7 are 3+1^4, 3+3+1, 5+1+1, 7. Enumerating their directed-compatible edge-orbit choices and every 1-flip yields:

| cycle type | fixed labeled boards | directed neutral flips, both strong | changing ordinary class |
|---|---:|---:|---:|
|3+1^4|2048|1536|960|
|3+3+1|128|0|0|
|5+1+1|32|0|0|
|7|8|0|0|

After quotienting unordered pairs of canonical codes the eight distinct edges are:

| codes | H | Aut orders in listed order |
|---|---:|---|
|176,184|69|3,3|
|1521,1529|69|3,3|
|5169,9257|123|3,1|
|4640,5169|123|3,3|
|352,353|51|3,1|
|352,749|51|3,1|
|4640,4656|123|3,3|
|4656,4720|123|3,1|

Thus four edges retain symmetry at both ends and four lose it at one end. A literal example uses bit codes 2066629 and 1935557, differing only in arc {3,6}; both are strong, both H=69, both Aut order3, minimum relabelings 184 and176 respectively. Finite exact replay algorithm: for each listed permutation p, form the orbits of unordered pairs, iterate one orientation bit per orbit and propagate its ordered orientation by p. For each board, test reachability from vertex 0 in both the board and its reverse; enumerate all 21 flips, retest reachability and H by the subset DP H[S,j]=Σ_{i∈S−j}H[S−j,i]A_ij with singleton H=1. For each neutral candidate compute the minimum code and count relabelings fixing it by enumerating 7! permutations. Keep only different canonical codes, sort each pair and dedup. The four orbit inventories and eight pairs above were independently computed in this pass. This proves first strong counterexamples at 7 relative to the archived complete n≤6 checks.

## 2. Infinite robust level edges from a known five-seed

The archive's [TM1–TM3](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/digit_memory_all_bases_20261103/TOURNAMENT.md) already contains the strong nonisomorphic pair B0=(16,1,3,7,14), B1=(20,1,2,7,14) in outgoing-neighbour masks; they have codes8,10 and differ in arc {0,2}. It proves their common unordered directed path-cover polynomial 9z+33z²+31z³+10z⁴+z⁵. These are precisely the source S20by's level-edge endpoints. Independent full enumeration of the 120 permutations gives the common forward-count polynomial
    F(z)=9+30z+42z²+30z³+9z⁴
and distinct minimum codes8,10. Their score multisets both equal (1,1,2,3,3).

In fact identical F is a substitution congruence for the **full** forward-count polynomial, not just H. Given a fixed skeleton and compress a full ordering into its word of maximal equal-module runs. The cross-module forward contributions depend only on that word. For a module of size m with r runs, sum over every internal permutation and every choice of r−1 cut gaps. A permutation with f forward arcs contributes
    Σ_k binom(f,k) binom(m−1−f,r−1−k) z^(f−k).
The product of these run polynomials, times the cross-word monomial, counts the global polynomial exactly. Hence substituting equal F keeps all full forward counts in any fixed skeleton. Conversely ordered path-cover numbers are the triangular binomial transform q_r=Σ_f c_f binom(f,m−r), so the inherited path-cover equivalence is the same invariant, although this explicit full-forward counting proof retains both the physical cut and its weight. The inherited [homogeneous run kernel](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/session142_tournament_odd_spectrum_20261102/path_cover_amplification/PROOF.md) and [response-weighted modular inventories](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/session268_composable_tournaments_20261111/modular/PROOF.md) establish the H/path-cover version; no priority claim for that version.

For any t≥1 use the directed three-cycle skeleton C3[A_i,M,L], where A_i=B_i joined to a transitive t-vertex suffix, M is any recursively substituted directed-three-cycle power of order 3^k≥t with k≥1, and L is a transitive block of size t. Then:
- the two boards differ by exactly the original one arc in B_i and have identical full forward-count profiles;
- their vertex-connectivity is exactly min(|A_i|,|M|,|L|)=t (removing fewer than t leaves all three modules nonempty, hence strong; removing L destroys strong connectivity);
- both have automorphism groups of size at least 3^((3^k−1)/2), from the independent cyclic rotations recursively within M;
- they are not isomorphic. A proper homogeneous module meeting two outer blocks must meet the third or else that third distinguishes the two. A module meeting all three cannot omit any vertex, because an omitted vertex sees the other two blocks in opposite directions. Thus the three outer blocks are the maximal proper homogeneous modules; an isomorphism induces a cyclic rotation preserving their types. L is the unique transitive outer block, M is strong with the stated cyclic-power structure, A_i is nonstrong with its first strong component B_i. This fixes all three blocks and would force B0≅B1, impossible.

Therefore no fixed strong-connectivity threshold or lower bound on automorphism-group size preserves the claimed symmetry-free level-edge rule. Even the **entire** forward-count distribution does not recover which of these physical single-arc neighbors was chosen. This result neither proves nor disproves Chan–Pak's full count spectrum.

## Source landmarks
- [TM1–TM3 strong profile memory](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/digit_memory_all_bases_20261103/TOURNAMENT.md) gives the actual seed and an inherited connectivity construction; here we retain unbounded automorphism groups simultaneously.
- [Path-cover incidence amplification](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/session142_tournament_odd_spectrum_20261102/path_cover_amplification/PROOF.md) pays for physical cut positions.
- [Response-weighted modular inventories](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/session268_composable_tournaments_20261111/modular/PROOF.md) keeps quotient response separate from child's isomorphism and stabilizer, decisive for the new neutral edge family. Compare the recent [recursive module convex-order argument](https://github.com/eliottcassidy2000/each-problem/commit/2334bc6bb7de5b3c6c57864396586a218cb4598d).
