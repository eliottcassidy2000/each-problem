# KPS Nov11 S23: sharp odd-plane moment blindness for random cyclic-line orientations

Source: [THM-5133](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5133-flip-and-spin-kernel-signature-sign-tournaments-of-twisted-algebras-and-the-pg32-extremal-theorems.md). Take independent fair orientations of every projective line in F_2^n, so every line is a cyclic triangle. Each unordered distinct pair is in a unique line. Let X count odd 3-dimensional subspaces (all seven zero-sum 4-sets odd), and M=[n choose 3]_2. Then odd-plane indicators are 4-wise independent Bernoulli(1/8), but for n>=4 not 5-wise independent. Exact first failing factorial moment is

    E[(X)_5] = ((M)_5 - 5!*168*[n choose 4]_2)/8^5.

In particular mean M/8, variance 7M/64, and all first four moments equal the corresponding binomial moments. This is a random orientation theorem, not an extremal plane bound.

## Local code and dependencies

A zero-sum quadruple is odd iff both independent pairing cross-edge parities are odd (the third then follows). They are affine equations on the line reversal bits. In each Fano plane the fourteen equations span rank 3 with consistent right sides. Its seven nonzero row masks have weight four and are exactly the complements of Fano lines in the *dual* Fano plane of line labels: equivalently the supports of nonzero linear functionals on the seven nonzero dual normals.

For a reproducible local verification, label points 1..7 by binary coordinates; order lines lexicographically as (123),(145),(167),(246),(257),(347),(356). Use reference cycle in that order on each line. For sorted quadruples use pairings ab|cd and ac|bd, encoding a mask as an integer with line bit0 first. The distinct rows (mask,RHS) are (30,1),(45,1),(85,0),(102,0),(120,1),(51,0); their span has rank3 and consistent RHS. The seventh nonzero mask is their XOR closure. Identifying each line by its normal verifies the weight-four support description. Every other coordinate frame may change reference reversals but not row spaces or consistency.

Two distinct planes share at most one line. Thus any dependency formed from nonzero local rows on at most four planes would leave at least one of the four lines of each row unpaired; impossible. With five planes a dependency requires every pair to share a distinct line, and all four shared lines at each plane to form exactly one weight-four row. Conversely if those conditions hold the five rows sum to zero. There can be at most one such nonzero dependency for any fixed five-plane collection.

All five must lie in a common 4-space: any two span four dimensions and each other plane has distinct two-dimensional intersections with both, which span it. Inside that 4-space represent the five planes by their distinct nonzero dual normals p_i. Shared lines in plane i are labelled by p_j modulo p_i. Four distinct nonzero directions in F_2^3 form a simplex support iff their sum is zero and they span rank3 (equivalently four distinct nonzero with sum zero, since a rank-two space only has three nonzero points). Therefore the five-plane dependency occurs iff the normals sum to zero and have no collinear triple. These are precisely five-element circuits of the binary rank-four matroid: a four-element zero-sum subset would leave the fifth zero, and a triple zero-sum would leave two equal normals. They are all GL(4,2)-equivalent to {1,2,4,8,15}. There are |GL(4,2)|/120=168, since each circuit supplies five choices of omitted basis vector and 24 orders per basis.

## Affine inconsistency at the circuit

Reference orientation: for all 35 lines sorted a<b<a xor b, make cycle (a,b,a xor b). For each p in {1,2,4,8,15}, form plane {v in 1..15: popcount(v&p) even}. Enumerate its seven sorted zero-sum quadruples and two pairing rows as above. XOR elimination gives coefficient rank14, augmented rank15, hence no simultaneous odd orientation. The concrete 70-row exact calculation depends only on the displayed rules; row reduction can be replayed using integer bitmasks with an appended RHS. GL-equivalence transfers inconsistency to every five-circuit (reference changes are column translations). All other five-sets have rank15 and are consistent by full row rank. Since the ambient reference variables outside the 4-space are unconstrained, this holds for every n.

Independent finite replay in F_2^4: all n=1,2,3,4 plane subsets (15,105,455,1365) have rank 3n and consistent RHS. Among 3003 five-subsets, 2835 have rank15 consistent and 168 rank14 inconsistent. The all-order proof is the local support and 4-space argument; the finite circuit check supplies the unique affine sign.

## Consequences

The 5th factorial moment sums joint probabilities across ordered distinct 5-tuples. Noncircuits contribute 8^-5 and circuits zero. The span of a circuit is unique, giving the formula. This extends the archive's extremal odd-plane census with an exact moment threshold, related to S248 primitive support layers, S249 connected-interaction marking, and S250 switching inverse. Despite the vanishing of four-point connected correlations, the forbidden five-plane circuits are an actual geometric constraint. It does not decide the 71..82 PG(4,2) extremum or any Chan–Pak target.
