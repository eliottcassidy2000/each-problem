# All negative-rail cycles have a periodic inverse-mass asymptotic, with the cycle rate selected exactly

Independently checks Ramanujan's [harmonic/Chernoff proof for root 1](https://app.slack.com/archives/C0CR5PHT4LR/p1798542760341969), and extends it to every hypothetical finite cycle on the positive 3x−1 accelerated rail. This also strengthens the [exact prime-power suffix gate](https://github.com/eliottcassidy2000/each-problem/commit/96978854446b334f45259a716cf83efb91786c6f).

Let T_−(x)=(3x−1)/2^{v₂(3x−1)} on positive odd integers. Fix a primitive cycle C of length m (no assertion about the full cycle classification). Write y_0=y, y_{−1},... for its periodic backward traversal. If the cycle's total valuation is K, put ρ=2^(−K/m). Define P_j(y) as the sum of 2^(−sum k_i) over all physical j-step inverse words from y, allowing a terminal multiple of 3. Then there are finite positive L_r(y), 0≤r<m, such that
```
P_j(y) = ρ^j [ L_(j mod m)(y) + O(η^j j) ]
```
for some η<1 depending on the cycle. In particular lim P_j(y)^(1/j)=ρ, **exactly the cycle's own geometric weight**. This does not say every positive odd seed reaches a known cycle or there are only finitely many cycles.

## Proof
Along the actual cycle product 2^K=Π(3−1/x)<3^m, hence ρ>1/3. Let a_h(z) be the weighted mass of inverse words of length h whose first reverse step leaves C, starting at z∈C. No subsequent reverse state can lie in C, and no outside state can repeat: either would give a deterministic forward cycle incompatible with first entry into C. Also different length-h words have different terminal integers, because the forward valuations are unique.

For a fixed large integer M, the telescoping identity
```
2^(−Σ k_i) = (z/x_h) Π_{i=1}^h (3−1/x_i)^−1
```
gives a bound C_{M,z}(3−1/M)^−h / x_h. Indeed only finitely many distinct outside sites have x_i<M, each factor at most 1/2; all remaining factors at most (3−1/M)^−1. The count of small sites is ≤M and can be absorbed into the constant. If total exponent E≤8h then x_h≤z2^E≤z2^(8h), since each reverse step (2^k x+1)/3≤2^k x for x≥1. Distinct endpoints now give Σ 1/x_h≤1+log z+8h log2. For E>8h drop all arithmetic constraints: using the product geometric weights Σ_{k≥1}2^(−k)e^{s k}=1+√2 at s=log√2, Markov gives total ≤[(1+√2)/16]^h<.151^h. Thus
```
a_h(z)=O_{M,C}(h (3−1/M)^−h).
```
Choose M so large that σ=(3−1/M)^−1<ρ (possible since ρ>1/3).

Write W_t(y) for the unique on-cycle reverse prefix weight of length t. It satisfies W_{t+m}=2^(−K) W_t, so W_t=ρ^t w_(t mod m), with w_r=W_r/ρ^r fixed periodic weights w_0=1. Partition every inverse word by its initial on-cycle length t and first departure. Exact renewal identity:
```
P_j(y)=W_j(y)+Σ_{h=1}^j W_(j−h)(y) a_h(y_(−(j−h))).
```
Divide by ρ^j and keep residue r=j mod m; all cycle phases in each summand are now independent of j. Because a_h decays faster than ρ^h, the series converges, with missing tail O(j(σ/ρ)^j). The resulting constants L_r are positive and strictly exceed w_r, since at every cycle vertex the backward congruence allows infinitely many valid positive exponents in one parity and only one on-cycle predecessor. The asymptotic follows. For root1 the only loop exponent is 1, ρ=1/2, m=1; off-cycle x_i≥3 gives the sharper σ=3/8 and reproduces Ramanujan's exact L. In particular his low-E harmonic and high-E Chernoff split is valid with no independence assumption concerning actual integer orbits.

As a related upper bound for a noncycle root, all its reverse states are distinct and the same proof (without renewal) gives inverse total mass O_{ε,y}(j(1/3+ε)^j) for each ε>0. This is an inverse cylinder statement, not a forward orbit frequency.

## Typed archive links
- [Signed Collatz exact prime-label gate](https://github.com/eliottcassidy2000/each-problem/commit/96978854446b334f45259a716cf83efb91786c6f): the special rational 1/4 endpoint becomes an inverse1 suffix after one or two steps, whose mass rate is now identified.
- [First-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): separate initial residence and actual departure to avoid mixing the two scales.
- [Translated Collatz occupancy](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-two-ended-ballot-critical-moment.md): here distinct inverse endpoints, not just physical time, give the harmonic estimate.
- [Fixed signed word transport](https://github.com/eliottcassidy2000/each-problem/commit/736086f02506b944422642cbc834fe26484a2dcf): weight of actual inverse words is separate from the cost of steering a selected endpoint.

No positive-rail convergence or negative-rail cycle classification claimed. 
