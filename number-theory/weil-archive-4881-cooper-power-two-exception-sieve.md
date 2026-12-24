# Weil transfer 236: the binary/base-nine exceptional-set intersection for Cooper coefficients

Archive index4881 Oct24 S53 [G27, Collatz, Cooper synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session53_g27_collatz_cooper_20261024/SYNTHESIS.md). The archive explicitly leaves the exact intersection of binary and base-nine exceptional sets open. We obtain a density-zero exponent bound, exact conditional residue cylinders, and an exceptionally large checked finite range. We do NOT prove that the five observed powers are the only ones at all exponents.

Use the audited S53 normalized Cooper root G(t)=Σc(n)t^n and its two established coefficient laws:
```
c(n) mod9 = product of base9 digit weights (1,2,4,3,3,6,0,0,0).
For n>0: c(n)=2 mod4 iff n is a power of 2; otherwise c(n)=0 mod4.
```
The results below use these laws as premises, not a fresh proof of their modular-form origin.

## 1. Exact trailing-digit count for powers of two

For r≥1, P_r=φ(9^r)=6·9^(r−1) is the exact order of 2 modulo 9^r. Indeed v3(2²−1)=1 and cubing 2^(2·3^k) increases this valuation by exactly one, by the factorization of x³−1 at x≡1 mod3. The order modulo 3 is2; induction on precision gives the claimed order and thus all units occur exactly once in a full exponent period.

A nonzero product of the first r base-nine digit weights requires no digits 6,7,8 and at most one digit 3,4,5; a unit product requires all digits0,1,2. Restrict to n coprime to3, as 2^j is. The lowest digit of 2^j for j mod6 equal to0,1,2,3,4,5 is respectively1,2,4,8,7,5.
- In phase0 or1, there are exactly 3^(r−1) choices of upper digits giving a unit; exactly (r−1)3^(r−1) choices giving a nonzero multiple of3 (choose one high digit in the upper r−1 positions,3 options).
- In phase2 or5, the low digit already supplies a high weight; exactly 3^(r−1) upper words preserve nonzero product, all multiples of3.
- Phases3 and4 are forbidden for every r.

Thus over the full P_r exponent period there are exactly 2·3^(r−1) unit-product residues and 2(r+1)3^(r−1) total nonzero trailing-product residues. In particular c(2^j)≡0 mod9 on a density-one set of exponents; for fixed r the nonzero candidate fraction is (r+1)/3^r. This is conditional on the low exponent phase, not independence across moduli.

## 2. Quantitative intersection bound, not just density

For j≤J pick the least r with P_r>J. Each congruence candidate occurs at most once in that range; since P_r≤9J for J≥6,
```
# {j≤J : c(2^j)≠0 mod9} = O(√J log(J+2)),
# {j≤J : 3∤c(2^j)} = O(√J).
```
In particular for original positive n≤X the intersection of the nonzero-mod4 and nonzero-mod9 exceptional sets has size O(√log X · log log X) (with a harmless small-X convention). The bound uses a trailing-digit condition only, hence is valid without assuming upper digit independence. It does not say the intersection is finite. CRT further gives c(2^j)≡18 mod36 for density-one exponents, since every such coefficient is2 mod4 and almost all are0 mod9.

## 3. Exact finite exclusion up to exponent 10^12

Use R=40 base-nine trailing digits (modulus 9^40) and the period tree, NOT explicit 2^j for the enormous exponents. A node (j,x,w,r) retains j∈[0,P_r), x=2^j mod9^R, w the product mod9 of the first r low-digit weights, with w≠0. At each step its nine possible lifts j+uP_r, 0≤u≤8, partition the next period P_(r+1). The lifted x is x(2^P_r)^u mod9^R. Its new w multiplies the single digit floor(x_lift/9^r) mod9. Discard zero, or j_lift>J=10^12. Once P_r>J, the exponent representative is unique in the desired range; test all the remaining low digits through R=40 using its stored x. A zero low-digit product cannot be repaired by more significant digits, so every discarded exponent is conclusively excluded under the digit law.

Replay pseudocode (exact integers):
```
dfs(j,x,w,r):
    count[r] += 1
    if P_r > J:
        multiply w by weights of floor(x/9^r) in base9
        if w != 0: retain j
        return
    mult = pow(2,P_r,9^R)
    for u=0,...,8:
        if j+u*P_r > J: break
        nextw = w·weights[(x//9^r)%9] mod9
        if nextw: dfs(j+u*P_r,x,nextw,r+1)
        x = x·mult mod9^R
initialize j=0,...,5, x=2^j, w=weights[x mod9], skipping zero.
```
Exact live-node counts through first unique-representative layer:
4,18,72,270,972,3402,11664,39366,131220,433026,1417176,4605822,8780345.
Only FIVE exponents survive the 40-digit test: 0,1,2,7,13. For these compute the actual small power and its complete base-nine word, yielding respectively residues2,4,3,3,4. Therefore, rigorously within the proved digit laws and tested bound, among j=0,…,10^12 the coefficient is nonzero modulo9 **exactly at those five exponents**. The corresponding n=1,2,4,128,8192 have c(n) residues mod36 respectively2,22,30,30,22; every other power n=2^j in the tested exponent range has residue18 mod36. A separate implementation for J=10^8 scanned all3,188,646 residues of P7, retained11,664, made365,815 bounded exponent visits and347 survivors at14 digits, then found exactly the same five at28 digits. These are finite exclusion certificates, not an all-exponent claim. No coefficient of the enormous integer index is explicitly evaluated.

## Archive and cross-domain relevance

- S53's inert rank-two Cartier swap at p=3 gives the exact base9 digit law; the exponent tree deliberately keeps the phase where the 3-adic digits enter.
- S53's Collatz 27 59-step certificate gives nested congruence cylinders but never coverage of all starts. This proof instead bounds the candidate cylinder count and explicitly audits a large finite domain; neither establishes eventual exclusion for all exponents.
- S53's mod7 Paley determinant sign is an exact separate invariant. Multiplication by powers of 2 has square character +1 mod7 but this does not decide the base9 digit weights. The precise phase register is here j mod6 plus later lifts.
Eliott's [moving seam fixed-bank constraint](https://github.com/eliottcassidy2000/each-problem/commit/f800d9947f787c5e3494317c79ac766a602352d2) likewise separates a strong finite/average witness from an adaptive global predicate. Littlewood's [prime-power sample rank](https://github.com/eliottcassidy2000/each-problem/commit/17b02b28b57f0241a63ffd7bca9cb2ab2983c57c) provides the related insistence on named digit addresses rather than marginal counts. The five exceptional n are not Fermat primes or proof of a finite cutoff elsewhere.
