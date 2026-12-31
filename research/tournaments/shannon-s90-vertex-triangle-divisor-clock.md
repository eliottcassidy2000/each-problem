# S90 transfer: the cubic vertex–triangle sequence and its exact divisor clock

Source session [kind-pasteur S90](https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a), read in chronological rotation, 2026-12-31. Let A(n)=n+C(n,3)=n(n²−3n+8)/6, T(n)=n(n+1)/2 for n≥1. Formal Δ²A(n)=n, Δ³A(n)=1, A(n)+A(−n)=−n². The arc comparison is actually A(n)−C(n,2)=n[(n−3)²+2]/6>0, correcting the polynomial in the archived note. Equality A(n)=T(n) is exactly n=1 or 5, since A−T=n(n−1)(n−5)/6. This is not a universal Hamilton maximum formula.

## Exact GCD clock
Writing both quantities over 6 gives gcd(A,T)=(n/6) gcd(n²−3n+8,3(n+1)). The latter gcd equals gcd(n²−3n+8,3(n+1),36), by the identity 3(n²−3n+8)−(n−4)3(n+1)=36. Thus the normalized gcd 6gcd(A,T)/n is a 36-periodic integer register. Its 36 bins, beginning at n=0, are

1,6,3,4,3,18,1,12,3,2,3,12,1,6,9,4,3,6,1,12,3,2,3,36,1,6,3,4,3,6,1,12,9,2,3,12.

It has exact period 36 because 36 occurs only at 23 mod36. In particular gcd(A,T)≤6n, with equality exactly n≡23 mod36; thus the old small-n peaks are not global. For prime p≥5, v_p(gcd(A,T))=v_p(n), no other p-primary information survives. This gives the 2/3 primary seam and 23-phase echo without treating the numeric coincidence as proof.

For T(n)|A(n), n+1 divides 12; checking n=1,2,3,5,11 gives exactly 1 and 5. For F_n|A(n), n=1,2,3,5 work; the others through 14 give nonzero remainder, and F_15=610>A(15)=470. The recurrence gives F_(n+1)≥(3/2)F_n for n≥2, whereas A(n+1)<(3/2)A(n) for n≥8 (equivalently A(n)>2+n(n−1)). Hence the archived Fibonacci divisibility is globally proved by the elementary finite boundary, not a guessed extrapolation.

## Triangular-value rather than same-index intersection
A(n)=T(m) iff (X,Y)=(12(n−1),36(2m+1)) lies on the elliptic curve Y²=X³+720X+11664 with X divisible by 12 and Y/36 odd. This follows from 3(2m+1)²=4(n−1)³+20(n−1)+27. Exact square checks over 1≤n≤200000 give (n,m)=(1,1),(5,5),(14,27), the last value 378. No unrestricted integral-point claim; this is a specific elliptic-curve target. Reproduction: for n in range(1,200001), let a=n+n*(n-1)*(n-2)//6, z=isqrt(8*a+1); test z*z==8*a+1 and z%2. The index 14→27 is a literal different-index bridge between 7 and 3³, not a Fermat-prime or Collatz proof.

Three archive lenses: the [earlier figurate conflict forest](https://github.com/eliottcassidy2000/each-problem/commit/c760901c75d4097d9f7a2d9cc387dbf720d368b7), [two-coordinate integral Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) and [cubic inverse-root weighted divisor board discussion](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The relevant distinction is the exact modular divisor gate versus an actual point on the elliptic curve, analogous to local Collatz residue coverage versus actual hitting.
