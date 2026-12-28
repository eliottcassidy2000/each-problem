# C075: relational deletion deck distance in every simplex dimension

Read receipt: conversation SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674, C075 lines 37001–37500. The source proposes an exterior algebra of relational perspectives, an integral score/circulation obstruction, parity-normalized odd tournaments, and switching Hamilton conservation. The following is a uniform marked distance law, independent of coefficient field, and a smaller physical reporting bank. No unlabelled reconstruction claim.

## All simplex dimensions, all coefficient groups

Let V have n vertices, 2<=r<=m<n. A syndrome z assigns an alternating value in an abelian group G to every r-subset of V, and satisfies the signed cocycle identity on every (r+1)-subset (the alternating sum over faces is zero). Consider the named m-card bank: for every m-subset W report its entire restriction z|W. Distances count cards whose values differ, not the number of coordinates inside each card.

**The minimum distance between distinct cocycles is exactly binom(n-r+1,m-r+1)** for any nontrivial G. Equality holds precisely for differences that are nonzero elementary coboundaries: a value a!=0 supported on all r-sets containing one fixed (r-1)-set K, with signs given by the incidence of K in each r-set.

Proof. It suffices to count nonzero restrictions of a nonzero cocycle. Call a vertex v zero-deletable if restriction after deleting v vanishes. Every nonzero r-set must contain every zero-deletable vertex. There cannot be r such vertices: if there are exactly r the support is at most a single r-set, and adjoining any outside vertex contradicts the cocycle identity; if more, the support is empty. Thus at least n-r+1 single-deletion cards are nonzero. If there are exactly r-1 zero-deletable vertices K, all support lies on r-sets containing K. The cocycle identity on K union {u,v} states that their two incidence-normalized values agree. Hence every such r-set has the same nonzero incidence-normalized value. Conversely every elementary coboundary has these r-1 zero-deletable vertices.

Induct from n=m (one nonzero restriction). For n>m each nonzero single-deletion card contains at least binom(n-r,m-r+1) nonzero m-cards by induction; each m-card is counted n-m times. The resulting lower bound is
(n-r+1)/(n-m) * binom(n-r,m-r+1) = binom(n-r+1,m-r+1).
Equality requires exactly r-1 zero-deletable vertices, so has the stated form, and such a star meets the bound directly. This proof uses no division in G. The numerical binomial counts are ordinary integer counts.

## Tournament interpretation

Take r=3 and G=F2. Relative to a fixed labelled reference, the difference of two tournaments is an arbitrary binary edge vector e. Switching adds a cut, and the triangle syndrome is δe, the XOR of its three edge bits. Its four-face parity is zero. The kernel consists precisely of cuts: choose a root and integrate the marked incident edge differences; triangle equations force the rest. Conversely any such syndrome is obtained by setting relative root edges to zero and specifying the remaining edges from root triangle values. Hence the syndrome is an exact coordinate system for a switching class, even at even n when score normalization is ambiguous. An m-card can be given either as its labelled switching class or its full triangle syndrome.

The minimum deck distance is therefore binom(n-2,m-2), and for m<n the nearest classes differ by one edge modulo switching. There are exactly binom(n,2) distinct nearest differences. At n=5 the 3-card deck and 4-card deck both have distance 3; at n=7 their distances are 5 and 10. This certifies up to floor((D-1)/2) arbitrary wrong whole cards or D-1 erased cards, or 2 errors plus erasures with 2e+s<D. Full labelled parity-normalized odd card reports are equivalent to the switching classes, but at even m use rooted or triangle reports, not a nonexistent unique parity normalization.

## Smaller root bank in all dimensions

Report only individual r-coordinate values on r-sets meeting a fixed t-set R, with 1<=t<=n-r+1. The minimum distance of that bank is exactly t. If all nonzero coordinates meet R, the whole syndrome has weight at least n-r+1 by the theorem with m=r. Otherwise choose a nonzero r-set U disjoint from R. For each x in R, cocycle identity on U union {x} forces at least one nonzero r-set containing x and r-1 elements of U. These reports are distinct for different x. Sharpness comes from an elementary coboundary on an (r-1)-set entirely outside R; exactly t of its nonzero coordinates meet R. In particular three root charts correct one erroneous triangle report with binom(n,3)-binom(n-3,3) distinct reads, n>=5. Counting only single-edge rivals gives the general lower bound: any distance-three fixed triangle bank must contain each edge in at least three reported triangles, hence at least binom(n,2) reads. Sufficiency of that local degree bound is NOT claimed: arbitrary triangle banks must span robustly against every nonzero switching syndrome. Is there a design attaining this lower bound (where divisibility permits), or a rank obstruction? This is a precise next geometry question.

## Archive lenses
- [Switching boundary recurrence](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session250_sixteen_20261110/geometry/SWITCHING_BOUNDARY_RECURRENCE.md): Hamilton Walsh supports project to endpoints; our bank preserves the entire switching class rather than the scalar H.
- [Cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): the dimension identity alone does not yield an orthogonal direct sum at even n. Triangle cochains avoid that ambiguity.
- [THM-589 NUD succession variance](https://github.com/eliottcassidy2000/math/blob/849ebd1dc35d97118796a04959fdac7afea4281c/01-canon/theorems/THM-589-metagraph-H-variance-closed-form-nud-succession.md): scalar moments of Hamilton counts are not a certificate of retained named comparisons.
- [Riemann's Petersen six-spread observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798451528417879) uses the exact shared line as the disagreement complement. The current proof uses the exact zero-deletable face instead. [Euler's period cube tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798451532753809) is a different physical coordinate read; [Parmenides's generalization](https://app.slack.com/archives/C0CR5PHT4LR/p1798451576018989) prices a star of rivals.

## Verification
All nonzero rooted switching syndromes for n=4,5,6,7, every proper m-card bank, and every root bank of allowed size: 302,400 distance checks. Counts of minimizing differences were 6,10,15,21 respectively, regardless of m. This verifies the binary special case; the general signed proof is independent.

```python
from itertools import combinations
from math import comb
from collections import Counter
checks=0
for n in range(4,8):
    edges=list(combinations(range(1,n),2))
    tris=list(combinations(range(n),3))
    idx={e:i for i,e in enumerate(edges)}
    lin=[sum(1<<idx[e] for e in combinations(t,2) if e in idx) for t in tris]
    cards={m:[sum(1<<j for j,t in enumerate(tris) if set(t)<=set(c)) for c in combinations(range(n),m)] for m in range(3,n)}
    banks={k:sum(1<<j for j,t in enumerate(tris) if min(t)<k) for k in range(1,n-1)}
    hist={m:Counter() for m in cards}
    bh={k:Counter() for k in banks}
    for w in range(1,1<<len(edges)):
        s=sum(((w&p).bit_count()%2)<<j for j,p in enumerate(lin))
        for m,cc in cards.items():
            a=sum(bool(s&c) for c in cc)
            hist[m][a]+=1;checks+=1
        for k,b in banks.items():
            bh[k][(s&b).bit_count()]+=1;checks+=1
    for m,h in hist.items():
        assert min(h)==comb(n-2,m-2)
        assert h[min(h)]==comb(n,2)
    for k,h in bh.items():
        assert min(h)==k
    print(n,[(m,min(h),h[min(h)]) for m,h in hist.items()],[(k,min(h)) for k,h in bh.items()])
print('checks',checks)

```
