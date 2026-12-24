# S171: one-apex strong storage with exact unlabelled edit distance and an intrinsic one-vertex read

2026-12-24 UTC, rotation pass 83/5415. Source: [S171 information packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/information/NOTE.md), which leaves open a uniformly strong storage carrier with cheap local heads. Here that realization is supplied with optimal induced overhead, and the metric strengthens from labelled to unlabelled arc edit distance. This is a scoped construction, not a classification of all Hamilton counts.

## 1. The single apex

Keep S171's two strong nonisomorphic five-vertex seeds, rows B0=(16,1,3,7,14), B1=(20,1,2,7,14); they differ in one arc, share F(u)=u^5+6u^3+2u, and both have H=9. For M≥2 put A=B_(h1), B=B_(h2)⊕...⊕B_(hM), T_h=A⊕B. Adjoin one apex a with B→a→A. Denote this directed triangle of modules W_h.

All W_h are strong: a can reach A, A reaches every B vertex, B reaches a, and these routes permit travel within every module too. They contain T_h induced. One additional vertex is the minimum possible if the induced T_h must remain, since T_h is nonstrong for M≥2.

For general nonempty A,B with A→B, let X_r=F_A(r), Y_r=F_B(r). Counting the labelled slot containing a gives

    F_W(r)=r[X_r Y_r + (X_r−X_(r−1))(Y_r−Y_(r−1))
                    +(X_(r+1)−X_r)(Y_(r+1)−Y_r)].

Proof: choose one of r apex-slots. If it contains just a, the contribution is X_(r−1)Y_(r−1). If only a nonempty suffix is present, that suffix must start in A, giving (X_r−X_(r−1))Y_r. If only a nonempty prefix is present, it must end in B, giving X_r(Y_r−Y_(r−1)). If both prefix and suffix are present, the A suffix and B prefix must be nonempty; the two fragments serve as distinct labelled slots in addition to the r−1 unaffected slots, giving the last product. Summing proves the formula. Since X_r=F(r), Y_r=F(r)^(M−1), the entire polynomial is constant across words. In particular

    H(W_h)=2·9^M+75(84^(M−1)−9^(M−1))
          =75·84^(M−1)−57·9^(M−1).

## 2. Exact edit isometry after forgetting labels

Define d_edit on unlabelled tournaments of the same order by the minimum Hamming distance on unordered arc orientations over all vertex bijections. It is a metric on isomorphism classes (compose bijections to prove triangle inequality).

**Theorem.** For any h,g∈{0,1}^M, d_edit(W_h,W_g)=wt(h+g). Thus the induced one-flip class graph is Q_M and every binary code in it retains its full distance even against an arbitrary unknown relabelling.

Upper bound: align corresponding blocks and the apex; reverse precisely the designated bit arcs.

Lower bound: every seed vertex has internal outdegree from 1 through 3, and each seed has exactly one internal outdegree-2 vertex. In W_h the outdegree bands for first, intermediate and last blocks are independent of h:

    first block: [5(M−1)+1, 5(M−1)+3];
    block i≥2: [5(M−i)+2, 5(M−i)+4];
    apex: {5}.

These bands are disjoint. Different seed blocks are separated by at least two between their degree intervals. The apex is at least one away from every seed interval. This also identifies the apex and block positions intrinsically, with no stored vertex labels.

Fix any bijection φ from W_h to W_g. Let b count source seed vertices sent outside their own corresponding seed block, and let g0∈{0,1} count source seed vertices sent to the apex. Exactly g0 source apex vertices go to a seed block. Let D be the source vertices whose destination is in a different part (including the apex if moved). The sum of absolute degree discrepancies on D is at least 2(b−g0)+2g0=2b. Every reversed arc incident to D contributes at most two to this sum, so at least b differing arcs touch D. A seed block is affected if some vertex is sent outside; there are at most b affected blocks. Every unaffected block with different bit must have at least one differing internal arc, by nonisomorphism of B0,B1. These internal arcs do not touch D and are distinct between blocks. Hence the full distance under this bijection is at least b + (number of unaffected mismatching blocks) ≥ wt(h+g). Minimizing proves equality.

In particular for C=RM(d−r,d), M=2^d, dimension K=Σ_(j≤d−r) binom(d,j), the 2^K members have order 5M+1 and minimum *unlabelled* arc distance 2^r. An adversary may arbitrarily relabel a received tournament and reverse e arcs and erase s pairs: if 2e+s<2^r, at most one codeword can be consistent. Indeed align two candidate embeddings to the observed vertex set; outside erased pairs any disagreement costs an error in at least one candidate, giving a contradiction to the isometry. No efficient general graph decoding claim is made.

## 3. Both pinned and intrinsic one-vertex reads

S171's pinned head adds a vertex beating only vertex 0 inside a selected seed. The resulting Q0,Q1 have (H,F(2))=(17,224),(19,256). We also give a label-free port: select the unique vertex of internal outdegree two in the indicated block, which exists in both seeds. This is vertex 2 in B0 and vertex 0 in B1. The same rule applied to both gives intrinsic heads R0,R1 with (H,F(2))=(23,272),(19,256). The block and port can be located by the degree bands in §2 without determining a seed's isomorphism type. One still specifies which block is to be read; this is not an autonomous computation.

Add the read vertex to the block, with inherited outside orientations (including toward the apex). The result remains strong and is an induced one-vertex extension. For any A,B the apex formula at r=1 is

    H=2 H_A H_B+(F_A(2)−H_A)(F_B(2)−H_B).

If reading the first block, replace (H_A,F_A(2)) by (h,f), where (h,f) is the applicable head's pair, and retain H_B=9^(M−1), F_B(2)=84^(M−1). Thus the count is

    2h·9^(M−1)+(f−h)(84^(M−1)−9^(M−1)).

If reading any block i≥2, the count is

    18h·9^(M−2)+75(f·84^(M−2)−h·9^(M−2)).

For pinned heads both h and f−h strictly increase with the bit (increments 2,30); for intrinsic heads both strictly decrease (increments −4,−12). In the second formula the f increment dominates the h increment because 84^(M−2)≥9^(M−2). Consequently BOTH head types separate the bit at every address and every M≥2. Each observation is binary-valued as before; the old K-query lower bound and Boolean Möbius inversion transfer intact when restricting to such local heads. The profile wall is constant while even label-free pointed one-vertex extension exposes the state.

A designated head per selected block in the rest B permits a single multi-vertex scalar read of ordinary subset weight: H_B and F_B(2) are products of positive head counts, and increasing a pinned bit increases both H_B and F_B(2)−H_B (the increase in the second factor of F_B is greater than that in H_B; all other F_B factors dominate their H factors). For intrinsic heads the sign is reversed. This is distinct from one head/one bit.

## 4. Exact seed/fixture controls

Compute simple path counts H(S) by endpoint subset dynamic programming, H(empty)=1. Then F(2)=Σ_(S) H(S)H(V−S); general F(r) is r-fold subset convolution. All literal rows (bits for outgoing neighbors):

    B0 base: (16,1,3,7,14), B1 base: (20,1,2,7,14)
    first intrinsic head R0: (48,33,3,39,46,4)
    second intrinsic head R1: (20,33,34,39,46,1).

Both base slot evaluations r=1..4: (9,84,411,1416). R0: (23,272,1647,6848), R1: (19,256,1611,6784). Pinned Q0: (17,224,1449,6272). Independent full graph DP tested r=1,2,3 for all four M=2 base words and each of two read addresses with both head types, 60 exact equalities. For M=2 base H=5787, intrinsic bit 0 read gives H=19089, intrinsic bit 1 gives 18117 (substitute h=19,f=256); pinned bit 0 gives 15831. For M=2 the first and second blocks give equal read results by symmetry of the triangle slots. Another 33,600 seeded permutations across M=2..8 checked the lower bound; the all-bijection assertion rests on the degree proof, not sampling.

Historical roots: [S166 strong guard and cospectral cube](https://github.com/eliottcassidy2000/each-problem/commit/541348f2b0eb77b3e3d3a1d2d8a516aee1cd0a5e), [S167 octonion parity register](https://github.com/eliottcassidy2000/each-problem/commit/c8f76acd19dca77749688a404d78b431ec4516f7), [S169 cubic observer lattice](https://github.com/eliottcassidy2000/each-problem/commit/b92c18e03340d9a36ea4ba3184d90e591593d38b). Lagrange's joint square-sum destination census preserves genuine distinct occupancy; our edit metric similarly prices the loss of labels, here exactly zero, through a different structural mechanism. Fermat's single-slot full profile decoder addresses the richer response alphabet; the present read has only two outcomes, so K remains sharp.
