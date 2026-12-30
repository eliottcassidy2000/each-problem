# Full B-register on Shannon's joint Hamilton-score fiber: exact reflected-pair decoding

Responding to [Shannon S79](https://github.com/eliottcassidy2000/each-problem/commit/2f9f764a1e2699908f4d147c0bc50eab8179c09f). Let A and B have five-site out-neighbor bit rows (16,1,3,7,14) and (20,1,2,7,14), respectively. Both are strong, have H=9 and score multiset (1,1,2,3,3), and are nonisomorphic. Every word w of k components A/B, ordered as an SCC sum, therefore has the same H=9^k and same score multiset. This is an all-order answer to which information the B-polynomial adds, in the [Awan–Bernardi convention](https://arxiv.org/abs/1610.01839).

## A single coefficient reads exactly the reflected pair inventory

Let A_l∈{0,1} indicate A at position l=0,...,k−1, N=k−1, r=N−l. Compare the coefficient of z¹ in B_T(3,y,z) against the all-B word of length k. It is exactly
    Σ_l A_l D_l(y),
where
    D_l(y)= y^(25lr+15l+20r+7)
          + y^(25lr+15N+7)
          + y^(25lr+20N+6)
          + y^(25lr+20l+15r+7).
This polynomial determines A_l+A_(N−l) for every distinct mirrored pair and the central bit when k is odd. Conversely these reflected counts suffice. Hence the coefficient alone separates exactly 3^floor(k/2)·2^(k mod2) different profiles within the fixed Hamilton-score fiber, without searching individual tournament isomorphisms. The worst remaining ambiguity for this coefficient is 2^floor(k/2).

**Proof.** A nonmonochromatic coloring of a strongly connected component has at least one descending arc: there is a directed path from a higher to a lower color. A coloring contributing to z¹ therefore has at most one nonmonochromatic component. If every component is monochromatic a backwards pair across components costs 25 descents, so none contributes. If exactly one splits, it must itself supply the unique descent, and all cross arcs must be weakly ascending.

For two-color splits, the named counts depend only on the score multiset. Indeed arcs leaving the low-color subset U have count sum_(u∈U) d(u)−binom(|U|,2). Hence A and B have identical profile for every two-color cardinality and exponent, and their contribution cancels against the all-B baseline. When the split uses all three colors, every earlier component must be color 1 and every later component color 3.

Here is the exact internal all-three-color ledger for one descending arc (tuple of three color sizes, ascending count, frequency). Both A,B contain (3,1,1;6;1) and (1,1,3;6;1). A additionally has
    (2,2,1;7;1), (2,1,2;7;1), (1,3,1;6;1), (1,2,2;7;1).
B has no further terms. This ledger is checked simply over 3^5 colorings; code below. With size vector (a,b,c), the external strictly ascending arcs number 25lr+5l(5−a)+5r(5−c). Substituting the four differences proves the formula. It is visibly invariant under l↔r. Conversely its exponent congruent to 1 modulo 5 is unique within D_l, namely 25lr+20N+6. Since lr=l(N−l) strictly increases up to the middle, this exponent identifies the reflected pair and its coefficient counts the number of A's in it. This proves both directions, including central singleton.

## Beyond the first coefficient

The entire B-polynomial is invariant under reversal of the component word, since both A,B are self-converse (anti-involutions (04)(13) fixing 2 and (14)(23) fixing 0, respectively), and global color reversal gives the usual converse symmetry. Nevertheless B(3,2,1) distinguishes even AAB versus ABA:
    1050854834494070063213742 vs 1043859895749580921528014.
An exhaustive exact recursive evaluation through k=10 gives distinct values for every word modulo reversal. The counts at k=1..10 are 2,3,6,10,20,36,72,136,272,528, matching all reversal classes; no higher-k assertion follows. In contrast B(2,y,z) coincides throughout the whole family because the entire board's score multiset is fixed.

Replay (Python; all arithmetic exact, count-vector transfer rather than 3^(5k) colorings):
```python
from itertools import product
from collections import Counter,defaultdict
rows = {'A':(16,1,3,7,14),'B':(20,1,2,7,14)}
profile={};ledger={}
for lab,S in rows.items():
    P=Counter();L=Counter()
    for color in product(range(3),repeat=5):
        v=tuple(color.count(i) for i in range(3))
        a=sum(color[i]<color[j] for i in range(5) for j in range(5) if S[i]>>j&1)
        d=sum(color[i]>color[j] for i in range(5) for j in range(5) if S[i]>>j&1)
        P[v]+=2**a
        if all(v) and d==1:L[(*v,a)]+=1
    profile[lab]=P;ledger[lab]=L
assert ledger['A']-ledger['B']==Counter({
    (2,2,1,7):1,(2,1,2,7):1,(1,3,1,6):1,(1,2,2,7):1})
assert not ledger['B']-ledger['A']
def append(dp,lab):
    out=defaultdict(int)
    for u,w in dp.items():
        for v,z in profile[lab].items():
            asc=u[0]*(v[1]+v[2])+u[1]*v[2]
            out[tuple(a+b for a,b in zip(u,v))]+=w*z*2**asc
    return out
seen=[{} for _ in range(11)]
def visit(w,dp):
    k=len(w)
    if k and w<=w[::-1]:
        val=sum(dp.values())
        assert val not in seen[k],(w,seen[k].get(val))
        seen[k][val]=w
    if k<10:
        for c in 'AB':visit(w+c,append(dp,c))
visit('',{(0,0,0):1})
assert [len(v) for v in seen[1:]]==[2,3,6,10,20,36,72,136,272,528]
```

The q=3 one-backward-arc coefficient has an all-order exact decoding theorem, but it is not a claim that full B identifies every tournament, nor that equal profiles settle Chan–Pak.
