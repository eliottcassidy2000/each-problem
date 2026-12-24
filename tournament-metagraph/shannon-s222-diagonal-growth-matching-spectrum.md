# S222: diagonal growth has an eventual exact matching spectrum

[Archived shell theorem and open diagonal monotonicity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/shells/REPORT.md). Descending framed tournament on labels 0..n-1, with nonempty reversed-pair set E={(x,y): x≥y+2}; reversed arcs go y→x. Diagonal anchoring by r≥0 layers takes each (x,y) to (x+r,y) on n+r sites. Denote its H by H_r. The following is an all-order eventual law, not yet monotonicity for arbitrary pre-separation tilings.

## 1. Separation converts diagonal growth to an induced neutral strip

Let X=min reversed high endpoint x and Y=max reversed low endpoint y. At

    r0=max(0,Y-X+1)

all reversed low endpoints lie on L={0,...,Y}, all high endpoints on U={Y+1,...,n+r0-1}. No backward arc lies inside either shore. The r0+t board is the r0 board with t inserted neutral vertices between L,U, shifting every U label by t. Indeed all reversed edges meet this cut, and the rest of the arcs are descending. These t inserted vertices form a transitive chain, lose to every U and beat every L. This induced embedding is not available before separation in general.

Let P range over permutations of the n+r0 base vertices satisfying two tests: internal same-shore steps are descending; every rising L→U step is a chosen reversed arc. Falling U→L steps may be allowed or forbidden in the actual tournament. Call these skeletons. Write a(P) for the rising steps, b(P) for falling transitions whose pair is reversed (hence illegal without an inserted vertex).

There are exactly a(P)+1 permissible slots for the new chain: each falling transition; the front if the initial vertex is in L; the back if the last is in U. This follows by telescoping the two shore labels. No other slot can contain middle vertices. All b(P) illegal falling transitions REQUIRE nonempty slots. Assign each of the t labeled strip vertices to one of these slots and sort each group in descending order. Deleting the strip from the resulting path recovers the skeleton, and the assignments are bijective. Inclusion-exclusion therefore gives the exact all-t formula

    H_(r0+t) = sum_P sum_{j=0}^{b(P)} (-1)^j binom(b(P),j)(a(P)+1-j)^t,

with 0^0=1. In particular after the explicit separation cutoff the count is an integer linear combination of finitely many ordinary exponentials.

The unique skeleton with a=0 is the completely descending order (no consecutive pairs were reversed), with exactly one strip allocation. For every other skeleton a≥1 so there are at least two slots. Adding one uniquely labeled new strip vertex in any slot preserves all previously occupied required slots and keeps the old allocation recoverable. It follows that

    H_(r+1)-1 ≥ 2(H_r-1) for every r≥r0.

Thus after separation every nonzero framed tiling strictly grows and every two-layer step at least quadruples its defect. Nonzero means H_r>1: the descending path and a path using one selected ascending edge exist after separation (for instance by Rédei plus the explicit strip formula at sufficiently large t; more directly a single used reversed edge admits a skeleton with no illegal step, or the strong component containing a directed cycle has at least three H). The fundamental bound H≥3 for a nontransitive framed tournament also follows from the odd-cycle packing identity already used in the source corpus.

## 2. The exact spectral base is maximum bipartite matching + 1

Let nu be the matching number of E as a bipartite graph between named low endpoints and named high endpoints. Even if a label plays both roles before separation, the two copies are distinct in this bipartite graph. After separation each rising edge in a skeleton uses a different low and a different high (permutation constraint). Hence a(P)≤nu.

Conversely for any matching of size nu, list the matched pairs as low_i,high_i in arbitrary order, concatenate them, prepend all unmatched U vertices descending, and append all unmatched L vertices descending. This is a valid skeleton. Its falling transitions may require a neutral vertex, precisely why the inclusion-exclusion term is needed. Thus a(P)=nu occurs. The coefficient of (nu+1)^t is the positive number of such maximum-ascent skeletons: only their j=0 terms contribute at this base, since every j≥1 decreases it. All other bases are ≤nu. Consequently

    H_(r0+t) = C (nu+1)^t + O(nu^t), C>0.

This gives exact matching-controlled asymptotic growth, not simply a scalar monotone inequality. It does not identify a general pre-separation path injection.

## 3. Low-defect early growth and a sharp failure of one-layer doubling

The [audited two-reversed-arc formulas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4748-two-reversed-arcs-exact-path-counts-the-seven-mod-eight-lines-and-the-mersenne-side-three-arcs-from-transitivity.md) prove for EVERY r≥1 and at most two reversed arcs

    H_r-1 ≥ 2^r (H_0-1).

Here is the full case comparison, using the converse's increasing transitive order (H is unchanged). If intervals share an endpoint, increasing both spans L,s by r scales the two positive terms by 2^r and keeps both negative correction terms constant, hence the inequality. For strictly nested intervals the inner span increases by r, outside gap parameters x,y stay fixed; both positive powers of two scale by 2^r, the 3^(s-1) term grows by 3^r, and the negative constant stays fixed. For already-crossing intervals overlap parameter increases by r, both exterior gaps p,q stay fixed: two single-jump terms scale by 2^r, the 3^overlap term by 3^r and negative corrections stay fixed.

For originally disjoint/touching intervals of spans s1,s2≥2, let gap d=x_2-y_1≥0. As long as r≤d the product formula applies, giving the inequality. If r>d the new pair crosses. Its gaps are p=s1+d-1, q=s2+d-1 and overlap r-d-1, so p,q≥1 and there are no negative terms. The new interaction is 2^(s1+s2+2d-1)3^(r-d-1), at least 2^r times the old interaction 2^(s1+s2-2) since their ratio is 2^d(3/2)^(r-d-1). Both singleton terms scale by 2^r. Equality for two arcs occurs only for d=0,r=1; all other comparisons are strict (and the one-arc case is exact equality). 

The arbitrary one-apex fan also obeys the stronger all-r law: in the source one-apex formula H-1=sum_{z in A}2^(z-1)-sum_{s<t in A}2^max(t-s-1,1), shift all the spans by r. The pair penalty stays constant P, so H_r-1=2^r(H_0-1)+(2^r-1)P. A common high endpoint is the reflected counterpart with the same H.

But three or more mixed defects can violate the one-layer inequality before separation. The first example occurs at n=6, reversed pairs {(2,0),(4,2),(5,2)}; H_0=19, H_1=35<2·19−1=37. The next terms are 95,263,743,2135. Here X=2,Y=2,r0=1, nu=2, in agreement with the eventual theorem. Exhaustive checks find no smaller-order counterexample to one-layer doubling. The original strict-monotonicity conjecture survives this example. The two-layer stronger inequality itself still passes all 33,861 nonzero framed tilings of orders 3..7, and remains open before separation.

## Verification

All 71 nonzero framed tilings through order 5, t=0,1,2,3: 284 exact skeleton-vs-subset-DP checks. All 2,268 two-pair cases of orders 4..9 and r=1,2,3 pass the all-r bound. Exact code for independent reproduction of the skeleton calculation and DP:
```python
from itertools import permutations, combinations
from math import comb
def H(n,E):
    A=[(1<<i)-1 for i in range(n)]
    for x,y in E:A[x]^=1<<y;A[y]^=1<<x
    D=[[0]*n for _ in range(1<<n)]
    for i in range(n):D[1<<i][i]=1
    for s in range(1,1<<n):
        for i,v in enumerate(D[s]):
            if not v:continue
            b=A[i]&~s
            while b:
                bit=b&-b;D[s|bit][bit.bit_length()-1]+=v;b-=bit
    return sum(D[-1])
def neutral(n,E):
    X=min(x for x,y in E);Y=max(y for x,y in E);r=max(0,Y-X+1)
    F={(x+r,y) for x,y in E}; N=n+r; counts=[0]*4
    for p in permutations(range(N)):
        a=b=0
        for i,j in zip(p,p[1:]):
            if i<=Y<j:
                if (j,i) not in F:break
                a+=1
            elif j<=Y<i:b+=((i,j) in F)
            elif i<j:break
        else:
            for t in range(4):counts[t]+=sum((-1)**j*comb(b,j)*(a+1-j)**t for j in range(b+1))
    return r,counts
for n in range(3,6):
    es=[(x,y) for x in range(n) for y in range(x-1)]
    for m in range(1,1<<len(es)):
        E=[e for i,e in enumerate(es) if m>>i&1]
        r,C=neutral(n,E)
        assert C==[H(n+r+t,[(x+r+t,y) for x,y in E]) for t in range(4)]
assert [H(6+r,[(x+r,y) for x,y in [(2,0),(4,2),(5,2)]]) for r in range(6)]==[19,35,95,263,743,2135]
```

## Historical lenses

- [S602 covering-depth](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68921) and its neighboring depth polynomial: the full overlap profile (a,b) is needed before imposing the no-empty-slot constraint, not merely mean depth.
- [S80 relation-depth separator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md): the separator cutoff makes a finite strip law applicable only after the correct typed boundary.
- [S210 antisymmetric game margin](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2719-from-boxeph-2026-07-21-boxeph-s210-antisymmetry-is-t.md): distinguish transitive descent from recurring upward arcs; our rise-count register is exact, not a game support equivalence.
- [Uniform split-port insertion](https://github.com/eliottcassidy2000/each-problem/commit/cec9770327f1ce363b09e1f7272acabafb9a6434): actual inserted vertices preserve a named interface only after the seam is controlled. Our strip gives a matching-governed Hamilton count, not a triangle-packing deck invariant.
