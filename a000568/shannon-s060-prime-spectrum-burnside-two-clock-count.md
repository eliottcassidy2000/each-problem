# S60: complete Burnside count for prime spectral types and prime-square two-clock counting

Source [kind-pasteur S60](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) explicitly left the D² spectral type sequence 1,1,2,4,6,16,30,94 as an open Burnside count. The [S69 prime spectral rigidity](https://github.com/eliottcassidy2000/each-problem/commit/047b0d59c6fa52c9c9f6c6733636e7e262fbdcd2) reduces this exactly to multiplier orbits. No Hamilton-extremal assertion is needed.

## Prime formula

For odd prime p let C(p) denote the number of distinct nonconstant Fourier magnitude multisets of skew connection sets on Z/p, equivalently adjacency spectral types. The theorem is

C(p)= (1/(p−1)) sum_{d odd, d|(p−1)} φ(d)·2^((p−1)/(2d)).

A multiplier of even order contains -1 in its cyclic group, so fixes no skew set. A multiplier of odd order d gives (p−1)/d orbits on nonzero residues, paired by negation; independent choices of one orbit from each pair give the displayed fixed count. Burnside proves it. The values at p=3,5,7,11,13,17,19,23 are exactly the archived numbers. This is a deduction using the old odd-multiplier necklace action; no claim that the necklace count alone is new.

## Genuine mixed-prime-power count

Let n=p^a,a≥2. A fully mixed set means each of its residue fibers modulo p^(a−1) is neither empty nor full (the zero fiber is forced mixed). This is a spectral-isolated subclass by primitive reconstruction. Its exact spectral type count is

(1/φ(n)) sum_{d odd, d|(p−1)} φ(d)·2^((p−1)/(2d))·(2^p−2)^((p^(a−1)−1)/(2d)).

A multiplier whose order is divisible by p contains the element of order p that cycles every unit fiber, and therefore cannot preserve a fully mixed set. An odd multiplier of order d prime to p acts freely on nonzero residue labels and on the zero-fiber nonzero elements, with paired d-orbits. The zero fiber contributes the binary term; each other paired fiber orbit contributes all nonempty proper subsets of its p positions, then their translates/multipliers and opposite complements are forced. Even multipliers still fix nothing. This is exact, not just a cardinality estimate.

## Complete two-stage count at p²

Retain the zero-fiber skew set plus the entire labeled subset in every nonzero mixed fiber, leaving pure fibers as unnamed choices of full or empty. Call this partial word M, and let U=(Z/p²)*. Restrict first to partial words with at least one mixed nonzero fiber. Primitive spectra identify precisely U-orbits of M: the cyclotomic equality kernel consists of full fibers, and primitive eigenvalues in this sector cannot be confused with lower-field eigenvalues. Fix one representative M of each U-orbit.

Let A_r be the actual number of elements in mixed fiber r, and H_M⊂(Z/p)* the stabilizer of the mixed-label set and its occupancy A_r. Let k be the number of opposite pure-fiber pairs. Full completions of M have identical spectra exactly when their pure choices are related by H_M. Explanation: after aligning the primitive M, lower eigenvalues identify the occupancy vector up to a multiplier mod p, and any such multiplier must preserve mixed occupancies. Conversely these primitive and lower equalities suffice. H_M is cyclic of odd order, since -1 cannot preserve the occupancy of a mixed opposite pair (p is odd). Thus the number of spectral types above M is

(1/|H_M|) sum_{d divides |H_M|} φ(d)·2^(k/d),

where d ranges over divisors of |H_M|; all such d divide k. This gives a complete exact two-stage counting algorithm on prime-square partial words, without numerical eigenvalues.

It remains to account for the all-pure case. Such a board is the lexicographic product of two prime-order circulants. The primitive eigenvalues come solely from the inner p-tournament, with multiplicities multiples of p. The p−1 lower eigenvalues are (p−1)/2+pλ_k(outer), whose multiplicities are <p. Even if the numeric values collide with an inner value, multiplicity mod p recovers the lower multiset, and subtraction then recovers the inner. Both factors are prime-spectrally rigid. So the all-pure sector has exactly C(p)^2 spectral types and cannot collide with a mixed word, whose primitive eigenvalues are outside the lower cyclotomic field.

## Closed special case for the entire prime-square class

If (p−1)/2 is a power of two or an odd prime, every partially mixed word has either H_M trivial or all fibers mixed: in the prime case a nontrivial odd subgroup is transitive on the opposite pairs. Therefore spectra and multipliers coincide in the nonpure sector. Count all multiplier classes U_p by Burnside as

U_p=1/[p(p−1)] sum_{d odd,d|p(p−1)} φ(d)·2^[p(p−1)/(2d)+(p−1)/(2(d/gcd(d,p)))].

Count multiplier classes P_p of all-pure words by Burnside on two prime skew masks simultaneously:
P_p=1/(p−1) sum_{d odd,d|(p−1)} φ(d)·2^((p−1)/d).

The exact whole p² spectral count is U_p−P_p+C(p)^2. In particular at p=3,5,7,11 it is 3,205,399472,10481104587335128 respectively. At p=13 the extra independent rotation of pure fibers is real, as shown by the explicit nonisomorphic order-169 pair in S69; no such extra collision has been asserted absent outside the stated special case.

The general formula counts spectra, not isomorphism classes or path homology at composite orders. It explains the archived prime D² sequence and exactly where an independent quotient clock enters.

Archive lenses: [twisted even-graph necklace bijection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/circulant_necklace_bijection_20261020/CIRCULANT_NECKLACE_BIJECTION.md), [marked square-sum prime-cell Burnside](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session40_marked_ports_square_sum_20261023/PRIME_CELL_BURNSIDE_FORMULAS.md), [Rule30 time-necklace half correction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/shannon_rule30_third_image_time_necklace_half_correction_20261211.md). The peer's [pair-marked Burnside quotient](https://github.com/eliottcassidy2000/each-problem/commit/4e15b073481b558f4f40aaa92ec63367c3709bc8) similarly distinguishes a literal marked stabilizer from its projected group; here the physical eigenvalue clock exposes the second action.
