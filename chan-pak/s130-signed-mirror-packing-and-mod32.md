# Exact signed mirror-packing compression and Hamiltonian residues mod16/mod32

Chronological sweep 20, [S130 archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session130_blue_black_theorems_20261031). We extend the archived modulo-eight reflection formula to all powers of two by a literal signed-constraint quotient; explicit next two bits follow. The inherited Grinberg–Stanley odd-cycle collection identity is used as in the source. No general Chan–Pak spectrum closure is claimed.

## 1. Exact compression

For a tournament T with anti-involution ρ, let its odd simple directed cycles be vertices of the conflict graph, conflict meaning actual overlapping vertex supports. The involution C↦reverse(ρ(C)) has fixed cycles F and two-element orbits P. Any two fixed cycles meet at the unique fixed vertex (there are none at even order).

Choose an optional fixed cycle f (or none), a set D of pair orbits to occupy doubly, and a disjoint set S of pair orbits to occupy singly. Write ε=1 if f chosen, 0 otherwise. A D orbit must be internally disjoint. Its two cycles must avoid every other D orbit, and every S orbit; because conflict is reflection-invariant, if either choice of an S orbit conflicts with one of the doubly occupied pair, both choices conflict with some member. A chosen f must likewise be compatible with every occupied orbit, independently of which representative is chosen. Reject violations of these tests.

For two singly occupied orbits, fix arbitrary binary names 0,1 on their two cycles. Their conflict matrix is [[a,b],[b,a]] with a,b∈{0,1} by reflection. If a=b=1 reject. If a=b=0 impose no relation. Otherwise exactly one XOR equation is imposed: χ_i+χ_j=a (mod2). Thus we obtain a signed graph on the actual set S. It is consistent iff the XOR labels sum to zero on every cycle. When consistent, exactly 2^c assignments remain, where c is the number of connected components including isolated vertices; c=0 for empty S. This follows by propagation along a spanning forest, with one free binary root sign per component.

By the inherited odd-cycle collection identity H(T)=Σ_{collections}2^(number of selected cycles), we obtain the exact integer identity

**H(T)=Σ_{allowed (f,D,S)} 2^(ε+2|D|+|S|+c(S)),**

where “allowed” includes balanced signed equations. The choice of orbit names changes the signature by sheet switching and never the count. This is an actual weighted signed gluing over the orbit graph, rather than merely applying the involution to a scalar count. It retains the two-cycle conflict pattern exactly and identifies all missing mixed sign tests. In particular modulo 2^r only these terms with ε+2|D|+|S|+c<r matter. If S is nonempty then |D|+|S|≤r−2, and if S is empty then |D|≤floor((r−1)/2). For any fixed r this gives a finite bounded-order register on the cycle-orbit graph.

## 2. Fourth bit (mod16)

Let q=|F|, i=#internally intersecting pair orbits, j=#internally disjoint pair orbits. Let E be the number of distinct orbit pairs whose crossing conflict matrix has a≠b (one XOR relation); let G count compatible pairs (fixed cycle, internally intersecting mirror pair). In the exact formula keep exponents at most3.

Empty choices contribute1; a fixed cycle contributes2q; a double alone contributes4j; a single alone contributes4(i+j). The other retained terms are: a fixed cycle with a double (8 per compatible occurrence), a fixed cycle with a single (8 per compatible occurrence), and two singles with one XOR relation (8 per pair). A fixed cycle compatible with an internally disjoint mirror pair appears twice and cancels mod16. Hence

**H(T)≡1+2q+4i+8(j+E+G) (mod16).**

This is the next mixed bit after the source's modulo8 theorem. At even order q=G=0. It depends on off-diagonal interaction between distinct mirror pairs, not merely their internal overlap. At odd order central insertion gives H(T)−H(T−z)≡2q+4(i(T)−i(T−z))+8[Δj+ΔE+G] mod16, so the exact cut K from S124 is determined modulo8 by this corrected register.

## 3. Fifth bit (mod32)

Retain additionally the exponent-four terms. Define:
- F_D = number of pairs (fixed cycle, compatible internally disjoint mirror pair);
- D₂ = number of unordered pairs of mutually compatible doubly occupied orbits;
- DS = number of ordered choices of an internally disjoint double orbit and another single orbit with no cross conflict;
- E_F = count of a compatible fixed cycle and two single orbits with one XOR relation;
- Z = number of distinct orbit pairs whose crossing matrix is identically zero;
- B₃ = number of triples of distinct single orbits, no pair identically conflicting, whose signed-constraint graph is connected and balanced.

The exact expansion yields

**H(T)≡1+2q+4i+8(j+E+G)+16(F_D+D₂+DS+E_F+Z+B₃) (mod32).**

To see the list is exhaustive: if S is empty, exponent4 means two doubles; if |S|=1, one double; if |S|=2, one edge plus a fixed cycle or no edge and no fixed cycle; if |S|=3, one component and no other occupation. Also the earlier compatible fixed/disjoint contributions that canceled mod16 total 16F_D and now survive. These are exact named combinatorial quantities. A three-single connected constraint triangle contributes if and only if its sign cycle is balanced. This is the first point in these residues where consistency of a signed **cycle**, rather than pair counts alone, is explicitly required by the compressed OCF formula.

## 4. Audit and scope

Direct independent subset-DP Hamiltonian counts and literal odd-cycle enumeration verified mod16 for every one of the 4,694 reflection-fixed marked-path tilings through n8 and 128 deterministic presentations each at n9 and n10. Mod32 passed all through n7 (598), plus128 at n8,32 at n9,16 at n10 (774 total). Even-order n6 already realizes all 1,5,9,13 residues modulo16; hence merely knowing even self-converse carries no new universal exclusion beyond mod4. The named register, not an unconditional scalar congruence strengthening, is the gain.

The exact signed formula works at every order without enumeration. Like S130's prior hostile example, it still cannot recover blue path fibre from the equivariant conflict graph alone; the orbit quotient retains cycle conflict but not every vertex/path incidence.

## Archive bridges

S130's PRIMEGAME binary norm tests whether an individual mirrored coordinate agrees; this extension tests relational parity along a whole signed cycle. Its integral black-twin cycle quotient needs ten additional binary directions because the split of even/odd lattices loses integer gluing; the signed balance here is a different obstruction on actual selected cycle orbits. Colored deletion's raw incidence is conservative but primitive normalization loses degree mass: here the factor 2^c is exactly the multiplicity that cannot be discarded. The peer signed two-sheet Laplacian detector is complementary: it detects negative holonomy by a determinant; this packing identity detects it by zero legal labelled lifts and tells the first Hamiltonian residue where signed triples are required.

## Literal frustrated versus balanced triangle at order9
In 0-based vertex indices, use anti-involution i↦8−i. Out-neighbor bitmasks [2,4,9,19,39,79,159,319,127] have reflected directed triangle support pairs (7,448), (14,224), (28,112). Their XOR constraints are all 1, an impossible odd-sign triangle; each two-orbit subinstance is legal. For masks [18,4,9,19,294,79,159,319,111], triangle pairs (7,448), (49,280), (14,224) have signs (1,1,0), hence exactly two simultaneous lifts. Both use three length-three cycles in a nine-vertex carrier. This verifies that the signed-cycle gate is physically nonvacuous, not just a formal case excluded by total length. It does not assert that the two complete tournament residue values differ solely by this one local choice.

## Subsequent archival source credit
S131 already expresses the modulo16 bit in terms of disjoint mirror pairs, nonfixed two-packing orbits and fixed three-packings ([binary carry source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/binary_carries/PROOFS.md)). The new contribution here is the exact signed occupancy quotient, the refined interaction formula for that bit, and the mod32 signed-cycle term with physical contrasting witnesses, not priority for the existence of a mod16 refinement.
