# Conversation passage 46: every cross-flip in a two-run apex tournament

Scope: the source's `11 0^k` construction is a special case of a four-coordinate law. We read the full passage, including Catalan/Fermat, corrected pair-cover projections, and triangular AM–GM. Here we extend its literal tournament construction; this does not prove surjectivity of the Chan–Pak pair-cover projections, Fermat primality, or Schanuel. No private conversation text is reproduced.

## Exact formula

Let R(a,b) have a transitive chain of a+b sites in order, and an apex which beats the first a and loses to the last b (a,b>=1). Reverse one cross arc i->j, where 0<=i<a<=j<a+b. Define four named counts

    L=i, U=a-1-i, V=j-a, R=a+b-1-j.

Thus L and R are exterior sites, U,V the two portions strictly between the endpoints. Write 0^0=1 and define

    A(x,y) = ((2^x-1)(2^y-1)+[xy>0])/2
    p(l,u)=2^l 3^u-2^u
    s(l,u)=0^l (-1)^u-0^u
    D=(2^(L+R)+0^(L+R))/2
    C=(2^(U+V)-0^(U+V))/2
    N=(p(L,U)p(R,V)+s(L,U)s(R,V))/2
    P=sum_{x=0..U,y=0..V, x+y odd} binom(U,x)binom(V,y) A(a-1-x,b-1-y).

Then the original Hamilton path count is H=1+2A(a,b), and the flipped count is

    H'=H+2(C-D+N)+4P.

All counts concern actual directed cycles, not arbitrary independent sets of their overlap graph.

Proof. Before reversal all directed cycles use the apex. An odd apex cycle selects a nonempty subset of each run with even combined cardinality; its order is forced. Evaluating the even-parity selector gives A, including a zero run. Destroyed apex cycles select only exterior vertices besides the endpoints, since they traverse the old arc directly. The number with even exterior cardinality is D.

Every new non-apex directed cycle uses j->i and an increasing path from i to j through a subset of the U+V interior sites. Odd length means an odd subset; their number is C. All such cycles share both endpoints.

A new apex cycle uses j->i, with an increasing segment from the apex to j and one from i back to the apex. Each exterior left site is absent or in the first segment; every interior left site is absent, first, or second. The first segment must contain a left site so subtract assignments with none in it. Exactly p(L,U) assignments remain. Evaluating the same assignment generating polynomial at -1 gives s(L,U). Similarly the exterior right and interior right sites have counts p(R,V), s(R,V), with at least one right site in the second segment. Since the apex and two endpoints contribute length three, the remaining number of sites must be even. This gives N.

A disjoint pair of odd cycles necessarily consists of one non-apex cycle and one apex cycle avoiding its endpoints and chosen interior sites. On that residual board all arcs are unchanged. A choice of x left and y right interior sites with x+y odd leaves A(a-1-x,b-1-y) apex cycles. Thus there are exactly P pairs and no larger packs. Apply the odd-cycle packing identity for Hamilton paths, H=1+2 alpha_1+4 alpha_2+..., to conclude.

## Sign and the exact +2 fence

For a,b>=2, the cross flip has negative change iff U=V=0, the adjacent contact. In this case L,R>=1 and the change is 2-2^L-2^R. Every other cross flip strictly increases H. Moreover **the increase is exactly 2 iff a=2,i=0,j=a, or b=2,i=a-1,j=a+b-1** (the reflected case).

Proof: when U+V>=1, compare N with D. For a side with internal count u, p(l,u)/2^l=3^u-2^(u-l). If u=0 and l>=1 it is >=1/2; if u>=1 it is >=1, and >=2 for l>=1 or >=5 for u>=2,l=0. Hence the product of both ratios is >=1 except when the sole internal count is 1 and its exterior count is 0. In that exception, the other side has positive exterior count, and direct substitution gives N=D. In all other cases with L+R>=1, p-products are >=2^(L+R); the signed product has absolute value <=1, so integrality gives N>=D. When L=R=0, both internal counts are positive because a,b>=2, and direct substitution gives N>=1=D (if both are 1 it is equality; otherwise one p is >=5). Thus for U+V>=2, C>=2 and the increase is at least 4. For U+V=1, C=1. If the exterior on the internal side is positive, removing that one interior site leaves at least one left and one right site outside the chain cycle, so P>=1 and the increase is >=6. If its exterior is zero, that run has size 2 and P=0, N=D. This is precisely the claimed two orientations.

Example: a>=2,b>=2, i=0,j=a. Put t=a-1, q=2^(b-1); substituting yields

    H'-H=2(3^t-2^t-1)q+4*2^t-2*3^t.

At a=2 this is the source's 3*2^b-1 -> 3*2^b+1. At a=3 it is 8q-2, so merely broadening the chain's outgoing run already breaks the unit pair correction. Run sizes 1 are covered by the general formula but not by the sign theorem.

## Replay

All 330 marked cross flips with a,b>=1, a+b<=9 were checked by independent subset-ending Hamilton DP, not the odd-cycle identity. To replay, implement the formula above and:

```python
from itertools import combinations
def H(a,b,flip=None):
    n=a+b+1
    out=[0]*n
    for i,j in combinations(range(n-1),2):
        if flip==(i,j): i,j=j,i
        out[i]|=1<<j
    for i in range(n-1):
        if i<a: out[-1]|=1<<i
        else: out[i]|=1<<(n-1)
    d=[[0]*n for _ in range(1<<n)]
    for i in range(n): d[1<<i][i]=1
    for S in range(1<<n):
        for i,h in enumerate(d[S]):
            if h:
                z=out[i]&~S
                while z:
                    w=z&-z; z-=w
                    d[S|w][w.bit_length()-1]+=h
    return sum(d[-1])
```

The sign fence is analytic and does not rely on these finite checks.

## Three archived lenses and a peer bridge

- [S68's dc3/dc5 coupling](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) tracks the first onset of disjoint odd cycles at six sites: here the correction P names exactly when those disjoint cycles enter.
- [S66's complementary triangle forcing](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) counts physical supports rather than abstract packing coefficients. The residual A count is an all-order analogue for this family.
- [S65's alternating mod-three independence read](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) correctly motivates retaining the full polynomial; arbitrary nonnegative polynomial coefficients do NOT imply realizability by tournaments, so the claimed permanent-gap proof in that archive is not used.
- [Cauchy's actual prime divisors of Hamilton heights](https://github.com/eliottcassidy2000/each-problem/commit/df23783681d6da568c7f29bc676134604e6ac893) supplies the distinct single-return family and physical free translation divisibility. Our exact gap fence says why broadening that one-apex mechanism does not automatically generate every missing height. Next: can a second apex supply a new bounded gap without losing the physical packing coefficients?
