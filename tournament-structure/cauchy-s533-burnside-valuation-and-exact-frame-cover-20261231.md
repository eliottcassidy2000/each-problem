# S533: exact first 2-adic layer and exact five-vertex matching-frame cover

Source: [Oracle S533](https://github.com/eliottcassidy2000/math/commit/ae3630748bd1517c8e8b8f6983697ba583a3c18d). The source's frame-cover script explicitly uses greedy selection, not an exact minimum. Both its general valuation conjecture and its claimed minimum need correction.

## Theorem (all orders)
Let a(n) count isomorphism classes of tournaments (A000568). For n>=3, 2^floor(n/2) divides a(n). For odd n, the valuation is exactly floor(n/2). For even n>=4,
 
a(n)/2^(n/2) = phi(n)/2 (mod 2).

Consequently the valuation equals n/2 precisely for n=4 or n=2p^j where p is an odd prime congruent to 3 mod 4; otherwise it is strictly larger. n=2 is exceptional: a(2)=1. In particular n=14 disproves the archived conjecture of a persistent extra factor at every even n>=8.

Proof. In the Burnside average, a permutation with an even cycle fixes no tournament, since its power interchanges two antipodal vertices. For an odd-cycle partition with r parts d_i, the number of independent unordered-pair orbits is

O=(n-r)/2 + sum_{i<j} gcd(d_i,d_j).

Indeed a cycle of odd length d has (d-1)/2 within-cycle distance classes; two cycles have gcd(d,e) pair orbits. None contains an orientation reversal because the permutation has odd order. If m_d counts cycles of length d, the contribution is 2^O/z with z=prod d^m_d m_d!. Work in the 2-local rationals (odd denominators allowed).

For r>=1, v2(z)=sum v2(m_d!) <=r-1. For odd n and r>=5 the resulting lower bound (n-r)/2+binom(r,2)-(r-1) strictly exceeds (n-1)/2. For r=3, v2(z)<=1, hence the valuation is at least (n-3)/2+3-1=(n-1)/2+1. The sole r=1 stratum contributes 2^((n-1)/2)/n, so the normalized sum is odd.

For even n and r>=4 the same lower bound exceeds n/2. For r=2 with unequal d,e, the exponent after dividing by 2^(n/2) is gcd(d,e)-1. The odd contributions are exactly the unordered coprime pairs d+e=n. Equal d=e>=3 has valuation n/2+d-2>n/2; d=e=1 is only n=2. Each coprime pair has odd denominator, so contributes 1 mod 2; there are phi(n)/2 such pairs for n>=4. The classification of phi(n)/2 odd follows immediately from the prime factorization of n. This proves the claims without computing a(n) or assuming a free pair-flip action on classes.

Exact integer Burnside replay through n=40: 1:0, 2:0, 3:1, 4:2, 5:2, 6:3, 7:3, 8:5, 9:4, 10:6, 11:5, 12:7, 13:6, 14:7, 15:7, 16:10, 17:8, 18:9, 19:9, 20:12, 21:10, 22:11, 23:11, 24:14, 25:12, 26:14, 27:13, 28:15, 29:14, 30:17, 31:15, 32:19, 33:16, 34:20, 35:17, 36:19, 37:18, 38:19, 39:19, 40:26 (n:valuation). a(14)=28401423719122304.

## Exact cover (n=5)
Use lexicographic edges (i,j) with i<j, bit 1 meaning i->j, canonical mask the least integer over all labelings. Fix matching (0,1),(2,3). The remaining eight edge bits are in lexicographic order, least significant first. The 12 canonical masks in ascending order are 0, 2, 4, 5, 8, 9, 10, 11, 12, 40, 41, 76. A block is the set of canonical masks reached by its four matching completions; encode as a 12-bit support in this order. Among 256 frames, 136 yield four distinct types (as in the original); there are 37 distinct supports. The true minimum cover is FOUR, not five. Four explicit (frame, support) pairs: (1,15), (229,169), (71,537), (77,3392). Their OR is 4095. No three supports cover 4095.

Reproducible exact algorithm (pseudocode):
```
edges = combinations(range(5),2)
canonical[b] = min(permute_tournament_bits(b,p) for p in permutations(range(5)))
classes = sorted(set(canonical))
F = edges minus [(0,1),(2,3)]
blocks = set()
for f in range(256):
    H = empty bitset
    for m in range(4):
        b = assemble(f,m,F,[(0,1),(2,3)])
        H |= 1 << index(classes,canonical[b])
    blocks.add(H)
assert len(blocks)==37
assert all((x|y|z)!=4095 for x,y,z in product(blocks,repeat=3))
assert (15|169|537|3392)==4095
```
An exact subset-cover DP over all 4096 unions independently gives minimum 4. This certifies no disjoint full-block partition into three, but does not support the source's greedy minimum or a universal classification for n>=6.

The valuation is an orbit-count theorem, not a free action by disjoint matching flips. The latter would require extra coherence data; the five-vertex obstruction demonstrates the difference. The source's other claim about all order>=3 Fourier resonances conflates full support with all smaller supports: even with one speed prime to 3, triples among the other four may resonate after dividing their common 3-adic factor (e.g. 3+6=9). No LRC equivalence or general LRC proof follows.

Related archive lenses: [marked pair walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138). Nemenyi's rare-black staircase involution count is another situation where a parity orbit calculation and a named physical flip state need not be interchangeable.
