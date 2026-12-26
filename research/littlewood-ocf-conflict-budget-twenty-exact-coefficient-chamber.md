# Exact low-conflict chamber of the odd-cycle formula (transfer 649)

Source: [Kind-Pasteur March 15 S116g5](https://github.com/eliottcassidy2000/math/commit/3b812716ca2c45345234b293482e1467c1e4a549). The archival first and second coefficients were sometimes silently restricted to triangles. Its own n=5 output contradicts the triangle-only mod-4 rule. Use the full named odd-cycle packing polynomial P_T(z)=sum a_j z^j, H=P_T(2). In particular H=1 mod 8 iff a1 is even and a1/2+a2 is even, not iff both coefficients are even; a_j are redundant radix coefficients, not independent bits.

## Theorem: the entire chamber D <= 20

Let A=a1 and D=binom(A,2)-a2, the number of unordered intersecting pairs of distinct named directed odd cycles (different orientations on the same support count separately). For *every* tournament with D<=20 its complete polynomial belongs to, and conversely every displayed product with that budget is realized by, the family

    (1+z)^r (1+2z)^s (1+4z)^u (1+5z)^v (1+6z)^w (1+6z+z^2)^x
    D = s+6u+10v+15w+14x <=20
    A = r+2s+4u+5v+6w+6x.

All exponents are nonnegative integers. These are all possible polynomials, not a claim of unique factorization into tournaments, and singleton SCCs can be added at no cost. The full H read is correspondingly 3^r 5^s 9^u 11^v 13^w 17^x. The first non-clique *strong component* in this chamber has precisely six odd cycles with one disjoint pair, at D=14. Its connected example is six sites with arc mask 83 in the lexicographic-pair convention below.

Proof: every cycle stays in one strong component; between distinct strong components there are no intersecting pairs. P multiplies and D adds. For a strongly connected tournament of order 3,4,5,6 the exhaustive literal census below suffices: at orders 3,4 unique profiles (1,0),(2,1); at 5, (4,6),(5,10),(6,15),(7,21); at 6 the only D<=20 profile is (6,14). The last case has a2=1 and all a_j=0 for j>=3 because six sites cannot fit three odd cycles. All these factors are constructed by the stored witnesses. 

No larger strong component can enter the chamber. A strong tournament contains a directed cycle of every length from 3 to its order: starting with a triangle, if an outside vertex has mixed arcs to a given cycle, insert it at a transition. Otherwise outside vertices are partitioned into all-in and all-out relative to that cycle. Strong connectivity forces an arc from the dominated class to the dominating class; append its two endpoints to a directed segment of k-1 consecutive old vertices, giving a (k+1)-cycle. If only one class is nonempty, the tournament is not strong. This gives a strong seven-site induced subtournament, which in turn contains a strong six-site subtournament. The latter has D>=14 and A>=6 by the census. The seven-cycle meets all six old cycles; moreover the seventh vertex lies on a directed triangle (if its out-neighbors never point to its in-neighbors, it cannot be in a strong tournament). This is one additional intersecting pair with the seven-cycle, disjoint from all previously counted *pairs*. Hence D>=14+6+1=21. Monotonicity of literal pairs rules out every larger strong component. Conversely form the ordinal sum of the displayed SCC witnesses; all factors have exactly their indicated budgets, and 3-cycles supply arbitrary r. QED.

## Sharp first-two-coefficient feasibility

For every integer D=0,...,20 the minimum A is

    D:  0 1 2 3 4  5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20
    A:  0 2 4 6 8 10 4 6 8 10 5  7  8 10  6  6  8 10 12 14 10

Every larger A is realizable simply by adjoining isolated triangle components. These thresholds come from the unbounded positive-cost knapsack on (A,D)=(2,1),(4,6),(5,10),(6,14),(6,15). In particular A=3 permits D=0 or 1 only, so both alpha2=0 and alpha2=1 are impossible, strengthening the local explanation of H=7. No claim that these are sufficient constraints for unrestricted D, or that all other H values occur. No new proof of Chan–Pak surjectivity.

## Replay (standalone Python)

Exact JS replay visited 33,864 labeled boards at n=3..6, 22,890 strong boards; compared complete OCF at z=2 with actual Hamilton-path subset dynamic programming on every strong board (zero discrepancies). Census below is reproducible without external libraries. Tuple (a1,D) stores count and smallest lexicographic arc mask; all repeated odd-cycle supports are retained.

```python
from collections import Counter
from itertools import combinations

expected = {
3:{(1,0):2},
4:{(2,1):24},
5:{(4,6):240,(5,10):120,(6,15):120,(7,21):64},
6:{(8,28):720,(7,21):1440,(9,36):1440,(11,55):1440,
(11,54):480,(9,35):1440,(6,14):720,(16,120):480,
(12,66):1440,(14,89):2160,(12,64):720,(13,77):1440,
(16,119):1440,(10,43):720,(12,65):2160,(14,90):1440,
(16,118):720,(19,170):1440,(14,87):240,(20,189):240}}
# also store the sum of the Hamilton path recurrence independently.
for n in range(3,7):
    full=(1<<n)-1
    E=list(combinations(range(n),2))
    result=Counter()
    for mask in range(1<<len(E)):
        out=[0]*n
        for k,(i,j) in enumerate(E):
            if (mask>>k)&1: out[i]|=1<<j
            else: out[j]|=1<<i
        seen=1
        for _ in range(n):
            for i in range(n):
                if seen>>i&1: seen|=out[i]
        if seen!=full: continue
        seen=1
        for _ in range(n):
            for i in range(n):
                if out[i]&seen: seen|=1<<i
        if seen!=full: continue
        cycles=[]
        for root in range(n):
            def visit(u,s,l):
                if l>=3 and l%2 and (out[u]>>root)&1:
                    cycles.append(s)
                for v in range(root+1,n):
                    if not (s>>v)&1 and (out[u]>>v)&1:
                        visit(v,s|1<<v,l+1)
            visit(root,1<<root,1)
        A=len(cycles)
        D=sum(bool(c&d) for c,d in combinations(cycles,2))
        result[A,D]+=1
        paths=[[0]*n for _ in range(1<<n)]
        for i in range(n): paths[1<<i][i]=1
        for s in range(1,1<<n):
            for u in range(n):
                if paths[s][u]:
                    for v in range(n):
                        if not (s>>v)&1 and (out[u]>>v)&1:
                            paths[s|1<<v][v]+=paths[s][u]
        assert sum(paths[full])==1+2*A+4*(A*(A-1)//2-D)
    assert dict(result)==expected[n],(n,result)
f=[0]+[10**9]*20
for d in range(1,21):
    f[d]=min(f[d-e]+a for a,e in [(2,1),(4,6),(5,10),(6,14),(6,15)] if e<=d)
assert f==[0,2,4,6,8,10,4,6,8,10,5,7,8,10,6,6,8,10,12,14,10]
```

## Three archive routes and peer interaction

- [Kuratowski counts of interacting cycles](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/07-reflections/the-alcuin-boat-tax-is-the-ideal-gas-and-kuratowski-counts-overlapping-odd-cycles-kps.md): the gas interaction now has an exact low-cost chamber rather than just ideal-gas factorization.
- [c5=10 score-stratified gap](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/agents/broadcast/MSG-1087-from-kind-pasteur-2026-06-13-kind-pasteur-2026-06-13-s5-th.md): keeping five-cycles explicitly is essential, unlike the source's triangle-only partial bits.
- [Bounded-deficit semilinear families](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/05-knowledge/results/tournament_bounded_deficit_marked_population_semilinear_families_20261210.md): an exact nonnegative additive-budget chamber with a finite kernel and a free triangle-padding ray, not a proof that unrelated observables have the same semilinearity.
- [All-length connected overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): the pair budget is the edge count of the named conflict graph; the next question is the exact first deficit where A,D no longer determine the full polynomial.
Supporting cross-repository searches for odd cycle packing yielded no matching records in abstract-structures, numerology, or translations; no speculative index link added.
