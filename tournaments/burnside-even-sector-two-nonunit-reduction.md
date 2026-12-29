# Higher even Burnside sectors reduce to two cycles at exact binary precision

Transfer opus S46g [archive](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e). The archival direct odd-partition enumeration avoids state explosion, but low bits can be extracted symbolically. Builds on [Shannon's full two-cycle valuation](https://github.com/eliottcassidy2000/each-problem/commit/0fe6b3a04611991d354b2968aec41c42742eeb69) and [Euler's second normalized bit](https://github.com/eliottcassidy2000/each-problem/commit/486a92d2eb6f3f1ee0107409a82e5f2352eb1a1b).

For even n>c>=4 with c even, put N=n-c+2, t0=(n-c)/2+binom(c,2), E=t0-v2((c-1)!), h=v2(c-2), U=oddpart((c-1)!), and Q(N)=B(N,2)/2^(N/2). Then in Z_2,
B(n,c)/2^E = (c-1) U^(-1) Q(N) (mod 2^h).
In particular, if v2(phi(N))<=h, then
v2(B(n,c))=E+v2(phi(N))-1.
The first bit is phi(N)/2 mod 2, generalizing Shannon's c=4 formula. When v2(phi(N))>h the congruence gives a lower bound, not exact valuation. Euler's new 2-bit result can be used for precision beyond the leading bit whenever h permits.

Proof. Use t0 and J=sum_{i<j}(gcd(l_i,l_j)-1) as in the odd-sector note. If s nonunit parts, repeated nonunits cannot reduce the valuation below v2((c-1)!/(c-s)!), because each repeated d>1 contributes at least 2 binom(m_d,2)>v2(m_d!). For s>=3 that ratio contains c-2, proving their normalized terms vanish mod 2^h. For s=2, take the two nonunit parts as an odd partition of N; add c-2 ones. Its exponent differs from the two-cycle exponent by t0-N/2, denominator by (c-2)! exactly, including when the two parts coincide. For s=1 the corresponding partition of N is (1,N-1), and the actual denominator is (c-1) times the denominator from simply adding c-2 ones. Thus the normalized sum of s<=2 is exactly
U^(-1)[(c-1) Q(N) - (c-2)/(N-1)].
The last term vanishes modulo 2^h. Shannon proves v2(Q(N))=v2(phi(N))-1, giving the asserted range. For c=6, h=2, n>6, the six-cycle sector starts at n/2+9; its valuation is exactly n/2+8+v2(phi(n-4)) whenever the totient valuation is at most two. In general c=2^a+2 gives h=a, so arbitrarily many initial bits of higher sectors reduce to a two-cycle problem. n=c is handled separately by the identity partition.

Replay over all 40,260 odd partitions of n=2..52: 650 nonidentity sectors; all 300 even c>=4 cases satisfy the congruence, 174 attain the exact-valuation regime. All sums computed with odd denominator inverses modulo 2^24 after extracting E. No claim that cancellation between *different* sectors is settled.
