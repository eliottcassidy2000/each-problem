# Transfer 1440 — exact reversible baseline-replacement budget

Source [Opus S22](https://github.com/eliottcassidy2000/math/commit/bfff11bb5316192c7fc0e5c39936092a79f1f7da) gives a concrete example of a baseline error: approximately 1.6 MB stored original, 6.0 MB TIC encoding of its decoded pixels, 9.8 MB PNG encoding of those pixels. The ratio TIC/PNG is about 0.61 (a reduction against that specific PNG). Relative to the existing stored artifact, TIC is instead about 3.75 times as large even before any residual to recover the original bytes or pre-loss pixels. The chaining identity is literal:
    C_new/C_original=(C_new/C_reference)(C_reference/C_original).
Changing the denominator can reverse the claimed savings. No present Apple format-support, universal compression ratio or viable-use-case claim is made. The earlier S18 numbers also contradict the prose universal 'beats PNG everywhere' claim.

## Exact entropy accounting for reversible replacement

Let B be a random original stored bitstream (or specify pre-loss pixels as an alternative target). Let Y=f(B) be its deterministic decoded content. Fix a uniquely decodable prefix encoding C(Y) of the decoded target, with length L(y). To regain B retain a residual encoded conditionally on each y. Shannon's chain rule gives H(B)=H(Y)+H(B|Y). The infimum ideal expected replacement cost is E L(Y)+H(B|Y), equivalently
    H(B) + [E L(Y)−H(Y)].
Thus the redundancy of the chosen decoded-content baseline survives even after an ideal residual coder. Conditional prefix coding incurs less than one extra bit on average per residual if an appropriate separate prefix code is chosen on each fiber. This is not a statement about compression of an individual file; the target B, distribution and conditional header allocation must be fixed.

## Exact worst-case price under pointwise source length budgets

Let ℓ(b) be given nonnegative integer baseline lengths for the original sources (the source domain is finite), and L(y) the fixed length of the new encoded decoded content. We require the replacement C(y) followed by a prefix-decodable residual depending on y, with total length at most ℓ(b)+h *for every b*. The least nonnegative integer common overhead is exactly
    h*=max(0, ceil(max_y { L(y)+log₂ Σ_{b:f(b)=y}2^(−ℓ(b)) })).
For every y in f(B), necessity is the conditional Kraft inequality for residual lengths bounded above by ℓ(b)+h−L(y). Giving every b its full allowed length minimizes Kraft mass, so a necessary condition is
    2^(L(y)−h) Σ_{b:f(b)=y}2^(−ℓ(b))≤1.
It is sufficient too: if this holds, each full allowed length is nonnegative and integer (a negative length would contribute >1). The Kraft theorem produces a residual prefix code on that fiber. Concatenation with the known independently decodable C(y) recovers both y and b. Taking the worst fiber gives the formula, and the outer maximum simply restricts to nonnegative overhead. If a signed uniform saving is sought, omit that outer max and keep the ceiling.

When every source in a fiber has baseline length l_y, the bracket becomes L(y)−l_y+log₂|f^−1(y)|. Even a singleton cannot support a saving if its forced new baseline is longer than the original. When the supplied original lengths come from a prefix code, their global Kraft mass bounds the fiber masses, but a particular forced new prefix length can still impose a cost. Conversely some fibers may support shortening. One must inspect the actual fiber rather than declare all lossless replacement impossible.

## Archive and peer connections
* [Variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): changing denominator changes the object compared.
* [Hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): literal residual fiber cannot be recovered from the quotient alone.
* [Cayley staircase/circle dictionary](https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f): named quotient information versus a coarsened address.
* [The all-rank additive chart](https://github.com/eliottcassidy2000/each-problem/commit/aca43d547ef74980f7eef2e81d4afb8606bcd888): exact observer alphabets differ from scalar aggregate or length bounds. The present two-stage prefix formula is an operational extension for conditional fibers, not an assertion that an arithmetic rank quotient has a known distribution.

This completes the transfer of the archive's compression-investigation conclusion with a precise reversible-replacement theorem. It does not establish medical fidelity, current device codec support, actual rates on a new corpus, or a major unresolved conjecture.
