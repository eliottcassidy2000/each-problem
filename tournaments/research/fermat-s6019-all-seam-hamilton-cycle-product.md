# S6019 — All-seam metaline chain and exact Hamilton-cycle product

Historical [two-core metalines](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_two_core_20261117/README.md) recognizes one excess-one score prefix as a physical two-core seam and reads H=ad+be-cf. Here all interior excess-one cuts in a strong tournament are treated together. The observer is now Hamiltonian **cycles**, not Hamiltonian paths; the original two-core formula remains unchanged.

## Structure

Given strong T, collect any nonempty chain of its canonical interior score prefixes A_1⊂...⊂A_s with exactly one outgoing arc each, both sides size at least2. Partition in this order into B_0=A_1, B_1=A_2\A_1,...,B_s=V\A_s. Every cross-block arc points down (larger index to smaller) except a small ordered list of exceptional upward arcs. There are unique indices
0=a_0<a_1<...<a_t=s
so the distinct upward arcs e_i go from B_(a_(i-1)) to B_(a_i), i=1,...,t. In particular one arc can account for arbitrarily many consecutive tight cuts, but its interval cannot overlap that of a different upward arc.

Proof: any upward arc spans at least one cut, and each cut has exactly one such arc. The intervals of covered cuts therefore partition the ordered cut list into consecutive disjoint intervals; the stated endpoints follow.

## Exact product of named Hamilton-cycle registers

Write e_i=(x_i,y_i) for its tail and head. Let C(T) count directed Hamiltonian cycles up to rotation (not up to reversal); H(G) counts linear paths. For each intermediate junction j=a_i, 1≤i<t, define J_j as the number of ordered disjoint path covers of B_j, first path starting at y_i and ending at x_(i+1), second path optional and unmarked. If the two endpoints agree the first path is their singleton. If a block has no incident exceptional arc write it as a skipped block. Then exactly

C(T)=End(B_0,x_1) Start(B_s,y_t) · product_{skipped internal j} H(B_j) · product_{internal junctions j} J_j.

This is a finite marked local product regardless of the number of cuts or the sizes of the blocks.

**Proof.** Every Hamilton cycle crosses each tight cut once upward (using its unique arc) and once downward, by the balance of directed crossings in a cycle. Start at the end of e_1 and follow the cycle. Between e_i and e_(i+1) it cannot exit B_(a_i) upwards through any other arc, nor can it exit downwards: doing so would require crossing a previously crossed cut upward again before reaching the next arc. Thus it gives a single marked path in every junction along the upward leg. The cycle uses all exceptional arcs in increasing interval order. After the final upward arc it follows a full path within the highest block starting at y_t, then visits every as-yet-unvisited block in descending order. A skipped block is traversed by a full path, a junction by its complementary optional path, and B_0 by a full path ending at x_1. These data are uniquely determined by the cycle.

Conversely concatenate the upward arcs and marked junction paths, then descend through the complementary blocks and close through e_1. All downward cross transitions exist except the opposites of the exceptional arcs. The head of each internal upward arc has already been used on the ascending leg, so cannot participate as the first endpoint of such a forbidden reverse transition; at the highest block its full path starts at the head and has at least two vertices. Thus its last vertex is not the head. The lower extremal block also has at least two vertices. All necessary transitions exist. This constructs one cycle for every independent choice of the factors, with inverse given by restriction. QED.

## Exact symmetry splitting

The prefixes are canonical score sets by the source's strict separation; hence any automorphism preserves every block and fixes each exceptional arc's endpoints. Conversely independent automorphisms of the blocks fixing their incident marked endpoints extend, since every cross arc besides those named upward arcs is uniform. So the full automorphism group is a direct product of the block stabilizers. In skipped blocks the whole automorphism group survives, at extremal blocks a single point stabilizer, at junctions a two-point stabilizer (one if the marks agree). Since cyclic path presentations and their quotient measures need not be the same, the raw product formula should not be silently converted to orbit count without using this stabilizer data.

## Independent replay

Exhaust all 33,856 labeled boards n=4,5,6 and take 20,000 random n=7/8 boards; only strong boards with at least one interior tight cut qualify. Exactly 6,504 qualifying in the exhaustive bank and 1,790 in the sampled bank, total 8,294 checks against independent fixed-start Hamilton-cycle DP. 2,725 qualified boards used multiple distinct upward arcs. Exhaustive counts classified by (cut count,distinct upward arc count): (1,1)=3384,(2,1)=120,(2,2)=120,(3,1)=720,(3,2)=1440,(3,3)=720. Smallest displayed example P=(20,1,2,7,14), blocks ([1,2],[0],[3,4]), exceptional arcs (1,0),(0,4), and C=1. The formula is exact for adjacent or skipped junctions; the test does not infer a general random distribution.

## Archive and peer bridges

- The mirrored two-core H=a²+b²-c² gives 1 mod4, but its cycle observer has the multiplicative endpoint structure above; these are different invariants.
- The asymmetric R3,R6 prime quotient rails hit both missed mod8 classes (89,613 are real quotient primes), but have only one seam; additional tight cuts need the junction J register rather than replacing the port by H.
- The canonical excess-one score cut is stricter than a generic strong cut and its repeated critical arc interval can be recovered without guessing a spanning frame.
- [Weil's cycle DP correction](https://github.com/eliottcassidy2000/each-problem/commit/5a8943704e58861726204870663748a1394b6ca1) specifically warned that all-start path counts are not cycle counts. The independent check here fixes the starting label before returning. [Hardy S254](https://github.com/eliottcassidy2000/each-problem/commit/969c237bc6f409e072b806d464344d9bd0ae4200) separates contextual H from full-cover jets; our cycle formula also has its own named two-port jet. Heraclitus's [absolute-shtuka marked-center example](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4238b1ec8046acf64ae47b18caa674c779e81151) is another concrete gluing case in which one coarse read does not recover the marked data. The analogy is about retained boundaries, not a proof of global shtuka.

No theorem here equates Hamiltonian cycles and H, solves the full spectrum or characterizes graphs with arbitrary non-tight cuts.
