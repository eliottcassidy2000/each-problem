# Asymptotically sharp smallest positive Burnside sector of A000568 (S277)

Source: [S277 absolute recovery, all-positive sector lower bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session277_absolute_recovery_20261112/SYNTHESIS.md), which proves every sector exceeds181 at n≥64 and uses interval + dyadic correction. We sharpen the minimum of the INDIVIDUAL positive sectors, rather than improve an approximate average. In particular the least hidden absolute correction is exponentially larger than the archive's coarse bound at a logarithmic-squared scale.

## 1. Result

For an odd partition λ=(l_1,...,l_k) of n, with multiplicities m_l, let

    W(λ)=2^e / z,
    e=(n−k)/2+Σ_(i<j) gcd(l_i,l_j),
    z=∏_i l_i · ∏_l m_l!.

This is the individual cycle-type Burnside sector for tournaments (not the contribution of one specific permutation). Let M_n=min_λ W(λ), and L=log₂ n. Then as n→∞,

    log₂ M_n = n/2 − L²/2 + L log₂ L − L + o(L).

More precisely put

    F_n(k)=k²/2−k−k log₂(n/k),
    K_n={positive integers k≡n mod2}.

Then

    log₂ M_n = n/2 + min_(k∈K_n) F_n(k) + o(log n).

The term L log₂ L is absent from the previous crude lower bound. The true least omitted positive sector is on the order 2^(n/2−L²/2+L log₂ L−L+o(L)), so even an optimally chosen proper positive truncation cannot approach the full integer. This does not forbid signed resummation or interval-residue completion.

## 2. Lower bound with a paid multiplicity correction

Let E=Σ_(i<j)(gcd(l_i,l_j)−1)≥0. Then

    e=n/2+k²/2−k+E.

Always z≤n^k, since l^m m!≤(lm)^m≤n^m. Thus any k≥2(L+1) gives log₂ W≥n/2. Section3 constructs sectors smaller than 2^(n/2) for all sufficiently large n, so any minimizing partition has k<2(L+1). This justifies the small-k range below without assuming a particular minimizing shape.

For each repeated odd l≥3, its equal-pair contribution to E is (l−1)binom(m_l,2). Since log₂(m!)≤binom(m,2) (termwise j≤2^(j−1)), that pays its multiplicity factorial and leaves at least half that equal-pair excess. Distinct-length gcd excesses also stay. Thus

    E−Σ_(l≥3)log₂(m_l!) ≥ E/2.

The singleton multiplicity has zero gcd excess. Put m=m_1 and replace its m entries equal to1 by m (if m=0 do nothing), forming positive surrogate lengths l'_i. Because m!≤m^m, the product of l'_i bounds the original length product times m!. The new sum n'=n+m(m−1)≤n+k². By AM–GM,

    log₂ W ≥ n/2+F_n(k) − k log₂(1+k²/n) + E/2.

In the minimizing range k=O(log n), the extra logarithmic penalty is o(1). In fact retain the full Jensen deficit

    D=Σ_i log₂((n'/k)/l'_i)≥0

on the right as well (the product is exactly (n'/k)^k 2^(−D)). We get lower bound n/2+F_n(k)+E/2+D−o(1). This also gives structure of minimizing partitions.

## 3. Matching upper bound for every sufficiently large n

Let k be an integer of parity n nearest the real minimizer of F_n, so k∼L. We construct k distinct pairwise coprime odd lengths summing to n with

    Σ_i log₂ l_i ≥ k log₂(n/k) − o(k).

Here only the classical prime number theorem for fixed proportional intervals is used. No unproved short-prime-gap hypothesis is used. Fix any 0<ε<1/3, x=n/k. For large n choose k−2 distinct odd primes in [(1−ε)x,(1−ε/2)x]. There are far more than k available by the prime number theorem (fixed ε). Write R for n minus their sum. Choose one more prime P in the same interval, avoiding the earlier ones, so that residual l_k=R−P is coprime to every chosen prime:
- for each earlier prime P_i, the bad choices have P≡R mod P_i; the interval has length less than P_i, so at most one integer choice is bad per P_i;
- if P divides the residual, P divides R. Since P≥(1−ε)x and x²≫n, at most one prime in the interval can divide R;
- avoid the k−2 previously selected primes too.

Thus some prime remains. Since k≡n mod2, the residual is odd. It is at least x, larger than every selected prime and positive; coprimality ensures all lengths distinct. Therefore all pair excesses and all multiplicity factorials vanish. The product bound is

    ∏ l_i ≥ x^k (1−ε)^(k−1),

so log₂ W≤ n/2+F_n(k)+(k−1)|log₂(1−ε)|. As ε can be arbitrarily small fixed and n→∞ first, this proves the stated o(k) upper error (standard limsup argument, not a uniform effective prime short-interval estimate).

Since F_n(k*)≈−L²/2, this construction also proves the minimum occurs in the small-k range used above. Parity adjustment is harmless: F''=1+1/(k ln2) so nearest permitted integer changes the minimum by O(1).

## 4. Asymptotics and actual minimizing cycle structure

The real critical point solves

    k−1−L+log₂ k+1/ln2=0,

hence k*=L−log₂ L+1−1/ln2+o(1). Substitution gives

    min F_n = −L²/2 + L log₂ L − L + O((log L)²).

Combining the bounds proves Section1. Moreover any minimizing partition has:
1. |k−k*|=o(√L), by F''≥1 and the upper error o(L);
2. E=o(L) and D=o(L), because both are nonnegative explicit defects in the lower bound and the matching construction leaves only o(L) room;
3. all lengths are at least n^(1−o(1)) uniformly, and eventually there are no singleton cycles or repeated lengths.

For (3), normalize surrogate lengths by n'/k. In natural logs D·ln2=Σ_i (x_i−1−ln x_i) with mean x_i=1. Each term is nonnegative. If any normalized surrogate has size at most n^(−c) for fixed c>0, its single defect is ≥c ln n−1, contrary to D=o(log n). Since k=O(log n), this proves the uniform lower scale n^(1−o(1)); in particular a singleton surrogate ≤k cannot occur. Repeated large lengths would give a gcd excess ≥l−1≫L, contrary to E=o(L). Also only o(L) noncoprime pairs exist, since an odd gcd>1 contributes at least2. These are statements about actual optimizing partitions, not merely a construction with that shape. They locate the absolutely smallest tail sectors in a slowly growing bank of long almost coprime cycles, not the fixed-support modes favored by relative asymptotics.

## 5. Finite exact minima

Enumerate odd partitions in nondecreasing order; recursively choose next odd part either ≤half the remainder, or exactly the remaining odd value. Maintain e via pair gcds, z via length times its updated multiplicity. Compare ratios by exact integer cross multiplication. An independent odd-partition dynamic count agrees with every completed enumeration; total 886,212 partitions across the following tested indices. The exponent and denominator are the exact winning sector; decimal log and magnitude columns are display approximations.

```json
[
  {
    "n": 16,
    "count": 32,
    "best": [
      7,
      9
    ],
    "bestE": 8,
    "bestZ": "63",
    "log2": 2.0227200765000832,
    "sectorApprox": 4.063492063492062
  },
  {
    "n": 24,
    "count": 122,
    "best": [
      11,
      13
    ],
    "bestE": 12,
    "bestZ": "143",
    "log2": 4.840128663221611,
    "sectorApprox": 28.64335664335665
  },
  {
    "n": 32,
    "count": 390,
    "best": [
      15,
      17
    ],
    "bestE": 16,
    "bestZ": "255",
    "log2": 8.005646563141141,
    "sectorApprox": 257.00392156862733
  },
  {
    "n": 40,
    "count": 1113,
    "best": [
      7,
      9,
      11,
      13
    ],
    "bestE": 24,
    "bestZ": "9009",
    "log2": 10.862848739721693,
    "sectorApprox": 1862.2728382728371
  },
  {
    "n": 48,
    "count": 2910,
    "best": [
      7,
      11,
      13,
      17
    ],
    "bestE": 28,
    "bestZ": "17017",
    "log2": 13.945310899913666,
    "sectorApprox": 15774.54639478168
  },
  {
    "n": 56,
    "count": 7108,
    "best": [
      11,
      13,
      15,
      17
    ],
    "bestE": 32,
    "bestZ": "36465",
    "log2": 16.845775226362754,
    "sectorApprox": 117783.27974770339
  },
  {
    "n": 64,
    "count": 16444,
    "best": [
      13,
      15,
      17,
      19
    ],
    "bestE": 36,
    "bestZ": "62985",
    "log2": 20.057279331556465,
    "sectorApprox": 1091045.1176629362
  },
  {
    "n": 65,
    "count": 18200,
    "best": [
      19,
      21,
      25
    ],
    "bestE": 34,
    "bestZ": "9975",
    "log2": 20.71589887400293,
    "sectorApprox": 1722292.650025065
  },
  {
    "n": 80,
    "count": 77312,
    "best": [
      17,
      19,
      21,
      23
    ],
    "bestE": 44,
    "bestZ": "156009",
    "log2": 26.7487302664703,
    "sectorApprox": 112763917.7510014
  },
  {
    "n": 96,
    "count": 317788,
    "best": [
      19,
      23,
      25,
      29
    ],
    "bestE": 52,
    "bestZ": "316825",
    "log2": 33.726673345597106,
    "sectorApprox": 14214786167.033854
  },
  {
    "n": 100,
    "count": 444793,
    "best": [
      21,
      23,
      25,
      31
    ],
    "bestE": 54,
    "bestZ": "374325",
    "log2": 35.48606812100263,
    "sectorApprox": 48125021063.199196
  }
]
```

Notable exact example at n64: λ=(13,15,17,19), e=36,z=62985, sector 2^36/62985 ≈1,091,045.12. That is the smallest individual omitted type at this order, not merely a lower envelope of181. At n100 the exact minimizer (21,23,25,31) gives 2^54/374325. The finite minimizers happen to be pairwise coprime in the table; the general theorem only proves the stated asymptotic small total gcd excess, not exact coprimality at all orders.

## 6. Retrieval / cross-domain connection

- [S277](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S277.md): exact integer recovery needs residue precision because every positive sector is large. Our result identifies the true scale of the **cheapest last omitted sector**; improving truncation ordering alone cannot beat it.
- [S271 relative predictor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S271.md) treats short supported cycles as a dilute gas; absolute minimum lives instead at k≈log₂n long cycles, so the two optimization regimes are different.
- [S273 support-three visibility](https://github.com/eliottcassidy2000/each-problem/commit/026c5f013c16d41714d2070b5fcc0408321bca9a) measures the first rare *relative* symmetry. It cannot be repurposed as a lower bound for absolute rounding by dropping named sectors.
- [S260 clone Bernoulli gcd](https://github.com/eliottcassidy2000/each-problem/commit/bae49d767a592d1779b9409be7d8f50156d7e2f1) and [S275 fusion entropy tariff](https://github.com/eliottcassidy2000/each-problem/commit/4e4edac5ead5ba4fefa8a3c036239c656964cf46): divisor structure pays a correction cost before a purported compression. Here multiplicity factorials are paid by gcd excess and AM–GM puts an exact log-log term in the entropy tariff.
- [S276 ternary allocation strata](https://github.com/eliottcassidy2000/each-problem/commit/19dea278af80a2c6cd7598a96f6e0ebe53c692f9): named multiplicity structure must remain underneath aggregate sums. Here the near-minimizer is distinct long types; it is not equivalent to an arbitrary balanced list of short parts.

Further work: whether the minimum sector admits an O(1) refined asymptotic/oscillatory parity law by effective prime distribution in shrinking intervals, or an exact optimizer classification. The current method uses only fixed proportional prime intervals, not enough for that refinement. No new exact global A000568 shortcut or Chan–Pak proof.
