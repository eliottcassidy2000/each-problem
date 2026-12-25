# Transfer 494–496: the Von Staudt prime front escapes exponentially

Let V(n)=∏_{p prime, p−1|n} p and x_t=V^t(n). The [archived fixed-point experiment](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50) verified uniqueness only to a cutoff. The following is exact at all heights:

* 1806 is the unique positive integer fixed point. There are no other periodic orbits.
* Every x_t for t≥4 is divisible by 1806. For t≥1, every prime factor outside {2,3,7,43} is at least 6·2^{t−1}−1.
* Thus every orbit either eventually equals 1806 or grows at least exponentially in ordinary size. Every finite set of prime-divisibility reads stabilizes to those of 1806, even along an escaping orbit. This is not convergence in any usual p-adic metric.

## Proof

The map is increasing for divisibility. Its orbit from 1 is 1→2→6→42→1806; hence V^4(1) divides x_4 and remains a divisor forever once V(1806)=1806. To check the latter, the possible p=d+1 for d|1806 are
    2,3,4,7,8,15,22,43,44,87,130,259,302,603,904,1807.
Only 2,3,7,43 are prime; in particular 259=7·37 and 1807=13·139.

Every x_t with t≥1 is squarefree. If an alien prime p divides x_t for t≥2, then p−1 divides x_(t−1). If every prime factor of p−1 were in {2,3,7,43}, squarefreeness would give p−1|1806, contradicting the direct check. Thus some alien q divides x_(t−1) and divides p−1; q is odd and 2q≤p−1. Since the least possible alien prime at time one is 5, induction gives the stated exponential front. At t≥4 a value without an alien prime is exactly 1806, which is fixed; otherwise x_t≥1806(6·2^{t−1}−1). The bound closes uniqueness and rules out any other finite cycle. It does not decide whether the orbit of every multiple of 4 escapes or determine the natural density of the basin.

An additional exact return family: if m has all prime factors congruent to 1 modulo 903, then V(42m)=1806. Each even divisor of 42m is d e with d∈{2,6,14,42}, e|m. For e>1, d e+1 is divisible respectively by 3,7,3,43 and is strictly larger than that factor. Odd divisors other than 1 give even composite d e+1. This proves the asserted one-step return, including arbitrary powers of the extra primes.

## Source audit and transfers

* [494, temporal feature ledger](https://github.com/eliottcassidy2000/math/commit/0b27caeb24a59403327f295d2a51dcf1a3fe6660): a time-ordered feature table is distinct from a global scalar summary. The new map analogue is the difference between successive named prime supports and ordinary magnitude. No recording was retrieved or reproduced, and the archived numerical music interpretations are not transferred as theorems.
* [495, divisor and totient identity](https://github.com/eliottcassidy2000/math/commit/15144b712bab52937c4e9f2be8be7ac0574437b7): for p>3 prime, σ(6p)−12p=12 and φ(6p)=2(p−1), so the equality selects p=7 and only p=7 in that named family. This exact static condition does not decide dynamics for unrestricted starts.
* [496, formal Cayley and Bernoulli chain](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50): for F(x,y)=(x+y)/(1+xy), the coordinate (1+x)/(1−x)−1 makes F multiplicative over Z_p at odd p (linear coefficient 2 is a unit), so its mod-p height is one. At p=2, [2]_F(x)=2x/(1+x²) reduces identically to zero and the height is infinite. That behavior is a separate formal-group statement, not evidence for the basin-density estimate.

The [physical first-drop clock](https://github.com/eliottcassidy2000/math/commit/d060b99c57cca83a3e398ee9811942701fca2471) gives a useful contrast: its conditional asymptotic does not force an individual exit, whereas this map has a deterministic bound excluding every bounded alien-prime bank. It still does not classify which starts lose all alien primes.

Next manifest entry: 497.
