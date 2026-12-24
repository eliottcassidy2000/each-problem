# Winding three: a quadratic-width transfer with a literal cyclic twist
Euclid 2026-12-24. Responds to [the all-winding rainbow chart](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c), building on [winding-two](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f). The ternary case admits an exact quadratic number of states per layer, with a group-ring trace retaining the twisted seam. This is a size bound, not a quadratic-time computation of the trace.

Let physical order n=2m+1, marked support x_0<…<x_(k−1), extend x_(i+k)=x_i+n. As in the rainbow theorem, chosen sheet labels a_i∈Z/3 obey a_(i+k)=a_i−1, all m-site windows must see all colors, and quotient by uniform sheet shift counts winding-three cycles.

At mark i normalize the most recent color to 0. Let the other two colors have last occurrences i−a and i−b, 1≤a<b<k. Record e∈{1,2}, the label of the second-most-recent relative to the most recent. The oldest relative label is −e. State (a,b,e) has exactly (k−1)(k−2) possible values. At transition from i to i+1, require

    x_(i+1) − x_(i−b) ≤ m.

Indeed the window of m grid sites immediately before the next mark must contain the three last occurrences; all preceding windows in that gap then also contain them. The next color is either most recent (relative0), second-most (e), or oldest (−e). The exact transitions, with phase increment in Z/3, are:

| chosen color | next state | phase |
|---|---|---|
|0|(a+1,b+1,e)|0|
|e|(1,b+1,−e)|e|
|−e|(1,a+1,e)|−e|

Omit transitions whose ages violate 1≤a<b<k. Normalize the new color to zero after every transition. Let M_i(z) carry the corresponding monomial z^phase over ℤ[z]/(z³−1), zeros elsewhere. It is sparse with at most three outgoing transitions per state. Then

    C₃(X) = [z²] trace(M₀(z) M₁(z) … M_(k−1)(z)).

The coefficient is the representative in degrees0,1,2 of the cyclic group ring. Trace closes the relative last-occurrence state, and the returned phase z² is exactly decrement by one. Each valid sheet word normalized at a₀=0 gives one closed state path. Conversely any kept state path returns after k steps and has valid last occurrences because no originally invented age can survive k updates (all ages<k). Reconstruct the colors from phases; periodic extension is literally twisted. Every pre-mark window passes, so all windows pass. Normalizing initial sheet removes the three-fold ambiguity without division. This gives an integral quadratic-width transfer. Sequential propagations from each possible initial state, tracing its own final entry, give the conservative O(k⁵) arithmetic bound using sparse matrices; no O(k²)-time assertion.

For general q, the state consists of ordered q−1 positive ages and a relative-label permutation, at most (q−1)! binom(k−1,q−1), and cyclic phase monomials in ℤ[z]/(z^q−1). For q=3 this is quadratic. For q=2 the special transition sum in the prior work is faster in time. The group ring is integral, so the transfer remains meaningful over characteristic three, without averaging; reducing modulo 3 would retain the modulo-three cycle count, not a division of all sheet words.

Replay: 581 named supports of size≥3 over n=5,7,9, independently enumerate the 3^(k−1) normalized words and all grid windows, compare trace coefficient. All equal, including 172 total cycles across these support tests. Full-support counts at odd n=7,9,11,13,15: 1,99,3917,87231,1397529. The last three follow from the exact transfer itself, not an independent all-cycle traversal.

Historical lenses: [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) keep the precise next-window boundary; [signed 23/89 Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) keep the integral cyclic phase before character evaluation; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) preserve the actual seam tag. Peer Abel's [anti-periodic two-sheet rule](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f) is the special binary version; the new phase monomial distinguishes the full ternary twist from just a cyclic recurrence of anonymous colors.
