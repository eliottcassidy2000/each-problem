# A pointwise hyperplane receipt, not an energy comparison, certifies the carousel winner

[Opus March 12 S67b](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) proposes combining degree-four maximality with a Walsh energy comparison to prove Hamiltonian maximality. Total squared energy does not control all signed cut margins. The all-order correct certificate is local to **each flip set**, and a new composite check closes it at 15 even though degree-four energy is smaller than degree-two energy.

For m chord signs let W(U) be the unnormalized Walsh transform of H. If F is the flip set from the carousel, the exact difference is

    H(carousel)−H(F) = 2^(1−m) Σ_{|U∩F| odd} W(U).

This is a pointwise half-space sum: isolate the degree-four part and require it to cover the *actual signed sum* of the other degrees on the same F. Equality allows all actual maximizing copies. An ℓ² comparison of both ambient coefficient banks cannot replace this receipt. Indeed at order 15 degree two carries 63.2% of nonconstant energy; degree four alone still selects the carousel and its multiplier copies, and degree ≤4 also selects them. The sextic term is needed to reconstruct H but not to select its maximizing class.

## Exact checks and the first outside-orbit receipt

For orders 13,15,17, the **homogeneous** quartic component is exactly maximal on the carousel orbit, with respectively 12,8,16 labelled copies. Evaluating the full flip-bank yields the following signed decomposition of the gap to the nearest outside-orbit competitor. Numbers are exact dyadic rationals.

| n | Leading competitor H | degree 2 gap | degree 4 gap | degree 6 gap | full gap |
|---:|---:|---:|---:|---:|---:|
| 13 | 3707483 | -3113.5 | 6805.5 | 0 | 3692 |
| 15 | 197728485 | -480393.75 | 1394820 | -178616.25 | 735810 |
| 17 | 13627838945 | 475713.125 | 56060513.25 | 4894327.625 | 61430554 |

At 15 the quartic margin pays *two losses* in the very same closest contest. At 17 all three degrees favor the winner against its nearest rival, so the mechanisms need not look identical at adjacent scales. At 15 the maximum of the degree≤4 approximation is 198,523,833.75, while the actual maximum is 198,464,295; the projected winner exaggerates its value by 59,538.75.

Replay all labelled cube values using the [S62b butterfly code](archive-mar12-opus-s62b-exact-walsh-scale-reversal.md); for order 17 expand the 16 multiplier representatives from [S63](archive-mar12-opus-s63-multiplier-orbit-split.md). For a homogeneous degree mask, zero all other transform entries and butterfly back. For each competitor subtract the four projected values from those at the all-ones board, then divide by 2^m. Odd terms vanish by converse, and the top degree vanishes by [the signed transporter](archive-mar12-opus-s67-walsh-degree-selection-thresholds.md). These are finite exact comparisons and do not claim that every larger order passes the half-space test.

Archive roots: S65's Walsh-character excess, S62b's failed energy proxy, and S67's distinction between selecting and reconstructing the winner. The pointwise receipt preserves precisely the information that energy alone discards.