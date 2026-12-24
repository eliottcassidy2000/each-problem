# S296: sharp noisy internal-deletion cards for the tournament metagraph

Source [S296 exact mask and gluing laws](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session296_multicore_metagraph_20261113/metagraph/PROOF.md). The archive showed two adjacent genuine oriented cards suffice and three general phase-only masks suffice. We determine the exact minimum distance for EVERY bank of distinct internal single-deletion cards, with errors and erasures charged at the level of complete cards.

Let n≥4, E the nonconsecutive pairs in [n]. The upper line is a binary free-edge vector modulo global complement. Normalize by setting the corner 1n to zero; this gives independent binary coordinates indexed by E minus the corner. Let B⊆{2,...,n−1} be the internal deletion bank, k=|B|>0. A genuine oriented deletion card at j always exists at exactly one endpoint; it reads all coordinates not incident to j after normalizing its own corner to zero, including the shortcut coordinate {j−1,j+1}. Indeed the shortcut is forced one in the actual orientation, and normalization has no loss since the corner is present. A phase-only lower line instead reads the same set except the shortcut (now a fixed consecutive edge in the lower order). The corner remains free in the lower order for n≥4.

For a chord e={a,b} other than the corner, define its blindness set M_o(e)=B∩{a,b}, and M_p(e)=B∩({a,b}∪{(a+b)/2 if b−a=2}). These sets characterize the two card alphabets exactly. If two upper normalized lines differ on a nonempty set D, their card distance is
  k−| intersection_{e in D} M(e) |.
Indeed a card changes iff it reads at least one coordinate in D. The minimum over all D is k−max_e |M(e)|, attained by the single chord of maximal blindness.

## Exact distance and optimal bank size

Oriented: d_o=k−1 if B has no nonadjacent pair, otherwise k−2. Every internal position is incident to a noncorner free chord. Two positions can be blind together exactly if nonadjacent. For k≥3 a nonadjacent pair always exists. In particular an adjacent pair is the unique two-card shape that reconstructs.

Phase-only: d_p=0 for k=1, and for k≥2 it is k−3 if B contains three consecutive positions, otherwise k−2. A nonadjacent pair misses its own chord; an adjacent pair misses the shortcut of one of its vertices. A threefold miss requires precisely the two endpoints and midpoint of a length-two chord. No larger miss exists. This classifies every bank, including the degenerate all-three internal bank at n=5 (distance zero, even though other noninternal masks can reconstruct).

For s adversarial card substitutions and e erased cards, let δ=2s+e+1. Unique decoding for every line is equivalent to distance≥δ, by the usual disjoint Hamming-ball/erasure argument. Moreover a simple coordinate-wise majority is sufficient: each coordinate has at least δ reads, at most e missing and at most s false. The minimum sizes within distinct internal deletion banks are:
- oriented: 2 if δ=1; for δ≥2, δ+2 if at most N=n−2, else impossible.
- phase-only: δ+2 if δ+2≤N−floor(N/3); otherwise δ+3 if at most N, else impossible.
The phase-only maximum triple-free subset of N consecutive positions is N−floor(N/3), by disjoint triples and the repeated 110 pattern plus final up-to-two ones. This explains the exact extra-card tariff when trying to use nearly all internal sites. The formulas do not price endpoint-deletion or adaptive arbitrary masks.

## Additional blue sector
Blue means reflection fixes each endpoint, equivalently the normalized vector is constant on each reflection orbit. In either card alphabet, replace the single-coordinate blindness set by M(O)=intersection_{chords in O}M(chord) for each reflection orbit O except the corner. The full distance formula is k−max_O|M(O)|, attained by toggling that orbit; it gives the same error/erasure decoding rule, now by majority of distinct cards that see at least one chord of the orbit. This formula counts card-level corruption rather than erroneously treating two reads from the same card as independent. When the blue sector has no variable orbit, it is a singleton and requires no data.

## Replay and structural bridges
Exact support-mask replay for every bank at n=4,...,7 and every nonzero normalized difference; at n=8,9 every individual chord and 10,000 deterministic additional support masks per bank and alphabet. Counts [[4,18],[5,434],[6,15330],[7,1015746],[8,1262520],[9,2546858]]; all match the closed formula. The proof covers all n. Implement each chord as a bitmask of observing cards, OR these masks for the difference support, and compare minimum population count.

S284 external shattering, S274 marked second-moment tomography and S291 reflected binary coupling supply the archive roots, now with a literal card corruption alphabet. Fermat's S6062 false scalar joins distinguish the same named object from its scalar labels; here a noisy bank keeps enough named incidence to recover that object. Hardy's S306 unimodular probe is another sharp distinction between actual and quotient coordinates.

This is error-correcting reconstruction of framed line instances, not of ordinary/converse-merged isomorphism nodes, and not a new Chan–Pak spectrum theorem.
