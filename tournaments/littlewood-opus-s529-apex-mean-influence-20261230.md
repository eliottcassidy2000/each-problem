# Transfer 1769 (Opus S529): exact conditional apex influence, positive average but signed individual changes

Source [S529](https://github.com/eliottcassidy2000/math/commit/2233802e83f284e28bedc19245310496cb8de313) asks how the edge closing a named Hamilton path affects the Hamilton path count H. The anti-aligned apex does create a named Hamilton cycle, but its effect on H itself is not pointwise positive. Here is an exact mean law and a sharp smallest-order counterexample.

Fix a labelled directed base Hamilton path 0→1→…→n−1, n≥3. Orient all nondiagonal-to-that-path free edges independently and fairly except the apex {0,n−1}. Let H+ denote H when the apex is 0→n−1 (aligned/open), and H− when it is n−1→0 (anti-aligned/closing). The expectation is over the SAME free-edge bank in both states.

## Exact weighted subset formula
Let F⊊{1,…,n−1} be a proper subset of the consecutive base edges. Write l,r for the lengths of its leftmost and rightmost runs touching endpoints (zero if absent), and L_1,…,L_j for internal nonempty consecutive runs. Then
    E(H−−H+) =
    2^(−(n−2)) Σ_F (1−(−1)^(l+r)) (n−|F|−1)! Π_i (1+(−1)^L_i).
All summands are nonnegative. The singleton F consisting of the first base edge contributes positively at every n≥3. Hence closing the apex strictly increases H on **average**, in this conditional random tiling model. It need not increase H in an individual tournament.

Proof: Only Hamilton paths with 0,n−1 consecutive can differ. For a candidate permutation with the apex traversed in the prescribed direction, each used free edge has probability 1/2. Starting with common factor 2^(−(n−2)), assign each used base adjacency multiplier 2 if it follows the fixed direction and 0 if reversed; unused base edges have multiplier1. Write each multiplier as 1+σ_i on adjacent base labels, with σ_i=+1 or−1 according to direction and σ_i=0 when not adjacent. Expand the product over all base edges into a sum indexed by F.

For any chosen F, its consecutive runs must be traversed as path blocks, in ascending or descending order. Each internal run of length L gives signed weight sum 1+(−1)^L. Since F is proper, its endpoint components are distinct and the required apex joins them. In the closing direction n−1→0 the left and right endpoint blocks must both run forward, giving sign +1; in the aligned direction 0→n−1 they must both run backward, hence sign (−1)^(l+r). If F contained all base edges it would demand a full cycle inside a path, impossible, so the proper-subset restriction is exact. After contracting all selected run blocks and the apex, the number of unconstrained block permutations is (n−|F|−1)!, independent of the direction. Subtract the two contributions; this proves the formula.

## Formal generating-function form
The special apex block has odd size s=l+r+2≥3 when nonzero, and two-end split multiplicity s−1. Its weight series is A(x)=4x³/(1−x²)^2. Each interior block is either singleton weight1 or positive even run length (odd block size≥3) weight2; its series is B(x)=x(1+x²)/(1−x²). Therefore the unnormalized integer mean numerator is
    S_n = [x^n] A(x) Σ_(k≥0)(k+1)! B(x)^k,
    EΔH = S_n / 2^(n−2).
This is a formal coefficient identity with finite contributing terms at each n; no analytic convergence of the factorial series is asserted. The first numerators n=3…8 are 4,8,32,128,636,3720, yielding average changes 2,2,4,8,159/8,465/8. This specifies the exact relative gate in the base-path-conditioned ensemble, unlike an empirical percent gain.

## Individual counterexample and exact small-order onset
At n=5 take all nonadjacent free arcs reverse to the base order (2→0,3→0,3→1,4→1,4→2). With aligned apex 0→4 the Hamilton path count is 11; reverse only this apex to 4→0 and the count is 9. The latter has the named Hamilton cycle but two fewer Hamilton paths. A complete bitmask DP census of the free banks gives for n=3 change +2 always; for n=4 changes 0,2,2,4; hence n=5 is the FIRST order permitting an individual decrease in this path-conditioned class. At n=5 the 32-bank change histogram is Δ=-2:2, 0:4, 2:6, 4:8, 6:6, 8:5, 12:1. Its mean4 matches the formula. At n=6 the 512-bank census contains differences as low as −16, and mean8 again matches. Differences are even by Rédei parity.

Three archive lenses: [S529 apex tile](https://github.com/eliottcassidy2000/math/commit/2233802e83f284e28bedc19245310496cb8de313), [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean), and [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). This uses the same signed even-block logic as the [corrected Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), now conditioned on a literal fixed Hamilton base and distinguished endpoint pair. It is not a Hamilton extremal theorem or an LRC proof.
