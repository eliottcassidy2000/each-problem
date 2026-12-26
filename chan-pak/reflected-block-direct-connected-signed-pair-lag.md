# Reflected five-carousel aliases: three separate pair counts

This is the pair-count counterpart to the [single-block lag computation](./five-carousel-block-alias-lag-profile.md). It uses the reflected word normal form: the primitive base nibbles avoid the four legal symbols on each shore; k movable nibbles have independent type high/low and bit b, each fair. Add the two fair base parity bits as endpoints. The cut i has s_i=b_i+b_(i+1), 0<=i<=k. For i<j a direct equal-H move requires a high start at i (nibble i+1) and s_i=s_j. In the signed-invariant quotient, all cuts at and after the first high start use the same adjusted value, with equality iff their adjacent sums agree. Earlier cuts are isolated. We count unordered pairs of marked addresses, not vertex losses when quotienting, and not pairs of different primitive words.

Let A(X) be the total physical address count, asymptotic to (X/120) log X. At separation d>=1 between cut indices, the direct, equal-edge path connected, and signed-invariant unordered pair counts, respectively, equal A(X)·4^(−d) times these constants, plus O_d(X):
```
 d         direct       connected      signed
 1          1/4          359/1339       2/7
 >=2        3/16         2157/10712     3/14
```
The actual U-band lag is exactly 4d. Summing all d, the respective pair constants against A(X) are 5/64, 3591/42848, and 5/56, with O(X) errors. These are not the respective fractions of addresses deleted.

## Derivation

For fixed k, the relative leading weight for words of length k is (9/16)4^(−k): the two primitive exclusions have density (3/4)², and the four symbols per place oppose the height factor 16 per place. Residues within the allowed primitive sets are parity-balanced. For fixed i,d, sum k>=i+d, obtaining (3/4)·4^(−i−d). Every placement has height =120·16^k uv+O(16^k(u+v+1)) uniformly in the word and cut. The translated-hyperbola count for each fixed pair of base residues modulo 16 therefore has uniform error O(X/16^k) after main term (constant)·(X/16^k) log(X/16^k). For instance use dyadic square-root splitting on uv, then bracket with shifted factors (u+O(1))(v+O(1)); the added strips sum to O(X/16^k). Both cutoffs can be imposed together by taking the larger height, under the same error. Summing the errors and the k log 16 correction against at most (k+1)^2 4^k word placements gives O(X). Only 16^k<=X/120 can contribute, and extending the main term series costs o(X).

The probability of equal sums is P_d=1/2 for d=1 (the two exterior bits agree) and 3/8 for d>=2 (independent sums). The direct case gains a factor 1/2. The signed case gains 1−2^(−i−1) from at least one high start before or at i. Weighted by (3/4)·4^(−i), the latter averages to 4/7.

For connected pairs, conditional on the bits, the two cuts are connected iff there is a high start among the cuts <=i with the same sum. In fact its first occurrence connects every later member of that sum class; earlier cuts cannot reach a later one. Write the matrices
```
M_s[a,b]=1/4 if a+b=s, and 1/2 otherwise;
J_s[a,b]=1/2 if a+b=s, and 0 otherwise.
```
With row π=(1/2,1/2) and column 1, π M_s^i J_s 1 counts the event s_i=s and that no earlier same-sum cut is high. For the current cut also to fail, multiply by 1/2. For the later cut to have sum s, multiply by 1/2 when d=1 (conditional on the current terminal bit), and by r_s∈{1/4,1/2,1/4} for d>=2. Finally sum with weights (3/4)·4^(−i). The three resolvent values π(I−M_s/4)^−1 J_s 1 are 32/103, 8/13, 32/103. Therefore the conditional connected coefficients are 1/2−(3/16)(64/103+8/13) and 3/8−(3/8)(16/103+4/13), respectively. These simplify to the displayed values. Summing d uses 4^(−1)=1/4 and sum_(d>=2)4^(−d)=1/12. Enumeration of the binary strings through length 14, averaging high type analytically, independently reproduced the three series up to the omitted depth tail.

### Archive lenses
- [Negative-residue reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7640-L7643) suggests retaining s=0 and s=2 as separate states before using their equal weights.
- [Prime clean ruler](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16680-L16692) isolates a forbidden class before counting; here the high-start skip kills only occurrences of the named sum.
- [Critical versus global witness density](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50780-L50791) separates a local witness read from its global closure. Pair counts likewise cannot be substituted for quotient losses.
