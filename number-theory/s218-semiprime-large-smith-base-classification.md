# S218 extension: exact large-base Smith spectrum of semiprimes

Source [S218 Smith–repunit–totient packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/README.md) proves at least one moving Smith base for all composites except 6,8,9,12. Here we classify **all bases exceeding the largest prime factor** for semiprimes and the resulting prime-residue distribution.

Let p≤q be primes, pq≠4, D=pq−p−q. The base-b Smith condition for b>q means both prime factors are single digits, and pq has at most two digits. The complete list is
```
b=1+D/a,
1≤a≤p−2, a divides D,
(p−1−a)(q−a)>p.
```
Each qualifying a gives one distinct base, with digits a,p+q−a.

Proof: for pq>4, D>0, so a single-digit representation cannot be Smith. Write pq=ab+c with 1≤a<b, 0≤c<b. Equality of digit sums says a+c=p+q, hence a(b−1)=D. Since b−1≥q, a≤floor(D/q)<p−1. The lower bound c≥0 and leading-digit inequality follow automatically because a≤p−2<q<b. The remaining condition c<b is exactly a(b−c)=(p−1−a)(q−a)−p>0. Reversing these steps proves sufficiency. The exceptional n=4 is Smith precisely in bases b≥5 (in this large-base range); n=2q for q>2 has none, consistent with the archived b=q−1 construction lying just below the threshold.

Square corollary: for every odd prime p, there are exactly τ(p−2)−1 such bases for p², where τ counts divisors. Indeed D=p(p−2) and a<p so the possible a divide p−2. The largest divisor a=p−2 fails the inequality, while any proper divisor a≤(p−2)/2 gives b≥2p+1>2p−a. Example p=11 has a=1,3, hence bases 100,34, respectively; this is a separate appearance of the historical 100 and 34 pair, not a claim about primes 101 or Fibonacci recurrence.

Fixed p, variable prime q≥2p−1: the final inequality is automatically satisfied, since q−a≥p+1 and p−1−a≥1. For each 1≤a≤p−2 the divisibility test becomes (p−1)q≡p mod a. It is impossible unless gcd(a,p−1)=1, and otherwise determines exactly one unit residue class modulo a. Therefore the number of large Smith bases is an exact periodic function of q on this range, with period L=lcm{a≤p−2:gcd(a,p−1)=1}. For q coprime to L, the full distribution over reduced residues is a finite CRT census. By the classical prime number theorem for fixed arithmetic progressions, this census is also its limiting distribution among prime q; in particular the mean is Σ_(1≤a≤p−2,gcd(a,p−1)=1) 1/φ(a). No prime-distribution estimate for growing p is invoked.

Example p=11: the admissible tests a=1,3,7,9 give
```
B=1+1[q≡2 mod3]+1[q≡6 mod7]+1[q≡2 mod9].
```
The mod9 test refines the mod3 test, whereas the mod7 test is independent on reduced classes modulo63. Thus B=1,2,3,4 has limiting probabilities 15/36,13/36,7/36,1/36, with mean 11/6. This is a literal joint-phase law, not the product of four independent prime tests. In particular all four bases occur simultaneously on a single reduced class mod63 whenever q≥21 in that class, hence infinitely often by Dirichlet, with no assertion about fixed-base repunit primes.

Controls: 495 semiprimes p≤q≤127 (excluding 4), brute-force digit sum at every q<b≤pq+1, totaling 1,511,259 base checks, all matching the list above. For b>pq the single-digit case is impossible unless pq=4, completing the finite ranges. The classification itself is all-order algebra.

Historical bridges: S185's fixed odd-prime lift keeps the actual residue coordinate; S177's private prime-power valuation closure distinguishes jointly compatible labels; the previous divisor-board F=U+S work supplies the complementary divisor geometry of a and D/a. S15's correlated CRT local factors warn that a=3 and a=9 cannot be counted independently. The occurrence of 11/6 is an exact average, not a statement about unrelated constants.

Scope: moving large bases, semiprimes only. Neither fixed-base Smith infinitude in any specified prime family nor Carmichael's totient conjecture nor exactly-five Fermat primes is settled.
