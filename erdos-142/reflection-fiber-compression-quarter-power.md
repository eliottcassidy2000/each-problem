# Reflection fibers improve the #142 physical-bin energy exponent to 1/4

This extends the [AP-only model](https://github.com/eliottcassidy2000/each-problem/commit/e18f5a2aa41170d2020f3f6214e3038e503ab8d3) and the [physical-bin transfer](https://github.com/eliottcassidy2000/each-problem/commit/e7a676e6da0ef92adfd7edcaca0c2612ea79d6f7). It is unconditional, on the same widened good dyadic shells; no signed mean is proved.

## Finite compression lemma

Let A be a nonempty 3-AP-free set of integers, |A| ≤ M, and θ=E(A)/M³. There is an injective AP-free model of at least cθM elements of A in an interval of length between cθM and Cθ⁻³M, with density at least cθ⁴. Absolute constants suffice.

For each sum u let F_u=A∩(u−A), with f_u=|F_u|. Then Σf_u=|A|² and Σf_u²=θM³. Heavy sums f_u≥θM/2 carry at least θM³/2 of this square mass. Call (x,y) bad when r_(A−A)(x−y)<θM/32. Every fixed pair lies in at most r_(A−A)(x−y) fibers: u gives the distinct ordered pair (u−y,u−x) in A². Thus summed over heavy fibers, their total *ordered* bad-pair count is at most θM³/32. Some heavy F therefore has at most f²/16 bad pairs, f=|F|.

Remove vertices with bad degree >f/4, leaving D of size ≥3f/4. The involution x→u−x preserves the bad-pair relation inside F, since r_(A−A) is even. Hence D is still reflection symmetric and |D+D|=|D−D| (the actual sets are translates). For each a,b∈D, at least f/2 intermediate c∈F make both differences a−c,b−c popular, with at least θM/32 representations each in A−A. Thus a−b has at least (f/2)(θM/32)² ordered quadruple representations (x₁−x₂)−(x₃−x₄). These are distinct because c is recovered from a and the first ordered difference. Choosing one pair a,b per distinct difference and charging the disjoint quadruple banks gives
```
|D+D|=|D−D| ≤ 2048 M²/(f θ²).
```
This is the point where we avoid squaring the difference doubling ratio. The popular-pair proof is the reflection-fiber analog of the heavy-fiber argument in [Reiher–Schoen, Lemma 3.1](https://arxiv.org/html/2308.10245v2#S3.Lemmalemma1); the size retained here is only Ω(θM), not the larger extraction in their theorem.

For completeness, set Q=8|D+D| and take uniform real α modulo 1. Keep a center z∈D if all nonzero v−2z with v∈D+D have circular α-phase at least 2/Q. Its rejection probability is at most 4|D+D|/Q=1/2. For some α at least half survive. A quantized integer AP under x→floor(Q{αx}) would imply a prohibited phase, unless x+y=2z in D, hence x=y=z. The same argument with y=z excludes collisions. The image lies in [0,Q−1], and its density is Ω(f²θ²/M²)≥Ω(θ⁴). Q≥|D|≥cθM and Q≤Cθ⁻³M.

## Good-shell and matching transfer

Use the existing physical-bin notation: d=R/N, M=Θ(dL), L/N≥2^(−h₀/3). If θ≤d there is nothing to establish. Otherwise the model length is between cθM and Cθ⁻³M. By the stated Behrend-scale lower bound on d and the condition on L, these lengths lie in the existing N exp(±O(√log N)) comparison window. Choose its absolute widening constant once. There the maximum AP-free density is ≤d^(1−o(1)) uniformly. Thus θ≤d^(1/4−o(1)) in every bin. The existing physical-bin second moment and repeated-box witness count now yield a cheap seam with Ω(R d^(3/4+o(1))) disjoint literal triples, replacing the earlier unconditional exponent 7/8. This is sublinear, not a bound on either signed mean or a proof of the requested fixed-length equivalent.

One candidate to improve the exponent further: retain the actual heavy fiber size f in the argument. Its density bound is Ω(θ²(f/M)²), so an extremizer-specific way to pick a good fiber of size ≫θM would improve the result. Merely observing a larger fiber elsewhere does not suffice: it must also have low bad-pair count.

Archive lenses: [split/ramified/inert types](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) suggests keeping reflection orbits rather than just their sizes; [restriction-kernel variation](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) motivates tracking the exact bad-pair restriction rather than assuming uniformity; [moment-tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) motivates the explicit heavy-mass step. These are methodological connections rather than inputs asserting the bound.
