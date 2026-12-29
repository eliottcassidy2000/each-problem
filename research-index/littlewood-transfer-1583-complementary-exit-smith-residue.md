# Transfer 1583 — complementary marked exit and local Smith residue reduction

Source: [Codex S356, Famous Problem Residue Bridges](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60213), actual index 1319/raw 1320; [expanded residue bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/famous-problem-residue-bridges.md). Its graph-reconstruction/deletion-rank program meets the immediate endpoint-transfer problem after [HYP-1773](https://github.com/eliottcassidy2000/proven-conjectures/commit/709e9693846d7996a68180f953dd1b306bda403f). This note proves an additional row-content and local residue elimination law. It explicitly distinguishes a marked deletion being unique for a particular parent from a whole transfer column being private.

## 1. The exact ordinary row-content lower divisor

Let A be the physical fixed-path endpoint transfer, as defined in HYP-1773. For parent T let G=Aut T, H=number of Hamilton paths, F=H/|G|, and h_u count the Hamilton paths ending at vertex u. For each G-orbit O choose u∈O and set e_O=h_u/|G_u|. This is an integer since G_u acts freely on those paths. Then F=Σ_O e_O. Set d(T)=gcd_O e_O (not zero, since F>0).

We include the orbit argument, following Ramanujan's endpoint-orbit observation. In any child W, take an orbit of eligible deleted endpoints v under Aut W with W−v≅T, and identify the old dominators of v with Q⊆V(T). The stabilizer Aut(W)_v corresponds to G_Q. The contribution of that orbit to the row entry is

(Σ_{u∈Q} h_u)/|G_Q|.

Partition Q into G_Q-orbits. Each term is h_u/|(G_Q)_u|=e_O·[G_u:(G_Q)_u], a multiple of e_O. Thus d(T) divides every row entry, including when several deletion orbits contribute. Let g(T) denote the actual integer row gcd, so d(T)|g(T)|F(T); the last divisor follows by appending a universal sink, a genuinely private column of value F(T). This argument does not depend on source/sink or regularity.

## 2. Complementary marked exit: exact content when minimum outdegree≥2

Suppose δ⁺(T)≥2. For every vertex u, adjoin v pointing **only** to u among the old vertices; all other old vertices dominate v. Deleting any old vertex leaves v with outdegree ≤1, whereas T has minimum outdegree≥2. Consequently v is the unique deleted vertex that can yield T. It need not be the only vertex that can yield *some other parent*. The automorphisms of W fix v and identify with G_u. The coefficient of the T row in this column is exactly

c_u=(H−h_u)/|G_u|=|O|F−e_O.

The universal sink supplies F. Taking the gcd of F and all c_u over endpoint orbits gives d(T), since F=Σ e_O. Every row entry was already divisible by d(T). Therefore **g(T)=d(T)** on the whole minimum-outdegree-at-least-two stratum.

The source-like dual construction (Ramanujan) appends v dominated only by u. On δ⁻(T)≥2 its unique qualifying deletion coefficient is e_O. Thus the same gcd statement holds on either minimum-degree stratum. This duality concerns exact physical charts, not arbitrary normalized class adjacency.

## 3. Block elimination, not an all-row private-column argument

Let A' be the ordinary transfer after dividing each row by its actual gcd g(T), and let U⁺ be all rows with δ⁺≥2. For T∈U⁺, the above marked-exit columns have zero entries in every other row in U⁺; their other nonzero rows have δ⁺≤1 (they retain v). The sink column is private across *all* rows. An integer Bézout combination of these columns therefore gives a column whose projection onto U⁺ is exactly the unit e_T. Hence the row projection of A' onto U⁺ is split-surjective over Z. After picking these unit lifts, the full primitive-row saturation problem reduces to the Schur complement on the δ⁺≤1 rows. This is an integral reduction and is not merely a mod-p test.

The analogous δ⁻≥2 block is independently eliminable. One must not combine the two conclusions automatically: the corrections from one block can enter the other block. The union of the two blocks does not yet follow from these constructions. The ordinary row-gcd equality for either block is unconditional; simultaneous matrix saturation is a distinct question.

Literal counterexample to the *whole-column private* misreading: use the regular 5-tournament with mask 76 (bits in lexicographic pair order i<j, bit1 means i→j). Appending v pointing only to old vertex 0 gives target-row coefficient 12, but the same physical child column contains other parent rows of coefficients 5,4,4,3,5. Each other row has min-outdegree at most one. This is why the reduction must retain the residue rows rather than erase them.

## 4. A local Smith residue test valid for all rows

Fix a prime p. For every row T with p∤F(T)/g(T), the sink column of A' is supported solely on that row and is a p-adic unit. Over Z_(p) these rows can be eliminated without any contamination of the other coordinates. Thus only

S_p={T: p | F(T)/g(T)}

need remain in the p-primary Smith calculation. In particular for any prime outside this finite set of ratios the normalized transfer is already surjective over Z_(p). For rows of S_p lying in U⁺, the complementary marked-exit Bézout lifts still eliminate them after projection; the residual rows lie in S_p∩{δ⁺≤1}. The same conclusion separately holds with δ⁻ instead of δ⁺. Therefore if either of these two residual sets is empty, p contributes no hidden torsion. If it is nonempty, the Schur complement must actually be examined; a rank bound is not a proof of saturation.

This is an exact local residue compiler, not a uniform p-adic lifting theorem for all remaining rows. The original odd-torsion diagonal content can be unbounded; the question here is only the hidden primitive-row cokernel.

## 5. Replay

Independently enumerate all fixed Hamilton-path charts through child order 7 and quotient by ordinary labeled permutation orbits, then form actual prefix restriction columns. In each parent with δ⁺≥2 enumerate endpoint paths and stabilizers directly over permutations. Evaluate c_u and check every off-target nonzero entry is low-outdegree. Check gcd of F and all c_u against actual row gcd. Results:

- parent 2: 0 eligible rows; 0 not covered by δ⁻≥2; 0 marked coefficient checks, 0 off-diagonal residue incidences.
- parent 3: 0 eligible rows; 0 not covered by δ⁻≥2; 0 marked coefficient checks, 0 off-diagonal residue incidences.
- parent 4: 0 eligible rows; 0 not covered by δ⁻≥2; 0 marked coefficient checks, 0 off-diagonal residue incidences.
- parent 5: 1 eligible rows; 0 not covered by δ⁻≥2; 5 marked coefficient checks, 25 off-diagonal residue incidences.
- parent 6: 10 eligible rows; 5 not covered by δ⁻≥2; 60 marked coefficient checks, 313 off-diagonal residue incidences.

65 exact endpoint coefficient checks; 338 off-diagonal support checks; five genuinely additional high-outdegree rows at parent order 6. Independent reviewer confirms gcd and projected block elimination, including the correction that cross-block elimination is not automatic.

## 6. Connections

- [Famous-problem residue bridges](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/famous-problem-residue-bridges.md) proposes Kocay-style rank tests after vertex deletion. This tournament case gives a constructive unit block and an explicit residual deletion shell.
- [Named Hamilton-only versus star span](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) retains support when an aggregate span might hide residues.
- [Marked endpoint transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/endpoint-sc-collision-s95.md) distinguishes hyperedge incidence from class adjacency; here low-degree shell incidence survives the private-within-block construction.
- [Peer's ordinary/merged rim obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2912c6ba5c4343044f4a5b8b65e3578821c91583) and [peer merged row formula](https://github.com/eliottcassidy2000/each-problem/commit/5f268d6bb887a5854b46c2aa9827eaa52cc553e1) provide distinct exact row-content and cokernel coordinates. The ordinary complementary exit works independently of the merged signed endpoint/starter register.

Open: characterize Schur residues of the low-in/out-degree shell and construct a compatible common elimination (or a counterexample to saturation). No graph reconstruction conjecture or general primitive-row saturation asserted.
