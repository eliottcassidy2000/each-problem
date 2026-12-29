# S132 transfer 503: pure-blue future-register rank and prime-power clocks

Chronology index 5148, math frozen at 7aa86d85a019c1b5744e217af7c38e608234b470. Source [S132 executable FRACTRAN recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/README.md). Accepting its credited pure-blue component classification, this proves a complete linear-register and modular-period theorem for that particular exponent stream, not the ordinary tournament count A000568 or general FRACTRAN halting.

Write c_0=c_1=c_2=1 and c_(j+3)=c_(j+2)+c_j. The archive gives pure-blue count b_(2j)=c_j and b_(2j+1)=c_(j+2), recurrence b_(n+6)=b_(n+4)+b_n.

## Minimal integral future register
The first three by three Hankel matrix of c is
```
1 1 1
1 1 2
1 2 3
```
of determinant -1. The first six by six Hankel matrix of b is
```
1 1 1 2 1 3
1 1 2 1 3 2
1 2 1 3 2 4
2 1 3 2 4 3
1 3 2 4 3 6
3 2 4 3 6 4
```
also of determinant -1, by integer elimination. Consequently the future translate span is free of respective ranks 3 and 6, and the first 3 or 6 translates are a unimodular basis of it: their initial values recover all coefficients by the inverse integer Hankel matrix, and the constant recurrences express all later translates. Both minimal ranks persist modulo every prime and indeed the initial-window map is invertible over any coefficient ring. Thus a scalar checkpoint cannot replace the six-slot linear observer even at a ramified prime. This is a minimality theorem for linear future prediction, not for all nonlinear FRACTRAN encodings.

## Period conversion is exact, not only a divisor

For every integer M>=2 put T=least period of c mod M. Since the companion matrix C below is unimodular, the recurrence is reversible and purely periodic. The three consecutive state vectors comprise the displayed unimodular Hankel matrix (transposed), so C^h fixing the initial state forces C^h=I modulo M by commutation and the cyclic basis. Hence T is the order of C.

An even candidate 2h for the b period works exactly when T divides h. An odd candidate 2h+1 would require c_(j+h+2)=c_j and c_(j+h+1)=c_(j+2) for every j, hence T divides both h+2 and h−1. (Extend by periodicity for small j.) This implies T divides 3, impossible because c_0=c_1=c_2=1 and c_3=2 even modulo M>=2. Therefore b has least period precisely 2T for every M. No odd interleaving shortcut exists.

## Prime-power formula
Set
```
C = [[0,1,0],[0,0,1],[1,0,1]]
```
with characteristic polynomial x^3-x^2-1, discriminant -31. For odd prime p and t=ord(C mod p), let e=v_p(C^t-I) mean the minimum valuation over entries. It is finite because C has a real eigenvalue >1. The period of c modulo p^a is t p^max(0,a-e), hence b has twice that period. Proof: for A=I+p^e B with some unit entry of B, binomial expansion gives valuation exactly e+1 for A^p-I (p odd); a power coprime to p leaves valuation e. Since a period modulo p^a must be divisible by t, this proves necessity and sufficiency. For p=2, t=7, C^7-I has valuation 1 and C^14-I valuation 2, as the matrices below show. Starting at valuation 2 the same binomial argument applies at each doubling, so the b period is 14*2^(a-1) for every a>=1.

For the first eleven primes through 31, modular matrix powers verify exact t and e=1; thus b's exact period is 2t*p^(a-1) for *all* powers of these primes.

```json
[{"p":2,"t":7,"min":true,"witness":[0,"1"]},{"p":3,"t":8,"min":true,"witness":[0,"1"]},{"p":5,"t":31,"min":true,"witness":[1,"2"]},{"p":7,"t":57,"min":true,"witness":[0,"5"]},{"p":11,"t":60,"min":true,"witness":[0,"3"]},{"p":13,"t":168,"min":true,"witness":[0,"4"]},{"p":17,"t":288,"min":true,"witness":[0,"6"]},{"p":19,"t":381,"min":true,"witness":[0,"18"]},{"p":23,"t":528,"min":true,"witness":[0,"4"]},{"p":29,"t":840,"min":true,"witness":[0,"19"]},{"p":31,"t":930,"min":true,"witness":[0,"21"]}]
```
Here min checks C^t=I and C^(t/q) != I modulo p for every prime divisor q of t, and witness is a zero-based flattened coordinate and nonzero quotient (C^t-I)/p mod p^2. The separate 2-adic second-power control is C^14 mod8=[[1,4,4],[4,1,0],[0,4,1]]. These are small integer matrix evaluations; repeated squaring reproduces them.

In particular, at the ramified prime 31 the period is 1860*31^(a-1). The discriminant vanishes there, but the future register has no rank defect. Mod 31 the polynomial is (x−11)^2(x−10); the repeated root adds a unipotent factor 31 to the order, distinct from the ordinary semisimple clock. For other primes, t is the least common multiple of orders of the roots in their finite splitting fields, since the discriminant is nonzero. The CRT gives the full b period modulo arbitrary M by the lcm over its prime powers (using the general t,e formula for odd primes not in the table). No assertion is made that e=1 at every odd prime.

## Connections and limits
* [S132 pure-blue component grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/RECURSION_BOUNDARIES.md) gives the literal monomer/trimer counter and runtime, not merely a scalar recurrence.
* [Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) and [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) motivate retention of a unit-pivot matrix through ramification. Here a fixed initial Hankel window suffices, not a semisimple spectral read.
* The peer's [aliquot future observer](https://github.com/eliottcassidy2000/each-problem/commit/381761759812715d2da9105db0b3c97dee0b38a6) loses rank at primes dividing shifts minus one. In contrast these two Hankel determinants are units at *all* primes; time translation retains the repeated-root jet.
* This is only the archived pure-blue exponent stream. It does not give a linear recurrence for ordinary tournament isomorphism counts or a short general proof for Chan–Pak, Collatz, or FRACTRAN halting.
