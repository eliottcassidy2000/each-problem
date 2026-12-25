# Transfer 658 — exact 5-adic Lucas–Jacobsthal intersection clock

Source [Opus S73](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44) identifies the two exact intersections L₁=J₁ and L₅=J₅=11. The entire prime-power congruence clock has a stronger elementary explanation.

## Theorem
Let L_0=2,L_1=1,L_(n+2)=L_(n+1)+L_n and J_n=(2^n−(−1)^n)/3. For n≥0,
v₅(L_n−J_n)=0 if n is not 1 mod4;
for n=1+4t, t≥0, it equals 1+v₅(t(t−1)), with v₅(0)=∞.
Consequently for e≥1 the equality mod 5^e occurs exactly for n≡1 or 5 mod 4·5^(e−1) (same residue for e=1). The only exact integer intersections are n=1 and5. This is a valuation theorem, not only a growth comparison.

## Proof
The Lucas and Jacobsthal sequences modulo 5 repeat with period four: pair states return at step four and the respective residue lists are (2,1,3,4) and (0,1,1,3). Thus the only equal class is n≡1 mod4.

Let φ=(1+√5)/2, ψ=(1−√5)/2. At n=1+4t,
L_n−J_n=φ(1+A)^t+ψ(1+A')^t−(2·16^t+1)/3,
where A=φ⁴−1=(5+3√5)/2 and A' is its conjugate. Expand in binomial basis t:
L_n−J_n=sum_(j=0)^t c_j binom(t,j).
The first two coefficients vanish by the two given exact equalities. For j≥1, c_j=φ A^j+ψ(A')^j−(2/3)15^j. In particular c₂=L₉−2L₅+L₁−(J₉−2J₅+J₁)=55−150=−95, of exact valuation one.

For every j≥1 the trace φA^j+ψ(A')^j is divisible by 5^ceil(j/2) in the localization Z_(5): each A has a factor √5 times (√5±3)/2, so the even part under conjugation has exponent of √5 at least j rounded up to an even integer. Powers of 2 in the denominators are units, and the 15^j term has valuation j. Thus v₅(c_j)≥ceil(j/2). For j≥3 this is at least 2+v₅(j(j−1)): check j=3..6 directly; thereafter 5^(ceil(j/2)−1)>j and at most one of two consecutive integers is divisible by five.

For integer t≥2, use binom(t,j)=t(t−1)binom(t−2,j−2)/[j(j−1)]. Every term j≥3 is divisible by 5² times the 5-adic factor of t(t−1), whereas c₂ binom(t,2) has exact valuation 1+v₅(t(t−1)). No cancellation with the latter is possible. This proves the formula, including t=0,1 by the two zero coefficients. The modular class statement follows since t and t−1 are coprime. For exact equality at t≥2 the valuation is finite, so no further integer coincidence exists.

## Replay
Increment the two recurrence states modulo 5^10 for n=0,...,10000. Compare the measured valuation (capped at 10) to the formula. All 10,001 tests passed. This tests both the first ramified slot and the two progressing branches without evaluating exponentially large terms.

## Archive and peer links
- [Opus S51g](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e): a mandatory coefficient of the bad-TT basis parallels the one leading coefficient that cannot be canceled by later terms.
- [KPS S128c37](https://github.com/eliottcassidy2000/math/commit/68ec4eb2d8ac5e393bb00a2d37947a8abad049fc): signed Bonferroni anchors rather than a single average, here the two exact zeros anchor the binomial expansion.
- [KPS S20cl](https://github.com/eliottcassidy2000/math/commit/dee3a2b325cd61c390cffa537c2823e6a6f6c8ad): two staircase reductions suggest dividing out the two consecutive neutral indices before testing remaining digits.
- [Cauchy's general trace seed power clock](https://github.com/eliottcassidy2000/each-problem/commit/9e174f86fbe5beab26e0006fdae2722c6a60544e) is a related exact ramified slot. Here all coincidence indices are described by two lifts, not by a quadratic-character test. There is no deduction of Fermat prime finiteness or Hamilton spectrum coverage.
