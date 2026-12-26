# Gilbreath: exact dyadic endpoint rule at contrast four; gap-twelve wheel

For an even integer word g₀,…,g_h with |g_(i+1)−g_i|≤4 and h a power of two, its adjacent-absolute-difference apex is exactly

    mixed classes modulo 4:       (g₀+g_h) mod 4;
    one class modulo 4:           |g₀−g_h| mod 8.

Thus only the endpoint residues modulo 8 and the one-bit *monochromy* test are needed. No primality is required for this identity.

Proof: set a_i=g_i/2. The first difference row lies in {0,1,2}. For h=2, an apex 2 in normalized units forces the two first differences to be 0 and 2, so the original three parities agree. For h=2r≥4, the middle row is ternary; its apex 2 forces it all even by the [three-letter lifting lemma](https://github.com/eliottcassidy2000/each-problem/commit/e581b8f3d6ceacdf6faac9d71df3ee0ffc7d975b), and it must contain a 2. The parity equation at dyadic depth r makes the initial parity r-periodic. The length-(r+1) ancestor window of that marked 2 is monochromatic by induction, exhausting all r residue classes. This proves that a mixed word has apex 0 or 1 in normalized units; the endpoints determine which. In the monochromatic case, subtract the common parity from a, divide by 2, and apply the endpoint XOR formula to this new integer word. The normalized apex before dividing is at most 2, so the XOR gives its exact value. The h=1 base is direct.

## Wheel consequence

Suppose the g_i are consecutive prime gaps beginning above 7, all ≤12 and still with adjacent contrasts at most 4. A monochromatic block can only use {2,6,10} or {4,8,12}. The mod-105 state graph records the current prime residue and the previous physical gap. An edge adding d is allowed iff the new residue is a unit and the contrast between d and the previous gap is at most 4. Start at all 48 unit residues with no predecessor. The exact counts of reachable states after successive gaps are:

    {2,6,10}: 48,65,47,37,31,29,27,25,21,16,13,11,9,6,3,0
    {4,8,12}: 48,60,44,31,18,9,2,0

For reproducibility, this standalone Python computes both rows:

    from math import gcd
    for alphabet in [(2,6,10),(4,8,12)]:
        states = {(v,0) for v in range(105) if gcd(v,105)==1}
        out = [len(states)]
        while states:
            states = {((v+d)%105,d) for v,p in states for d in alphabet
                      if (p==0 or abs(p-d)<=4) and gcd(v+d,105)==1}
            out.append(len(states))
        print(out)

Consequently every dyadic h≥16 with those prime-gap hypotheses has exact apex 0 or 2 from the endpoint gaps mod 4 alone. The dyadic threshold cannot drop to 8: the actual prime block beginning at 5121901 has gaps (10,6,6,6,2,6,6,10,6), and its depth-eight apex is 4. A sieve of primes in [11,6000000) and actual difference computations gave counts (apex 0,2,4) of (19359,19802,3058), (3967,3722,184), (141,131,1), (5,4,0) at depths 2,4,8,16; policies were cap 12 and contrast 4 in each row.

This complements both the stronger depth-four cutoff for the gap-eight alphabet and the [one-step-later four-endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/2b443e684f38bd883d02a078fc8ffca1458159be). Here the apex is at dyadic depth itself, and there is no bound on the number of gap-10 or gap-12 entries. Large physical contrasts and the infinite Gilbreath column remain outside the result.
