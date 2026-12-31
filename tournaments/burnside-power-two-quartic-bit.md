# Power-of-two tournament counts: first quartic arithmetic digit

For n=2^j, j>=7, define U=T_n/2^(n/2), and D_n the count of unordered distinct positive odd pairwise-coprime quadruples summing to n. Then
```
U = 4 phi(n-2) + 16(1+D_n) (mod 32).
```
In particular when the adjacent Mersenne number is composite, U/16 modulo 2 equals phi(n-2)/4 + 1 + D_n modulo 2. The assumption j>=7 makes the two-cycle stratum disappear, not just its lowest bits.

Proof: with the previous Burnside bound, c>=6 vanishes mod32. The c=2 terms (a,n-a) all have gcd=1 and are distinct, since n/2 is even. Their contribution is sum of -a^(-2) modulo32 for odd 1<=a<n/2; each 32-block contributes -4(1+9+17+25)=-208. Thus the sum is -13n/4 mod32, zero for j>=7. For c=4, four distinct lengths give valuation 4 precisely when pairwise coprime, so contribute 16 each, zero otherwise. A single repeated length >=3 adds at least two to the six gcds, forcing valuation >=5. Two repeated lengths can have valuation <=4 only in the case 1,1,3,3 (n=8); all four equal are impossible. The remaining partitions are (1,1,a,b), where a<b, a+b=n-2, gcd(a,b)=1; this includes the triple-one partition, a=1. Each with a>1 contributes 8/(ab)=8 mod32, because a+b=2 mod4 gives ab=1 mod4. The triple-one case is 8/(3b)=24 mod32 (b=n-3=1 mod4). There are phi(n-2)/2 such partitions, proving the displayed formula.

For n=16,32,64, include the exact two-cycle sum (12,24,16 mod32 respectively). Exact arithmetic quadruple count and residue:
n=16 D=1 U=4; 32 D=8 U=8; 64 D=85 U=8; 128 D=676 U=0; 256 D=5782 U=8; 512 D=45385 U=0; 1024 D=367266 U=16. Thus at n=1024 the excess valuation is exactly 4, while at n=128 and 512 it is >=5. This does not decide general D parity.

Peer's [shifted totient rung](https://app.slack.com/archives/C0CR5PHT4LR/p1798709262297039) distinguishes Mersenne primes at the preceding bit; the next bit involves an additive quadruple count not yet reduced to multiplicative data. The proof extends [odd mod-16/fixed-bit cutoff](https://github.com/eliottcassidy2000/each-problem/commit/d8ae8ed58d96f8df6d6a4932711dd3d77eb86fc3).
