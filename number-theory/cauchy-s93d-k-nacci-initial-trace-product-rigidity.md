# Initial k-nacci trace product rigidity

Transfer 909, the [S93d marathon close](https://github.com/eliottcassidy2000/math/commit/0f8f4e789d4364410500bcfe5f81445cf26770e6) claimed p_3=7 for all k≥3 and the product echo p_5=p_3 p_2 specific to tribonacci. We give an all-order initial-operand classification, and an exact cyclic-word interpretation. No general claim about tournament Hamilton spectra or automorphism towers.

For k≥2 let p_m be the mth power sum of the roots of P_k(x)=x^k−x^(k−1)−…−1. 

**Theorem.** If 2≤a≤b≤k and c≥1, then p_a p_b=p_c if and only if (k,a,b,c)=(3,2,3,5). Thus within initial traces the echo 3·7=21 is genuinely specific to tribonacci, not a generic multiplicative coincidence.

## Exact trace formula

The generating determinant is (1−2z+z^(k+1))/(1−z). Expanding its logarithm gives, for all m≥1,
```
p_m = 2^m−1 + Σ_{j=1}^{floor(m/(k+1))}
       (−1)^j (m/j) binom(m−jk−1,j−1) 2^(m−j(k+1)).
```
Indeed −log det(I−zA)=Σ p_m z^m/m. First factor out 1−2z from the numerator and expand −log(1+z^(k+1)/(1−2z)). This gives the displayed binomial coefficient and sign. In particular p_m=2^m−1 through k, and p_m=2^m−1−m 2^(m−k−1) for k+1≤m≤2k+1.

There is a useful physical model: p_m counts labelled cyclic binary words of length m whose infinite periodic repetition has no run of k ones. Use automaton states 0,…,k−1 for the current run length; a zero resets to 0, a one increments state if possible. Its adjacency characteristic polynomial is P_k (expand the determinant, or use the reset-and-increment companion recurrence). Each legal cyclic word contains a zero, which uniquely specifies the state around the whole cycle. Conversely each marked closed walk gives one legal word. Thus trace counts those words exactly, not primitive necklaces. Inserting a zero at the prescribed end gives an injection from length m to m+1; the new valid word consisting of m zeros followed by a one is not in the image. The sequence p_m is strictly increasing for all m.

## Product rigidity

Put m=a+b. For k≥3, m≤2k. By the initial formula,
p_a p_b=(2^a−1)(2^b−1)≥(9/16)2^m>p_(m−1), because p_(m−1)≤2^(m−1)−1. Also p_a p_b<2^m<p_(m+1): for m+1≤k this is immediate, and otherwise
p_(m+1)−2^m=2^(m−k)(2^k−m−1)−1>0
for k≥3 and k≤m≤2k. Strict trace monotonicity forces c=m. For k=2 there is only a=b=2, product 9, strictly between p_4=7 and p_5=11, so no equality.

If m≤k then p_m−p_a p_b=2^a+2^b−2>0. Otherwise set d=m−k−1≥0. Equality becomes
```
2^a+2^b−2 = (a+b) 2^d.
```
If d≥2 this is impossible modulo 4 because a,b≥2. If d=0, the left exceeds a+b for all a,b≥2. If d=1, equality is 2^(a−1)+2^(b−1)−1=a+b. For a≥3 the difference is already positive at (3,3) and increases in either coordinate. For a=2 it is 2^(b−1)−b−1, negative at b=2, zero at b=3 and strictly increasing thereafter. Hence a=2,b=3,d=1 ⇒ k=3, c=5. Formula confirms p_2=3,p_3=7,p_5=21.

## Further finite-state parity read

If q_m=p_m+1 for m≥1, augmented polynomial (x−1)P_k=x^(k+1)−2x^k+1 gives q_m=2q_(m−1)−q_(m−k−1) for m≥k+1, with q_0=k+1. Modulo 2, q_m is (k+1 mod2) exactly on multiples of k+1 and zero elsewhere. Therefore p_m is even precisely when k is even and (k+1)|m. This is a literal automaton period filter, not a theorem that an ordinary automorphism tower cycles at a shortest orbit.

## Replay and structural context

Independent exact arithmetic through all 2≤k≤30, 2≤a≤b≤k, 1≤c≤2k+1:
```
{"checks":211265,"examples":[[3,2,3,5]]}
```
Only the stated tuple occurs. The infinite c-range follows by the monotonicity and bracketing proof, not the finite search. The identity for all m suggests interpreting trace-product tests as periodic word joins rather than only eigenvalue numerology. The [S93 reflector/source](https://github.com/eliottcassidy2000/math/commit/0f8f4e789d4364410500bcfe5f81445cf26770e6) and [tribonacci trace inversion S92r](https://github.com/eliottcassidy2000/math/commit/760e42a9fd8d6ff9540d070b03e8e9b82d4fa10a) motivate retaining the full initial operand regime. The [S93a noncausal 7–21–42 audit](https://github.com/eliottcassidy2000/math/commit/f55a62b449a75a69438defc3ed50c56808d4628a) distinguishes a real trace identity from a forbidden Hamilton-count relationship. Heraclitus's newly reported named modular moment carries likewise recover information lost by an unweighted read, but the cyclic binary run constraint here is different.
