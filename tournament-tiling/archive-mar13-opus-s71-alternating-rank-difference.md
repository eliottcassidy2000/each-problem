# Exactly when the alternating translation-sector rank difference fails

[Opus March 13 S71](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) observes an alternating rank difference at low Paley degrees but infers nontrivial homology in the nontrivial character sectors. The [integral prism](archive-mar13-opus-s70-translation-homotopy-not-betti-uniformity.md) contracts every nontrivial sector after splitting. Combining that contraction with the constant forbidden block gives a positive result: the full rank-difference sequence recovers precisely the trivial-sector Betti numbers, and its first failure of alternation locates the first nonzero degree.

For a connected circulant digraph of order n, over a splitting field with characteristic prime to n, put a_d=dim Ω_d in any translation sector. It is independent of the character because all forbidden deletions preserve the start. Let r_d(χ)=rank ∂_d in a nontrivial sector (all such ranks are the same), s_d=rank in the trivial one, and b_d its Betti dimension, with b_0=1. Contractibility gives r_d+r_(d+1)=a_d, while s_d+s_(d+1)=a_d−b_d. Therefore with Δ_d=r_d−s_d and Δ_0=0,

    Δ_d = Σ_(j=0)^(d−1)(−1)^(d−1−j) b_j,
    b_d = Δ_d + Δ_(d+1).

In particular Δ_d=(-1)^(d−1) persists exactly through the first positive degree h with b_h≠0, and Δ_(h+1) first departs from that initial pattern by b_h. The same conclusion holds over non-splitting fields after base extension for the computation; it does not assert a character decomposition in characteristic dividing n. It works for all connected circulant digraphs here and requires neither a prime order nor Paley scaling.

Conversely, a degree cutoff introduces a false top homology gap by omitting r_(d+1). Even in an exact sector, if you stop at d its apparent top Betti is r_(d+1) in every nontrivial character. Thus equal nontrivial top counts in a truncated computation are predicted by the rank recursion and do **not** prove a new homology group.

## Consequences and example

* Carousel: b_0=b_1=1 and others zero, hence Δ₁=1 and Δ_d=0 from d=2 onwards.
* Paley(7): b_0=1 and positive Betti numbers all zero integrally, so Δ_d alternates forever in every splitting characteristic. For instance Ω_d per character is binom(d+2,2) and the nontrivial sector ranks are floor((d+1)²/4) for d≥1. This follows by induction from r₁=1 and r_(d+1)=binom(d+2,2)−r_d. The trivial-sector ranks differ by the unit alternating sequence.
* Paley(11) and Paley(19): the verified regular finite-field trivial-sector ranks imply alternation only through their known vanishing range; they do not establish an all-order Paley Betti theorem. Translation counts of chain dimensions do not make the ordinary Euler characteristic p: in the infinite regular complex a formal alternating sum requires a specified convention.

Three archive roots: S51's equal forbidden block, S56's integral Paley contraction, and S70's marked prism. The preserved quantity is the sequence of **differences** between trivial and arbitrary nontrivial readouts, not an equality of their cohomologies.