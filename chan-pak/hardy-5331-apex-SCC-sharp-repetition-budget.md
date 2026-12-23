# S276 rotation 105: the SCC budget, not apex count, determines target repetitions

Source [S276 all-k hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/hierarchy/PROOF.md). Inherited F_N^A(z) decomposition of incidence words into compatible ordered apex partitions, strong core polynomial K per block and singleton spine reservoirs. Original common denominator (1-z)^(k+1), numerator degree bound floor(log_5 N³). We sharpen both using actual apex condensation.

Fix A on k named apexes; let s_A be number of SCCs of A. Let B(N)=floor(log_5 N³). Then
**F_N^A=P_N^A/(1-z)^(s_A+1), deg P_N^A <= B(N)+s_A−k.**
If right side negative the target fiber is empty. In particular for an arbitrarily large STRONG named apex A there is at most linear repetition in spine length, with finite numerator degree B(N)+1−k. Increasing k by itself does not produce higher multiplicity.

Proof: any compatible ordered apex partition (all cross arcs earlier→later) cannot split an SCC of A, since every A-path follows nondecreasing block indices. Moreover each block is a consecutive union of original SCCs: if block contains both C_i,C_j with i<j, for every intermediate C_t outside it, the arcs from C_i→C_t→C_j force contradictory block order. Conversely any consecutive grouping compatible. Thus s<=s_A. Original core-length bound for s blocks is j<=B(N)+s−k by multiplying inherited Busch floor. On common denominator (1-z)^(s_A+1), this term is multiplied by (1-z)^(s_A−s); its degree at most B(N)+s_A−k as claimed. The apex order supplies a precise 2^(s_A−1) compatible-partition alphabet independent of internal SCC sizes.

## Exact reduced pole and leading coefficient
For nonempty fiber let r be maximum number of apex blocks with a positive physical target core product, among all consecutive groupings and ordered factorizations d1...ds=N. Then minimal denominator exactly (1-z)^(r+1); leading polynomial coefficient
(1/r!) sum_{groupings of r} sum_{d1...dr=N} prod_i K_(A[Bi],di)(1).
Every coefficient of K nonnegative, no cancellation at z=1 of terms attaining r, while smaller s vanish after multiplying by common denominator (1-z)^(r+1). Hence degree r, and numerator degree <=B(N)+r−k. This determines true target-specific neutral repetition budget, not a loose finite-state dimension. Specifically if A strong, singleton apex partition impossible except k1, so F_N=K/(1-z)^2 and eventual slope K(1), exact core count. Count H1 exists iff A transitive. For fixed N and growing strong apex size k>B(N)+1, no possible target word; neutral padding cannot change that.

At all m>B(N)+s_A−k, (s_A+1)-th backward difference vanishes. This uniform onset concerns only spine-word multiplicities; distinct isomorphism classes can identify many presentations. If not using sharp r, redundant unit factors may occur.

Controls: 38,161 literal labelled apex/spine boards with k1..3 (all A), m0..4 (all incidence words). SCC reach on A, exact Hamilton endpoint DP, group counts by N; 97 available coefficients above sharpened numerator bound tested as zero. The all-order proof depends only on inherited grammar and Busch floor, not finite extrapolation.

S258 selected SCC stripping, S266 fixed-H gap law, S271 prime-owner rare modules meet the apex condensation bound. Shannon's S158 output-component asymptotics are a useful separate question: repeated presentation counts may be polynomial even when distinct H output counts have different height exponent. Fermat's S6034 k-marked receiver distinguishes assigned apex partition from a bare numerical k. No fixed apex budget shown universally sufficient, hence Chan–Pak remains open.
