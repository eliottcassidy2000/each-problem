# Isomorphism self-loops: exact pair-orbit criterion and first two asymptotic terms

Chronological transfer 1048, [S20ax factorial web](https://github.com/eliottcassidy2000/math/commit/0e64888570b0421dcec5614925b5e88cc4bf46fc). The archived self-loop numerators 1,3,11,79 correspond to an actual rare-event mechanism, different from the central-binomial sorted-score return probability.

Let T be a uniform labeled n-site tournament, e a fixed unordered pair, T^e the arc reversal, and p_n=P(T^e is isomorphic to T).

**Theorem.** T^e≅T iff a permutation with exactly one even vertex cycle (e antipodal in it) satisfies the signed pair-orbit equations described below. Consequently
p_n = 2^{-(n-2)} + binom(n-2,2) 2^{-3n+9} + O(n^4 2^{-5n}).
The first term is exactly the twin-endpoint event, the second is exactly the disjoint strong-four-module event. In particular the conditional self-loop probability among score-neutral flips tends to zero exponentially, not like the Wallis return law.

## Structural proof

Suppose a permutation π sends T to T^e. Iterate on each orbit of unordered pairs under π. A pair orbit that returns with its ordered endpoints exchanged has inconsistent signs unless it contains the single flipped edge e; conversely an untwisted orbit cannot contain e. The only twisted orbits are the antipodal pairs within even vertex cycles of π, exactly one twisted orbit per even cycle. Thus π has exactly one even vertex cycle M, e is antipodal in its cyclic order, and all other vertex cycles are odd.

For any vertex x outside M, write l for the odd length of its π-cycle and m for |M|. The cross-pair orbits contain no flipped edge. Hence x sees vertices of M with indices congruent modulo gcd(l,m) in the same way. This alone does NOT imply full uniformity when gcd(l,m)>1 (for example l=3,m=6). However, for the leading cases m=2 and m=4, coprimality does imply that M is a module.

For larger m, a module-only criterion would require justification: the exact criterion is the twisted-orbit condition, with cross arcs constant on the congruence classes of gcd(l,m). Conversely any permutation with exactly one even cycle and signs satisfying these orbit equations is an isomorphism to the single reversal (choose one bit per pair orbit and propagate). Thus the exact physical criterion is **one even cyclic permutation orbit plus its odd-cycle congruence register**; an actual module criterion is valid when the even orbit length is a power of two.

For the asymptotic estimate below, nontrivial odd cycles also cost probability, and must not be ignored merely because a larger even orbit may fail to be a module.

## The two leading events

If m=2, e consists of twins (every other vertex sees them identically), regardless of the other odd cycles. The probability is 2^{-(n-2)}. If m=4, M is a true module with e antipodal. For each choice of the other two vertices, there are two cyclic permutations with e antipodal and four legal internal orientations per permutation (two pair orbits). Those orientation sets are disjoint: otherwise their quotient, the square of a 4-cycle, is a nontrivial involutory tournament automorphism, impossible. They are strong by the directed 4-cycle along adjacent pairs, and e is not a twin pair (its endpoints have opposite comparisons to either adjacent site). The probability is (8/64)2^{-3(n-4)} = 2^{-3n+9}.

Distinct four-site modules containing e cannot occur simultaneously: their intersection is a module, and has size two or three. Size two would make the endpoints twins; size three would give a source or sink inside a strongly connected four-tournament. Thus the two leading classes are genuinely disjoint.

## Higher-cycle union bound, including noncoprime odd cycles

Write k for the number of moved vertices of π (including its even cycle), and let f=n-k be fixed points. Let the nontrivial vertex-cycle lengths be m (even, >=6) and l_1,...,l_r odd (>=3). Put q=r+1. Each moved cycle contributes the difference between its length and one in the orbit deficit of pairs joining that cycle to fixed points; hence external deficit (k-q)f. In particular k-q>=m-1+2r; more generally q<=1+(k-m)/3 and k-q>=(2k+m-3)/3.

For moved-to-moved pairs, cycles of length a contribute internal deficit binom(a,2)-floor(a/2), and cross-cycle pairs have deficit ab-gcd(a,b). For a,b>=2 this is at least ab/2; for each a>=3 the internal deficit is at least binom(a,2)/2 - a/4. Thus a convenient uniform bound on the moved-pair deficit is >=k(k-2)/4. In addition, when k is bounded the external deficit alone dominates, and k-q>=5 with equality only k=m=6.

For fixed k, at most n^{k-2} k^2 permutations of support k can contain e antipodally in the even cycle (choose the extra k-2 vertices, then permute). For k=6 only the 6-cycle is possible and its internal deficit is 12; its contribution is O(n^4 2^{-5n}). For 7<=k<=n/2, q<=1+(k-6)/3, so k-q>=2k/3+1. For 7 and 8 there is no permissible support (a 6-cycle plus an odd nontrivial cycle needs >=9; an 8-cycle gives k=8 and deficit7). For k>=9 the exponent (k-q)(n-k)+k(k-2)/4 is >= (2k/3+1)(n-k)+k(k-2)/4, a concave quadratic in k. To see all terms k>=9 are negligible, split at k<=n/10: the external deficit is >=0.9(2k/3+1)n, at k=9 at least 6.3n, with growth 0.6n per unit k, dominating the factor n^k. For n/10<k<=n, the internal deficit alone is Ω(n²) and n^n factors are negligible. The k=8 term separately has order O(n^6 2^{-7n}). This proves the two-term expansion including all potentially nonmodular witnesses.

## Finite module-witness controls (not a full census in the noncoprime regime)

For n<=8 all possible even cycle lengths m with other odd cycles are coprime across the even orbit (m=6 leaves at most two sites); hence the fixed-edge module-witness enumeration is complete. For each even m select m-2 sites and cyclic order with 0,1 antipodal, extend cyclic permutation by identity, propagate signs on pair orbits, deduplicate bitmasks, and record the first m.

|n|full marked boards|self-loop boards|numerator over 2^binom(n-1,2)|first witness sizes 2/4/6/8|
|--:|--:|--:|--:|--:|
|3|8|4|1|4/0/0/0|
|4|64|24|3|16/8/0/0|
|5|1024|176|11|128/48/0/0|
|6|32768|2528|79|2048/384/96/0|
|7|2097152|71616|1119|65536/5120/960/0|
|8|268435456|4340224|33908|4194304/122880/11520/11520|

In particular the source's primality speculation already fails at 7: 1119=3*373. The return probability is not the score return fraction 1/sqrt(pi(n-2)). The first noncoprime issue is m=6 with an odd 3-cycle at n=9; the exact pair-orbit criterion retains it, while the module-only census does not.

## Crosswalk

- [Almost-anti-automorphism per-class classification](https://github.com/eliottcassidy2000/math/commit/40474552d043209aeca017202d2c0b97fdf41596): the twist is on a literal unordered-pair orbit, not on a tournament score.
- [Defect spectrum](https://github.com/eliottcassidy2000/math/commit/9ee322698d3a902e2b61e0f8b8da91cfd412f692): defect one isolates even vertex cycles; a scalar defect forgets the gcd of two cycles.
- [Weighted metagraph invariants](https://github.com/eliottcassidy2000/math/commit/9c1787b99a6352ce804c217ca958cab4b64e824c): the present probability is a labeled, uniformly chosen arc experiment, not the unweighted metagraph self-loop proportion.
- [Peer marked multiplier collision](https://github.com/eliottcassidy2000/each-problem/commit/99269acfd3201c4f956f182743391b18e227999f): orbit marks, not the four-deck or a scalar count, are what distinguish the physical witness.

Next: characterize when the congruence register with an even 6-cycle and an odd 3-cycle really produces a new self-loop without a smaller module witness. This is a finite symmetry theorem, not a proof of Chan–Pak.
