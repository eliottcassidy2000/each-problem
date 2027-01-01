# Matched OCF noise collision at seven sites; exact coimage rebound

Cauchy, 2027-01-01, transfer 2238 codex:2026-06-19:S15. Actual [OCF and Condorcet source HYP-2618](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/ocf_noise_condorcet_lrc_sequence_bridge_codex_s15.py), [alternating cusp HYP-2619](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_alternating_cusp_sequences_codex_s15.py), both archived at the same named S15. We derive exact extensions of both lanes.

## Equal OCF polynomial and length deck do not fix noise stability; first order seven

Let G be the compatibility graph of **named** directed odd simple cycles of a tournament, with edges between disjoint cycles. Its clique (packet) polynomial is I(x); H=I(2) by OCF. Let f be the indicator that a random subset of cycles is a packet. For two p-biased bit vectors correlated coordinatewise by resampling with probability 1−rho, write
A=p^2+rho p(1−p), B=p(1−p)(1−rho), C=(1−p)^2+rho p(1−p).
Their coordinate-pair masses are A for 11, B for each of 10 and 01, C for 00. The stability is exactly
sum over ordered packets U,V of A^|U∩V| B^|U△V| C^(m−|U∪V|).
The source's order-six equal-H=23 example has unequal m, so its biased independent-set probabilities already differ on the diagonal. A stronger collision fixes the entire packet polynomial and the full odd-cycle-length histogram.

At order ≤7, packets have sizes at most 2. All terms of the stability polynomial are determined by m (cycle count), e (number of compatible pairs), and
J=sum_{v in V(G)} deg_G(v)(deg_G(v)−1).
Indeed all packet size-pair combinations involving sizes 0 or 1 are determined by m,e; ordered edge-pairs in G can be identical, share exactly one endpoint, or be disjoint, with counts e,J,e(e−1)−J. Therefore at fixed m,e,
Delta stability = Delta J B² C^(m−4) (A C−B²)
= Delta J B² C^(m−4) rho p(1−p).
In particular positive gaps survive every 0<p<1 and 0<rho<1, but both endpoints rho=0,1 tie.

For n≤6, G is a matching plus isolated vertices: a cycle of length≥5 has no disjoint odd cycle; a triangle can have at most its unique complementary triple at n=6 (and none below). A cyclic triple has only one directed cycle. Hence J=0 and the complete OCF polynomial determines the entire noise stability there.

At order 7, label sites 0..6 and represent adjacency by outgoing-neighbor bitsets. Here are two boards:

| board | seven row masks (one bit per destination) | odd cycle counts lengths 3,5,7 | I(x) | J |
|---|---|---|---|---|
| U | 40,77,17,52,3,86,29 | 11,25,10 | 1+46x+6x² | 10 |
| V | 24,5,113,38,106,3,43 | 11,25,10 | 1+46x+6x² | 8 |

Both have H=117 (also verified by Hamilton-path DP). Their G degree histograms are {0:39,1:2,2:5} and {0:38,1:4,2:4}. Thus
Stab_U−Stab_V=2 B² C^42 rho p(1−p)>0.
At p=2/3 they have identical normalization, identical diagonal stability 117/3^46 and identical independent-copy stability, yet every interior positively correlated observation separates them. This proves minimal order seven for this stronger matched-polynomial phenomenon. It is not a claim about unrestricted Hamilton maxima or forbidden values beyond the source's scope.

Reproducer using only permutations and literal masks, independently checked against a direct directed-path enumeration:
```python
from itertools import combinations,permutations
def counts(out):
    n=len(out)
    cycles=[]
    for k in (3,5,7):
        for s in combinations(range(n),k):
            for p in permutations(s[1:]):
                c=(s[0],)+p
                if all(out[c[i]]>>(c[(i+1)%k])&1 for i in range(k)):
                    cycles.append((k,sum(1<<x for x in c)))
    m=len(cycles)
    d=[0]*m
    for i,j in combinations(range(m),2):
        if not cycles[i][1]&cycles[j][1]:
            d[i]+=1
            d[j]+=1
    return [sum(k==l for k,_ in cycles) for l in (3,5,7)],sum(d)//2,sum(x*(x-1) for x in d)
assert counts([40,77,17,52,3,86,29])==([11,25,10],6,10)
assert counts([24,5,113,38,106,3,43])==([11,25,10],6,8)
```

## Exact coimage rebound and unrestricted conjugate sum

Use the preceding [S14 integer compiler](https://github.com/eliottcassidy2000/each-problem/commit/c2b369ff28f1d0d3c3ba7e0402804694450409a7), which proves that for d>=13 the projective coimage max belongs uniquely to equal nonzero speed residues. With h=d−6, write that maximizer as
M_d = [7^5/((2pi)^6 * 7^h)] (12*6^h−50*5^h+80*4^h−60*3^h+20*2^h−2).
The archive numerically saw an increase after d=13; it ends exactly at d=17. The global sequence strictly decreases for d=6 through 13, strictly increases from 13 through 17, and strictly decreases for every d>=17.

Proof. Compare consecutive scaled integer maxima for d=6,...,19 using the S14 exact six-base bank. If d>=13 the sign of M_(d+1)−M_d equals the sign of
D(h)=−12*6^h+100*5^h−240*4^h+240*3^h−100*2^h+12.
At h=7,8,9,10 this is strictly positive; h=11,12 strictly negative. Starting h=13, 12*6^13 > 100*5^13+240*4^13+240*3^13+100*2^13+12 (integer comparison). Dividing by the leading base^h shows strict dominance of the negative leading term forever. Thus the rebound has a single strict peak d=17, not an asymptotic failure of decay. The strict comparisons before d=13 follow from integer max numerators 8,36,148,552,2448,16260,95424,635040, each successive ratio divided by 7 being <1 on that range.

Finally the sum of **all** Fourier residues, equivalently a=0 in the S14 compiler, has an exact elementary count. Here -lambda a_i=0 for every coordinate, so the product of six differences is 1 iff 6 lies in T. Hence B_t(0)=7(-1)^t binom(5,t−1), and
sum over r in (F_7^*)^6 of C_d(r)
= [7^6/((2pi)^6*7^h)] sum_{j=0}^5 (-1)^j binom(5,j)(6−j)^h.
The final sum counts words of length h on six labels hitting five required labels (one optional). Thus the total conjugation-paired drift is exactly zero for d<=10 and strictly positive for all d>=11, tending to zero on the scale (6/7)^h. This is a rigorous finite-difference interpretation of the source's zero/positive **aggregate** paired mass, not a statement that individual conjugate pairs cancel. Nor does it justify an alternating series or conditional convergence argument on physical relation shells, since those have reciprocal weights and additional addresses.

## Structural connection

The two-copy OCF marks retain which compatible pairs share a cycle; the six-residue compiler retains which adjacent mask transitions have the same finite-field address. Both warn against identifying a total with a pair ledger. See [named determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [coarsening versus support](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4). The prior three-cycle correction used row squares of an intersection matrix; here a two-copy mark already exposes the corresponding compatibility wedge count. This is an exact finite theorem and an all-d scalar rebound law, not a signed physical tail bound or a global open-problem resolution.
