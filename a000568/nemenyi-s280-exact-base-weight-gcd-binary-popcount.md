# S280: exact base-weight gcd replaces the guessed power 2^(n−2)

[Actual S280 archive](https://github.com/eliottcassidy2000/math/commit/8c345df9b5cb5d60407caed880ec27996daeb506) reports base weights {8,24,48,72} at n=5 and {64,96,192,384,576} at n=6, guessing the unit 2^(n−2). These are the two-direction counts for an unordered class edge at one fixed physical arc coordinate. Exact answer below applies to the unrestricted orientation cube (not strict-spine chart counts).

For either ordinary or converse-merged full tournament classes, fix one unordered physical pair e and put w(C,D)=#{labeled T∈C:T^e∈D}, C≠D. Then w(C,D)=w(D,C). The base weight used when counting both directions of the unordered class edge is 2w(C,D).

**Theorem.** The gcd of all nonzero w(C,D), C≠D, is exactly 2^(1+v₂((n−2)!))=2^(n−1−s₂(n−2)), where s₂ is binary popcount, for every n≥3. The corresponding two-direction gcd is 2^(n−s₂(n−2)). This agrees with the small reported weight banks but disproves their universal 2^(n−2) divisibility already at n=9. Zeros and diagonal loops are not needed.

## All weights share the stated 2-power
Act on the witness set for fixed e by the physical relabeling stabilizer of that unordered pair, S₂×S_(n−2), order 2(n−2)!. The stabilizer of any witness is a subgroup of Aut(T), which has odd order: a nonidentity involution would swap a pair and reverse its arc, impossible for an automorphism, then apply Cauchy's theorem. Every orbit size consequently has exactly the 2-adic factor 2^(1+v₂((n−2)!)). Summing over orbits gives divisibility. This applies equally to merged sets (the same label action preserves their witness sets), or by summing ordinary witnesses. In particular the proof does not mistake global converse for an ordinary automorphism.

## A strong-target witness removes every extra odd factor
For any tournament R on n−2 sites, form T=a→R→b with a→b, so a is a source, b a sink. Its automorphism group is precisely Aut(R). Let D be the strong class (ordinary or merged as appropriate) obtained by flipping a→b. It is strong even when R is not, since a reaches every interior site, each reaches b, and b returns to a. No other single arc flip of T can produce a strong tournament: flipping any other arc leaves a a source or b a sink. There is exactly one witnessing physical pair per labeled T. Pair-coordinate transitivity then gives w(C,D)=2(n−2)!/|Aut(R)| for the ordinary class C. For the merged source class multiply by ν=1 if T is self-converse, else 2 (the converse has exactly the same unique witness; D contains its target). This is a direct offdiagonal count, not a signed cancellation.

Taking R transitive gives transitive T, self-converse and rigid. The count 2(n−2)! has exactly the claimed 2-adic valuation. For any odd prime p dividing (n−2)!, we can choose R whose automorphisms contain a Sylow p-subgroup of S_(n−2) in order. Write n−2=Σ_j a_j p^j in base p. On p vertices take the regular cyclic interval tournament, with C_p rotations. Iterated lexicographic replacement gives a tournament on p^j sites admitting the iterated wreath product of that cyclic group of order p^((p^j−1)/(p−1)); prove the exponent by the recursion a_{j+1}=p a_j+1. Form an ordinal sum of a_j copies at each size p^j. Their independent automorphism subgroups have total p-exponent Σ_j a_j(p^j−1)/(p−1)=v_p((n−2)!) by Legendre. It cannot be larger by Aut(R)≤S_(n−2). Thus the witness count above has p-adic valuation zero, for both ordinary and merged cases (the latter extra ν is a power of two). This removes every odd factor from the gcd, completing the proof.

## Exact finite census and first failure
Full label cube BFS under adjacent relabelings (plus converse for merged) and a fixed arc flip gives the following nonzero *merged* w counts:
|n|w values|gcd w|gcd 2w|
|---:|---|---:|---:|
|3|2|2|4|
|4|4,8|4|8|
|5|4,12,24,36|4|8|
|6|32,48,96,192,288|16|32|
The n=5,6 two-direction values are exactly the archive's lists. At n=9, the end-to-end transitive return witness gives 2w=4·7!=20160, not divisible by 2^7=128. In general the old 2^(n−2) divisor is universal iff s₂(n−2)≤2. The precision jumps are the binary carries of factorial valuation, not a Hamilton gap or hook factor.

Three source lenses: [binary cycle-index digits](https://github.com/eliottcassidy2000/each-problem/commit/8062615e29149697b9c1a6e769c9a83e816c2615), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [balanced carry ladders](https://github.com/eliottcassidy2000/math/commit/cf47d8595837f9cac21c6f95ce05f09ea11e3d80). The prime-specific construction removes gcd factors separately; it need not realize all minimal valuations on a single edge.
