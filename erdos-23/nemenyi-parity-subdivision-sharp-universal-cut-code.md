# Sharp universal edgewise cut code for parity-separated subdivision templates

Archive transfer: [November 30 Erdős 23 synthesis, PACKING](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos23_session_synthesis_20261130/PACKING.md) constructs a 4/5 crossing code for properly subdivided multigraphs. Extend it to a sharp two-parity pricing problem, including a finite branch-site correction.

Fix r≥2 branch sites, even e≥2, odd o≥3. Every edge of an arbitrary loopless multigraph is replaced by an internally disjoint path whose length is ≥e if even, ≥o if odd. Let Δ be the smallest universal number such that each resulting graph admits random binary vertex labels with every individual edge monochromatic with probability at most Δ. Then

**Δ_r=max(1/(e+o),(1−q_r)/o), where q_r=2 floor(r²/4)/(r(r−1)).**

The first term is an odd-cycle constraint; the second is an endpoint capacity constraint. At unrestricted branch order, Δ=max(1/(e+o),1/(2o)).

Proof. Use a mixture of a uniform balanced bipartition of the r branch sites and the all-equal labeling. Each pair has separation probability q in [0,q_r], and q_r is the maximal uniform separation possible since any cut of K_r has at most floor(r²/4) edges. Given endpoint colors, alternate along every path unless its parity disagrees; in that event use exactly one defect, uniformly distributed along its edges. An even path requires a defect with probability q, an odd path with probability 1−q. The per-edge failure probabilities are bounded by q/e and (1−q)/o. Their maximum is minimized at q=min(e/(e+o),q_r), yielding the displayed formula.

Sharpness: put one parallel even and odd path of lengths e and o between two branch sites, keeping other branch sites isolated if needed. Their union is an odd cycle; every cut leaves at least one defect, so Δ≥1/(e+o). Separately replace every edge of K_r by an odd path of length o. The expected number of endpoint pairs with matching colors is ≥(1−q_r) binom(r,2); each forces at least one defect on its corresponding path. This gives Δ≥(1−q_r)/o. Both witness templates are triangle-free. One universal worst template need not simultaneously attain both lower bounds. For the infinite-order constant let r→∞.

## Consequence for Erdős #23

An edgewise bound Δ≤1/5 transfers to all homomorphic preimages/subgraphs, including arbitrary unequal blow-ups. On any triangle-free G with N vertices and M edges, a code gives β≤Δ M; the neighborhood cut gives β≤M−4M²/N². The intersection is M=(1−Δ)N²/4; for Δ≤1/2 the second bound decreases above that point. Hence β≤Δ(1−Δ)N²/4. For e=2,o=3 one recovers N²/25 (all r). For e=2,o=5 use Δ=1/7 to get 3N²/98; for e=4,o=3 unrestricted Δ=1/6 gives 5N²/144. At r=4 the latter improves to Δ=1/7, since q_4=2/3. These are sharp *universal edgewise code* constants and resulting certified absolute bounds, not a claim that the absolute bound is attained for every choice of e,o. No assertion about unrestricted Erdős #23.

## Exact verification of the pricing identity
For integers r=2..70, e=2,4,..,30 and o=3,5,...,31, compare the rational maximum via endpoint candidates q=0,q=q_r, and intersection q=e/(e+o) when feasible. All 15,525 parameter triples satisfy the claimed equality. The identity is algebraic; the controls merely verify implementation.

## Connections
- [Named repaired square-sum Fano template](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum_25_32_fano_cut_bridge_20261130/README.md): transfer via edgewise marginals, not merely a global MaxCut.
- [Weighted cut sorted-prefix decomposition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/weighted_cuts/PROOF.md): positive mixtures preserve literal constraints.
- [Signed pairwise MaxCut](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-429-signed-pairwise-floor-is-a-maxcut-LRC.md): the phase sign must survive along the actual path.
- [Peer's two-port matching deletion](https://github.com/eliottcassidy2000/each-problem/commit/4cff549b11fda1084f47ad9d7d0edb4dede0d0c8) checks overlapping obligations; here the sharpness is different because independent path interiors exactly remove transport ambiguity.
