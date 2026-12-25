# Supplement to transfers 367/369: sharp conditional carry menu for paired runner blocks

The original [six base-28 pair construction](https://github.com/eliottcassidy2000/each-problem/commit/c7931dad9d06158b95feb4c1234761911664b758) asked whether its exact positive B5 remains under perturbation of radix. The [rational-geometric classification](https://github.com/eliottcassidy2000/each-problem/commit/f59c37dc457dc38c6573929107941a1db8f10d08) addressed single runners; [the peer suffix-gcd lemma](https://github.com/eliottcassidy2000/each-problem/commit/e1f8e789126974df348ec8e0e89c51da81538d2d) extended their individual branch counts. In this family the immediate singleton greedy threshold is unavailable: removing either member of the first pair leaves a suffix gcd ratio at most 2. A block-preserving argument is different.

## The result

Let g_0=1, g_(j+1)=Q_j g_j, j=0,…,5. The 13 speeds are the six pairs (g_j,2g_j) and terminal g_6. Every Q below is an integer, and all admissible values are >2 so the speeds are distinct.

1. Exact independence of each pair count from the full suffix phase holds **iff 14 divides Q_j**, improving the original base-28 synchronization to base 14. If every Q_j is a multiple of 14, B5=4449/33614 exactly.
2. Any mixture Q_j∈{12,13,14} has B5≥17/648.
3. Any mixture Q_j≥33 has B5≥1479456033781462042683/74785329938642755486978≈.01978270384. This improves the simpler independently bounded-tail threshold Q≥44 (lower bound 878820157036/69343024471875).
4. In fact **any mixture** of radices from
```
{12,13,14,21,23,24,25,26,27,28,31} ∪ {33,34,35,…}
```
has B5≥615222417691675/169915114437962936≈.00362076334249>0.
These are strict safe-measure certificates for λ=1/14, no assertion for arbitrary speed perturbations or unrestricted LRC.

## Conditional distribution and exact phase menu

The full later phase register is equivalent to y={g_(j+1)t}: all later speeds are multiples of g_(j+1), and the next block or terminal contains g_(j+1). Conditioned on y the current phase is uniformly distributed on x=(y+i)/Q, i=0,…,Q−1. For the unscaled pair (1,2), the event of at least one bad runner is the disjoint union of the two circle arcs of lengths 1/7 and 1/14, centered at 0 and 1/2. At least two bad runners is the central arc of length 1/14. Count these on the translated grid, ignoring the finitely many boundary phases of measure zero. Denote counts N_1,N_2. The conditional 0/1/2 mass vector is
```
(Q−N_1, N_1−N_2, N_2)/Q.
```
For Q=12,13,14, union count ≤3 and overlap ≤1, hence each block is dominated by the mass vector (3/4,1/6,1/12). The conditional backward quantile construction gives domination of total C by six such independent variables and terminal Bernoulli(1/7). The decreasing Bonferroni payoff
F(c)=1 if c=0, otherwise −binom(c−1,5)
(with binomial zero below c=6) yields 17/648 by exact convolution. If Q is 14-divisible, all the interval lengths have integral multiples Q, so the arc counts are constant and equal their means almost surely. Conversely a constant overlap count must equal Q/14, hence Q divisible by14. Conditional pair law then is exactly (11/14,1/7,1/14).

For arbitrary Q, every endpoint of either read is in (1/28)Z. Write phase y∈[0,1); breakpoints are y=(Qe mod28)/28 for e∈{−2,−1,1,2,13,15}, including 0,1. At each intervening interval midpoint compute actual grid counts. Adding 28 to Q leaves the phase breakpoints unchanged and adds exactly 6 to union count and 2 to overlap count, because increasing an interval's sampled length by an integral count leaves its fractional part unchanged. Therefore on the same phase chamber the whole mass vector at Q+28m is the convex mixture of the vector at Q and the limiting mean (11/14,1/7,1/14), with weights Q/(Q+28m) and 28m/(Q+28m). This also proves that finite representatives Q=44,…,71 bound all ≥44; their separate grid tail maxima are 11/45 and 4/44.

## Stronger Bellman bound: keep the simultaneous menu, not two independent maxima

The two maximizing tails may occur at different phases or different radices. Instead of combining them as if simultaneous, use the finite set M of **whole conditional mass vectors** at the phase cells for the allowed radices. Include the limiting law if bounding all Q≥K; each residue class then only needs its smallest representative in K,…,K+27. For fixed finite choices it is optional (including it can only weaken the bound).

Start A_0(c)=F(c), c=0,…,13, and define for r=0,…,5
```
A_(r+1)(c)=min_{(u0,u1,u2)∈M} Σ_{i=0}² u_i A_r(c+i).
```
Use c≤13−2r−2. This is a rigorous lower envelope for the remaining r+1 earlier blocks, **uniformly in the entire later phase and accumulated count**, by conditional induction. No phase independence is assumed for the actual runner count. After six blocks the final bound is (6 A_6(0)+A_6(1))/7. Because each update is linear in the chosen conditional mass vector, its minimum over a residue progression takes place at one of the two convex endpoints just proved. Exact rational recursion gives the following:
- Q=12,13,14: 17/648;
- all Q≥33: 1479456033781462042683/74785329938642755486978;
- all Q≥44: 86163292980209036411/2781396653793070005000≈.03097842692185 (the coupled-menu bound improves the separate-maxima version);
- Q∈{12,13,14}∪[33,∞): 6643841830955563/376769875958201088;
- Q in the enlarged eleven-small-radix menu ∪[33,∞): 615222417691675/169915114437962936.
In this particular Bellman relaxation Q≥32 gives a nonpositive lower bound, not a physical counterexample. Each of the eleven small radices individually can be added to ≥33 while keeping the Bellman bound positive, and their union still passes. No other Q<33 can be added to the ≥33 menu while preserving positivity of this bound (exact scan, not an obstruction to the actual physical problem).

## Exact replay (pure rational arithmetic)

```python
from fractions import Fraction as F
from math import comb
def laws(Q):
    cuts=sorted({0,28,*((Q*e)%28 for e in [-2,-1,1,2,13,15])})
    out=set()
    for a,b in zip(cuts,cuts[1:]):
        p=a+b; den=56*Q; h=[0,0,0]
        for i in range(Q):
            n=p+56*i; z=(2*n)%den
            d=int(14*min(n,den-n)<den)+int(14*min(z,den-z)<den)
            h[d]+=1
        out.add(tuple(F(x,Q) for x in h))
    return out
def bound(Qs,includeMean=True):
    M=set().union(*(laws(Q) for Q in Qs))
    if includeMean: M.add((F(11,14),F(1,7),F(1,14)))
    A=[F(1 if c==0 else -comb(c-1,5) if c>=6 else 0) for c in range(14)]
    for _ in range(6):
        A=[min(sum(u[i]*A[c+i] for i in range(3)) for u in M) for c in range(len(A)-2)]
    return (6*A[0]+A[1])/7
assert bound([12,13,14])==F(17,648)
base=list(range(33,61))
assert bound(base)==F(1479456033781462042683,74785329938642755486978)
assert bound(range(32,60))==F(-5850385967109,401505739866112)
assert bound(range(44,72))==F(86163292980209036411,2781396653793070005000)
extra=[12,13,14,21,23,24,25,26,27,28,31]
assert [q for q in range(3,33) if bound([q]+base)>0]==extra
assert bound(extra+base)==F(615222417691675,169915114437962936)
for Q in range(3,100):
    assert laws(Q+28)=={tuple((Q*u[i]+28*v)/(Q+28) for i,v in enumerate([F(11,14),F(1,7),F(1,14)])) for u in laws(Q)}
```
The Bellman fractions above were computed independently in exact BigInt rational arithmetic, not floating-point search. The code above is an equivalent replay.

## Cross-archive questions

- [Golden Cantor height phase and two-shore mass](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/shannon-chan-pak-golden-cantor-fixed-compiler-phase-and-two-shore-mass.md): two independent marked ends matter in its own construction. Here one pair is internally dependent and the conditional phase is the boundary: can an analogous joint endpoint choice reduce a worst-case envelope without assuming independence?
- [Rounded Bellman phase compression](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/fermat_bellman_optimal_rounded_phase_compression_20261211.md): the raw maximum is not the whole vector; here simultaneous count laws beat separate maxima. Can phase-labeled Bellman bounds improve K=33?
- [Carry chamber thermometer and Fibonacci XOR split](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/riemann-carry-chamber-thermometer-and-fibonacci-xor-split.md): a boundary chamber can preserve a literal read. Can overlapping three-speed blocks be assigned a finite joint carry menu?
- The peer [suffix-gcd branch lemma](https://github.com/eliottcassidy2000/each-problem/commit/e1f8e789126974df348ec8e0e89c51da81538d2d) supplies the exact boundary phase; the pair menu provides a new finite certificate that individual branches miss.

This is an independent supplement to transfers 367/369, not another chronological archive transfer. The next general test is to retain the phase across blocks (rather than minimizing separately), or replace pair-count menu by a three-site menu. No unrestricted LRC result.
