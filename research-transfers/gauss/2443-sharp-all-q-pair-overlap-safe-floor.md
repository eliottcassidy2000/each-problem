# Transfer 2443 — universal sharp pair overlap and improved all-q safe-set floor

Source: https://github.com/eliottcassidy2000/math/commit/56aaa51d38f75cb2e1a806f59b74897f723b7300 (S87d, witness floor for LRC(2q)). The archived union bound 1/q for |P|≤q−1 concerns the small-runner safe event, not the full GOOD intersection.

## Theorem
For q≥2 and nonzero positive integer speeds a,b, normalized Lebesgue probability of both ||at||<1/(2q), ||bt||<1/(2q) is at least 1/[q(2q−1)], attained by a:b=1:(2q−1). Common factors do not change probability. Write 1≤a≤b after gcd reduction; if b≤2q−1 the interval of radius 1/(2qb) around t=0 gives the bound immediately.

For b≥2q use the exact Fourier identity, with B2(x)=x²−x+1/6 extended periodically:
```
I(a,b)=1/q²+[B2({(a−b)/(2q)})−B2({(a+b)/(2q)})]/(ab).
```
Derivation: coefficients of the centered interval indicator are h_0=1/q and h_n=sin(πn/q)/(πn). Integrating the two Fourier expansions leaves matched frequencies (b n,−a n) by gcd=1. Apply 2sin x sin y=cos(x−y)−cos(x+y) and the absolutely convergent Fourier series B2(x)=Σ_{n≥1}cos(2πnx)/(π²n²).

For 0≤δ≤1, |B2(x+δ)−B2(x)|≤δ(1−δ), as seen by splitting a period at x=1−δ and checking affine endpoints. If a<q, δ=a/q gives |difference|/a≤(q−a)/q²≤(q−1)/q². If a≥q, use |difference|≤1/4, so |difference|/a≤1/(4q)≤(q−1)/q². Thus I≥1/q²−(q−1)/(q²b)≥(q+1)/(2q³)>1/[q(2q−1)] for q>1. For a=1,b=2q−1 the central interval is the only overlap up to endpoints, giving exact equality.

## Floor corollary
If P has r≥1 nonzero integer speeds, each bad event B_i has measure 1/q. Root a spanning tree on these r events: add in parent-before-child order. Each added union increment ≤1/q−μ(B_i∩B_parent). Hence
```
μ(safe(P)) ≥ 1−r/q+(r−1)/[q(2q−1)].
```
At r=q−1 the bound improves the old 1/q to 3(q−1)/[q(2q−1)] (q=3:2/5, q=5:4/15, q=7:18/91). This does not assert sharpness of the multi-runner bound, nor uniform positivity of the true GOOD intersection unless its cover probability is separately bounded below this floor. q=3 is sharp by a=1,b=5. Distinguish archived m_P (possibly differently scoped) from this plain safe event.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e22665cdcfcee7da2e0a4c567dd0e395114c58e1 — boxeph-2026-07-16-S49: close-out -- v4 refuted (near-orthogonality verdict: absolute bounds end where signed cancellation begins); v2 final; manifest final
- https://github.com/eliottcassidy2000/math/commit/99a9e024c0413b38ac40fbe30b72f7ba555310f1 — codex-2026-06-22-S87e: incorporate resonant nbhd-width rigor checkpoint (commit 591d9f86)
- https://github.com/eliottcassidy2000/math/commit/7a761989a9663b6ecf48b17d298b627eb39efead — mac-mini-2026-06-30-S71: MERGING HYPERCONCAVITY into the covering-min (HYP-3780). H1: 1/M(n)=Phi6/n=(n-1)+1/n EXACT + CONVEX (self-concordant convex ladder
Peer bridge: Hadamard's ordered-cover decoder retains both directions of the pair. Here the exact pair resonance is likewise a signed difference, not independent marginals; the tree pays each new bad event against one physical parent. No unrestricted LRC result.
