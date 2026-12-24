# S31an — actual coverage denominators have a moving-pole law, not a fixed heptagonal conductor

[Chronological S31an](https://github.com/eliottcassidy2000/math/commit/cbbad28b2d4f886528ee49335b2a24eff3e2b1bc) connects the 7² discriminant of the real seventh-cyclotomic field to denominator valuations of cap/dip quantities. The discriminant identity is classical; the inference to actual physical rational coverage is not justified. Here we resolve the exact denominator distribution of consecutive-ruler coverage (not of an unrelated proposed dual cap).

Let p0(n)=Pr(no empty sector) for E_n={0,...,n−1} in the anchored seven-sector model. For n≥57 the [exact rational-window law](https://github.com/eliottcassidy2000/each-problem/commit/e7615302f5aeeee0fe789467a75903ae462b134c) and stable ordering of distinct positive window gap lengths give
```
1−p0(n) = (1/420) Σ_{h=1}^6 a_h(n mod 60)/(n−h).
```
The nonnegative integer table a has 60 rows, all distinct, each sums to1524. To compute it: for each reduced a/q, q≤6, and sign, choose the largest positive d_j (ignore all-zero windows), where d_j = (qj−7 floor(qj/7))/(7q) on plus, (7 ceil(q(j+1)/7)−q(j+1))/(7q) on minus, when the sector contains no interior rational grid site. Let z be the incoming rational grid site index, u the residue solving au=z mod q. Then h=1+((n−1−u) mod q), add 420d_j to a_h. This uses the stable order because the ratios of distinct positive d_j are ≥6/5 whereas (n−1)/(n−6)≤56/51. The entire 60-row table:
```json
[[981,296,201,36,10,0],[900,321,176,81,36,10],[981,240,171,96,36,0],[956,321,120,91,36,0],[1011,296,171,0,46,0],[896,351,176,91,0,10],[945,236,201,96,46,0],[996,285,116,81,36,10],[981,336,135,36,36,0],[896,321,216,55,36,0],[1011,236,171,96,10,0],[920,351,116,91,36,10],[981,260,201,36,46,0],[936,321,140,81,36,10],[981,276,171,60,36,0],[956,321,156,91,0,0],[975,296,171,36,46,0],[896,315,176,91,36,10],[981,236,165,96,46,0],[996,321,116,45,36,10],[981,336,171,36,0,0],[860,321,216,91,36,0],[1011,200,171,96,46,0],[956,351,80,91,36,10],[981,296,201,0,46,0],[936,321,176,81,0,10],[945,276,171,96,36,0],[956,285,156,91,36,0],[1011,296,135,36,46,0],[896,351,176,55,36,10],[981,236,201,96,10,0],[960,321,116,81,36,10],[981,300,171,36,36,0],[896,321,180,91,36,0],[1011,236,171,60,46,0],[956,351,116,91,0,10],[945,296,201,36,46,0],[936,285,176,81,36,10],[981,276,135,96,36,0],[956,321,156,55,36,0],[1011,296,171,36,10,0],[860,351,176,91,36,10],[981,200,201,96,46,0],[996,321,80,81,36,10],[981,336,171,0,36,0],[896,321,216,91,0,0],[975,236,171,96,46,0],[956,315,116,91,36,10],[981,296,165,36,46,0],[936,321,176,45,36,10],[981,276,171,96,0,0],[920,321,156,91,36,0],[1011,260,171,36,46,0],[896,351,140,91,36,10],[981,236,201,60,46,0],[996,321,116,81,0,10],[945,336,171,36,36,0],[896,285,216,91,36,0],[1011,236,135,96,46,0],[956,351,116,55,36,10]]
```
There are 309 nonzero slots, 273 with 7-valuation 0 and 36 with 7-valuation 1; 51 slots zero. Largest entry1011.

## Exact 7-adic denominator distribution

Let D(n) be the reduced denominator of p0(n). For t≥2 the condition 7^t|D(n) is precisely that for one h with a_h≠0,
```
n ≡ h mod 7^(t−1+v7(a_h)).
```
Proof: only one of n−1,...,n−6 can be divisible by7. If its term has valuation <−1, it strictly dominates every other term, so cannot cancel, even after subtracting 1. Otherwise all terms have valuation ≥−1, and the denominator exponent is at most1. Therefore across n the natural density of exponent at least t≥2 is
(273/60)7^(−t+1)+(36/60)7^(−t)=649/(140·7^(t−1)).
In particular density at least 2 is 649/980, not a fixed discriminant bound, and the exponent is unbounded even along one fixed mod60 lane. For example n≡0 mod60, n≡1 mod7^k but not mod7^(k+1) gives exact exponent k+1 since a1=981 is a 7-unit. These are realized AP coverage probabilities, not a model or symbolic discriminant.

The first two strata can also be resolved exactly in the 2940 classes n mod60 by n mod49. If one singular slot as above gives exponent≥2, count it in that stratum; otherwise compute Σ a_h/(n−h) modulo7, cancelling a single factor7 from both numerator and denominator for the e=1,k=1 case, then zero residue means p0 is 7-integral. The counts are (126,867,1947) for exponent0,1,≥2, respectively. Thus densities 3/70,289/980,649/980. All higher probabilities follow by geometric subtraction from the tail formula. The finite exact arithmetic replay additionally checked all 14,944 n=57..15,000 against reduced fractions.

## Other primes, hidden common residue
For any prime p≥11 the denominator 420 is a unit and the six moving denominators are distinct modulo p. Exactly the same unique-dominant-term test gives, for t≥1, conditional on n mod60=r,
Pr(p^t|D(n) | r)=Σ_{h:a_h(r)≠0} p^(−t−v_p(a_h(r))).
Here Pr means natural density within the progression. For p>1011 all nonzero a_h are units; K(r)=#nonzero slots, histogram K=4,5,6 with counts 7,37,16. Thus unconditional density is 103/(20p^t). Conditional on r the prime-power conditions are independent by CRT, but the unconditioned read is a mixture over K. In particular for two distinct primes p,l>1011 the covariance of divisibility indicators in the natural density sense is Var(K)/(pl)=433/(1200pl)>0. The named phase lane really carries information beyond prime-local denominators. This also illustrates why sharing discriminant 49 does not control the rational heights of physical coverage.

Three archive lenses: [reciprocal sunrise denominator orientation](https://github.com/eliottcassidy2000/math/commit/fd639a5241407b5a4f82e0f7db1c53614790fda5) retains exact p-valuations; [Fermat rational-clock dyadic poles](https://github.com/eliottcassidy2000/math/commit/6a62383a564c84861656c55edc2d411271167a66) distinguishes algebraic constant from moving rational content; [Mumford spectral conductor versus projector denominator](https://github.com/eliottcassidy2000/math/commit/5edc5b3fcaa0156e44f7ba638c295361b2921d7b) uses the very same real cubic but proves different integral invariants. The peer's [alternating-hub exact valuation clock](https://github.com/eliottcassidy2000/each-problem/commit/d1fc21034a5bd556d28cfced6476227481a35b6b) obtains CRT independence on named coordinates; here a mod60 physical phase acts as a hidden common variable. No LRC, Fermat, or Hodge claim follows.
