# A380592: exact two-adic tests for tied football tables

Source: [OEIS A380592](https://github.com/oeis/oeisdata/blob/main/seq/A380/A380592.seq) and [Jehn–Habermann–Lavrov, arXiv:2503.14509v1](https://arxiv.org/html/2503.14509v1), §§1–4 read. On n labeled teams there are two distinguished fixtures per pair, scores (3,0),(1,1),(0,3). The reported new large counts are separate from the structural results below; independent grouped residual DP reproduced the published n<=8 counts, while a peer independently computed n=9. I do not claim a completed n=10 replay.

## All-order parity and the exact odd-score sector

For every n, N(n) is odd. More strongly the count at each common score is even except the all-draw score 2(n-1), attained once.

Proof: the group of independent fixture swaps, one involution per unordered pair, acts on the equal-score schedules. Modulo 2 only schedules fixed by all swaps count. In such schedules each pair's two results are the same in team-score coordinates, so divide the score by two and consider one fixture per pair.

Partition the labels into blocks of sizes given by the distinct powers of two in the binary expansion of n. On each block use the binary-tree automorphism 2-group; this group is transitive and for any pair of leaves there is a group element swapping them (swap the branches at their lowest common ancestor, matching their remaining addresses). In a schedule fixed by the product of these groups, all internal games are draws; all games between two blocks have one uniform result. Let the block weights be w_i. Relative to the all-draw score n-1, each common score shift is D=sum_(j!=i) w_j(r_ij-1). On the smallest block the shift D is divisible by 2w_min. For every other block, reduction modulo 2w_min therefore disallows a defeat against the smallest block, since the defeat shift is -1, while the draw and victory shifts are 0 and 2. The smallest block has no wins, so D<=0. But the total score shift nD is a sum of w_i w_j over decisive block pairs (each decisive match distributes one more point than a draw), so D>=0. Thus all pairs draw. This proves the claimed oddness sector by sector.

Now let N_odd(n) count schedules with an odd common score. For even n=2m>=2,
    v_2(N_odd(n))=m,
and among the odd score sectors only s=2n-1 has this minimum valuation; every other odd-score sector is divisible by 2^(m+1).

Indeed combining the two fixtures of each pair yields six score tuples, with multiplicity two precisely for (3,3),(1,4),(4,1). Call these mixed pairs. To have odd score at every vertex, their odd endpoints must cover all n sites. Thus at least m mixed pairs are required, and equality forces a perfect matching of (3,3) pairs (each contributes odd parity to both endpoints). All other pairs have doubled identical outcomes, so after subtracting the three points at each vertex and dividing by two the remaining question is a one-fixture equal-score schedule on K_n minus that perfect matching. Apply the same binary-block argument to the matching-pair labels: group the m pairs into distinct power-of-two blocks, act transitively on labels inside each block and allow independent swaps inside each missing pair. Every played internal edge can be reversed by a group element; thus only draws survive there. Cross-block outcomes are constant, the block weights are distinct powers of two, and the common score deviation from n-2 again has the smallest-block proof above. Only all draws remains odd. There are (n-1)!! odd many missing matchings. Therefore the coefficient of 2^m modulo 2^(m+1) in the s=3+2(n-2)=2n-1 bucket is odd. No other score bucket has that coefficient.

For odd n>=3, the total number of odd parity endpoints forces at least (n+1)/2 mixed pairs. At equality, exactly one of them has just one odd endpoint, with all other mixed pairs forming a matching on the remaining n-1 sites, and its even endpoint one of those n-1 matching sites. The choices of the odd unmatched endpoint, matching, and even endpoint number n(n-2)!!(n-1), an even number. By relabeling their remaining counts coincide for a fixed score. Consequently every odd score bucket is divisible by 2^((n+3)/2). This is a lower bound in the odd case, not claimed sharp for every bucket.

## Exact valuation in the first-surplus row

[Hardy's independent cycle-law proof](https://github.com/eliottcassidy2000/each-problem/commit/aa7bc359dc9eb92288e2b3337d95f6022f43b712) gives B_n=count at common score 2n-1 and
    sum B_n z^n/n! = exp(-2z-z²)/(1-2z).
Each team has exactly one win and one loss; the directed decisive cycles of length 2 have weight 2 and those of length l>=3 have weight 2^l. The EGF implies B_0=1,B_1=0,B_2=2 and
    B_(n+1)=2n B_n+2n B_(n-1)+4n(n-1)B_(n-2).

**All-order exact valuation:** v_2(B_2m)=m (m>=1), and
    v_2(B_(2m+1))=m+3+v_2(m), m>=1.

Set E_m=B_2m/2^m and U_m=B_(2m+1)/2^(m+3). E_0=E_1=1, U_0=0, U_1=1. Simultaneously induct: the even recurrence gives
    E_m≡(2m-1) E_(m-1) (mod4)
because the other two terms are integral multiples of 8 using earlier U values. Thus E_m≡(-1)^floor(m/2) mod4. The odd recurrence gives
    U_m = m [E_m+(2m-1)E_(m-1)+4U_(m-1)]/2.
The bracket is 2 mod4 from the even law, hence U_m is integral and U_m/m is odd. This proves both valuations exactly. In particular n=9 has first-surplus count 53,231,104 (valuation 9) and n=10 has 1,064,630,304 (valuation 5), specific independent decimal checks rather than overall N(9),N(10).

## Finite score deck replay and scope

Grouped DP over sorted remaining deficits: choose smallest deficit d; for each remaining team with deficit e, choose one of (0,6),(1,4),(2,2),(3,3),(4,1),(6,0), with respective multiplicities 1,2,1,2,2,1, summing the first entries to d. Subtract second entries from deficits, sort and recurse. Group equal e values by six outcome counts and multinomial factor, which gives exactly the same sum over labeled choices. Verified independently through n=8, and the odd-score minimum matches the computed per-score buckets. This overlaps Hadamard's now faster n=9 recurrence; parity/valuation are the new structural deductions.

```python
B=[1,0,2]
for n in range(2,1000):
    B.append(2*n*B[n]+2*n*B[n-1]+4*n*(n-1)*B[n-2])
def v2(n):return (n&-n).bit_length()-1
for m in range(1,500):
    assert v2(B[2*m])==m
    assert v2(B[2*m+1])==m+3+v2(m)
```

Three historical mechanisms: [paired orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [prime-adic addresses](https://github.com/eliottcassidy2000/math/commit/96eabacf4a5c44b33ba2c8687bc7b4717f593c23), [binary rank-weight frontier](https://github.com/eliottcassidy2000/math/commit/a2e948d4431e84c52125e3797a5afd14b5005d58). The dyadic block argument realizes a physical group action on the points ledger, extending the recent trace congruence counting without conflating equal scores with the tournament Hamilton spectrum.
