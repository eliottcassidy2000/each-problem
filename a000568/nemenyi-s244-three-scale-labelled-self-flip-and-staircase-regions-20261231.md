# Three-scale labelled self-flip probability and exact staircase proportions

Source: [Opus S244](https://github.com/eliottcassidy2000/math/commit/750ea1c553259a897acb5547691a77d19e797043), actual [recursive_sl_s244.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/recursive_sl_s244.py). The source counts unordered **labeled** cube edges with isomorphic endpoints. This is not an ordinary edge-orbit count or a uniform-class physical-slot count.

For uniformly random labeled T, fix e, and put p_n=Pr(T^e ≅ T), m=binom(n,2). Then F(n)=m 2^(m-1)p_n and the four staircase counts (bottom,top,overlap,apex) equal 2^(m-1)p_n*(n-2,n-2,binom(n-2,2),1) exactly by relabeling transitivity of every pair. No complement symmetry assumption needed.

## Three exact disjoint carriers and an asymptotic remainder
As n→∞,
```
p_n = 2^(-(n-2)) + binom(n-2,2)*2^(-3n+9)
    + 3 binom(n-2,4)*2^(-5n+20) + O(n^9*2^(-7n)).
```
Omit infeasible carrier terms. The sum of the first three terms is exact through n=7.

Proof: by [S241's one-defect sign-return law](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4), every witness gT=T^e has exactly one even site-cycle of length 2t; its antipodal pair orbit of length t contains e. Each other cycle is odd. For t=1 take an odd power killing the other cycles, so g reduces to the endpoint transposition with the same discrepancy. Thus e's endpoints must be twins (and conversely the twin transposition works). Probability 2^(-(n-2)).

For t=2 take a power killing all odd cycles and congruent to 1 mod 4 by CRT; four iterates on the edited orbit cancel completely. The witness becomes the 4-cycle alone. Its four vertices have uniform profiles to every outsider. For each chosen extra 2-set there are 2 cycles having e antipodal, each with 4 internal starting patterns from two pair orbits. The exact local enumeration below shows 8 distinct patterns, all with the two extra sites as the precise differing-contact set of the endpoints. Hence the carrier is unique, disjoint from all other such extra sets and the twin event. Probability per extra set = 8/2^6 * 2^(-3(n-4)).

For t=3, a pure 6-cycle likewise has uniform outside contacts. For a fixed extra 4-set, 24 cycles have e antipodal; each has 8 internal allowable patterns. The local exact enumeration below gives 144 distinct patterns: 48 twin patterns, 96 non-twin patterns in which the full extra 4-set is precisely the differing-contact set. The 96 have unique 6-cycle witnesses. They do not overlap the 4-carriers or each other for distinct extra sets. Thus probability per extra set = 96/2^15 * 2^(-5(n-6)) = 3*2^(-5n+20). If a 6-cycle witness has other odd cycles all coprime to 3, take a power killing their cycles and congruent to 1 mod 6; six iterates cancel all discrepancies on the antipodal orbit. This reduces to pure 6-cycle.

Remaining witnesses must have even cycle length≥8, or length six and an additional odd cycle divisible by 3. They move s≥8 sites, with nontrivial cycle count k and s-k≥7. At s=8,9 there are O(n^9) permutations; each imposes (s-k)(n-s)≥7n-O(1) independent equalities on moved-to-fixed arc bits, one free bit per moved cycle per fixed outsider. For 10≤s≤n/8, s-k≥max(9,2s/3): s=10,11,12 by the permitted cycle types, higher s by the length≥3 lower bound on nontrivial cycles. For 10≤s≤13 the rank is ≥63n/8, for s≥14 it is ≥7sn/12, summable against at most n^s permutations with error o(n^9*2^(-7n)). For s>n/8 at least s(n-2)/2 unordered coordinates are moved and each nonfixed pair orbit contributes rank at least half its size to the affine consistency equations. This suppresses the fixed one-defect return probability by 2^(-Ω(n²)), summable over n! permutations. All remaining carriers thus have total probability O(n^9*2^(-7n)), and none exist through n=7.

## Exact local replay
Use lexicographic pairs, low bit e=(0,1), bit 1 means i→j for i<j. Enumerate even site-cycles with e antipodal and check actual signed return. The independent JS orbit propagation enumerated precisely these values.
```python
from itertools import permutations,combinations
from collections import Counter
def local(n):
    P=list(combinations(range(n),2)); I={e:k for k,e in enumerate(P)}
    found=Counter()
    for others in permutations(range(2,n)):
        t=n//2
        order=(0,)+others[:t-1]+(1,)+others[t-1:]
        g=dict(zip(order,order[1:]+order[:1]))
        for T in range(1<<len(P)):
            B=0
            for k,(a,b) in enumerate(P):
                u,v=g[a],g[b]
                B|=(((T>>I[tuple(sorted((u,v)))])&1)^(u>v))<<k
            if T^B==1: found[T]+=1
    diff=lambda T:sum(((T>>I[0,v])^(T>>I[1,v]))&1 for v in range(2,n))
    return len(found),sum(found.values()),dict(Counter(diff(T) for T in found)),Counter(found[T] for T in found if diff(T))
assert local(4)==(8,8,{2:8},Counter({1:8}))
assert local(6)==(144,192,{4:96,0:48},Counter({1:96}))
```
Full labeled orbit census through seven: traverse the S_n action using adjacent site transpositions, label every mask by its orbit, then test the fixed named e flip for only one orientation. All counts are unordered edges. The endpoint contact-difference histogram is recorded for the apex.
```text
n apex F bottom top overlap contactDifferences
3 2 6 2 2 0 {"0":2}
4 12 72 24 24 12 {"0":8,"2":4}
5 88 880 264 264 264 {"0":64,"2":24}
6 1264 18960 5056 5056 7584 {"0":1024,"2":192,"4":48}
7 35808 751968 179040 179040 358080 {"0":32768,"2":2560,"4":480}
```
The n7 apex is 32768 twin +2560 four-site +480 six-site =35808. Multiplying by 21 gives 751968 labeled self-flip edges. Apex/2^m is HALF the actual per-pair self-flip probability; the source counts just one start per edge. Overlap(n)/F(n-2) tends to 2^(2n-5), from exact region proportions and the leading twin scale, not a simple constant-scale recurrence.

Scope: [class-weighted physical slots](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4) have different weights; the present labeled probability does not directly give a class-weighted third-order correction or a simple edge count. Archive lenses: [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [order-two and three accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). No Chan–Pak result.
