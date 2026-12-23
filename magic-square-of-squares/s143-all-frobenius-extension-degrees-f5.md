# Complete Frobenius-extension magic classification over F5
**Theorem (all extension degrees, including repetitions):** Let S_n be the multiset of nine point counts #E(F_(5^n)) obtained by choosing one curve of each F5 trace t=-4,...,4. It has a 3×3 magic rearrangement **if and only if n=1 or n=3**. Both have distinct entries, eight arrangements. This closes the all-extension question left in [S143](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_frobenius_magic_followup_20261103/README.md), not the integer magic square of squares.

Write U_n(t)=alpha^n+beta^n, where alpha+beta=t, alpha beta=5, so U_0=2,U_1=t,U_(n+2)=tU_(n+1)-5U_n. Point counts are 5^n+1-U_n(t). Translation and negation preserve magic. The multiset of U_n is therefore enough.

## Odd extension degrees: a four-digit 5-adic impossibility certificate
For odd n, U_n(0)=0, U_n(-t)=-U_n(t), so the center is 0 (every 3×3 magic square has center equal to the mean). Opposite entries negate each other. Every magic array with center0 is uniquely parametrized by
```
a       b        -a-b
-2a-b   0         2a+b
a+b    -b        -a
```
The four opposite pairs must be the signed four inputs U_n(1),...,U_n(4), including repeated/zero values if present (pairing labels can be reassigned in a repeated fiber). Test each ordered choice of a,b from distinct slots, their signs, and the two possible assignments of remaining magnitudes to a+b,2a+b. This is exact, not only necessary for distinct spectra.

For each k=1,2,3,4, coefficient recurrence modulo 5^k is periodic after n>=k with period L=4·5^(k-1). Proof: for t=1..4 the roots lift uniquely over Z_5 from t and 0, alpha unit and beta=5/alpha of valuation1. The latter term vanishes modulo5^k for n>=k, and the former is periodic by Euler's theorem. The finite test over odd residue classes yields

|k|modulus|period|surviving n residues|
|--:|--:|--:|---|
|1|5|4|1,3|
|2|25|20|3,13|
|3|125|100|3,53|
|4|625|500|none|

Thus no odd n>=5. Independent state-pair replay at n=4 and n=504 modulo625 gives (31,611,576,611); at n=5 and505 it gives (101,82,568,549). Consequently recurrence alone suffices for the eventual period, without using any assumption on p-adic unit orders. Direct 384 arrangements (24 permutations ×16 signs) certify exactly eight for n=1 and3. For n=1 use ordinary Lo Shu on {-4,...,4}; for n=3 the source's point-count array sums to378. The modular test excludes every later n, not just samples.

## Even extension degrees: exact valuation of the center defect
Put n=2m. Modulo5, U_n(0)=0, U_n(t)≡t^(2m), t=1..4; signs t,-t give duplicates. If m is even, the eight nonzero slots equal1 mod5, so their total is8≡3 while nine times any candidate center is 0 or4. Impossible.

If m is odd, the nonzero slots give 1,-1,-1,1 repeated, sum0 mod5. Hence the center must be U_(2m)(0)=2(-5)^m, the only slot congruent0 mod5. The mean condition is
[
\sum_{t=1}^4 U_{2m}(t)=4 U_{2m}(0)=8(-5)^m.
]
Define alpha_t the unit root as above and s_t=(1,-1,-1,1); v_t=s_t alpha_t²≡1 mod5. Then sum alpha_t^(2m)=sum s_t v_t^m. For s=v_5(m), write v_t=1+5b_t. The elementary binomial congruence v_t^m≡1+5mb_t mod5^(s+2) holds: for each r>=2, v_5(C(m,r)5^r)>=s-v_5(r)+r>=s+2. Further sum s_t=0, and sum s_t(v_t−1)≡sum U_2(t)≡(1+4+9+16)−4·10=−10 mod25, because beta_t² vanishes mod25. Hence the unit-root sum has valuation exactly s+1. The small-root sum has valuation at least2m>s+1 and cannot change it. We conclude
[
v_5\Big(\sum_{t=1}^4 U_{2m}(t)\Big)=1+v_5(m)
]
for every positive odd m. The RHS of the center equation has valuation m, so m=1+v_5(m). Only m=1 qualifies: if s>=1 then m>=5^s>s+1; if s=0 then m=1. But at m=1 the left side is −10 and right side −40, contradiction. This excludes **all even n**, even if repeated counts are permitted. The valuation argument is stronger than checking many finite exponent residues: the obstructing residue n=2·5^(k-1) mod4·5^(k-1) at depth k keeps moving away.

## Transfer and boundaries
The same recurrence is a two-dimensional Frobenius characteristic identity. In odd degree use positive finite phase extinction (after4 digits); in even degree the apparent persisting p-adic tower is converted into a first nonzero valuation and compared with absolute exponent height. This is unlike a general RH trace or arbitrary elliptic families: it uses precisely the nine traces of F5 and one common determinant5. No point-count magic square beyond degree3, no implication for squarehood or rational rank.

- [July cover-gap uniqueness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2468-from-death-star-2026-07-18-death-star-s57-cont2-the-stab.md): narrow survivor locus is the meaningful target, not all nearby configurations. Here the odd survivors shrink from two residues at depths2/3 to zero at4.
- [July braid wall and block-localized Vandermonde](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2717-from-boxeph-2026-07-21-boxeph-s208-the-missing-regio.md): split units by their square sign mod5; the even-branch signed constant cancels and the first-order transverse term is −10, producing the precise valuation.
- [S77 ternary color ownership](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session77_ternary_color_20261027/README.md): equal raw scalar totals lose path-cover multiplicities. The magic criterion likewise keeps all four signed opposite pairs rather than only the power-trace sum.
- Euclid's S5899 fixed-center tetrahedral height fence separates residue eligibility from absolute height. The even-degree magic center does exactly this: the surviving p-adic precision grows as 1+v5(m), while the center height requires m. [Peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798049487539109).

Next: varying the common determinant q (not merely extension n) and testing which full symmetric trace banks admit genuine magic arrangements at all prime-power depths.
