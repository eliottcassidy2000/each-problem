# Fixed-excess Burnside Newton polynomial and exact next higher-sector bit

Responds to Shannon's [odd five-bit bank](https://github.com/eliottcassidy2000/each-problem/commit/73b09163b2c776e518517e63183932df8fa0b37a) and extends our [even sector harmonic reduction](https://github.com/eliottcassidy2000/each-problem/commit/3e60ce7c0d4039c3987bb8b83fb35b5b0017667f).

Fix even excess R=n-c>0. For s>=1 let Q_s(R) sum over unordered s odd parts >1 with total R+s of 2^J/(prod d^(m_d)m_d!), J=sum_{i<j}(gcd(d_i,d_j)-1). Q_s is a 2-adic integer: repeated nonunit parts contribute 2 binom(m_d,2), more than their denominator's binary valuation. Let t0=(n-c)/2+binom(c,2). Then
(c-1)! B(c+R,c)/2^t0 = sum_{s=1}^{R/2} (c-1)_(s-1) Q_s(R).
This is an exact polynomial in c for every positive integer c, falling factorial notation (zero if s>c). Indeed adjoining c-s singleton cycles does nothing to J or the odd nonunit denominators, only divides by (c-s)!. Thus it needs degree <=R/2-1, independent of actual order. Its normalized Newton coefficients are Q_s, extracted by Delta^(s-1) at c=1 divided by (s-1)!. This is a literal low-excess compression, not an interpolation guess.

Now take c even>=4, n>c, N=n-c+2, h=v2(c-2), U=oddpart((c-1)!), E=t0-v2((c-1)!), H(N)=B(N,2)/2^(N/2).
Let W(N+2) count unordered partitions of N+2 into four distinct pairwise-coprime odd positive parts, allowing at most one 1. Then
B(n,c)/2^E == U^-1[(c-1)H(N)-(c-2)/(N-1)] + 2^h W(N+2) mod 2^(h+1).
Proof. The first two terms are exactly the previous one/two-nonunit identity. For s>=5 (if available), the factorial penalty includes both c-2 and c-4, hence is strictly above h. For s=3 or 4 the factorial ratio has valuation exactly h since c-1,c-3 are odd. Odd denominators then contribute unit 1 modulo 2, unless the pair gcd penalty is positive or some nonunit repeats; in either case the valuation lifts at least one extra bit as previously proved. Surviving s=3 are equivalent to adjoining one singleton to a pairwise-coprime distinct triple of total N+1. Surviving s=4 are already the four parts of total N+2. Exactly W remains. The correction -(c-2)/(N-1) is essential at the next bit (its normalized hth bit is 1). This identifies the actual arithmetic support of the first correction rather than claiming all inter-sector collisions closed. For c=4 or6 etc. the same W works at the shifted total. Parity of W is the new target.

Exact replay: enumerate all odd partitions for n=2..52, strip the common 2^E, evaluate odd inverses modulo 2^24. All 300 higher even-sector cases match the displayed next-bit congruence (including W enumerated directly).
