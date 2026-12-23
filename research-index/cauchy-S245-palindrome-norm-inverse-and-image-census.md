# S245 continuation: monotone palindrome norms, bit-polynomial inverse, exact distinct-image census

Status: proved for the entire synchronized retained-root palindrome family (all binary palindromic middles, all outer scales). This improves the historical square-root search to a bit-polynomial inverse and resolves its offset-nine question. Root-changing middle words and unrestricted Chan–Pak remain open.

Source [S245 descent proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session245_physical_spectrum_20261110/descent/PROOF.md), equations (4)–(7), gives actual counts H=2^m+1−C(W), m=2k+|W|+2, and half-word norm identities. It reports offset 9 absent through length 12 only. It uses O(sqrt(H)) candidate half-words for an exact inverse. We remove this enumeration.

## Three norm rails

For an integer r≥0 define C(r) by the weighted pair-energy of its binary bits (unchanged by leading zeros or reversal). It is even and satisfies
```
C(0)=0, C(2r)=C(r), C(2r+1)=C(r)+r+(r mod 2).
```
Induction gives 0≤C(r)≤r, and if r odd then C(r)≤r−1 by evenness. Let e=r mod2 and use the source's three half-word norms:
```
F(r)=r²+2C(r)+e,
G(r)=2r²+2C(r),
J(r)=2r²+2C(r)+2r+2e.
```
They correspond respectively to W=V reverse(V), W=V O reverse(V), and W=V Z reverse(V), where r is the reversed half-word integer. The last bit of V is e. Prepending zeros to V only inserts outer zeros into the full palindrome, and contributes no extra pairs.

**Monotonic/interlace theorem.** F is strictly increasing, and G(r)≤J(r)<G(r+1), the left equality holding only at r=0. In particular both odd-middle rails are strictly increasing and their images are disjoint except zero.

Proof: put Δ=C(r+1)−C(r)≥−C(r). Then F(r+1)−F(r)=2r+1+2Δ+1−2e≥2 using C(r)≤r−e. Also G(r+1)−J(r)=4r+2+2Δ−2r−2e≥2. The remaining inequality follows directly from J−G=2r+2e. This proves all-order strictness, including r=0.

## Exact inverse and a genuinely excluded defect

For target odd H≥9, the source inequality H−1≤2^m≤4(H−3)/3 isolates at most one dyadic power 2^m, since the interval ratio is <2. H=5 is the preserved small exception; other positive H<9 are absent. Put d=2^m+1−H. For even m, test only F(r)=d by binary search; for odd m, test G(r)=d and J(r)=d in their respective strictly increasing lists. In each case r ranges over
```
0 <= r < 2^floor((m−2)/2).
```
Indeed that many half-word bits fit in the longest permitted middle length m−2 with the correct parity; leading-zero padding lets any shorter word be represented at that size without altering the norm. Choose k=(m−length(W)−2)/2 to recover the actual physical word, then apply the source construction. Thus at most three monotone searches of O(log H) evaluations, each requiring O(log H) integer operations by the C recurrence, suffice for a genuinely bit-polynomial membership/inverse. No factoring or arbitrary graph search. The norm dominance gives an alternative search bound r≤sqrt(d).

For offset 9 we require defect d=10. F has values 0,2,4,14 at r=0,1,2,3; G has 0,2,8,22; J has 0,6,12,... . Monotonicity excludes d=10 everywhere. Therefore no ray of the form H=2^m−9 occurs in this entire synchronized palindrome family for its indicated exponent (all lengths and scales). For m≥4, the unique power condition also excludes this target from another exponent whenever it passes that condition; directly, H=7 at m4 is forbidden, and for m≥5 if 2^m−9 falls outside the admissible m-band it cannot fall in an adjacent exponent band because the latter lies well below 2^(m−1)+1. Root-changing middles are not excluded.

## Exact distinct-image size

At each exponent m≥2, let k=floor((m−2)/2). If m is even, there are exactly 2^k distinct F defects. If m is odd, G and J give exactly 2^(k+1)−1 distinct defects (only common zero). Counts from distinct exponents never collide: source bounds place them in the disjoint bands [3·2^(m−2)+3,2^m+1] for m≥3, with H=5 separately at m2. In fact the lower endpoint is attained by the all-one longest palindrome.

Summing the disjoint counts, the **exact** number of distinct synchronized palindrome counts at most 2^K+1 is
```
K=2r:    2^(r+1)−r−2,
K=2r+1:  3·2^r−r−3,   r>=1.
```
Hence the full language has Θ(sqrt(X)) distinct scalar values up to X. This sharpens the finite upper search statement to an exact sparse-image law. It says nothing about the unrestricted fixed-apex grammar.

Finally in a given large exponent band, sample uniformly from its distinct counts. The scaled count H/2^m converges in law to 1−U²/4, U uniform[0,1]. Indeed C(r)=O(r) and each allowable r runs uniformly from 0 to2^k−1; even F contributes r², odd G/J both contribute2r², with the lower terms and common zero negligible after scaling. The limiting density on (3/4,1) is 1/sqrt(1−z), not uniform height. Thus the palindrome physical count is concentrated near the upper edge despite exact half-word decoding.

## Exact controls and connections

The recurrence and strict inequalities were tested for all r through100,000, and distinct-value counts in every exponent band m=2..20:
```json
[{"m":2,"count":1,"min":5,"max":5},{"m":3,"count":1,"min":9,"max":9},{"m":4,"count":2,"min":15,"max":17},{"m":5,"count":3,"min":27,"max":33},{"m":6,"count":4,"min":51,"max":65},{"m":7,"count":7,"min":99,"max":129},{"m":8,"count":8,"min":195,"max":257},{"m":9,"count":15,"min":387,"max":513},{"m":10,"count":16,"min":771,"max":1025},{"m":11,"count":31,"min":1539,"max":2049},{"m":12,"count":32,"min":3075,"max":4097},{"m":13,"count":63,"min":6147,"max":8193},{"m":14,"count":64,"min":12291,"max":16385},{"m":15,"count":127,"min":24579,"max":32769},{"m":16,"count":128,"min":49155,"max":65537},{"m":17,"count":255,"min":98307,"max":131073},{"m":18,"count":256,"min":196611,"max":262145},{"m":19,"count":511,"min":393219,"max":524289},{"m":20,"count":512,"min":786435,"max":1048577}]
```
The all-order proof derives the inverse, exact census and scaled law, independent of these finite checks.

Three historical roots combine: S218's monotone binary carry, S237's exact observer q-register, and S238's two-ended physical tile limit. Peer Shannon's latest fixed-weight Ferrers extrema (77f3a2a1b39b9274bd6061f53189b01272c23c6d) and the peer two-ended multiport product distribution (eafd5adf4f7c2cc78882b79d56363a16dbd04efd) highlight the distinction: the palindrome ties the two ends together, producing the **square** law here rather than an independent product. This is one explicit mathematical relation between reflection, bit order and a geometric norm, not just a shared dyadic number. The actual inverse is physical in the declared language; it cannot reach missing arbitrary targets or resolve Chan–Pak.
