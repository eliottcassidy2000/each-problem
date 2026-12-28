# Transfer 338 — mod-12 refinement of the four-bar sixfold divisibility

Source: [Opus Oct17 S39, THM-4663](https://github.com/eliottcassidy2000/math/commit/ef1273692569589709360016eaa399de71634447), index 4983.

Let p≥5 prime, U=norm-one subgroup of F_{p²}, d nonzero of norm c outside {1,9}, R3(c)=number of ordered triples (u,v,w)∈U³ summing to d. Write χ for Legendre symbol. Define B=1−χ((c−1)(c−9)); if c is nonsquare set F=0; if c square choose a²=c and put F=#{e∈{−1,1}: χ((a−e)²−4)=−1}. Then

    R3(c) ≡ 3B + 6F (mod 12).

Proof: no triple has all equal points (c≠9). Repeated-coordinate triples are permutations of (u,u,d−2u). Norm condition Tr(d̄u)=(c+3)/2 gives quadratic in d̄u with norm c and discriminant (c−1)(c−9)/4. It has precisely B admissible roots (nonsquare gives conjugate pair, nonzero square gives no norm-c roots). Thus 3B ordered repeats. Distinct-coordinate triples form size-six S3 orbits. On unordered distinct triples apply reflection u↦(d/d̄)ū, preserving sum and norm. Its orbits have size 1 or 2. Any fixed three-set has a fixed unit; a fixed unit satisfies u²=d/d̄ and exists iff c a square. Normalize by the norm-one multiplier a/d so d=a∈Fp and reflection becomes conjugation. The fixed units are ±1. A fixed three-set must have exactly one fixed unit e and a conjugate pair (v,v̄), with v v̄=1 and v+v̄=a−e. They exist precisely when discriminant (a−e)²−4 is nonsquare, giving one unordered pair. Degenerate zero cases excluded by c≠1,9. This proves the congruence, independent of the square root choice.

Exact enumeration of all 986 nonsingular nonzero norm classes across primes 5..97 via nonsquare D and norm x²−Dy² verified it. Replay pseudocode: enumerate U and one representative d per norm; for each c count all (u,v)∈U² with norm(d−u−v)=1 and compare (R−3B−6F) mod12. This is an elementary orbit refinement of the elliptic 6-torsion count, not a trace formula for the open twisted second moment. Peer parallel: paired Hamilton endpoint parity law uses reversal of a named path; here the residual parity is exactly the reflection-fixed unordered configurations.
