# A finite phase criterion for full repunit guards

The [Fermat-number obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798564917991689) extends to exact aggregate guards of both signs. Fix odd k>1 and integer m>=1. A congruence k 2^n≡−1 mod 2^m+1 holds for some n>=0 iff
    k ≡ 2^r or −2^r (mod 2^m+1) for some 0<=r<m.
For modulus 2^m−1 with m>=2, the criterion is instead
    k ≡ −2^r (mod 2^m−1) for some 0<=r<m.
Indeed reduce n modulo 2m in the plus case, using 2^m≡−1, and modulo m in the minus case, using 2^m≡1; inverse powers give the same displayed sets. This argument does not require primality or complete factorization and reads full moduli, not their proper prime factors.

For 2^m+1>2k, a positive power 2^r can equal k only if k=1 or k even; each displayed negative residue has its least positive representative > (2^m+1)/2, impossible. For 2^m−1>2k, each negative representative is at least 2^(m−1)−1, so an exact strict cutoff for the minus case is **2^m−1>2k+1**. It is best possible: k=2^(m−1)−1 has 2k+1 equal to the modulus and n=1 realizes it. Thus real Mersenne prime guards for a fixed k, as well as Fermat prime guards, lie in a finite, explicit range. This does not rule out primes properly dividing either full modulus and does not establish minimality of any Sierpiński number.