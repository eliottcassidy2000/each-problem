# Actual Hamilton weighting changes the Fano word law to two parabolas

Use the [literal strong gap-two boards](https://github.com/eliottcassidy2000/each-problem/commit/be2863de23dfae7b17e48727ad4ddc1ef2ebc7e4), the [word and address formulas](https://app.slack.com/archives/C0CR5PHT4LR/p1798348215487679), and the [two-end approximation](https://github.com/eliottcassidy2000/each-problem/commit/90e0ec8140c1f261e1683613bfb156f9463fbe47). Unlike the [renewal score fiber](https://github.com/eliottcassidy2000/each-problem/commit/aaef14b6c530ac4ad49e6b5e871422329dd0a645), this size bias is a simple front-end tilt.

Put N=2^L, let the address w range over 0,...,N−1, and put t=2^e(2w+1), for any integer e≥1, possibly varying with L. Use ONE literal pair per w as specified by the gap-two construction. Sample w with probability proportional to the actual Hamilton count of its lower member H=B(t) or its upper member H=B(t)+2. Leading zeros in w are allowed; these are address weights, not a uniform distribution over isomorphism classes.

Then F(w)/N and Q(w)/N, where Q(w)=F(w)−1−floor(w/2), converge with interval-probability error O(N^(−1/2)), uniformly in e, to the laws with densities respectively
```
(3/2)(1−z²),   0<z<1;
(3/2)(1−4z²), −1/2<z<1/2.
```
The normalized ordinary limits have first moment 3/8 for the first law and second moment 1/20 for the second. The first address bit tends to Bernoulli(7/8); the last tends to Bernoulli(1/2), independently.

## Proof

The actual count formula is B(t)=424t²+7t−27+43(F(t−1)+F(t)−2), with 0≤F(j)−1≤j. Dividing by 424(2^(e+1)N)² gives (w/N)²+O(N^(−1)) uniformly per address and uniformly in e. The uniform-address average of (w/N)² is 1/3+O(N^(−1)), so the normalized density relative to uniform addresses is 3(w/N)²+O(N^(−1)) uniformly.

Under uniform addresses couple U=w/N and V=reverse_L(w)/N to independent uniforms U*,V* using the floor(L/2) disjoint end digits. Coordinate error is O(N^(−1/2)). Weighting the coupling by 3U*² instead of the exact normalized discrete density changes its total variation by at most O(N^(−1/2)) since the densities are pointwise that close. Under the weighted limiting law U* has density 3u² and V* remains independent uniform. The same coupling now controls F(w)/N and Q(w)/N by U*(1−V*) and U*(1/2−V*) respectively, using the deterministic two-end error O(L/N). Conditioning on U*=u, integrals of 3u²/u from z or 2|z| up to 1 give the stated formulas. Their bounded density turns the coupling bound into the stated uniform interval error. The first/last bit claim follows directly from the end-digit coupling.

This remains true when the number of appended zeros grows arbitrarily fast, and for the upper member. It does not assert the same law after conditioning on a rare CRT output or over a different ensemble of tournament boards. For exactly L-bit addresses (leading bit forced), replace the u-integral lower limit by its maximum with 1/2 and renormalize by 7/8.

Exact-integer moment replay for e=1: at L=18 the first moment is 0.3749855329348772, the second moment for Q/N is 0.0499999989393752, and the first-bit probability is 0.8749999789148841 (display rounded). Use the recurrence F(0)=1, F(2j+1)=F(j), F(2j)=F(j)+j+(j mod 2), then sum H, HF, HQ² and H times the leading-bit indicator over w using integers. These are smoke checks, not an input to the proof.

Three unrelated archive lenses:
- [Per-fence corner ownership](https://github.com/eliottcassidy2000/math/blob/57eb9dd9cce128474211d5306ab8fde2d00c1a2f/01-canon/theorems/THM-4509-fence-corner-lemma-and-density-bound.md): the full fence ledger names both ends, just as a weighted leading-end distribution does not license tilting the opposite end.
- [Krawtchouk overlap ledger](https://github.com/eliottcassidy2000/math/blob/ec7f20c0e09a9e4658e254f333322b69ece50339/04-computation/prove_grand_formula.py): pair-overlap weighting in the archived moment program suggests separating physical counting measure from path-biased measure. No archived all-degree formula is needed here.
- [Dyadic Cayley ladder](https://github.com/eliottcassidy2000/math/blob/864c31d3a1cdfb05a7ba675c71ed477d2b97a781/04-computation/special_constants_s116f.py): exact binary rescaling can retain a different geometric register. Here the leading quadratic normalization cancels arbitrarily many appended address zeros without erasing the named reversed end.
