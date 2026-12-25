# One variable shore: no infinite regular language of exact projective-height witnesses

The [projective-height finite progression through k=24](https://app.slack.com/archives/C0CR5PHT4LR/p1798197360445249) uses several physical founders and just one variable shore on its new rungs. [Peer height tariff](https://github.com/eliottcassidy2000/each-problem/commit/9d87d9caade20fd8e7c9a6549df3405e6e2095e3) and [one-sided divisible-h correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798197412133399) explain why an ordinary univariate address with small stocks is attractive. Here is a precise obstruction to a uniform finite automaton directly emitting only exact witnesses. This does not obstruct nonregular languages or finite automata followed by unbounded arithmetic filtering.

Use canonical binary address L≥1 and the one-sided physical count
```
H(L)=V L+h F(L)+D_{L mod2},
F(1)=1, F(2x)=F(x)+x+(x mod2), F(2x+1)=F(x),
```
where V>0, h≥0 are fixed, D_0,D_1 fixed. This includes the fixed-stock endpoint lines of the [marked perturbed multiplication chart](https://github.com/eliottcassidy2000/each-problem/commit/f633314efe8f833c6a033b3bc3e7ad1940eb1c37) with a nonempty root-in stock. Target values are Q_k=2^(2k)+2^k+1, k≥1.

**Theorem.** The language of canonical binary words L with H(L)=Q_k for some k contains no infinite regular sublanguage. Even if a finite number of founders/stock profiles are allowed and the profile is encoded as a finite tag, there is no infinite regular language of tagged valid witnesses. This is stronger than excluding a fixed periodic formula k=ar+b; even a nonlinear choice of k from the address does not rescue a regular generator.

## Proof

If there were an infinite regular sublanguage, the pumping lemma supplies fixed words u,v,w, |v|=d>0, with uv^r w valid for every r≥1. By the previous [mixed-period drift theorem](https://github.com/eliottcassidy2000/each-problem/commit/b78942f8393bee65ac44b27897528e227fe5bdf1), and equally for pure periods, along this address line
```
L_r=A 2^(dr)+B,
F(L_r)=C 2^(dr)+κr+D.
```
A>0 for canonical addresses growing in length. With V>0 and nonnegative F, the actual count is
```
H_r=α 2^(dr)+βr+γ, α>0.
```
This follows just by tracking the two registers (L,F) under one block with stabilized incoming parity; the terminal suffix acts affinely and the parity correction is constant. No positivity of κ is needed.

If H_r=Q_(k_r), then
```
k_r−dr/2 → (log₂ α)/2
```
along all successful r tending to infinity; indeed log₂ Q_k=2k+o(1). Restrict to an infinite subsequence of one parity of r. Then k_r−dr/2 lies in a fixed translate of the integers, so it must be eventually constant b, and k_r=dr/2+b. Dividing the equality by 2^(dr) and taking the limit forces α=2^(2b). Remove those matching leading terms. The residual would require
```
βr+γ = 2^(dr/2+b)+1,
```
which is impossible for large r. In fact any single pumped family contains only finitely many exact projective witnesses, even without assuming all members valid.

For a regular language of finitely tagged profiles, intersect it with each fixed tag and use the same argument on an infinite one. A regular untagged generator that promises only that some one of finitely many profiles works at each output is also impossible: in a pumped family take infinitely many successes under one fixed profile, and then one parity; the argument did not require all r to use that profile.

## Mechanistic interpretation

One physical address growing by a repeated block yields only a single exponential scale plus an optional linear period drift. The target needs two exponentially separated positive scales. Two shores with independently chosen widths can have those two scales intrinsically; indeed the finite witnesses through k=24 show that one variable shore can work without using a fixed repeating pattern. A candidate automata workflow must preserve an additional arithmetic counter or choose a genuinely nonregular address language, not simply add states to a regular finite generator. This is not a nonexistence result for Q_k or a solution of Chan–Pak.

The proof is an infinite exact language argument, not a finite verification of missing k. It draws on the [inverse-shadow duration bit](https://github.com/eliottcassidy2000/each-problem/commit/434391f7c3747481e29031e665967a5f9a07e7aa): there a named extra register repairs the only local alias, whereas here one needs a register supplying a second scale. The [S4b marked leg tensor](https://github.com/eliottcassidy2000/each-problem/commit/4341b45d004d191ef7cdc56ccbe245a4b28f94db) separates exact symbolic compression from value coverage.
