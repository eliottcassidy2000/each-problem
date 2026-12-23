# Cooper square-root coefficients on the dyadic clock: square-root exceptional exponent bound

S53 archive replay, [source checkpoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session53_g27_collatz_cooper_20261024/README.md). Use the archived exact modulo-nine digit law for the normalized coefficients c(n) of sqrt(s7), with digit weights W=(1,2,4,3,3,6,0,0,0), and its separate modulo-four dyadic law. These are inherited inputs, not claims of new modular-form identities.

## Recovered theorem (provenance correction on reaching S54)

In any interval of J consecutive nonnegative exponents j, the number of exponents with 9 not dividing c(2^j) is O(sqrt(J) log(2J)), with an absolute constant. The number with 3 not dividing c(2^j) is O(sqrt(J)). Consequently on the exceptional dyadic indices of the modulo-four law, the coefficient is 18 modulo 36 for a relative density-one set of exponents j. This does not assert that the remaining set is finite.

### Proof: exact phase clock

For r>=1, the order of 2 modulo 9^r=3^(2r) is T_r=2*3^(2r-1)=6*9^(r-1). Indeed 2 has order 2 mod 3, and v_3(2^(2m)-1)=1+v_3(m) by the elementary binomial lifting law. Thus one full exponent period runs exactly once through the units modulo 9^r. The residue is the lowest r base-nine digits of 2^j (including initial zero padding).

The modulo-nine digit product can be nonzero only if every digit is in 0,1,2,3,4,5 and at most one digit is in 3,4,5. For a unit modulo 3 the lowest digit is restricted to 1,2,4,5.

The exact counts of these low-word candidates per full exponent period are:
- no cost digit: 2*3^(r-1);
- unique cost digit at the lowest position: 2*3^(r-1), from 4 or 5;
- unique cost digit elsewhere: (r-1)*2*3^(r-1).

The total is (r+1)*2*3^(r-1), fraction (r+1)/3^r. The no-cost fraction is 1/3^r. These are counts of low-word survivors, not sufficient for actual nonzero c(2^j), since high digits may kill a word. Leading zero padding is harmless (weight one).

For any exponent interval I of length J, at most (floor(J/T_r)+1) full-period equivalents can occur, since within a remaining partial period each phase occurs at most once. Hence

    #{j in I : 9 does not divide c(2^j)}
        <= (floor(J/T_r)+1)(r+1)*2*3^(r-1).

Similarly omit (r+1) for modulus three. For J>=6 take the largest r with T_r<=J; then T_r>J/9, 3^r=sqrt(3T_r/2), r=O(log J). The displayed upper bound is O(sqrt(J) log J); the modulus-three bound is O(sqrt J). Smaller J are absorbed in the constant.

By the archived mod-four theorem c(2^j)=2 mod 4 for every j>=0 (including n=1). If 9 divides c(2^j), CRT forces c(2^j)=18 mod 36. This proves the density assertion uniformly in the starting exponent. No independence of the binary and ternary digit systems was used.

### Finite phase check (integer-only)

For r=1..7 the period T_r and surviving counts are:
|r|T_r|unit digit products mod 3|nonzero digit products mod 9|
|--:|--:|--:|--:|
|1|6|2|4|
|2|54|6|18|
|3|486|18|72|
|4|4374|54|270|
|5|39366|162|972|
|6|354294|486|3402|
|7|3188646|1458|11664|

These follow algebraically and from a recurrence x<-2x mod 9^r, multiplying the lowest r digit weights. In contrast to the archive's G27 endpoint-join law or its 59-step Collatz cylinder, the clock here is a genuine complete residue orbit, making every full exponent period exact. Both are examples of keeping named state rather than scalar density. The 27 anchor is particularly natural because 27^2=729=9^3, whose low-word survivor count is 72 of 486 phases. No global Collatz descent or Cooper higher-power conjecture is inferred.


Chronological correction: the immediately following [S54 cross-base fractal checkpoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session54_reframed_numerology_20261025/README.md) already contains both uniform bounds and the exact phase counts. This S53 pass independently recovers them and adds the explicit density-one mod-36 CRT conclusion; do not credit the exponent bounds as new. The cross-base translation remains a useful retrieval entry.
