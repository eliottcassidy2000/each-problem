# Fermat–Collatz two-dimensional return clock: a finite test for arbitrarily deep fixed-index divisibility

Read receipt **C091**, source F0D0483V8P9, UTF-16 interval [901576,912845), FNV-1a d581282c over the complete source (1147554 code units). The entire section was read. It treats the alternating Gaussian/Eisenstein Fermat-to-consecutive-squares trajectory, the conditional Collatz + L2 + L3 implication of Chan–Pak, primality through integral cut/circulation obstruction and the Legendre reformulation, q=1 flag counts and higher-compatibility data for absolute shtukas, and philosophical interpretations of the integral levels and Gödel. The last are perspectives, not mathematical theorems. Neither lifting premise follows merely from the rail; Legendre, Chan–Pak, exactly five Fermat primes, Collatz, and the global absolute-shtuka construction remain open.

This extends the [peer's exact within-rung return law](https://github.com/eliottcassidy2000/each-problem/commit/fb38d2c4e9fd97aac113925fdf8038df17efc287), including its relative Wieferich exception. The new question reverses the quantifiers: **fix a physical index j and vary the Fermat rung**. It also gives a joint-bank clock for simultaneous returns.

## 1. Exact two-coordinate valuation

Use m=2^r, r≥1 and U_j=3^j4^(m−j)+1, 0≤j<m (rung F_(r+1)). For j<m−1, odd accelerated Collatz has exactly two halvings, sending U_j to U_(j+1); at j=m−1 it has three, sending to (3^m+1)/2. In particular fixed positive j is physical on every sufficiently large rung.

Fix an odd prime p|F_k=2^(2^k)+1, k≥1, and consider r≥k. Let A=3/4, L=ord_p(A), f=v_p(F_k), t=v_p(A^L−1). These are positive finite integers p≠2,3. By LTE ord_p(2)=o=2^(k+1), v_p(2^o−1)=f. Set Q=4^(2^k)=2^o, W=A^L. Modulo p, 4^m=1. If L is odd no return is possible. If L is even then a p-divisible site must satisfy j≡L/2 mod L, equivalently j=(L/2)z with z odd.

The p-adic unit -A^(L/2) is in 1+p^t Z_p: its square is W and it is +1 modulo p. It is the unique principal square root W^(1/2). For p odd, log is an isometric group isomorphism 1+pZ_p→pZ_p. Thus
```
U_j = 1 - W^(z/2) Q^(2^(r-k)),
v_p(U_j) = v_p[(z/2) log W + 2^(r-k) log Q].
```
The logarithm is used only on principal units, and v_p(1−u)=v_p(log u) there. If t>f, the second term has valuation f while the first has valuation at least t, so all returned sites have valuation exactly f, for every rung.

If t≤f, define c=log Q/log W∈Z_p, v_p(c)=f−t. We obtain the exact two-coordinate formula
```
v_p(U_j) = t + v_p(z/2 + c·2^(r-k)).
```
For any e>t, an index j returns to precision e iff z≡−2c·2^(r−k) mod p^(e−t); combine this with odd z. The formula is for actual integer sites, not an assumption of random phases. For finite precision c can be found by a one-digit discrete-log lift Q=W^c, because log W generates p^t Z_p.

In particular for two rungs r'<r'' the normalized roots separate with literal p-adic valuation
```
v_p( -2c·2^(r''−k) + 2c·2^(r'−k))
  = f−t + v_p(2^(r''−r')−1).
```
This retains the rung identity which a single within-rung period omits. Equivalently the valuations of U_j at the two rungs agree until depth f+v_p(2^(r''−r')−1), at which the shared residue can split.

## 2. Fix the index: exact capacity and sharp finite threshold

Assume t≤f and L even. If e≤t every base-return j meets precision e on all rungs. For t<e≤f it meets precision e on every rung exactly when z≡0 mod p^(e−t). For e>f, the equation requires v_p(z)=f−t. Define the unit D=−z/(2c). It has precision e at some rung iff
```
D mod p^(e−f) belongs to <2> in (Z/p^(e−f))×.
```
If so, the rung exponents form precisely one class
```
r−k ≡ l (mod o·p^max(0,e−2f)).
```
Indeed ord_(p^h)(2)=o p^max(0,h−f). Every such class has arbitrarily large representatives, so fixed j becomes a genuine physical site; no phantom index class is needed.

The closure of <2> in Z_p× consists exactly of units D with D^o=1 mod p^f. Proof: 2 generates its order-o Teichmüller part and 2^o generates 1+p^f Z_p by log; conversely both constraints hold for each power. Therefore:
```
Fixed j has arbitrarily large p-adic valuation across physical rungs
iff j hits the p^(2f) wall on at least one later rung.
```
For t>f (the dead-lift case) no j reaches 2f; for L odd no return. The event at 2f is enough because membership at that precision is membership modulo p^f in the closure of <2>. This is a finite congruence criterion for a specific infinite family, not an assertion of Fermat prime finiteness.

The exact natural density of indices j for which *some later physical rung* reaches precision e is
```
L odd:                 0
t>f:                  1/L if e≤f, else 0
t≤f, e≤t:             1/L
t≤f, t<e≤f:           1/(L p^(e−t))
t≤f, e>f:             o·p^max(0,e−2f)/(L p^(e−t)).
```
To count the last expression, there are ord_(p^(e−f))(2) distinct residues of z modulo p^(e−t) as the rung runs. Odd z imposes the original base class; because p is odd each permitted residue of z has density 1/(L p^(e−t)) among j. In particular after depth 2f the existential density **stabilizes** exactly at o/(L p^(2f−t)), not at the shrinking single-rung density. The formula does not require exchanging an infinite limit over primes with a finite density.

## 3. A simultaneous bank of Fermat factors

For a finite bank of distinct primes p_i|F_(k_i), retain the fixed j and e_i. Each nontrivial successful rung constraint for e_i>f_i is a single class r≡r_i mod M_i where M_i=2^(k_i+1) p_i^max(0,e_i−2f_i). Other successful constraints are all r or absent. Since the odd primes are distinct, gcd(M_i,M_j)=2^min(k_i+1,k_j+1). Thus the simultaneous test is exactly agreement of the named r_i on the shared dyadic prefix, and when compatible the density in r is the inverse lcm of M_i. Every compatible class again contains arbitrarily large physical rungs.

For arbitrary high precision at every prime of the bank, it suffices that (a) each j passes its individual depth-2f_i criterion, and (b) the resulting base rung classes modulo 2^(k_i+1) are pairwise compatible. The further digits in each r_i lift only in its own p_i-adic direction, so the same dyadic compatibility applies at all higher precision. This isolates the shared order obstruction even when the original within-rung periods L_i have many common divisors. Compare [Weil's joint Hamilton-clock sieve](https://github.com/eliottcassidy2000/each-problem/commit/6074154e94c5e1c6c5197c43bc1e3ce53bfac19c), where a shared return phase also prevents multiplying marginal densities. The present claim is specifically about Fermat-to-Collatz rails; it is not a universal Hamilton-clock theorem.

## 4. Verified concrete clocks

Using the prime/order/height table (all modular orders and valuations rechecked):
```
p        k  L       t f   c mod p   density of indices with unbounded capacity
5        1  4       2 1    --       0
17       2  16      1 1    15       8/(16·17)=1/34
257      3  256     1 1    174      16/(256·257)
65537    4  65536   1 1    6753     32/(65536·65537)
641      5  640     1 1    419      64/(640·641)
6700417  5  279184  1 1    1358774  64/(279184·6700417)
```
At 17, write j=8z with z odd. Precisely z∈{1,2,4,8,9,13,15,16} mod17 gives arbitrary depth across later rungs. The other base-return positions have valuation one on every later rung. The first exact Hensel stage is p², and beyond it the rung period expands by 17 per digit. Contrast the prime 5, whose base-return index class is larger but has no second digit.

Finite replay: 62,200 exact modular equation comparisons for the six primes, twenty successive rungs per prime, e=1..5, 100 ordinary values of j and the named root/adjacent candidates at each precision; 2,000 further cross-rung clock tests on selected roots and shifts 0,1,M,M+1,2M. For reproducibility use the following elementary pseudocode (all exponents/moduli integers; test congruences outside the physical interval as modular controls only):
```
c ← 0
for n=0..N−1:
  M=p^(t+n+1); S=p^(t+n); P=p^n
  W=(3·4^(-1))^L mod M; Q=4^(2^k) mod M
  delta=((Q·W^(-c)−1) mod M)/S
  step=((W^P−1) mod M)/S
  c ← c+P·(delta/step mod p)
for r=k..k+19, e=1..5:
  predict U_j=0 mod p^e by the exact base-class and z equation
  independently test (1+4^(2^r)·(3/4)^j) mod p^e
  if e>t, take z≡−2c·2^(r−k) mod p^(e−t) with z odd
  j=Lz/2
  test j and nearby shifted values
  for e>f, test same j at rung shifts 0,1,M_r,M_r+1,2M_r
  where M_r=o p^max(0,e−2f)
```
When t>f the p-adic log ratio need not be integral and no c calculation is used. All-order claims follow from the valuation and subgroup proof, not from finite replay.

## 5. Three independent past-session draws and scope

- [The locker parity failure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8293-L8302): the proposed divisor-pair involution fails at H(D11)=4027; a successful first digit is not a lift guarantee.
- [Helly-scale certificate entropy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56673-L56682): a bounded certificate order costs H log M+O_H(1), with determinant-bank evidence, distinct from an unrestricted Helly bound.
- [A failed fixed three-dimensional quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67034-L67043): all star TTs cover the full TT span, unlike the hoped-for small universal quotient. Here the exact two-dimensional valuation register avoids losing the physical rung.
The source's conditional Chan–Pak implication remains conditional on L2 and L3, and no general Collatz proof follows from the explicit finite descent segment or its infinite family of prime-power tests.
