# Binary–decimal–factorial helix: exact intersections

Source [S90eh](https://github.com/eliottcassidy2000/math/commit/6f07ced26b535b89bf84ad7061e5125b256e4fb7) records 1024=1000+24 and log₂10 nonclosure in metadata only. Here is an all-order extension.

**Theorem.** For positive integers a,b,k, 2^a=10^b+k! holds exactly at (a,b,k)=(4,1,3) and (10,3,4).

Proof. If k≥5, the right side is divisible by 5, impossible for a power of 2. Since 2^a>10^b, a>b. Taking 2-adic valuation gives b=v2(k!). For k=1, b=0 is excluded. For k=2, b=1, 10+2=12 is not a power of two. For k=3, b=1 yields 16. For k=4, b=3 yields 1024. This proves the complete classification. Allowing b=0 changes the problem to k!+1 being a power of two; the preceding modulo-5 obstruction no longer applies, so that extension is not asserted.

More generally for each positive integer c, 2^a=10^b+c with b≥1 forces b=v2(c); there is at most one solution, found by testing whether 10^{v2(c)}+c is a power of 2. The height condition is therefore a single exact finite check, unlike two independent prime-adic conditions for 2^a−5^b=3.

The three-coordinate picture has a rigorous distinction: log₂10 is irrational (unique prime factorization), while the factorial translation achieves exactly two positive helix crossings. The 24 crossing is indeed distinguished by complete enumeration, not numerical association; the smaller crossing uses 6=3!.
