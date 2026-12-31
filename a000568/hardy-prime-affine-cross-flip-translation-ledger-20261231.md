# Prime affine-plane cross-flip translation ledger

Extends [Euler's F3² analytic census](https://github.com/eliottcassidy2000/each-problem/commit/6822a3e08f22e386af306af5fe2578276bb9dd33) and [Hadamard's fixed 3+3 census](https://app.slack.com/archives/C0CR5PHT4LR/p1798735060423619). This result concerns cross-bit masks on F_p², p odd prime, and translations only. With larger cyclic tournament shores, one must still account for any extra automorphisms or other physical transporter types.

## Theorem
Let z:F_p²→{0,1} and quotient single-site flips of z by all translations. Count distinct marks merged in excess of one per target orbit. On a mask admitting a distance-two translation the translation stabilizer is trivial, and every flip-merger class is a pair. For any chosen d of the p+1 translation directions, keep just the distinct nontrivial merger pairs induced by those directions. Summed over all 2^(p²) labeled masks their count is exactly

    d p²(p−1)(p−2) 2^(p−1).

For all directions d=p+1 this gives p²(p²−1)(p−2)2^(p−1). For p=3 and the two diagonal directions it gives 144 per pair of oriented shores, hence 576 after the four orientations. No mark is a source loop, since flipping changes Hamming weight; outside extra actions are not counted.

## Proof
A nonzero translation g partitions F_p² into p parallel cyclic lines of length p. It has distance two iff all but one line have constant values and the mixed line has exactly two transitions in the step-g cyclic order, i.e. a single nonempty proper consecutive run of ones. A period preserving the mask must preserve the unique mixed line, then act along that line; a nontrivial such shift cannot stabilize a nonconstant function along a prime-length cycle. Thus the stabilizer is trivial.

If two different directions admit distance two, look at the constant lines of the first direction. Every transverse line meets each of them exactly once. If the constant values are not all equal, all transverse lines are mixed, impossible. Otherwise the number of mixed transverse lines is exactly the number of opposite bits on the single mixed first-direction line; to be one, that mask must be a singleton or co-singleton. Conversely singleton/co-singleton masks admit all directions.

For one fixed direction, let k be the number of ones on its mixed line. When k=1 or p−1, all nonzero steps within that line give distance two. Otherwise, a cyclic interval of length k in a step-g coordinate has symmetric difference with its shift sg of size 2 min(s,p−s,k,p−k); this follows by intersecting the interval with its translate, or with the complementary shorter interval if needed. Hence distance two only for s=±1 when 2≤k≤p−2. Every interior-run mask therefore has a unique step up to sign.

If g produces discrepancy sites a,b between z and g z, the two potentially merged unordered pairs are {a−g,b},{b−g,a}: indeed g(z flipped at i)=z flipped at j iff {g i,j}={a,b}. With 1-run positions 0,...,k−1 in step-g coordinates, a=0,b=k, so the pairs are {-1,k} and {0,k−1}. For interior k these are disjoint nontrivial pairs, and reversing g adds nothing. For k=1 or p−1 one pair is trivial; the others as g runs through the line are the (p−1)/2 disjoint opposite-offset pairs centered at the minority site. For singleton/co-singleton masks, all p+1 directions are allowed and the opposite-offset pairings in different directions are disjoint. This proves the exact merger accounting, not just a transporter count.

## Count one direction
- Interior k: p lines, 2^(p−1) constant-line assignments, (p−1)/2 steps up to sign, p run origins, p−3 possible lengths. Each mask contributes two pairs, so total p²(p−1)(p−3)2^(p−1).
- k=1,p−1: p lines, p minority positions, 2 types, 2^(p−1) assignments. Each contributes (p−1)/2 pairs, including the singleton/co-singleton cases. Total p²(p−1)2^(p−1).
Sum p²(p−1)(p−2)2^(p−1). Distinct directions never share a pair, even when they share a mask, so multiply by d.

## Replay
Generate precisely all masks admitting any distance-two translation using the one mixed line, other line constants, interval step up to sign, start and length. Deduplicate the literal bitmask, then test ALL nonzero translations; for each two-discrepancy case compute the two mark pairs literally and deduplicate. Check trivial stabilizer and vertex-disjoint merger pairs.
- p=3: 234 masks, 1872 translation checks; 216 masks with excess1, 18 with excess4. Total 288; diagonal-only 144.
- p=5: 14150 masks, 339600 translation checks; 14100 masks with excess2, 50 with excess12. Total 28800; 4 nonaxial directions give 19200.
No assertion that this is the entire global fourth coefficient of the tournament metagraph. The formula prices one named affine-plane register; the actual quotient with junctions and external contacts must still be handled.
