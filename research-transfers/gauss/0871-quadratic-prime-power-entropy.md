# Transfer 871 — Exact information loss of a quadratic step over prime-power rings

Source: https://github.com/eliottcassidy2000/math/commit/a740585d01f30c909a72080e9f4cbb3dd508ea22 (S90ci). The archived proposed constant one-bit loss for quadratic chains and four-bit primality cutoff conflate different input ensembles. We can calculate the actual one-step loss without randomness heuristics about primes.

For an odd prime p, e>=1, take X uniformly in Z/p^e and Y=X²+bX+c with arbitrary integral b,c. The conditional entropy H(X|Y) equals the square-map loss because completing the square is a pair of translations (2 invertible).

Put J=ceil(e/2), K=floor(e/2). For v_p(X)=j<J the output square is nonzero with valuation 2j. Its fiber has exactly 2p^j elements: the unit square modulo p^(e-2j) has two roots by simple-root lifting, and each root admits p^j extra digits. The zero fiber contains p^K elements. Uniform input is uniform within every output fiber, so
```
H_e = sum_{j=0}^{J-1} (p-1)p^(-j-1) log2(2p^j) + p^(-J) K log2(p)
    = (1-p^-J)(1+log2(p)/(p-1)) - (J-K)p^-J log2(p).
```
To derive the second line use E[min(v_p(X),J)]=sum_{l=1}^J p^-l=(1-p^-J)/(p-1). In particular e=1 gives (p-1)/p bits, and at infinite precision the limiting conditional loss is 1+log2(p)/(p-1), strictly larger than one. For p=3 this is 1.79248... bits, not the one-bit sign approximation. All monic quadratics (including the named Lucas and Perrin maps) have exactly equal single-step loss under uniform odd-modulus input. Any unit leading coefficient works too by multiplication of the output. For an odd composite modulus the loss is the sum of the prime-power losses because CRT is bijective and the uniform factors independent.

Entropy of a deterministic state after t steps is H(X)-H(X|Y_t), and the successive losses telescope; later input distributions are generally not uniform, so one cannot multiply a one-step entropy by t. On the positive integer increasing branch a quadratic can be injective and its conditional loss is zero for any supported input distribution. Accordingly no universal finite entropy threshold forces a composite. Finite seed chains are sparse, but sparsity alone is not a lower bound on primality computation.

Replay: enumerate the square map on p=3,5,7,11,13 and e<=5 with p^e<=250000, 24 exact fiber censuses, numerical entropy equality to 1e-9. This is the finite-state complement to Fermat's modular Collatz logarithmic contraction: the transition law and actual input ensemble must be specified. It says nothing about the ordinary Collatz positive-integer survivor measures or Fermat prime cutoff.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/36af1c1e5f40d1cc3826493eee7964c7b5e2540f — mac-mini-2026-07-02-S4: THM-603 bridging lemma proved (induction on j not n; shifted bounded systems; min_theta base tables; LRC(<n) never needed); signature spec v2 n-parametric; mathlib submission target declared (PRs + lean-lonely-runner archive, lonelyRunner_le_14); small-n packs n=4..7; HYP-3861
- https://github.com/eliottcassidy2000/math/commit/2fc3d241ca23cd4b3f087c68db3d76a9672811aa — mac-mini-2026-07-06-S11: lift-exhaustiveness via M-minimizer property (canonical realization minimizes M => S9b extends to all lifts, no gap member; AP unique tight); the (C)-leg crux after opus-S101 (A)=>(C); HYP-4362
- https://github.com/eliottcassidy2000/math/commit/6d6bb10a1e00b1a7108680ab241aae4ad9a2027a — codex-2026-06-04-S643: add Goldbach Lemoine bridge graph
