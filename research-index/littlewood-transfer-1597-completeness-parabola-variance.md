# Transfer 1597 — exact completeness-defect decomposition of the apex parabola

Source [Opus May30 S4](https://github.com/eliottcassidy2000/math/commit/7b833865e8527aeaa52bc57141f3b687c5fcb356), HYP-1797, and [the original parabolic reflection](https://github.com/eliottcassidy2000/math/blob/7b833865e8527aeaa52bc57141f3b687c5fcb356/07-reflections/what-each-piece-really-represents.md). The ordinary mean law is not, by itself, a completeness certificate: missing comparisons and doubled comparisons may cancel exactly. Here is a sharp second-order replacement, separating residue, phase, and incidence rather than attributing everything to the parabola.

## 1. Full fixed-size variance for arbitrary pair weights

Let A be any loopless directed comparison matrix on m≥4 old sites (binary, or real weights). Set

C_ij=A_ij+A_ji for i≠j,
d_i=Σ_j(A_ij−A_ji).

Let W be a uniformly random s-subset, X(W)=Σ_{i∈W,j∉W} A_ij. In the binary digraph model X counts directed triangles through a new ordinary apex pointing to W and receiving from its complement. It is the usual parabolic injection when the old board is a tournament.

Let c be the mean of C across unordered pairs. Define

h_i=(Σ_{j≠i} C_ij−(m−1)c)/(m−2),
R_ij=C_ij−c−h_i−h_j (i≠j), R_ii=0.

Then Σh=Σd=0 and R has every row sum zero. This is an exact orthogonal decomposition of the symmetric pair read into constant, site, and residual edge channels.

The directed cut is identically

X(W)=c s(m−s)/2 + ½Σ_{i∈W}[d_i+(m−2s)h_i] − Σ_{i<j∈W} R_ij.

To prove it, X(W)−X(W^c)=Σ_W d, while X(W)+X(W^c)=Ccross. The h-cross term is (m−2s)Σ_W h. The R-cross term equals −2Σ_inside R by zero row sums. Thus

E X = c s(m−s)/2.

The ordinary mean law holds whenever c=1, even with many missing and doubled comparisons.

Write (a)_r=a(a−1)...(a−r+1). The **exact variance** is

Var X(W) =
  s(m−s)/(4m(m−1)) · ||d+(m−2s)h||²
  + (s)_2(m−s)_2/(m)_4 · Σ_{i<j} R_ij².

Proof: the two centered summands are orthogonal under fixed-size sampling. Indeed membership of a named vertex and a pair has probability p₂ if the site is incident and p₃ otherwise; each incident R sum and the total R sum vanish. The linear variance is the standard finite-population factor s(m−s)/(m(m−1)). For Q=Σ_inside R, write p_j=(s)_j/(m)_j. The identical-edge term is p₂ΣR². The sum of products over distinct edge pairs sharing a vertex is −ΣR², by squaring and summing row sums. The disjoint-edge sum is +ΣR²/2, by squaring the zero total sum. Consequently E Q²=(p₂−2p₃+p₄)ΣR², equal to the displayed degree-four hypergeometric factor. This is valid also at s=0,1,m−1,m with the residual coefficient correctly zero.

## 2. Completeness iff exact two-scale mirror variances

For a tournament, C=1, so h=R=0 and Var X= s(m−s)||d||²/(4m(m−1)). Now assume a loopless BINARY comparison board with mean c=1, perhaps missing or doubled arcs. Let V_s be the average of Var X over s and m−s. Then

V_s−s(m−s)||d||²/(4m(m−1))
= s(m−s)(m−2s)²||h||²/(4m(m−1))
  +(s)_2(m−s)_2/(m)_4 ΣR².

This is a nonnegative exact completeness excess. At s=1 the second term vanishes and the first forces h=0 iff the variance matches its complete-board benchmark. At s=2 the residual coefficient is positive (m≥4); after h=0 it forces R=0. Therefore the correct mean plus just these TWO mirror-variance checks, relative to the actual skew score d, certifies C=1 exactly, equivalent to a tournament in the binary model. No random-noise or classifier fit is required.

One can avoid knowing d by taking paired cuts. X(W)+X(W^c) equals the symmetric cross total and cancels d identically. With c=1, its variance at s=1 detects h, and its variance at s=2 with h=0 detects R. More strongly the individual singleton paired reads give row sums C, and the paired two-site reads equal row_i+row_j−2C_ij. Thus a named pair bank reconstructs the complete symmetric defect matrix exactly, while singleton directed differences reconstruct d. These readings do not determine all skew arcs: completeness and orientation structure are different registers.

For real-valued A, the same theorem certifies C=1 as a reciprocal weighted-comparison condition; it does not imply A itself is binary. For m=2,3 use named reads directly instead of a nonexistent degree-four coefficient.

## 3. Sharp smallest hidden regular defect

Take missing edges 12 and 34, doubled edges 23 and 41, and all other pairs singly oriented. Then c=1,h=0 and R has four nonzero signed entries on the alternating 4-cycle, with ΣR²=4. The ordinary parabola and all singleton symmetric reads are exactly perfect, even though the board is not a tournament.

This is minimal: for c=1,h=0 on a binary board, R∈{−1,0,1}. Each touched site has equally many positive and negative incident edges, hence at least two. Fewer than four nonzero edges would force a triangle support, impossible with alternating signs at all three vertices. The displayed 4-cycle is therefore the minimum nonzero hidden defect. At m=4,s=2 its variance excess is exactly 2/3 (paired sum variance 8/3). At any m≥4 the minimum regular-defect excess at admissible s is the stated coefficient times 4. It is attainable by adding neutral vertices with every other pair singly oriented.

This explains concretely why a mean-based trienerment detector may miss both missing and double arcs completely, but a second-order residual channel separates them. It is not an assertion that small nonzero defect controls Hamilton-path counts or their forbidden values in arbitrary digraphs.

## 4. Exact replay and source dictionary

Checked every one of 4096 loopless binary 4-site digraphs (12 independent oriented bits) and 500 seeded digraphs at each m=5,6,7,8. For every nontrivial s, enumerated all fixed-size subsets and compared the exact rational mean and variance with the stated formulas after clearing denominators: **23,288 checks**, zero violations. Independent algebraic review passed.

Reproduction: for each A build C,d; E=binom(m,2), D=E(m−2), hnum_i=E·rowC_i−(m−1)Σ C, Rnum_ij=D Cij−(m−2)Σ C−hnum_i−hnum_j. Enumerate each subset W and accumulate count N_s, sum S_s, square sum Z_s by size. Compare rational variance (N_s Z_s−S_s²)/N_s² using h=hnum/D, R=Rnum/D. No floating point approximation is required.

Archive lenses: [the residue/phase/incidence synthesis](https://github.com/eliottcassidy2000/math/commit/7b833865e8527aeaa52bc57141f3b687c5fcb356), [variance of signed contact versus aggregate score](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), and [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). This gives a genuinely exact engineering checksum for the proposed TDA completeness feature: constant mass, symmetric site imbalance, symmetric pair residual, and skew score are separate. The earlier peer [marked degree-pair replay](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7) warns that named intersections beyond these second moments remain necessary. No general Chan–Pak, Collatz or homology claim.