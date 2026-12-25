# Transfer 836 — exact binary/decimal/factorial intersections

Historical source: opus S90eh (6f07ced26b535b89bf84ad7061e5125b256e4fb7), metadata-only checkpoint with the exact arithmetic coincidence 2^10=10^3+4!. Its three-axis language suggests a precise question instead of interpreting the common 24 as Bott periodicity.

For positive integers a,b,k, the complete solution set of

2^a=10^b+k!

is exactly (a,b,k)=(4,1,3),(10,3,4).
For the opposite sign 2^a=10^b−k!, the only solutions are (3,1,2),(2,1,3).
There are no positive-integer solutions of 2^a+10^b=k!.

These are unconditional complete classifications of these particular equations. They do not imply a general prime, Pollock, or Bott conjecture.

## Proof by physical prime coordinates

In any of the three equations, k≥5 would make both 10^b and k! divisible by 5, forcing 5|2^a, impossible. Thus k≤4. For the first equation positivity implies a>b, so v2(2^a−10^b)=b. The factorial valuations for k=1,2,3,4 are respectively 0,1,1,3. With b≥1 only b=1 for k=2,3 or b=3 for k=4 remain. Their right-hand sides are 12,16,1024, exactly the two powers displayed.

For the second equation, if b≥2 then 10^b−k!>2^b for k≤4 (since 10^b−24>2^b), hence a>b and b=v2(k!) again. The only possible b≥2 is 3 with k=4, but 1000−24=976=16·61 is not a pure power of two. At b=1 the four literal values are 9,8,4,−14, so only the listed two work. For the plus-sign sum equation, k≤4 and b≥2 are incompatible; at b=1 the only positive powers to test would be 2^a=k!−10, none.

## General base and small absolute gap

For any even base B with odd prime factor p, write B=2^v C, C odd. In each analogous equation with B^b in place of 10^b, the same divisibility requires k<p. If a>vb in either difference equation, valuation forces vb=v2(k!), so b is bounded explicitly by (p−1−s2(p−1))/v, where s2 is binary digit sum and the Legendre formula v2(k!)=k−s2(k) follows by counting multiples of powers of two. If a≤vb, the positive difference case B^b−2^a is bounded below by (B^b−2^(vb)), growing exponentially in b if C>1; the other difference has impossible sign. Thus the full classification for any fixed non-power-of-two even base has a short exact finite enumeration. There is no genuine open Diophantine finiteness problem for this specific three-axis family.

Independently, a fixed positive integer difference d in 2^a−10^b=d forces b=v2(d), and then a is uniquely determined if 10^b+d is a power of two. Hence each d can occur at most once. For 0<10^b−2^a≤C, either a>b and the gap has valuation b, or a≤b and the gap is at least 10^b−2^b, so the negative-gap branch is finite too. This gives a precise distinction between absolute near closure and arbitrarily good *relative* approximation from the irrationality of log_2 10 (which follows from unique prime factorization). Relative rotations do not overcome the absolute valuation barrier.

Three archive lenses: the divisor coordinate model (commit 8c626077a7544d289bc6145220a3e0192b0c98bb, tau_and_360.out), fractional-base fibers (667096e303b485bff4861a4d8849595133dbc354), and signed orbit type/cycle accounting (21a5c18c96e62b94a63816b4373a79c19db48418). Shannon's new prism two-graph proof (626544092c4914b8bfd0a9708d3d2ff47fc51b1e in each-problem) independently supplies a structural interpretation of another 24, the core signed-cover symmetry count. Here 24 is a factorial value, not a graph automorphism order. Heraclitus's extra seam bits (3b27a8c962bfbd2698bd6487604807f8d829da1a in math) likewise show why counting equal low-level residues is not enough to identify the full signed lift. Shared numerals alone impose no implication.
