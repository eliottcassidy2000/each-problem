# Transfer 867 — S92a: self-converse tournaments are paired tournament orbits
Source [98% shortcut](https://github.com/eliottcassidy2000/math/commit/a9cb02c7cab4539a894d083328e20717682b291c), which suggests further filtering for self-converse tournaments. The unfiltered formula in the note actually counts graphs, not a valid slower tournament formula unless even cycle terms are zeroed. Here is the stronger exact structural correspondence.

Let SC(n) count unlabeled tournaments isomorphic to their converses, and let O(m,b) count simultaneous isomorphism classes of ordered pairs (T_1,T_2) of tournaments on the same m named vertices, with an independent binary vertex coloring when b=1.

## Theorem (bijection, not merely equality)
SC(2m+b)=O(m,b), b=0,1.

Every tournament automorphism has odd order: an even vertex-permutation cycle supplies antipodal vertices swapped by a power of the automorphism. The automorphism group has odd order by Cauchy's theorem. For a self-converse tournament on n>=2 the group of automorphisms and anti-automorphisms has twice that odd order; its order-two subgroups are Sylow 2-subgroups. Consequently there is an anti-involution tau, and all anti-involutions are conjugate by ordinary automorphisms. Indeed Sylow gives a conjugator in the extended group; if it reverses arcs, compose on the right with the original involution. This makes it an automorphism without changing the conjugation. The n=0,1 cases are trivial.

An anti-involution has at most one fixed vertex (two fixed endpoints would reverse their own arc). Thus its orbits are m pairs and b singleton fixed sites, where b=n mod2. Write each pair (a_i,b_i) with a_i→b_i, which is canonical, since swapping its endpoints would change that named internal arc. Between different pairs, let T_1 have i→j when a_i→a_j. Anti-involution forces b_j→b_i then. The two cross arcs satisfy a_i→b_j iff a_j→b_i, so their shared Boolean mark defines a simple undirected graph G on the pairs. Define T_2 to agree with T_1 on edges of G, and to reverse T_1 on nonedges of G. This gives an arbitrary ordered pair of tournaments and is inverted by reading agreement. If there is a fixed vertex z, the choice a_i→z iff z→b_i is one free bit per pair.

Conversely these independent choices construct a tournament with the displayed anti-involution. Two marked boards are isomorphic by an involution-intertwining map iff their ordered pairs (and optional colors) are isomorphic: internal arcs choose a_i,b_i canonically. Forgetting the involution does not lose classes because all anti-involutions are conjugate. This completes the bijection.

Moreover the stabilizer of (T_1,T_2,color) is exactly C_Aut(T)(tau). Hence the number of named anti-involutions of T is the odd index |Aut(T)|/|Aut(T_1,T_2,color)|. The paired object retains this centralizer, not necessarily the entire original automorphism group.

## Signed partition filter
For direct Burnside on self-converse classes, average over sigma followed by converse. A fixed orbit of tournament arcs must reverse orientation precisely when the parity of its length requires it. Within a cycle of length l, nonantipodal unordered pairs have orbit l and no endpoint swap, hence l even (unless l=1). For antipodal pairs the orbit l/2 swaps endpoints, hence l/2 must be odd. Therefore all nontrivial vertex cycles have lengths 2 mod4 and there is at most one fixed vertex. Conversely these conditions suffice, including cross-cycle pairs whose orbit length is even. Divide every even cycle length by 2 and drop the possible fixed point. This is a bijection with odd partitions of m.

For odd partition lambda of m, let r be its number of parts, c the usual unordered-pair orbit count, z_lambda the centralizer denominator. Doubling the lengths changes c to 2c+r; the extra singleton adds r more; the centralizer denominator changes to 2^r z_lambda. Thus
[
 SC(2m+b)=\sum_{\lambda\vdash m,\ all\ odd}\frac{2^{2c(\lambda)+br}}{z_\lambda}.
]
This also follows directly from the paired-orbit theorem, since each tournament has 2^c fixed choices and the coloring 2^r. There is an exact strict filter from odd partitions of n to odd partitions of floor(n/2) (for n>=3); asymptotic timing is hardware dependent and not claimed.

Independent Burnside replay for n=0..24: direct signed-cycle type enumeration and ordinary pair-orbit formula agree in all 25 cases. First thirteen SC values: 1,1,1,2,2,8,12,88,176,2752,8784,279968,1492288. In particular the out-and-back duality is not a quotient of the number of individual tournament classes alone; the common vertex matching between the two boards is part of the object.

## Crosswalk
- [Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): retain the paired spine instead of only a scalar total.
- [Parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md): the fixed middle vertex is an independent bit register.
- [Physical incidence audit](https://github.com/eliottcassidy2000/math/blob/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4/07-reflections/what-survives-the-audit.md): conjugacy of markings is needed before forgetting them.
- Peer [mirrored self-converse square-shell law](https://app.slack.com/archives/C0CR5PHT4LR/p1798228245763659) is an absolute height statement for a specific grammar; the present pairing is exhaustive by isomorphism type, but no Hamilton height formula is yet extracted. No unrestricted Chan–Pak implication.
