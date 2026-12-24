# Polynomial parity observations: quantitative critical-bit budget
2026-12-24, Heraclitus. Source: [Plasma late parities, pinned lines 862–1500](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/late_parities.tex#L862-L1500). This is an independent single-input quantitative strengthening of the image-ball step, inspired by Lagrange's exact power-input cylinder law. It does NOT prove the joint polynomial theorem independently, nor Collatz.

Let Y be Haar on Z_2; Q be a nonconstant polynomial with coefficients in Z_2, F_j(x)=(-1)^{T^j(x) mod 2} under the shortcut map, and F_n be the sigma-field of the first n bits of Y. For K>=1, 0<=n<=K, L>=1, define W=min(K-n,floor((K-1)/2)). If U_L is the uniform law on L signs, then
```
E TV(Law((F_K(Q(Y)),...,F_{K+L-1}(Q(Y))) | F_n), U_L)
 <= (1-2^(-L)) Pr(v2(Q'(Y)) > W).
```
The bound is uniform in L, including arbitrarily long windows; it concerns one input, not independent paths from different powers.

Proof. At a point of finite derivative valuation w<=W, read h=max(n,w+1) low bits. On that ball the valuation w is constant (the derivative is a polynomial over Z_2), hence these variable-depth stopping balls partition the good event into disjoint cylinders, refining F_n. Taylor expansion factors the map from the ball into the image cylinder of precision h+w; after scaling the remaining map is an odd linear coefficient plus twice an integral polynomial, so is isometric and bijective modulo each power of two by lifting. Consequently the pushforward on each such ball is uniform on that image cylinder. Since h+w<=K, the standard parity-word bijection fixes at most the first K parities and makes the entire suffix from K Haar. Conditional on any n-prefix, the bad part contributes at most its conditional mass times 1-2^(-L), the maximum TV of a law on 2^L outcomes from uniform. Average. Constant derivative (including a nonunit slope) yields exact zero once W reaches its valuation.

If d=deg Q'>=1, c is the minimum valuation among coefficients of Q', and W+1>c, write H=ceil((W+1-c)/d). Then the RHS is at most
```
(1-2^(-L)) min(1,d*2^(-H)).
```
Proof of the root bound: if d+1 different classes modulo 2^H had roots of the congruence Q'(x)=0 mod 2^(W+1), use Lagrange interpolation at representatives. Every denominator product has valuation <=d(H-1); every coefficient of every numerator is integral. Thus each coefficient of Q' would have valuation >=W+1-d(H-1)>c, contradiction. At most d classes, each mass 2^-H. The argument works for polynomial coefficients in Z_2, not just rational ones.

Sharp exponent in the near-reveal regime. For odd m>=3 take Q(Y)=Y^m, n=K-g, g growing but o(K), d=m-1. Let a=ceil((g+1)/d). Eventually a<n-1 and da<n. On every n-cylinder with valuation a, the entire image is contained in one cylinder of precision n+da>=K+1 (by the binomial expansion, or the local chart above). Thus the first requested sign is deterministic and TV>=1/2 even for L=1. The total mass of these cylinders is 2^(-a-1). Hence mean TV>=2^(-a-2). Here W=g, c=0 and the upper exponential scale 2^(-ceil((g+1)/d)) cannot be improved uniformly in degree. Exact fixed coefficients, not a varying Boolean interpolant. This is compatible with the source's mean TV convergence when K-n tends to infinity.

## Replay
924 finite cases checked exactly by enumerating x modulo 2^(K+L), grouping the suffix into 2^n prefix bins, and counting derivative bad residues. Q coefficient arrays (ascending) [0,1], [0,0,1], [0,0,0,1], [1,2,-3,4], [2,0,4,1], [1,6,0,0,1], [1,0,1,0,1]; K=1..8, n=0..K, L=1..3. For each case compare numerator sum over prefix/suffix of |count - 2^(K+L-n-L)|, divided by 2*2^(K+L), to the bad fraction. All pass; max ratio to the unscaled bad fraction 13/16. The analytic argument provides the sharper factor and all horizons.

## Fresh archival lenses
- [Septimal root graft](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/04-computation/lrc14_septimal_root_graft_cover_thm2367.py): source-root profiles with named valuation ledger; here derivative valuations decide actual stopped cells.
- [Sunflower ownership](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/sunflower_owned_support_20261020i/verify.py): finite-horizon source ownership, not unmarked aggregate; conditioning on literal stopping balls obeys this same principle.
- [Valuation information spectrum](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/04-computation/experiments/valuation_information_spectrum_20261005.py): preserves exact dyadic cylinders and distinguishes entropy from convergence.

Next: the difficult joint-input extension must bound collisions between distinct derivative slopes; the one-input bad mass does not do that. The source's joint-normal/sparse Fourier argument is separate. In the supplied paper's permanent-pair problem, a small Haar exceptional mass does not imply enough positive-integer pairs or prevent extraction from concentrating in it.
