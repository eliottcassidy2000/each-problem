# Whole q=5 debt mark: short first-hit CRT budget, beyond the leading mixed-power rectangle

**Result (scope).** Define the arithmetic weight W by w_1=.684, w_2=.368, w_3=.219, w_4=.092, w_j=0 for j>=5, with W(y)=sum_p w_(v_p(y)) log p. Put kappa=13/750, D(y)=kappa log y-W(y). For fixed 0<=delta<=kappa, C>=0, let the marked endpoints be odd y in [X,2X] satisfying D(y)>=delta log y-C. For all sufficiently large X,

```
#{odd x in [X,2X]: some g, 0<=g<=.06 log X,
  T^g(x)=y in the marked endpoint bank}
 <= O_C(X^[s(delta)] (log X)^9)
s(delta)=1/5+(50/23)(kappa-delta).
```

Here T(x)=(3x+1)/2^v2(3x+1), log is natural. Visits may leave the window in between. This is a bound on the entire initial seed population, not relative to marked starts. It extends the rectangular fourth/fifth-power short-hit idea to **all** exponents in the q=5 weighted mark. The proof is elementary and does not use the weighted height theorem; that theorem is the separate motivation for this choice of arithmetic register. It does not prove recurrence, eventual periodicity, or Collatz.

## 1. Nine-exponent box decomposition

Write y=product_{j=1}^9 b_j^j: b_1,...,b_4 record primes with exact valuation j, while each prime of exponent e>=5 occurs as follows. If e=5q with q>=1, include p^q in b_5. Otherwise e=5q+r, 1<=r<=4, include p in b_(5+r) and p^(q-1) in b_5. Thus b_5 can have repetitions and share primes with b_6,...,b_9; no coprimality assertion about these components is needed for the upper bound. W(y)=sum_{j=1}^4 w_j log b_j exactly.

Place each b_j in a dyadic box [2^h,2^(h+1)), with h>=0; there are O((log X)^9) boxes. Write B_j=h_j log 2/log X, S=sum B_j, t=max B_j. For every occupied box,
```
sum j B_j <= 1+O(1/log X)
sum w_j B_j <= kappa-delta+O_C(1/log X).
```
The box has at most O(X^S) tuples. Two elementary linear duals price its volume and its largest-coordinate fiber.

First take alpha=1/5, beta=50/23. Then alpha j+beta w_j>=1 for every j=1,...,9, with equality at 4 and 5. Summing yields S<=s(delta)+O_C(1/log X).

Second take a=1161/8578, b=17000/8578, and mu_j=0 except at j=3,4,5,6,7, where their numerators over denominator 8578 are 1372,2370,2773,1612,451. These are nonnegative and sum to 1. Direct rational arithmetic gives a j+b w_j+mu_j>=1 for every j, equality at j=2,...,7. Therefore
```
S-t <= a+b(kappa-delta)+O_C(1/log X)=f(delta)+O_C(1/log X).
```
The dual does not claim the bound is optimal; feasibility suffices for the first-hit estimate.

## 2. Literal inverse word and CRT

Let A=(a_1,...,a_g) be the positive valuations along g odd steps and E=sum a_i. The iterated affine identity yields
```
y = 3^g x/2^E + R, 0<=R<=(3/2)^g-1.
```
This uses a_i>=1 for every step; no intermediate height assumption is needed. Since both endpoints lie in [X,2X] and g<=.06 log X, for large X one has R<X/2, whence 2^E<=4·3^g, E<=g log_2 3+2. Each valuation word gives a prescribed endpoint residue mod 3^g, obtained from the integral form of this identity, and each such y has at most one preimage x for that word. For g>=1 the endpoint y is a unit mod3 by the actual forward step.

For a fixed word and box, choose a factor index j maximizing B_j. Fix every b_i with i!=j. The congruence on y prescribes b_j^j modulo 3^g in the unit group, so has at most gcd(j,2·3^(g-1))<=9 roots. Each residue class contributes O(X^t/3^g+1) values. Dropping all structural constraints on the b_i can only increase the count. Thus the literal number of endpoint tuples for one word is
```
O(X^S/3^g + X^(S-t)).
```
This works even when components share primes, since every factor is a unit modulo 3 and the specified index is the only varying component.

## 3. Summing all words

The number of positive compositions with total E<=L is bounded by z^-L (z/(1-z))^g for any 0<z<1. Use z=3/8 and L<=g log_2 3+2. Since log_2 3<8/5, this is O(B^g), B=(3/5)(8/3)^(8/5)<2.9<3 (verify the first strict inequality by raising both sides to the fifth power). Therefore summing over g<=.06 log X costs for one box at most
```
O(X^S + X^(S-t+.06 log(2.9))).
```
The first term is geometric because B/3<1. For the second use the duals: the gap s(delta)-f(delta) is affine in delta and its minimum on [0,kappa] is at delta=kappa, where it is 1/5-1161/8578=.0646537654... . This is strictly larger than .06 log(2.9) < .064 (for instance exp(16/15)>2.9 by an elementary Taylor lower bound). Hence both terms are O_C(X^s(delta)), uniformly in each occupied box. The g=0 case is precisely a static box and costs no more. Multiply by the number of boxes.

The same proof permits any c < min_delta (s(delta)-f(delta))/log B in place of .06, provided c log(3/2)<1; the rounded constant is chosen to keep no delicate decimal premise.

## Context and limitations

The leading static exponent is attained globally by mixed squarefree fourth/fifth-power components in the proportions from the current q=5 population discussion, but the first-hit upper bound requires no lower population theorem. It also does not claim a sharp exponent for *strictly positive* g. The key difference from a proof of descent is that these estimates describe a whole population of starts in a fixed window; they cannot forbid exceptional orbits or imply relative hit rarity amongst marked starts. A next target is the marked-to-marked two-sided constraint, where the two endpoint factorizations and the affine word must be simultaneously compatible.

Archived comparison roots: [prime-power carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675), [two CRT factors](https://github.com/eliottcassidy2000/math/commit/eed7c7c8c28f37cbec1d4f5c4bd60e24ef76a62f), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). Related verified peer result: [bank-free weighted reentry](https://github.com/eliottcassidy2000/each-problem/commit/9dd7a62970daf8798f080a444c4643e0b5496f4f), which addresses a different within-orbit resource bound.
