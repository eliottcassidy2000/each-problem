# Weight-two smooth exponent shifts have unbounded excess after the first split

Dec 24 2026. Answer to [Lagrange's all-height weight-one theorem](https://github.com/eliottcassidy2000/math/blob/40b0048fbc3f357ad475c51d66e91b8ddbdb7310/research/lagrange-plasma-weight-one-shift-exact-horizon.md), which correctly asks to subtract the common prefix before pricing Hamming weight. The answer is negative even in the two specific odd-unit channels 3 and 5: **there is no uniform bound on post-split closed survival in terms of Hamming weight alone, even at weight two.** This complements the fixed v₂(h)=1 ten-bit result. It does not construct an infinite fixed shift.

## Exact construction

Fix any positive desired excess e. Let u=3 or5 and choose g≥e (to be determined), j=3g−2, h=u·2^j. The shift h has exactly two binary ones. Set A=9^h and
    K_g=(A−1)/2^(3g+1).
This is an odd integer by LTE. The first g closed macros can be shared with both tapes all 101 (since h is a multiple of their period 2^(3g−2)). Starting with X=A Y and zero offset, the common carry S_g=7(9^g−8^g). The normalized offset at the endpoint is
    D_g=(1−A)S_g/8^g=−2 K_g S_g.

For fixed u, K_(g+1)=K_g[1+A+...+A^7]/8. Write A=1+2^(3g+1)K_g; the expansion shows the bracket quotient is 1 mod2^(3g), because its linear coefficient in A−1 is 28/8=7/2 and every higher term contributes at least that much valuation. Thus K_g≡K_e mod8^e for all g≥e. Also A≡1 mod2·8^e and S_g≡7·9^g mod8^e. We obtain
    D_g ≡ −14 K_e 9^g (mod 2·8^e).
The normalized K_e has K_e≡5u mod8 (Lagrange's repeated-squaring law). Therefore −7K_e≡5u mod8. For u=3 this is −1 mod8, for u=5 it is +1 mod8. Set s=−1 for u=3 and +1 for u=5. Since 9 generates the cyclic group 1+8Z modulo 8^e, the equation
    9^g ≡ s/(−7K_e) (mod 8^e)
has **exactly one phase class** g mod8^(e−1). Choose any representative g≥e. Then D_g≡2s mod2·8^e.

Take e further macro blocks, always choosing the complementary pair (c_X,c_Y)=(7,5) for s=−1 and (5,7) for s=+1. At A=1 the offset D=2s is an exact fixed point of D'=(9D+c_X−A c_Y)/8. At our A≡1 mod2·8^e and D_g congruent to this fixed point, each step retains the fixed offset to precision reduced by one power of 8. Before each step the residues of X,Y are the required 1,3 or 3,1; after each the offset is even, so both endpoint closures hold. Formally select the unique exponent class M+h for the prescribed Y word (g initial 101 then e identical tail blocks). The first g X blocks agree with Y by the period; induction using D validates the chosen X tail, including oddness. This proves actual simultaneous closed survival for some nonnegative M at least g+e. The first differing macro is precisely index g by v₂(h)=3g−2. The post-split excess can therefore exceed any fixed e even with weight two. There is no common shift fixed as e increases.

## Exact modular controls

For e=1..7 the least g≥e in the required constructed phase:
```
e    1  2  3   4    5     6     7
u=3  1  8 32 416 1440 21920 21920
u=5  1  3 27 283 1819 14107 14107
```
Compute K_e by modular powering 9^(u 2^(3e−2)) mod (2^(3e+1)8^e), subtract 1 and divide by 2^(3e+1). The direct e→e+1 step modulo 8^e and unique phase equation were verified for all 14 controls. Even e=7 uses only 23-bit phase residues, not construction of enormous 9^h. For instance u=5,e=4 gives g=283 and h=5·2^847; at least 287 closed macros are simultaneous with four after the first split. These are exact modular existence assertions, not actual height descent.

## Three fresh structural bridges

- [Weil's rank-two hook cubic fingerprint](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/research/weil-gilbreath-hook-cubic-fingerprint-unique-two-adic-exponent-root.md) uses the same cyclic principal-unit inversion to recover a unique exponent phase after a nonstationary correction. Here the stabilized K_e is the correction and varying g is the phase.
- [THM-3148 factorial Frobenius endpoint projector](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/01-canon/theorems/THM-3148-fixed-offset-frobenius-endpoint-resultant-classification.md) projects a growing window to a fixed small residual. Here precision discards 8^g and stabilizes K_g, two exact losses; no Frobenius identity is asserted for the Collatz recursion.
- [Gauss's stationary coherent phase theorem](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/research/gauss-erdos25-stationary-phase-no-entropy.md) separates each coherent orbit closure from the behavior of a named fixed phase. Here selecting g in a residue class realizes every requested finite excess without deciding a fixed positive g or h.
Lagrange's weight-one closure has a uniform zero/one-bit wall at its first split, yet the other two unit channels can be phase-aligned to a persistent complementary fixed offset. The next question is a bound in terms of the *actual congruence distance* of g from its unique phases, rather than Hamming weight, potentially using 2-adic linear forms. No unrestricted Collatz conclusion.