# Local word counts through a full dyadic depth still do not determine the parity row

The [two-run clock obstruction](https://github.com/eliottcassidy2000/math/blob/c2e895e4589b0e9a80dfac90fb4dae9f8637b6a5/research/gilbreath-linear-window-order-barrier-at-dyadic-depth.md) uses period 2d. Allowing longer clocks gives a sharp mismatch on a positive fraction of sites while matching *all* windows through length d+1. More generally the matched window can be any constant multiple of d.

Let d be a power of two, L≥d an integer, and R≥3 the number of runs of each color. Construct two cyclic words of length 2RL, alternating positive zero runs and positive one runs:

* A has length L in every run.
* B has R−1 zero runs of length d and one long zero run of length RL−(R−1)d. Its one runs all have length L.

Every run has length ≥d. For every k≤d+1 a k-window crosses at most one boundary. The counts of monochromatic k-words depend only on color totals and the number of runs; every mixed word with one transition occurs R times, and all other words occur zero times. So the complete window histograms agree through d+1, but this alone does not yet yield a differing dyadic row density: indeed at lag d the **number** of mismatches is exactly 2Rd for both, because no lag-d interval can see two boundaries. What changes is *where* those mismatches occur. Place the long run last in B and choose L=2d. Then A's first positive and negative boundaries occur at 2d and 4d, whereas B's first boundaries are d and 3d. On the first 3d sites their dyadic rows are complementary: A reads 0^d1^d0^d and B reads 1^d0^d1^d, independent of the long-run closure. With R=3 this gives mismatch density at least 1/4 while histograms agree at the full fold scale.

For any L≥d and R≥3 one may instead set B's short zero runs to length L+d and its last run to L−(R−1)d when positive, and keep the one lengths the same. Taking R=3 and L≥3d makes every run at least d. This matches all counts through length L−2d+1; the first boundary moves by exactly d, so its d-wide marked disagreement intervals before that boundary are disjoint, giving at least 2d disagreements. Thus for any fixed multiple of d the matching length can be made longer than that multiple with a positive mismatch density depending only on that multiple.

The distinction between row *density* and row *positions* is exact: the d+1 window histogram determines how many endpoint XORs are one, by summing words whose endpoints differ. It cannot tell where they occurred. At depth d, direct absolute differences on bits are XOR and Lucas parity gives the marked read at sites j and j+d. This is a statement about synthetic half-gap clocks; no genuine-prime existence or failure is claimed.
