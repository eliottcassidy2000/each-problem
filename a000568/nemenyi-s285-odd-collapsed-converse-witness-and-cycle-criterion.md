# S285: odd collapsed edges exist, with exact signed-permutation obstruction

[Actual S285](https://github.com/eliottcassidy2000/math/commit/9c5565395dc0ca3ec95816c31afb9eedc183d6d7) records rare dual edges and the zero odd collapsed counts through order seven. The following gives the literal signed-permutation criterion and a first odd collapsed witness at n=9. Here a collapsed edge means an ordinary nonself-converse tournament T with one physical arc flip isomorphic to T^op. This is different from two operations meeting at a strict-spine merged edge.

## Signed near-converse orbit criterion
Let π have vertex cycle lengths ℓ_i. Its signed action g=converse∘π acts on orientation bits. For an unordered-pair orbit of length k, the accumulated sign is the sign of its orientation transport times (−1)^k. To solve gT=T except at a prescribed set F, the parity of F on each pair orbit must agree with this accumulated sign. This is necessary and sufficient by choosing the first bit in each orbit then transporting it, checking closure.

Between different vertex cycles of lengths a,b the pair-orbit length is lcm(a,b), there are gcd(a,b) orbits, and no swap of endpoints on return. Each orbit requires odd mismatch exactly when a,b both odd. Inside an odd a-cycle, all (a−1)/2 orbits have odd length a and no endpoint swap, so all require odd mismatch. Inside an even 2d-cycle, all non-antipodal orbits have even length and require even mismatch; the unique antipodal orbit has length d and swaps endpoints, so odd mismatch is required exactly for d even. Therefore the number of mandatory odd-mismatch pair orbits is
R(π)=Σ_(odd ℓ)(ℓ−1)/2 + Σ_(distinct odd cycles i<j) gcd(ℓ_i,ℓ_j) + #{ℓ divisible by4}.
Exactly one mismatch can occur iff R=1. For each π satisfying it, if its unique odd orbit has length k and the total pair-orbit count is b, there are exactly k·2^b tournaments with exactly one discrepancy (choose the mismatch site and one bit per orbit). Not all of those boards must be nonself-converse.

The criterion gives complete vertex-cycle-type banks:
- even n: either all cycles even with exactly one divisible by4 and the rest 2 mod4; or precisely two odd cycles, both fixed points, with all even cycles 2 mod4;
- odd n: either one fixed point and exactly one cycle divisible by4 (others 2 mod4); or precisely one 3-cycle and all even cycles 2 mod4.
Indeed three or more odd cycles already supply ≥3 intercycle odd orbits, and the internal odd contribution limits a single odd cycle to length1 or3. These are necessary and sufficient for a signed one-defect *permutation*, not for a nonself-converse board.

## First odd witness and infinite family
Use mask bits indexed by lexicographic unordered pairs, bit1 for smaller→larger. At n=9 take X=57104506338. Let π=(0 1 2)(3 4 5 6 7 8) (new labels [1,2,0,4,5,6,7,8,3]). Direct sign-permutation replay gives
gX=57104506339=X XOR 1,
i.e. one flip on {0,1}. Here R=1, the special orbit being the three pairs within {0,1,2}.

The board is not self-converse. Its score list in the original order is (4,5,3,6,2,6,2,6,2); the converse list is (4,3,5,2,6,2,6,2,6). Any isomorphism to converse must map sites with equal scores. There are just 3!·3!=36 score-compatible permutations. Evaluating their literal Hamming discrepancies gives histogram {6:1,7:6,8:9,12:4,13:12,18:4}, none zero. Thus X is a genuinely odd-order collapsed edge, not a self-converse artifact.

At n=6 the even founder X=18 has π=[0,5,4,3,2,1], with signed image 22, flipping {0,3}. Nonself-converseness follows the [S281 distinct score-by-neighbor signature](https://github.com/eliottcassidy2000/each-problem/commit/5dc00288290d16ec453e1dfe5e540b33982cced3). Appending a source and a sink, which are intrinsically identifiable by unique extremal scores, preserves nonself-converseness and the witness up to interchanging those two apices under converse. Thus collapsed edges exist at *every even n≥6 and every odd n≥9*.

Full label orbit/flip census through n=7 reproduces the archive's collapsed counts 0,0,5,0 at n=4,5,6,7. Hence n=9 is first odd order; n=6 first even (n=3 all self-converse). The claim is not an asymptotic count of collapsed classes.

## Do not conflate dual edge with collapsed edge
If the base path is fixed, toggling every tile is raw converse followed by toggling every path arc to restore its original orientation. In the converse-merged full class space its target equals the class of the path-toggle board, not generally the original class. A strict-chart dual edge compares this path-toggle endpoint with a one-tile witness potentially on a different chart. The signed one-defect criterion above instead concerns the literal full-board converse. It establishes the collapsed counterfamily, not a probability law for all strict-chart dual edges.

Three lenses: [paley chirality](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [binary carry ladders](https://github.com/eliottcassidy2000/math/commit/cf47d8595837f9cac21c6f95ce05f09ea11e3d80). The odd three-cycle is the missing marked obstruction in the finite even-only pattern.
