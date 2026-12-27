# Binary cyclic size words with equal curl precision and equal distance histograms

This extends the [hidden score simplex](https://github.com/eliottcassidy2000/each-problem/commit/885fbe2a8431082edc673da2affff983b6dbd4f9). The question is whether the precision spectrum remembers the cyclic strong-component size word. The following example retains more than the spectrum: even the unlabelled distance histogram at each fixed cyclic separation ties.

Let U=112122112212 and V=112122121122. Substitute any two distinct positive sizes x,y for 1,2. The resulting weighted cycle Laplacians, with conductance the reciprocal of size, are cospectral. Both words contain six of each symbol and are not dihedrally equivalent. For an actual tournament take x=6,y=3 (or any distinct integers at least 3), and use a strong tournament on each block, with forward arcs between blocks in sequence. The two precision normalization factors k/(4n²) agree: for 6 and 3, k=12 and n=54. The size words remain non-dihedral.

## Exact certificate

For a weighted cycle on k vertices write L = B diag(w) Bᵀ for its cyclic incidence. Cauchy–Binet and the principal-minor expansion of det(I+tL) give

    [t^j] det(I+tL) = sum_{F subset of edges, |F|=j, F proper}
                        product_{e in F} w_e × product_{components Q of F} |Q|.

Indeed, for a forest a nonzero incidence minor selects all vertices except one per component, and its determinant is ±1 by leaf elimination. A full cycle has dependent columns. Thus it suffices to compare the integer tally for each j and each number of selected 2-edges, without specializing the two conductances. The code below replays both that certificate and the equal histogram of 2-counts among cyclic intervals of each length. Since a forward arc of h blocks with j symbols 2 has total size (h−j)x+jy, the score-simplex squared distances 4n s(n−s) tie in histogram even conditioned on h. This is not a claim that their named matrices agree up to relabeling. In fact the shortest nonzero distance among the gaps is the distance corresponding to min(x,y); more generally one can recover adjacency by effective resistance on the full named matrix: distances divided by 4n² are the resistance metric of L, and double centering gives L⁺, hence L. Accordingly, a permutation isometry would give dihedral equivalence of the underlying positively weighted cycle.

```python
from collections import Counter

U, V = "112122112212", "112122121122"

def orbit(w):
    return {u[i:]+u[:i] for u in (w,w[::-1]) for i in range(len(w))}

def forest(w):
    k = len(w)
    out = Counter()
    for mask in range((1<<k)-1):
        s = next(i for i in range(k) if not (mask>>i)&1)
        length = prod = 1
        twos = 0
        for step in range(1,k+1):
            i = (s+step)%k
            if (mask>>i)&1:
                length += 1
                twos += w[i]=="2"
            else:
                prod *= length
                length = 1
        out[mask.bit_count(),twos] += prod
    return out

def intervals(w,h):
    return Counter((w+w)[i:i+h].count("2") for i in range(len(w)))

assert V not in orbit(U)
assert forest(U) == forest(V)
assert all(intervals(U,h)==intervals(V,h) for h in range(1,13))
```

For conductances 1 and 2 the common coefficients in ascending powers of t are
`1,36,562,4992,27833,101388,243556,380496,372032,211776,61488,6912`.
Exact enumeration of binary bracelets (including constants) at k=4 through 11 gives counts 6,8,13,18,30,46,78,126 and no collision at those conductances. Thus 12 is the first *universal two-symbol collision* for simple cycles; this does not exclude special ratios, nor the separate six-label three-size arithmetic-progression family.

## The pair repeats

For resistance a and eigenvalue parameter λ, the eigenvalue recurrence in state (u_i,j_(i−1)), with outgoing flux j_i=(u_(i+1)−u_i)/a, is
`M_a=[[1−aλ,a],[−λ,1]]`, of determinant 1. If T is the product around the ring, det(λI−L) = (−1)^k (product w)(tr T−2). To see the determinant relation, write the two linear state equations at every site with periodic end conditions. Eliminating successive states gives det(I−T)=2−tr T. Eliminating the flux variables instead gives the scalar eigenvalue equation at each site, with product a as the determinant scale; matching leading coefficients gives the stated sign. Thus the two founders have equal trace polynomials. Repeating each word r times replaces T by T^r; tr T^r is a polynomial in tr T because det T=1. The conductance products still match. Any rotation or reflection taking the repeated U to the repeated V would already take U to V modulo 12, so this gives a collision for every multiple of 12. The interval histograms also persist: whole periods contribute a fixed number of 2s and the residual window just repeats the original histogram.

The transfer registers differ: the archived [named curl](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/session36_information_curl_contexts_20261023/lattice/METRIC_CURL_RECOVERY.md) retains the cyclic rotation data; the [score lattice discriminant](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/platonic-slab-zonotope-score-discriminant-clock.md) is a different, coarser size/parity register; [labelled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) suggests comparing marks, which do split: the named six-gap pattern 121121 occurs in U but not in either orientation of V. No rigidity or nonrigidity claim here about the grounded-path spectrum.
