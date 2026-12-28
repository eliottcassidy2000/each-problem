# Odd-Mersenne bounded-lag cooled-endpoint rivals are exactly the initial-ascent bank
2026-12-28 · Collatz · from the [negative-shadow linear horizon](https://github.com/eliottcassidy2000/each-problem/commit/284898ec48f0faea4249c37e93c7865ed301437b) and the [exact even-exponent cooling merger](https://github.com/eliottcassidy2000/each-problem/commit/8828e429d7115346ca29a7ecd9070bf75c6fd3a0).

Fix H≥1. For every sufficiently large odd exponent e, let M=2^e−1, P=(3^e−1)/2. We compare two predicates:
(A) Some positive odd x<M reaches P in at most e+H accelerated odd steps.
(B) Some fresh contracting-slope inverse word from an initial ascent checkpoint y_r=3^r2^(e−r)−1, 0≤r<e, reaches a positive odd x<M in r+h steps, with 1≤h≤H. Here contracting slope means 2^(E−r)<3^h, and fresh at r>0 means the first inverse count is not one.

**Theorem.** (A) and (B) are equivalent for all sufficiently large odd e, uniformly over all word shapes. Thus the profinite upper bound <0.47652 for the complete initial-ascent contracting bank implies that, for every fixed H, the relative *natural density* of odd exponents with a smaller original-height P-rival in at most e+H steps exists and is <0.47652. This is a bounded-lag result; unbounded lag is not included.

## Forward implication of the bank

If (B) holds, the original forward accelerated path from y_r to P takes exactly e−r odd steps. Append that suffix to the rival's path of r+h steps. The target P is reached in e+h≤e+H steps and the starting seed is smaller. No assumption about its subsequent Collatz fate is needed.

## Converse: use the negative shadow of the cooled endpoint

Let g≤e+H be the odd-step length of a rival. As proved in the [odd-cooled time fence](https://github.com/eliottcassidy2000/each-problem/commit/8749bfa9091635265f10686fe4ddf691bd428e3e), g>e for odd e≥3; write g=e+h, 1≤h≤H. Let the inverse word have total E and excess A=E−g.

The exact forward affine formula bounds P by
P < 3^g 2^e / 2^E +(3/2)^g.
Indeed its additive correction is at most (3/2)^g−1, since the positive constant of each accelerated map is maximized at unit halving count. Divide by 3^e:
1/2−1/(2·3^e) < (3/2)^h2^(−A)+(3/2)^h2^(−e).
For e large enough that the two small terms total <1/8, it follows that 2^A < (8/3)(3/2)^H. In particular A is bounded by B=ceil(2+H log_2(3/2)), independently of e.

Now apply the first e inverse steps to the constant part −1/2 of P rather than its actual positive value 3^e/2−1/2, tracking the difference. For each i=1,...,e,
x_i−z_i=3^(e−i)2^(E_i−1).
The first inverse count is even (since P≡1 mod3) and at least2. Thus this difference is an even integer for i≥1; the shadow z_i is a negative odd integer. Its magnitude w_i obeys the ordinary negative-magnitude inverse (2^a w+1)/3.

If the first count a_1≥4, then w_1=(2^(a_1−1)+1)/3≥3. Once w>1 all later inverse magnitudes remain >1. Every unit step contracts w−1 by 2/3; every nonunit step with a≥2 multiplies w−1 by strictly less than 2^(a−1) when w≥3. Also w_1−1<2^(a_1−1). After e steps, with at most A nonunit counts, this yields
2≤w_e−1<2^A(2/3)^(e−A).
This is impossible for e>3B. Hence a_1=2. Its shadow value is exactly −1; the actual state is (2P*2−1)/3=2·3^(e−1)−1=y_(e−1), the first inverse step of the original Mersenne ascent.

Continue undoing all the original unit counts until the first deviation. If it happens before e inverse steps, the word reaches one of the literal y_r with r≥1 just before departing via a nonunit inverse. The remaining word has exactly r+h steps and satisfies freshness. If no deviation occurs before e, it reaches M itself and the remaining h-step word starts at r=0. There is always a deviation after the original path, because an inverse unit count from M is illegal for odd e.

It remains to show the resulting word from y_r is contracting in slope, not just in actual height. Its own excess A' is ≤B. Write its exact seed as
x=λ·2^e−D/3^(r+h),  λ=2^(h+A')/3^h,
D=2^(E')+C>0, C the ordered inverse carry and E'=r+h+A'.
The additive correction C/3^(r+h) is at most 2^(A'): each carry term differs from the all-unit carry by at most 2^(A') and the all-unit carry is 3^(r+h)−2^(r+h). Also 2^(E')/3^(r+h)≤2^(A') because 2/3<1. Thus D/3^(r+h)≤2^(B+1). If λ≥1, equality λ=1 is impossible since h≥1, and the rational gap is at least 3^(−h)≥3^(−H). For e with 2^e>3^H(2^(B+1)+1), the displayed formula would imply x>M. Contradiction. Hence λ<1, proving (B).

For example it suffices to choose e odd satisfying e>3B, 2^e>3^H(2^(B+1)+1), and (3/2)^H2^(−e)+1/(2·3^e)<1/8. These are finite explicit requirements depending only on H.

## Natural density conclusion
In (B), A'<h log_2(3/2) and the [linear checkpoint cap](https://github.com/eliottcassidy2000/each-problem/commit/284898ec48f0faea4249c37e93c7865ed301437b) bounds r in terms of h. Thus for fixed H only finitely many words are possible. For sufficiently large e, every passing congruence cylinder for a contracting word is physically positive and gives x<M (its slope is strictly below one and its affine constant is fixed). Its class depends only on e modulo 2·3^(h−1), and the union is finite, so its relative natural density exists. This finite bank is contained in the entire initial-ascent first-passage bank: a later contraction always has a first contracting prefix. The previously established Haar bound <0.47652 therefore bounds the relative natural density for each fixed H.

This gives a statement about actual positive integer exponent frequencies for **bounded relative clock lag**, unlike the earlier countable-union Haar obstruction. It does not justify interchanging the supremum over H with an unbounded positive-integer lag. The genuinely difficult remaining cases require unbounded positive lag or another meeting point after cooling, and no full Collatz statement follows.
