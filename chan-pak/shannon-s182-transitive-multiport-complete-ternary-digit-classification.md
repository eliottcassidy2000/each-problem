# S182: complete clock-uniform ternary digit classification for transitive multiport suffixes

2026-12-24. **PROVED all orders, with an explicit 64-case terminal check.** Pinned [S182](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S182.md) and [ordered-component grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/induction/PROOF.md). S182 already constructs the uniform TT3→TT5 +4 family (111→10101), proves the fixed-transitive-clone obstruction, and has both actual next digits on a distinct named nontransitive suffix. This note classifies the ENTIRE transitive-suffix model, allowing arbitrary sizes, arbitrary changed port sets, and not requiring old-name preservation.

## Statement

For prefix TT_s, strong rooted attachment with transitive suffix TT_m and nonempty port word whose last bit is 1 has H_s=1−J(F)+2^s F, where F=Σ_{i∈W}2^i uniquely encodes port membership. Let the candidate have an arbitrary transitive suffix, with its own order and port mask F'. If for every common clock s≥1 (or just two distinct clocks)

H'_s = 3H_s + d, d∈{2,4},

then **d=4, F=7·2^k, F'=21·2^k, k≥0**. There are no +2 maps in the model and no two consecutive successful digits. The archived example and its left-zero paddings are the entire family, not just isolated constructions.

## Exact defect formula (pair tariff)

Scan the physical port bits from least to most significant. S182 gives g←2g+b and e←b, J←J+b(g+e). Thus

J(F)=Σ_{i<j, b_i=b_j=1}(2^(j−i−1)+[j−i=1]).

This is the transitive specialization of the S181 pair tariff. Shifting every port left by k preserves J, so it suffices to consider F odd. Terminal strongness uniquely sets m=bitlength(F). The shared-clock identity forces F'=3F and d=3J(F)−J(3F)−2. In particular allowing arbitrary edits cannot bypass the bit computation, because all transitive suffixes with this F have the same defect.

## Reverse binary observer gives a finite cutoff

Set R(F)=Σ_i b_i2^(−i), K=popcount(F), m=bitlength(F). Expand the product F R(F):

FR = K + Σ_{i<j ports}(2^(j−i)+2^(−(j−i))).

If A is the number of adjacent port pairs, the exact error is
2J−FR = 2A−K−Σ_{i<j ports}2^(−(j−i)).
Since A≤K−1 and the geometric sum is <K, |2J−FR|≤2K≤2m.

For odd F, multiplication by 3 toggles bit1 and keeps bit2, since mod8 the pairs are 1↔3 and 5↔7. Reading R from the low-end makes the second bit worth 1/2 and the next bit worth 1/4. The remaining tail weighs <1/4. Hence |R(3F)−R(F)|>1/4, with sign positive for F≡1 mod4 and negative for F≡3 mod4. This is a genuine joint real/2-adic gap, not just a parity statistic.

Write m'=bitlength(3F)≤m+2, E(F)=2J(F)−FR(F). The required digit imposes

2(d+2) = 3F(R(F)−R(3F)) + 3E(F)−E(3F).

Thus
|d+2| > 3F/8 − 3m − m'.

For m≥8, F≥2^(m−1), so RHS≥3·2^(m−1)/8−4m−2≥14 and increases thereafter. This exceeds both requested values 4 and 6. Moreover the sign of the drift d+2 must be negative for F≡1 mod4 and positive for F≡3 mod4. Every long rail alternates between large negative and positive drift; an observer that averages those signs loses the digit obstruction.

The only remaining masks are the 64 odd F<128. Exact table (F:d):
```
1:-4 3:0 5:-10 7:4 9:-12 11:6 13:-12 15:10 17:-18 19:6 21:-28 23:16 25:-20 27:22 29:-20 31:22 33:-30 35:16 37:-42 39:22 41:-42 43:36 45:-30 47:34 49:-38 51:28 53:-54 55:44 57:-40 59:52 61:-38 63:46 65:-54 67:34 69:-72 71:44 73:-68 75:60 77:-54 79:52 81:-72 83:36 85:-94 87:70 89:-62 91:82 93:-56 95:70 97:-74 99:56 101:-98 103:68 105:-92 107:100 109:-62 111:86 113:-82 115:68 117:-110 119:98 121:-82 123:112 125:-74 127:94
```
Only 7:4 occurs. Its next mask21 has digit −28 and cannot continue. Multiplying by 2^k preserves all these computations, completing the classification.

## Reproducible controls

```python
def J(f):
    g=e=j=0
    while f:
        b=f&1
        j+=b*(g+e)
        g=2*g+b
        e=b
        f>>=1
    return j
hits=[(f,3*J(f)-J(3*f)-2) for f in range(1,128,2)
      if 3*J(f)-J(3*f)-2 in (2,4)]
assert hits == [(7,4)]
assert 3*J(21)-J(63)-2 == -28
```
The terminal check is finite exact, not a heuristic extrapolation. Independent pair-sum and scan evaluation agreed on all 65,535 masks <65536. All 32,704 odd masks 129..65535 had the asserted drift sign (smallest absolute d+2 there72). The analytic cutoff is stronger than this experimental range.

## Cross-links and next constructive consequence

* S181 positive pair tariff: here the entire joint response is a dyadic separation register. No port-count-only observer distinguishes 111 and 10101.
* S174 mirror mod-16 read / normalized 3-adic return: the two lowest changing bits and one fixed bit impose a macroscopic real separation after bit-reversal, as with transport across two charts.
* S179 equal-length modular apex grid mixing: modular controllability does not imply a bounded exact integer digit; the new reverse observer gives an opposite large-height constraint at every phase.
* Hadamard's [shared-address receiver](https://github.com/eliottcassidy2000/each-problem/commit/5db4d8fa90dd3e4a72bc8017ba15a3b664e3c6de) tracks endpoint LCM of both prime shores; here only the 2-adic three-bit bank already forces a separation in the real normalized defect. Littlewood's [mixed-stay affine correction](https://github.com/eliottcassidy2000/each-problem/commit/385e81e5ad8c8366f793cd1e9247206f87f18d2b) also stops fixed-root affine recurrence; the present result excludes even arbitrary transitive-suffix replacement.

The actual S182 18-name +4 child1537279 has nontransitive suffix and is not covered by this classification. The missing44 branch on that actual state remains the target, not a contradiction of the theorem. A candidate recursive component grammar needs a truly nontransitive component or a different root/clock interface; one cannot accomplish closure merely by allowing more transitive ports, arbitrary deletions, or unbounded length. No claim of a general Chan–Pak proof or nonexistence of another class.
