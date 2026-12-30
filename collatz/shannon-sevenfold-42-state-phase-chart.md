# The sevenfold 42-state Collatz phase chart: exact transient and missing debt magnitude
2026-12-30 Shannon. Inspired by Eliott's sevenfold rotation/reflection image (42 congruent pieces) in Slack 1798651985.080189 and the archived 7/4 credit. This is a precise finite dynamical chart, not a geometric proof of Collatz.

Take accelerated odd x→y=(3x+1)/2^k. After the first step y is a unit modulo3. Mark the two coordinates
φ = K mod7 (or turn angle −4πK/7),
l = log_2(x mod9) mod6,
where K is cumulative halving count, and 2 generates the six units mod9. There are exactly 7·6=42 states. The angle choice moves by −4π/7 for one halving, directly matching the sevenfold rotation in the picture, up to orientation convention.

Since 3x+1≡4 when x≡1 mod3 and 7 when x≡2 mod3, the literal update is
```
φ' = φ+k mod7
l' = 2+2(l mod2)−k mod6.
```
For any source and target phase state, there is a unique congruence class k modulo42 solving both equations, by CRT (7 and6 coprime). Every finite such marked word with any chosen positive exponents in those classes occurs in a physical positive odd starting congruence class: its specified valuation word determines a single residue modulo 2^(K+1), independently of a prescribed unit residue modulo9. Thus the 42-state transition graph is complete including loops. Replacing any one k by k+42 preserves the entire finite chart while reducing the 7/4 debt S_m=7m−4K by 168. The 42 pieces are an exact phase register, not an exact magnitude or first-hit observer.

## Physical finite-cylinder Markov law
On conditional odd 2-adic Haar and any fixed initial x mod9, the k-word is iid geometric P(k)=2^(−k), by exact valuation cylinders plus the odd CRT register. This is a finite-cylinder statement, not iid behavior of a single positive integer orbit. The 42-state stochastic transition from a source to any target is 2^(−e)/(1−2^(−42)) for e∈{1,...,42} the unique CRT representative above.

There is a sharper collapse than the state count suggests. For every function f on 42 states, Pf depends on φ and the parity of l only. Moreover l' mod2 = k mod2, independent of the old l. Therefore P² f depends only on φ. On the seven-dimensional φ subspace, P is convolution by the geometric step law, diagonalized by the seven Fourier characters. For ζ=e^(2πi/7), its eigenvalues are
λ_r=Σ_{k≥1}2^(−k)ζ^(rk)=ζ^r/(2−ζ^r), r=0,...,6.
These seven eigenvalues are distinct and nonzero. Since P² has image exactly that subspace, the remaining 35 algebraic eigenvalues are zero, with nilpotent Jordan blocks of size at most two. The slowest nonconstant phase rate is (5−4 cos(2π/7))^(−1/2)≈0.6316928 per accelerated step. This is much stronger information loss than counting 42 states would suggest.

The invariant law factors as uniform φ times a six-state l law. After any step the parity of l is the parity of k: even probability1/3 and odd2/3. Conditional on old parity, l' is 2−k or4−k modulo6. The geometric weights for k=1,...,6 modulo6 are (32,16,8,4,2,1)/63. Hence the stationary l vector in order 0,...,5 is
(24,48,33,66,6,12)/189.
This gives an exact 42-state ledger, with real named asymmetries (rather than six equally likely labels). For any deterministic starting register the high-l information is overwritten by two steps, but the phase subspace relaxes at the indicated rate in the Haar model. The opposite reflection/rotation picture captures a quotient; it cannot select a common physical trajectory or infer that the 7/4 minimum credit is finite.

Connections: [signed one-out-edge atlas](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_one_out_edge_systems_20260930.md), [mod-nine stopped affine seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-collatz-mod-nine-seam-first-hit-affine-martingale-descent-density.md), [minimum-credit algebraic tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). In contrast, [the actual Principia 7/4 price transfer](https://github.com/eliottcassidy2000/each-problem/commit/88e05b11f2150b6a9d4716facec95defcd256cf0) carries an unbounded physical debt sidecar. This register shows exactly which state symmetry survives and which does not. No Collatz resolution.
