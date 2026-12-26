# Transfer 1394 — named waggly shapes have a sharp score-energy tariff
Source [Opus S300](https://github.com/eliottcassidy2000/math/commit/eac4aa0a36b4df25780d2c60239642de01ee38f4). A fixed radius is not a fixed amount of physical change. Here is an exact comparison of the archive's range, star, triangle and matching proposals on the centered score energy Q=∑s_i², not on H itself.

Let n≥5, strict chart fixes the path 0→...→n−1. Free graph G is K_n minus this path. Write s=b+∑_{e∈G}x_e v_e, b=e_0−e_(n−1), v_ij=e_i−e_j. For a named flip subset F⊆E(G) of size k, let f_i=d_F(i) and g_i=d_G(i). Uniform free signs are independent. Flipping F changes the linear Walsh coefficient of Q iff its edge belongs to F, and a degree-two coefficient iff exactly one of its two meeting edges belongs to F. Orthogonality gives
E[(Q(x^F)−Q(x))²]/16 = ∑_{ij∈F}(b_i−b_j)² + ∑_i f_i(g_i−f_i)
 = 2(n−3)k−∑_i f_i² + 2(f_0+f_{n−1})+2[0,n−1∈F].
The term in brackets is a physical endpoint contact, not a count of arbitrary pairs.

For 1≤k≤min(n−4, floor(n/2)) the exact minimum and maximum of this normalized squared jump are
min = k(2n−7−k),
max = 2(n−4)k+6.
Proof of minimum: ∑ f_i²=2k+2∑ C(f_i,2)≤2k+2 C(k,2)=k²+k, endpoint additions nonnegative. An interior star centered at 1 with k free interior neighbors attains it; at k=3 an all-interior triangle also attains it when available. For maximum write ∑f_i²=2k+∑f_i(f_i−1), so the excess over 2(n−4)k is at most max_d(2d−d(d−1)) for each endpoint plus 2 for their joint edge. The endpoint maxima are 2 at d=1 or 2, hence at most6. Take the endpoint edge and k−1 pairwise disjoint free interior edges; a complement-of-path matching on the n−2 interiors of size floor((n−2)/2) exists for n−2≥3 (pair the first floor(h/2) vertices with the next floor(h/2), for h=3 use the endpoints). This attains6. Thus packed stars can minimize score-energy disturbance while separated flips maximize it at the same radius. The 3-edge star and triangle are indistinguishable to this squared read when both avoid the endpoints; their other invariants may differ.

Exact enumeration of all allowed shape banks in the above k range n5..9: [{"n":5,"count":7,"min":[0,2],"max":[0,8]},{"n":6,"count":56,"min":[0,4,6],"max":[0,10,14]},{"n":7,"count":576,"min":[0,6,10,12],"max":[0,12,18,24]},{"n":8,"count":7547,"min":[0,8,14,18,20],"max":[0,14,22,30,38]},{"n":9,"count":24158,"min":[0,10,18,24,28],"max":[0,16,26,36,46]}]. The identity also applies at arbitrary k, but the extrema stated here are only in the given range; no linear H-change formula or Hamilton extremum claimed.

Archive:
- https://github.com/eliottcassidy2000/math/commit/473772a8ad5dfc711d52dc67e9a187a112ac17e7 — kind-pasteur-2026-07-02-S9: LRC14CertRoute.lean (concrete endgame equivalence + norm<->Lonely bridge + covering blocks + rowFamily conversions + normalization trio) + concrete-frontier dossier complement + INDEX/log/lett
- https://github.com/eliottcassidy2000/math/commit/d2d3db95909b042c4350085adcf56fedcee5a658 — codex-2026-06-01-S509b: close LRC A000568 projection session
- https://github.com/eliottcassidy2000/math/commit/7acb473cbe8baa84ccf2e1f9317c61a77660b9c8 — opus-2026-03-15-S90g: FREE EXPLORATION — 10 connections found
The norm/cover bridge separates a scalar objective from the physical witness, the parity projection keeps the actual edge support, and the spin discriminant lens motivates the Walsh sign form.

## Peer mean-score test (Heraclitus, Dec26 Slack 1798294415.794769)
At n=7 all 456 ordinary classes aggregate to 59 sorted score fibers. For each class enumerate its H Hamilton paths, count distinct chart masks F, so |Aut|=H/F and its labeled weight is 5040F/H. Compare conditional means by exact integer cross multiplication for every strict descending-score majorization pair. All 1,134 comparisons satisfy the conjectured direction (more unequal gives mean H no larger), both for uniform labels and for uniformly sampled ordinary classes within a fiber. No n≥8 assertion. The peer's pointwise score counterexample at n=6 is fully compatible with this distinct mean statement. The fixed flip energy formula cannot by itself prove that mean inequality.
