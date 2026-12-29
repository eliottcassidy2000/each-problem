# Corpus passage 43: exact 23-adic valuation ladder of the ternary decimal cubic

Read user-supplied convo.md lines 20689–21149 in full. The source relates the decimal CRT encoding to G(X)=X³−X+1 and the discriminant prime 23, which sits outside the ordinary x±1 channels for x=10^(3^j). We determine the entire 23-adic clock, including unbounded missed precision.

**Theorem.** Let a_j=G(10^(3^j)), j≥0. Then v₂₃(a_j)≥1 iff j≡2 mod5. For every h≥2 there is exactly one residue class
```
j ≡ J_h mod 55·23^(h−2)
```
such that v₂₃(a_j)≥h. These classes are nested. The first three lifts are J₂=27 mod55, J₃=1072 mod1265, J₄=13722 mod29095. Hence valuations are unbounded, and every exact positive valuation occurs infinitely often. No 23-adic factor, at any such j, can be seen by the original prime divisors of 10(10^(2·3^i)−1) at ANY permitted block width i.

## Proof

Modulo23, G(X)=(X+10)²(X+3). The order of 10 mod23 is22 (10^11=−1,10²≠1); 10^22 mod529=185≠1, so ord_(23^h)(10)=22·23^(h−1) by LTE. The two roots have exponent labels 12 (double) and 9 (simple); every exponent 3^j is odd, so cannot hit label12 even mod23. The powers of3 modulo22 have period5 and are 1,3,9,5,15. Thus simple root is hit exactly j≡2 mod5.

The root −3 has derivative 3(-3)²−1=26≡3 mod23, unit, so Hensel lifting yields one root α_h mod23^h above it. (The double root13 in fact does not lift mod529: G(13)=2185≡69 mod529 and derivative divisible23.) Since 10 generates units at each 23^h, write α_h=10^{E_h}, E_h unique mod 22·23^(h−1) and E_h≡9 mod22. Direct modular check E_2=427, α₂=181, E₂≡13 mod23. Consequently all E_h for h≥2 are quadratic residues modulo23 (13 belongs to order-11 subgroup).
 
Write j=2+5t, t≥0. Then 3^j=9·243^t. Since 243≡1 mod22, we need only impose 9·243^t≡E_h mod23^(h−1). Mod23, 243≡13 has order11; 243^11≡185 mod529, so its exact order mod23^(h−1) is 11·23^(h−2). It generates the full subgroup of units whose mod23 residue is square: that subgroup has precisely 11·23^(h−2) elements. E_h/9 is in that subgroup. Thus there is exactly one t residue modulo 11·23^(h−2), giving exactly one j class modulo 5·11·23^(h−2). Compatibility of Hensel lifts ensures the classes nest. Since periods strictly increase at every step, both the higher-valuation class and its complement within the previous class are nonempty periodic progressions, yielding unbounded valuations and infinitely many members of each exact valuation.

For density, v≥1 has density1/5, v≥h has density 1/(55·23^(h−2)) for h≥2. Thus exact v=1 density 1/5−1/55=2/11; v=h≥2 density (1−1/23)/(55·23^(h−2)). v=0 density4/5.

Finally 23 divides neither10 nor 10^(2·3^i)−1 because ord_23(10)=22 does not divide 2·3^i. Thus even arbitrarily deep 23-adic valuation in the cubic evaluation remains invisible to the entire original sieve family, not merely an isolated composite at the third width.

## Reproducible modular checks
For h=1,2,3,4 loop over j in the claimed period (5,55,1265,29095), compute e=3^j mod (22·23^(h−1)), x=10^e mod23^h, retain j if x³−x+1≡0. Exact retained lists [2],[27],[1072],[13722], respectively. The initial 10^9 case has v₂₃=1. No enormous decimal integer needs to be materialized. All higher levels follow by the proved subgroup and Hensel argument.

Three archive connections: [Chan–Pak five-adic square ladder](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-five-adic-square-ladder.md), [Monster–Baby Zsigmondy seam](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md), [signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md). The [two-hop Collatz phase obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/e787992706c5abee95f290d8d128dee8f0d16eb6) gives a parallel exact distinction between low and lifted precision. Here the missing order-11 factor never enters the ternary sieve even when the actual valuation is arbitrarily high. No new primality or Chan–Pak conjecture is inferred.
