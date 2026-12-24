# Singular 3-adic square branch of the synchronized twin-gate coefficient

**Pass 194/5413 · S288 · 2026-12-24. Exact joint limiting image, finite-precision multiplicities and physical height boundary.**

The [S288 synchronized gate proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session288_twin_lengths_20261112/wildcard/PROOF.md) constructs a literal strong unit seed on the equal-length diagonal a=b=m≥1, with slope U_m=2c_m,

    c_m=4·6^m+5·4^m+3^m−2·2^m.

Its inherited tail produces actual Hamilton counts 1+c_m 2^s for s≥2. This note classifies the correlated 2-/3-adic tail of the *coefficient* c_m. The odd phase is genuinely singular: a square map, not an open-ball bijection. We retain that physical count equation and do not claim an arbitrary coefficient selector.

## 1. Exact cofinal limit set

For any fixed 2-adic precision the terms involving 2^m disappear eventually, and for any fixed 3-adic precision the terms involving 3^m disappear eventually. Consequently in the joint cofinal limit as m→infinity the component responses are

    2-adic: 3^m,
    3-adic: 5 y²−2y,  y=2^m.

Writing m=2t+ε, ε∈{0,1}, the t addresses are independent in Z_2 and Z_3 within each parity, by finite CRT. Powers 9^t cover exactly 1+8Z_2 and powers 4^t cover exactly 1+3Z_3, both uniquely digit by digit (v2(9−1)=3, v3(4−1)=1; binomial lift). Thus the 2-adic component of even m is 1+8Z_2, of odd m is 3+8Z_2. The 3-adic variable y ranges over 1+3Z_3 for even m, and 2+3Z_3 for odd m.

On the even branch, 5y²−2y maps 1+3Z_3 bijectively onto 3Z_3: the derivative 10y−2 is a unit mod3, so adding a new digit to y changes the corresponding output digit by a unit. On the odd branch the derivative vanishes modulo3. Completing the square is exact:

    5(5y²−2y)+1 = (5y−1)².

Since 5y−1 runs over 3Z_3, the odd branch is −1/5+(9/5)(Z_3)², where (Z_3)² is the set of squares. Therefore the joint **cofinal** closure is exactly

    (1+8Z_2) × 3Z_3
    union
    (3+8Z_2) × [−1/5+(9/5)(Z_3)²].                  (1)

At finite precision every tuple in this set is attained at arbitrarily large m, by choosing the parity and independent prime digits of t, then raising m past the nonunit cutoff. Conversely every cofinal accumulation point lies here because all sufficiently large m obey the corresponding local truncations.

This is a cofinal limit theorem, not classification of every early finite point. Example c_1=43 is outside the odd limiting 3-adic set since 5c_1+1=216 has odd 3-adic valuation. All actual finite exceptions at any requested accuracy occur below the explicit cutoff max(a,b). No assumption about whether infinitely many actual integers lie outside (1) as p-adic points is needed.

## 2. Exact local density and singular multiplicities

The Haar measure of the squares in Z_3 is sum_(j>=0) (1/3)·3^(-2j)=3/8: each even valuation 2j has one square unit class mod3. The odd 3-adic branch therefore has measure (1/9)(3/8)=1/24. The even one has 1/3. They are disjoint even modulo3 (odd branch c≡1, even c≡0). The joint measure in (1) is

    (1/8)(1/3+1/24)=3/64,

half the product of the two marginal measures 1/4 and3/8. Conditioning on parity is indispensable, despite independence of prime digit addresses inside each parity.

Take a>=3,b>=2 and precision (2^a,3^b). Write A=2^(a−3), B=b−2, and

    q_B=1+sum_(0<=j<=floor((B−1)/2))3^(B−2j−1),

the number of squares modulo3^B, with q_0=1. On the eventual tail (m>=max(a,b)), the even-phase image has exactly A·3^(b−1) distinct pairs, the odd-phase image A·q_B. This is not merely a number of approximate witnesses: it is the exact joint residue support.

Indeed the even branch is a bijection in t modulo A·3^(b−1). On the odd branch write z=(5y−1)/3, a bijective digit address over Z_3. The target condition becomes 5c+1≡9 z² mod3^b. The z address required is modulo3^B; the t address modulo3^(b−1) has three lifts of each z. Each nonzero square residue with valuation 2j<B has precisely 2·3^j roots modulo3^B (two unit roots lift uniquely, 3^j free higher digits); zero has 3^floor(B/2). Thus over one common eventual period P=2A·3^(b−1) in m, every even-phase tuple occurs once, every odd-phase nonzero-square tuple occurs 6·3^j times, and the zero-square tuple for each 2-adic address occurs 3^(1+floor(B/2)) times. These multiplicities include the 2-adic constraint because CRT independently fixes its unique t residue.

P is an exact eventual period: any smaller period must be even as the 2-adic phase distinguishes parity, and its half must be a multiple of A·3^(b−1) by the even bijective branch. Both branches repeat with this period. Constructing a finite target amounts to selecting one modular square root (if odd phase), solving the ordinary digit inverses and CRT, and then incrementing by P to meet the cutoff. Thus the first tail solution lies within one full period of max(a,b); the actual |c_m| still grows geometrically in m.

## 3. Physical oddpart exclusion

For every m≥1, c_m≡3^m mod8 (m=1 direct; m≥2 all other terms vanish). Consequently this synchronized family of actual tail counts has v2(H−1)=s≥2 and oddpart of H−1 always 1 or3 mod8. Oddparts 5 and7 are impossible, no matter how many synchronized length changes are applied. This is an unconditional family obstruction, not an exclusion from the full Hamilton spectrum.

## 4. Finite replay

Using literal modular exponent updates, over complete tail periods, the following exact censuses agree with the theorem:

|a,b|P|even, odd distinct pairs|odd multiplicity histogram (multiplicity: number)|
|--|--:|--|--|
|3,2|6|3,1|3:1|
|6,4|432|216,32|6:24,9:8|
|8,6|15552|7776,992|6:864,18:96,27:32|
|9,7|93312|46656,5888|6:5184,18:576,27:64,54:64|

109,302 exact residue pairs checked. To replay, start at m=max(a,b), keep 2^m and3^m modulo each modulus, evaluate 4xy+5x²+y−2x, increment the powers, record tuple frequencies separately by parity. Distinguish this from the all-order proof via completion of square and CRT. An exploratory integer scan through m128 found only m1 outside the odd cofinal 3-adic image, but makes no all-order assertion about that exceptional set.

## 5. Structural dictionary and boundary

S288's determinant-one Farey interface supplies the physical common-clock equation; S287's four-prime inflation decoder has nonsingular stable derivative phases. Here a finite phase condition is still necessary but no longer suffices for local bijectivity: the odd branch retains a literal ramified square. S269's Moon prime-power ratios and THM-3703's Apéry carrier give earlier analogies for keeping a prime address and an actual permitted digit; S284's extra 3-adic gcd from a named pair shows why a singular next bit can defeat a simple stabilizer floor. Weil's S17 ramified residue surfaces versus extension-field sheets illustrate the same distinction between real residue ramification and sheet bookkeeping, without identifying those objects. Noether's S287 correlated reset requires an entirely different physical common word; one must not import its additive-order result into this coefficient family. The underlying modulus inverse is constructive, but the geometric size of c_m and the restricted oddpart remain. No unrestricted Chan–Pak proof.
