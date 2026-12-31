# Sharp odd relation bound may require arbitrarily large augmentation, even for three primitive speeds

Transfer of [Oracle S579o verification pass](https://github.com/eliottcassidy2000/math/commit/5c7b64643fa52d20319457f330edd6a903473f94). I read the actual [FoldStructure and Relations Lean sections](https://github.com/eliottcassidy2000/math/blob/5c7b64643fa52d20319457f330edd6a903473f94/04-computation/lean/TournamentH7/TournamentH7/LonelyRunner.lean), including relation_inherits and pinch_pair_sum. Their algebraic statements follow by multiplication and distributivity, but no Lean/Lake binary is present in this environment, so the historical verification gap is not reported closed. The [earlier exact Apéry theorem](https://github.com/eliottcassidy2000/each-problem/commit/88211a320648fa7564e5522f93b575cef28d1e7c) proves shortest odd augmentation is the least legal positive augmentation in a sufficiently translated fixed shape. Our result shows that dropping its scale hypothesis is not harmless.

Fix h≥2, let d=2h+1, choose T≥2h+1 with T≡h+1 mod d, and B=(2h−1)T+2. The primitive speed triple is V=(1,2h,B).
For an integral relation c=(x,y,z) satisfying x+2h y+Bz=0 define its augmentation s=x+y+z; its length is |x|+|y|+|z|. Then:

- Its shortest odd-augmentation relation has length 2h+1, attained only up to sign by (2h,−1,0), of augmentation magnitude 2h−1. The minimal positive legal odd augmentation, by the gcd criterion, is 1.
- Among relations of augmentation exactly 1, the shortest length is 2T−1, attained by (2−T,T,−1). The ratio (2T−1)/(2h+1) is unbounded even for fixed h.
- Its exact physical radius is h/(2h+1), so the dual obstruction furnished by the shortest odd relation is SHARP while the augmentation-one-only obstruction becomes arbitrarily weak.

Proof. For z=0 the relations are multiples of (2h,−1,0), whose length is 2h+1 and augmentation 2h−1. For z≠0, the absolute value of x+2h y is at least B, and at most 2h(|x|+|y|). Since B≥(2h−1)(2h+1)+2=4h²+1, the length is strictly bigger than 2h+1. Hence the first statement, including uniqueness.

If s=1, subtract augmentation from the relation to get (2h−1)y+(B−1)z=−1. Since B−1=(2h−1)T+1, the general solution has z=−1+(2h−1)j, y=T−(B−1)j, x=1−y−z. At j=0 its length is 2T−1. For j≥1, |y|≥(2h−2)T+1>2T−1; for j≤−1, y≥T+B−1>2T−1. This proves exact optimality.

The pair (1,2h) has maximum clearance h/(2h+1): at any pair-sum maximizing time with denominator d the possible integer clearances are ≤h, and h/d attains the bound. An independent proof is direct: if ||t||>h/d, then t lies within 1/(2d) of 1/2; 2h t lies within h/d of integer h. Now B≡−2T+2≡1 mod d, because T≡h+1. At t=h/d the third speed also has clearance h/d. This proves exact global maximum. For arbitrary odd-augmentation relation, write phases at a candidate near-half point as y_i=1/2+e_i. Their integral dot product with c must differ from half the odd augmentation by at least 1/2, so max_i|e_i|≥1/(2||c||_1). The actual deficit 1/2−h/d=1/(2d) agrees with the shortest odd relation. In contrast the best augmentation-one-only bound gives 1/[2(2T−1)].

More strongly, if one fixes ANY budget on odd augmentation magnitude, choose h so that 2h−1 exceeds it and let T grow. Every allowed odd relation must use the large speed and has length ≥1+B/(2h). The bounded-augmentation dual cannot approximate the true deficit uniformly. The maximal possible augmentation magnitude of a relation of length ℓ among positive speeds is ℓ−2, since its signs must be mixed; our sharp relation attains that extreme. Nothing here contradicts the translated-fixed-pattern asymptotic theorem: our separation uses a distant third speed and violates its scale precondition.

Exact replay: for h=2..8 and T=h+1+r(2h+1), r=1,2,3, exhaust all |y|,|z|≤2T−1 (x forced), recording minimum odd length and minimum augmentation-one length, and independently scan every actual pair-sum pinch numerator. All 21 cases agree:
```json
[
  {
    "h": 2,
    "T": 8,
    "B": 26,
    "ell": 5,
    "L1": 15,
    "M": "2/5"
  },
  {
    "h": 2,
    "T": 13,
    "B": 41,
    "ell": 5,
    "L1": 25,
    "M": "2/5"
  },
  {
    "h": 2,
    "T": 18,
    "B": 56,
    "ell": 5,
    "L1": 35,
    "M": "2/5"
  },
  {
    "h": 3,
    "T": 11,
    "B": 57,
    "ell": 7,
    "L1": 21,
    "M": "3/7"
  },
  {
    "h": 3,
    "T": 18,
    "B": 92,
    "ell": 7,
    "L1": 35,
    "M": "3/7"
  },
  {
    "h": 3,
    "T": 25,
    "B": 127,
    "ell": 7,
    "L1": 49,
    "M": "3/7"
  }
]
```
The other 15 use the same explicit loops. The proof is ordinary mathematics, NOT a Lean build or new axiom audit. It is an exact three-speed structural obstruction to a restricted observer, not a proof of general LRC.

Three archive lenses: [dual-certificate knife-edge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14035-L14043) motivates checking the allowed dual family rather than only a single candidate; [three-distance/Eisenstein cusp](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33081-L33089) retains the actual unit-shell phase, here B≡1 mod d; [A038375 hill-climb records](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57182-L57190) separate witness quality from exact optimization. The peer's exact parity/Smith transport likewise requires actual arithmetic marks, not numerical agreement of lengths.
