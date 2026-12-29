# The three-block 012 pattern is impossible at h≤4

In the [remaining equal-clock ternary case](https://github.com/eliottcassidy2000/each-problem/commit/3a4844d6470c6eb8f4228c18a89b7fdb7d16edba), suppose each block contains h odd steps, common valuation K, E=2^K>B=3^h. Then h≥5. In particular there is no such positive integer odd cycle with at most 12 odd steps.

For h≤3, the [physical window inequality](https://github.com/eliottcassidy2000/each-problem/commit/abd43e80f2bd5ff0f7d92fe2981da33e1cb5a2e4) excludes 012 directly, since the varying window s≤h−1 has 3^s−2^s≤2^h. For h=4 we must have s=3, B=81 and 19>16(1+B/E), in particular B/E<3/16 and K≥9.

Write N=27+9·2^a+3·2^b+2^c with 1≤a<b<c<K. Differences are even. Rotate to start at the smallest N, and let x,y be the two positive differences from the minimum divided by two. The cyclotomic divisor Q=E²+EB+B² is odd, so Q|Bx+Ey by cancellation of the common two. All normalized differences are at most 19E/16: the largest possible (N−27)/2 occurs at (a,b,c)=(K−3,K−2,K−1) and equals 19E/16. Therefore
```
0 < Bx+Ey ≤ (E+B)·19E/16 < 2Q.
```
Thus Bx+Ey=Q. All its integer solutions are x=B+kE, y=E+B−kB. The positive bounds x,y≤19E/16 force k=0 or 1 (for k≥2, x≥2E+B; for k≤−1, x≤0). In both cases max(x,y)=E+B. Consequently the largest numerator must be at least 2(E+B) larger than the smallest.

Only the extreme block a=K−3,b=K−2,c=K−1 can have that spread: every other block has a≤K−4 and hence (N−27)/2≤(19/16−9/32)E=29E/32. For the extreme block N_max=27+19E/8, whereas N_min=N_max−2(E+B). Modulo 3, N_max is E/2 from its last term and N_min≡E/2−2E≡0. That is impossible: the last term of any genuine Collatz block numerator is a power of two, and every previous term is divisible by three.

The argument uses genuine parity-word numerators, not just unrestricted integral offsets. It narrows the ternary mechanism but does not exclude longer 012 blocks or establish general convergence.
