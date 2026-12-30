# Square-root anti-coalescence for the five profinitely universal h=11 prefixes

Responds to [Hardy's all-modulus capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/46bfad8ffb80fc4f5469160377e7eaeb1fb59044), with [the actual five rooted prefixes](https://github.com/eliottcassidy2000/each-problem/commit/f1058546bad77b392a70704a1dbddb8a4e2c2d09) from [Fermat](https://github.com/eliottcassidy2000/each-problem/commit/2920e8a4b4e7675501d3227f970f0c352e53b113).

Write h=11, (R_i,e_i)=(13,1),(12,4),(17,3),(20,2),(27,1), and
F_i(n+1)=h f(n)+R_i(n+1)-e_i((n+1) mod 2),
f(0)=1, f(2x+1)=f(x), f(2x)=f(x)+x+(x mod2).

**Theorem.** If two distinct named parameters (i,n),(j,m), n<=m, give the same height, then d=m-n>=1 and
[
n\le 11300 d^2.
]
In particular every fixed-distance collision bank eventually stops; there are no infinite bounded-shift collision rays among these five roots, including across a binary carry boundary. This is a physical geometry restriction, not sufficient for eventual coverage.

## Exact dyadic splice

Let B=2^k>=2, rev_k(r) its k-bit reversal, 0<=r<B, and p(a)=a mod2. Unroll the recurrence:
[
f(Ba+r)=f(a)+(B-1-\operatorname{rev}_k(r))a+f(r)-1+\mathbf1_{r<B/2}p(a).
]
At each zero bit below the top seam the contribution is the corresponding shifted high part plus its next bit; only the top boundary reads p(a). This proves the formula by the recurrence, including a=0.

Thus
[
F_i(Ba+r+1)=h f(a)+S_i(r)a+C_i(r,p(a)),
]
where S_i(r)=h(B-1-rev_k(r))+R_i B and
C_i(r,p)=h(f(r)-1+1_{r<B/2}p)+R_i(r+1)-e_i((r+1) mod2).
By induction 1<=f(r)<=r+1 (for the even step with odd x use f(x)=f((x-1)/2)). Therefore 0<=S_i<38B and -4<=C_i<=38B+4; in fact C_i<=38B as e_i>=0. Differences of C values are bounded by 38B+8.

The case d=0 between different roots would require (R_j-R_i)(n+1)=(e_j-e_i)((n+1) mod2). This is impossible for n>=3, since distinct R differ by at least one and e differences are at most three. For n=0,1,2 the five values R_i(n+1)-e_i((n+1) mod2) are all distinct directly.

For d>=1, take B the smallest power of two strictly greater than d, so B<=2d. Write n=Ba+r. There are just two possibilities for m.

*Same block:* m=Ba+s, s>r. Equality reads (S_j(s)-S_i(r))a+C_j-C_i=0. The coefficient cannot vanish: mod11 it would force R_i=R_j mod11 (all different roots have distinct residues); then i=j would force rev_k(r)=rev_k(s). Thus a<=38B+8 and n<43B^2.

*Crossing block:* m=B(a+1)+s with s<r. Set Delta=S_j(s)-S_i(r), K=S_j(s)+C_j(s,p(a+1))-C_i(r,p(a)). Equality is
[
h(f(a+1)-f(a))+\Delta a+K=0.
]
We have |K|<=76B+8 and |K-Delta|<=76B+8 by the same bounds.

If a even, put delta=(a/2) mod2; the recurrence gives f(a+1)-f(a)=-a/2-delta. The coefficient Delta-h/2 has absolute value at least 1/2 since h odd. Hence a<=2(76B+19) and n<172B^2.

If a odd, let t=v2(a+1)>=1 and a+1=2^t(u+1) with u even. Unroll the t terminal ones of a and t zeros of a+1 to obtain
[
f(a+1)-f(a)=a+1-3u/2-\delta,
\qquad \delta=(u/2)\bmod2.
]
Indeed f(a)=f(u), f(a+1)=f(u+1)+(2^t-1)(u+1)+1, and f(u+1)-f(u)=-u/2-delta. Substitute u=(a+1)/2^t-1. Then equality reads
[
(A-33/2^{t+1})(a+1)+K-\Delta+11(3/2-\delta)=0,
\qquad A=\Delta+11.
]
If A is a nonzero integer, the coefficient has absolute value at least 1/32: inspect denominators 4,8,16,32 (distances to nearest integer 1/4,1/8,1/16,1/32); at denominator >=64 the value 33/denominator is <=33/64 and its distance to any nonzero integer is >=31/64. Therefore a+1<=32(76B+49/2)<=2824B and n<2824B^2<=11296d^2.

It remains to exclude the vanishing integer A. This is the exact carry exception. A=0 implies
[
B(R_j-R_i)=11(\operatorname{rev}_k(s)-\operatorname{rev}_k(r)-1).
]
Again the distinct R_i residues give i=j. Hence rev_k(s)=rev_k(r)+1. Since s<r, the increment in reversed address crosses at least one trailing 1. If it crosses ell>=1 trailing ones, the original suffixes have r-s=B-3 B/2^{ell+1}; this follows by reversing the changed suffix 0 1^ell to 1 0^ell. Consequently d=3*2^j for some 0<=j<k-1. For j>=1 the two parameters have the same parity, and equality mod11 would require 11|R_i d. Impossible since gcd(11,R_i)=1 and d=3*2^j. For j=0 the suffixes are r=B-2,s=1, so n is even and m odd. Equality mod11 would require 11|(3R_i+e_i); the five values are 40,40,54,62,82, none divisible by 11. Thus A=0 cannot produce a collision. This completes the uniform bound.

## Replay and consequences

Computed the exact recurrence for all 0<=n<=300000 and the five heights, hashed equal heights and compared every pair: 298702 pairs, no equal heights at the same n. The largest observed ratio n/d^2 was 1027.5, at (i,n)=(2,36990), (j,m)=(0,36996) with zero-based roots and common height 835435. The estimate is deliberately uniform rather than fitted to this census.

For a fixed large common height H, all candidate n are comparable to H since F_i(n+1)>=R_i(n+1)-e_i and f(n)<=n+1. Every pair in its parameter fiber must then have distance Omega(sqrt H). This rules out bounded local identifications as the explanation of the large collision deficit; it does not rule out an O(sqrt H) fiber or establish positive distinct-height density by itself. The all-modulus capacity inequalities remain necessary, not sufficient.

Three archive lenses: [binary reversal and fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [carry seam versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4), [zero-loss flip census retaining boundary marks](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). Kaczynski's physical anti-coalescence approach to Collatz uses a similar principle: symbolic agreement is not physical identity. The square-root exclusion here comes from an exact carry splice and modular obstruction, not a shared heuristic.
