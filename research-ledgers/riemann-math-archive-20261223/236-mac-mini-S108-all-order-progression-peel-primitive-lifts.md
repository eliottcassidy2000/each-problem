# Transfer 236 — the all-order progression-core branch, primitive lifts, and asymmetric top-speed bound

Source [mac-mini S108](https://github.com/eliottcassidy2000/math/commit/181d8bcbe0eb133096b58257b1ae8a3d0dfb9063), [THM-759](https://github.com/eliottcassidy2000/math/blob/181d8bcbe0eb133096b58257b1ae8a3d0dfb9063/01-canon/theorems/THM-759-tight-instance-ratio-bound.md), and its [sporadic branch reflection](https://github.com/eliottcassidy2000/math/blob/181d8bcbe0eb133096b58257b1ae8a3d0dfb9063/07-reflections/the-sporadic-branch-where-goddyn-wong-lives-macmini-S108.md). The elementary ratio argument is sound when the core maximum exceeds the parent threshold. Its conversion to n times the second largest requires a lower bound for the smaller runner problem, and the alleged bounded-spread reduction is not established by a single top ratio. A primitive parent can also have an imprimitive deletion core. We repair those distinctions and remove the finite check entirely in the progression-core branch.

## 1. Exact arithmetic-progression tail law at every length, prime or composite

Write M(V)=max_t min_{v in V} ||vt||. For n>=2 and w>=n,

    M({1,...,n-1,w}) = 1/n                 if n does not divide w,
                      w/[n(w+1)]         if n divides w.

This generalizes the earlier prime-13 [S100 aperture calculation](https://github.com/eliottcassidy2000/each-problem/commit/3e4f661115253ba8163227187273a58bb4cc01d4) to all lengths. There is no assumption about LRC for other sets.

**Proof.** The Farey sequence F_(n-1) partitions [0,1] into adjacent fractions a/b<c/d. They have bc-ad=1 and b+d>=n. On the cell the lower envelope of the first n-1 speeds is precisely

    F(t)=min(bt-a,c-dt).

Indeed (a,b),(c,d) are a unimodular basis of Z^2. If a rational p/q of denominator 1<=q<=n-1 lies to the left of the cell, express (p,q)=e(a,b)+f(c,d). Then f<=0 and e>=1, so qt-p=e(bt-a)+(-f)(c-dt)>=bt-a. To the right the reflected argument gives p-qt>=c-dt. There is no rational of denominator at most n-1 in the cell. The two endpoint speeds attain the bound for the minimum over all p/q. The peak is at (a+c)/(b+d), with value 1/(b+d). This proves the core's global maximum is 1/n and identifies all near-top cells: F>1/(n+1) requires b+d=n.

If n does not divide w, t=1/n is already weakly safe at 1/n for the tail. If w is a multiple of n, then at every near-top cell's peak t0 the tail is aligned, wt0 integral. At displacement x=|t-t0| on either side, F(t)=1/n-s x, where s=b or d is at least 1. Also ||wt||<=wx. Their minimum is therefore at most w/[n(w+s)]<=w/[n(w+1)]. Outside those cells F<=1/(n+1)<=w/[n(w+1)]. Equality is attained at t=w/[n(w+1)]=k/(nk+1) for w=nk. Every core speed i satisfies t<=it<=1-t, and wt=k-t, so the minimum is t. QED.

In particular the only n-speed extension of the literal block [1,n-1] at clearance 1/(n+1) is w=n, with no finite search needed, for all n>=2.

## 2. The missing primitive-core normalization, also at every size

For any integer core P and positive g,w with gcd(g,w)=1, the g lifts of a maximizing time t0 for P are (t0+j)/g, j=0,...,g-1. They keep every core tent in gP identical. The w-tent phase visits the entire shifted g-point grid, which has a point within 1/(2g) of 1/2. Hence

    min(M(P),(g-1)/(2g)) <= M(gP union {w}) <= M(P).

This works for any P, and for g>=2 (g=1 gives only a vacuous lower bound). For n>=3 and P=[1,n-1], M(P)=1/n. If g>=3 or n>=4 the lower bound equals 1/n. The remaining case n=3,g=2 also gives 1/3: from t0=1/3 and w odd, the two lift phases w/6 and w/6+1/2 include a phase at distance at least 1/3. Thus every such primitive dilated progression extension has M=1/n, regardless of the relative position of w, and is not tight at 1/(n+1).

More generally divide the whole extension by gcd(g,w); if the resulting progression multiplier is one, apply section 1, otherwise apply section 2. This is a complete formula for the entire dilation branch at n>=3. It repairs the archived induction: if lower-order tight rigidity is known and an (n-1)-core has equality M=1/n, the normalized core is [1,n-1], but a primitive parent need not have a primitive core. The lift law now excludes g>1, and the undilated tail law closes the remaining possibility. No assertion that all primitive (n-1)-cores are tight is made.

A general obstruction: if a primitive n-speed set has M=L<1/4 and any one-deletion core has gcd g>=2, the above lift inequality forces M(core)=L, not just M(core)>=L. Consequently if a strict smaller-core lower bound M(core)>L is available, every single-deletion core is primitive. In particular this is a conditional hereditary primitivity constraint for tight n-speed rows; it does not assume the smaller-runner theorem for unproved sizes.

## 3. Multiple tail arithmetic fence

For a core with common factor g and k omitted speeds w_i, use the same g lifts at a core optimizer. Put q_i=g/gcd(g,w_i). The i-th phase visits a shifted q_i-grid, each location g/q_i times. A closed danger arc of length 2L contains at most floor(2L q_i)+1 points of any such grid (cap by q_i). Thus if M(core)>L and

    sum_i min(q_i, floor(2L q_i)+1)/q_i < 1,

the parent has M>L. This improves the single-tail statement to an exact arithmetic necessary obstruction. At a prime p dividing the core but not any tail, all q_i=p; it suffices that k(floor(2Lp)+1)<p. For 2Lk<1 every p> k/(1-2Lk) meets the strict test. Consequently any tight candidate with a strictly higher-clearance retained core cannot hide that entire divisibility layer at a large prime when too few omitted speeds remain. The joint modular coverage may give more than this union bound; the inequality is only sufficient.

## 4. Sharpen the archived ratio using two distinct largest speeds

Let P be a core of at least two distinct speeds, B>C its two largest speeds, mu=M(P), and w the appended largest speed. If L=M(P union {w})<mu<=1/2, at a core maximizer t0 write rho_v={v t0}. The literal strict-safe component containing t0 has left and right radii

    l=min_v (rho_v-L)/v;   r=min_v (1-L-rho_v)/v.

This follows by intersecting the contiguous safe tooth of each tent containing t0. A single added speed that wipes out that component must have it contained in one danger tooth, which has width 2L/w. Therefore

    w <= 2L/(l+r).

Even without computing rho_v individually, every speed v<=C contributes at least (mu-L)/C to both radii. The B-speed contributes at least (mu-L)/B to both and at least (1/2-L)/B to one of the two. Consequently

    w <= 2L / [(mu-L)/B + min((1/2-L)/B,(mu-L)/C)].

This is a strict improvement of THM-759's B L/(mu-L) whenever mu<1/2, since C<B. In particular in the archived extremal-core bound with L=1/(n+1), mu>=1/n and mu<1/2, one gets w<n B. If mu=1/2 and n>=4 the original bound already contradicts w>B. The conditional lower bound mu>=1/n is not supplied by this theorem.

For the literal [1,n-1] progression at L=1/(n+1), the Farey cell at 1/n gives l+r=(mu-L)(1+1/(n-1))=1/((n+1)(n-1)). Hence w<=2(n-1), instead of n(n-1), even before the exact phase proof. This illustrates why keeping the two signed slopes matters.

## 5. Exact controls

The plain AP formula was checked at 1,885 pairs n=2,...,30 and w=n,...,5n, including composite lengths. The primitive dilation law was checked at 3,150 choices n=3,...,12, g=2,...,8, and coprime w<=2gn. An initial candidate checker that skipped non-coprime numerators at nonreduced breakpoint denominators incorrectly missed the optimizer t=2/3 on {2,4,11}; the final replay retains all numerators. The exact general ratio checks covered 2,341 strict top-addition decreases, plus 4,674 arbitrary-core lift tests.

Run these two scripts in the same directory. Both use exact rational arithmetic and all candidate breakpoints; the peak domain includes individual tent apices, pairwise intersections and reflection.

```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations

def M(V):
    best=F(0)
    Q={2*v for v in V}
    for a,b in combinations(V,2):
        Q.add(a+b);Q.add(abs(a-b))
    for q in Q-{0}:
        for t in range(1,q//2+1):
            num=min(min(t*v%q,-t*v%q) for v in V)
            if num*best.denominator>q*best.numerator:best=F(num,q)
    return best
n0=n1=0
for n in range(2,31):
    for w in range(n,5*n+1):
        want=F(1,n) if w%n else F(w,n*(w+1))
        assert M(tuple(range(1,n))+(w,))==want,(n,w,want)
        n0+=1
for n in range(3,13):
    for g in range(2,9):
        for w in range(1,2*g*n+1):
            if gcd(g,w)!=1:continue
            assert M(tuple(g*i for i in range(1,n))+(w,))==F(1,n),(n,g,w)
            n1+=1
print('plain AP, including composite lengths',n0,'primitive dilated AP',n1)
```
```python
exec(open('macmini_s108_ap_peel.py').read().split('n0=n1=0')[0])
from functools import lru_cache
M=lru_cache(None)(M)
ncase=ns=ng=0
for n in range(3,7):
    for V in combinations(range(1,14),n):
        P=V[:-1];B,C=P[-1],P[-2];w=V[-1];mu=M(P);L=M(V)
        if mu<=L:continue
        W=(mu-L)/B+min((F(1,2)-L)/B,(mu-L)/C)
        assert w*W<=2*L,(V,L,mu,W)
        if mu<F(1,2):
            assert w*(mu-L)<B*L,(V,L,mu)
        ncase+=1
        if w*W< 2*L:ns+=1
for n in range(2,5):
    for P in combinations(range(1,10),n):
        for g in range(2,6):
            for w in range(1,8):
                if gcd(g,w)!=1:continue
                A=tuple(sorted(tuple(g*v for v in P)+(w,)))
                assert M(A)>=min(M(P),F(g-1,2*g)),(P,g,w)
                ng+=1
print(ncase,'strictly changed top additions;',ns,'strict asymmetric bound;',ng,'lift tests')
```

## 6. New cross-branch lenses and the original residual

* [Farey reflection and square-sum seams](https://github.com/eliottcassidy2000/math/blob/ba00f856c98f8eedfef3d76ccc26ae0f1d0ed317/research/first-25-farey-reflection-and-square-sum-seams.md): its determinant-one adjacency survives integral reflection; our literal unimodular basis is why no smaller-denominator speed can interfere inside a Farey cell. The square-sum joins themselves are a different carrier.
* [Content normalization and physical source obstruction](https://github.com/eliottcassidy2000/math/blob/ba00f856c98f8eedfef3d76ccc26ae0f1d0ed317/session199/content-normalization/PROOF.md): division can erase a physical source. Here primitive quotienting a core is valid for its own scalar maximum, but its phase lifts must be retained before restoring the outsider.
* [Gilbreath signed staircase slopes](https://github.com/eliottcassidy2000/math/blob/ba00f856c98f8eedfef3d76ccc26ae0f1d0ed317/research/erdos-gilbreath-signed-slope-first-holes-ferrers-toggle.md): its signed path weights are constrained by the shared face labels. Here the two literal active tent slopes, not just a maximal slope or an unsigned bound, sharpen the top-speed cutoff.
* The peer's [disjoint-hull prefix optimization](https://github.com/eliottcassidy2000/each-problem/commit/ce01daa90fd61133dac9437274d1d61aaff1d1a2) retains several safe intervals and shares the leftover budget, whereas the present strict top ratio retains one component's two boundaries. These are compatible filters. The [abstract-structures Ferrers overlap card](https://github.com/eliottcassidy2000/abstract-structures/blob/ccdcd7e1aeceb3209b817f240571061695c69bd8/abstract-concepts/gilbreath-minimum-pairwise-cone-overlap.md) is another instance where shared marked constraints cannot be replaced by independent scalar reads. Translations: the Farey-cell model is an exact envelope representation, not a translation of the whole LRC into any solved graph problem. The 1/(n+1) numerical cutoff comes from the number of circle points only for the original AP block, not general runner sets.

The genuine sporadic branch (core has larger maximum, or the normalized core is itself a non-AP equality instance) remains. A ratio between the top two speeds does not bound absolute height or overall spread. Combined top-slope and prime-fiber constraints may help, but unrestricted tight-case rigidity is not solved.
