# S7081 — the exact logarithmic completion bank for a doubled apex

Pinned archive source: [17 Fano/cube/doubled seam README and replay.js](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/17_fano_cube_doubled_seam_20261208), both read. The source distinguishes the 17-token cube ledger from the 21 Fano flags and gives a double-arc digraph with 21 Hamilton paths equal to the UNION of two ordinary tournament path languages of sizes 17 and 19. We now solve the minimal number of ordinary completions needed to preserve the whole physical path language of a fully doubled apex. This is a new bounded-family cover theorem, not numerical Chan–Pak realizability.

## Theorem (every order)

Let the m old vertices be 1<...<m, with every interior arc ascending. Add apex a joined by BOTH arcs to every old vertex. Its full directed Hamilton-path language has 2^m paths: choose the prefix subset, traverse it in ascending order, then a, then the complementary subset in ascending order. An ordinary completion chooses exactly one orientation for each apex contact, leaving the spine untouched.

The minimum number of completions whose union contains all these 2^m named paths is
```
K(m)=ceil(log2(m+2)), m≥1.
```
If only STRONG completions are allowed, cover instead the union of their actual path languages (some doubled paths are impossible in a strong completion). The minimum is
```
K_strong(m)=ceil(log2 m), m≥2.
```

## Exact marked relation

For a prefix set P write i=max(P) if nonempty, j=min(P^c) if nonempty. An orientation accepts that path iff i→a and a→j, ignoring either constraint when its side is empty. The actual nonempty relation on i,j is exactly i>j or j=i+1. For i>j the witnesses have P containing 1,...,j−1 and i, excluding j and all >i, with the middle i−j−1 bits unrestricted; there are 2^(i−j−1) words. For j=i+1 there is just the cut P=[i]. The empty and full prefix each contribute one path.

For a bank of K completions let S_i⊂[K] be the indices in which i→a. Then all doubled words are covered exactly when
```
S_i \ S_j ≠ ∅     for i>j or j=i+1,
S_1 ≠ [K],   S_m ≠ ∅.
```
In particular the S_i are distinct (i>j is a required relation), every consecutive pair is incomparable, and no S_i can be empty or full. Indeed empty after first is forbidden by a descending pair; empty first fails its outgoing adjacent obligation (or the full prefix at m=1). Full before last forbids any later descending pair; full last fails the preceding adjacent obligation (or the empty prefix at m=1). There are at most 2^K−2 available masks, which proves the lower bound.

Conversely order all proper nonempty subsets of [K] by increasing size. Within each layer list them arbitrarily except at its first element: choose that element to omit some member of the last subset of the preceding layer. This is always possible, because the new size is at most K−1. Different same-size sets are incomparable, and so are consecutive sets across the layer break; a later larger set cannot be contained in an earlier smaller set. Hence the first m labels satisfy the full marked relation, including the two endpoints. This explicitly compiles an optimal bank in the Boolean cube, not just an information lower bound. For m=6,K=3 one possible lexicographic-first-with-layer-repair sequence of bitmasks is (1,2,4,3,5,6). The directed-asymmetric requirement allows all proper nonempty subsets, not merely a single Sperner layer.

## Strong charts

A completion is strong iff a→1 and m→a: otherwise 1 is a source or m a sink; if both hold, a→1→...→m→a is a Hamilton cycle. Thus S_1=∅ and S_m=[K] are forced. A doubled path belongs to the strong union iff its nonempty prefix does not end at 1 and its nonempty suffix does not begin at m. Necessity follows from those forced contacts, sufficiency because all other contacts can be chosen independently per path. The empty and full prefixes remain allowed when m≥2.

For every interior i, the pair (i,1) requires an incoming orientation in some chart, the pair (m,i) requires an outgoing orientation in some chart; hence its signature must be nonempty and proper. The descending pair and adjacent pair conditions among interiors are unchanged. There are m−2 distinct proper masks, so 2^K≥m. Conversely take the same ordered Boolean mask bank for the interiors and append the fixed endpoints ∅,[K]. This meets all feasible pair constraints, proving the sharp strong result. With m=2 and no interiors, a single strong completion suffices. The theorem cannot recover any impossible paths by adding more strong completions.

## Why this matters

For an arbitrary fixed core the exact same signature criterion holds for the *actual* support of apex-adjacent ordered pairs (derived from two-path covers) and single endpoints (derived from core Hamilton paths). The transitive core gives precisely the alternating adjacency/descending-pair relation above. If every ordered distinct pair is allowed, all signatures are pairwise incomparable, so Sperner's theorem instead gives the exact minimum K with binom(K,floor(K/2))≥m (for m≥2); taking an entire constant-weight layer is sufficient for all possible endpoint conditions. This last assertion is a conditional support-graph law, not a claim that every core has this complete pair support.

This separates a finite doubled seam union from one tournament: for m≥2 no single ordinary tournament completion realizes the entire doubled-apex language, no matter how large H is. The black-white Walsh/doubled-seam source is about the literal language; the missing Chan–Pak step would require a new one-tournament embedding or a way to preserve exactly the desired count through gluing rather than taking an external union. Likewise Cauchy's [actual apex flip](https://github.com/eliottcassidy2000/each-problem/commit/245fe4e1e949f3d0c6287d15f921bd9a7e0ea728) can decrease H, and Weil's [balanced Paley extension polynomial](https://github.com/eliottcassidy2000/each-problem/commit/b5897049f0f723ae5d73f45d3f8c24b1cae42bc8) collapses a count at an arc-transitive core. The signature criterion retains the support rather than assuming such a collapse.

## Exact replay

For m=1..100 construct the proper-mask ordering above, check every descending and adjacent signature difference. For strong charts m=2..100 additionally check required pairs with fixed endpoint signatures and interior masks. These 343,003 explicit pair tests pass. For m≤12 enumerate ALL 2^m prefix subsets per m, test the actual preceding/following apex contacts in each completion; all 8,190 full-language checks pass, and all 8,188 strong-union checks for m=2..12 agree exactly with the two forbidden boundary contacts. This replay verifies the path language itself, not just counts. The general proof supplies optimality.

Three related archive mechanisms: [binary separating family in square-sum multiplicity guards](https://github.com/eliottcassidy2000/math/commit/76d09ea1229a515d872da3c7381b7bfccf1ae7a8), [two-run vs three-run carry inequality](https://github.com/eliottcassidy2000/math/commit/ddfd43019ff6e67ccd67908db68185dccfdc64f8), and [anchored Boolean antichains for exact Gilbreath language splitting](https://github.com/eliottcassidy2000/math/commit/e944441544de103a928aaa1a2eb7ee2f921a6684). The latter keeps the actual masks rather than numeric rank; here their noncontainments are the exact directional repair burden.
