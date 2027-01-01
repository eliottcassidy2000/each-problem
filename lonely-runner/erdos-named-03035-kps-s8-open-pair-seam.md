# Named transfer 753 — KPS S8: the exact arithmetic open-tooth seam

**Source receipt:** logical index 3035, kps:2026-07-05:S8, [0c11a999b7e6892e7b7f77f797da0e4e0e2530a2](https://github.com/eliottcassidy2000/math/commit/0c11a999b7e6892e7b7f77f797da0e4e0e2530a2). Read the actual [340-line LRCPairWalk.lean](https://github.com/eliottcassidy2000/math/blob/0c11a999b7e6892e7b7f77f797da0e4e0e2530a2/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean), particularly boundary_uncovered, walk_core and gap_pair_rung. The source gives 22B conditionally on a ten-runner base margin of 1/11. Transfer 752 improved the phase-uniform pair rung to 44B/3, with strict integer inequality. Our earlier [transfer 680 arbitrary-phase component law](https://github.com/eliottcassidy2000/each-problem/commit/65b672ae8e95fc61ee89f0a674b75b1333772859) already proved the continuous component envelope. The earlier peer [unshifted component replay](https://github.com/eliottcassidy2000/each-problem/commit/eb8d2580e1490f11ed06ad56f8729413be2b33d9) uses closed endpoints (left/right <= and union <=). Here we price precisely the difference on actual integer speed pairs. No new Lean replay or unrestricted LRC claim.

## Integer compiler

Let u>=v>=1 be integer speeds and g=gcd(u,v). Write b=4/25 (the full danger tooth duty), D=25uv, M=25v and h=25g. In time units 1/D, the slow and fast open teeth are respectively

    (25u*m-2u,25u*m+2u), (25v*n-2v,25v*n+2v).

Since the gap between successive slow teeth is (21/25)/v and a fast tooth has length (4/25)/u, a fast tooth cannot bridge the slow gap. Consequently every component consists of at most one slow tooth with zero, one or two endpoint extensions by fast teeth. Fast-only components cannot be longer than the slow tooth itself. At an actual slow left endpoint, its fast-tooth phase, measured from a fast left endpoint, is an integer s modulo M with

    s ≡ 2(v-u) (mod h).

Indeed as m varies, 25u*m modulo 25v runs through the multiples of h. Put t=(s+4u) mod M. The exact longest OPEN component length is

    C_open(u,v)=(4u+max_s E(s))/D,
    E(s)=s*1[0<s<4v]+(4v-t)*1[0<t<4v].

At a shared endpoint the inequalities are STRICT: a mere touching point belongs to neither open interval and separates them. The same formula with left condition 0<s<=4v and right 0<=t<4v gives the longest CLOSED component C_closed. For each formula E is affine between four named breaks s=0,4v,-4u mod M,4(v-u) mod M. Thus at most sixteen adjacent lattice points (including exact breaks and their neighbors) suffice; there is no scan proportional to u,v or to the common period.

## Sharp seam classification

Let a=u/g,c=v/g. A disagreement of the two maxima can occur ONLY if 25 divides a+c. This is the exact condition for either extension contact s=4v or t=0 to be on the actual lattice: it is equivalent to 25g | 2(u+v). Same-direction boundary coincidences have zero extension in both conventions and do not matter.

On this seam, put H=(a+c)/25 and e=4H mod c (integer in [0,c)). Then

    C_closed>C_open  iff  NOT(2<=e<4c/25).

Proof: write f={b u/v}. At the left touching phase s=4v the right phase t=(4(u+v) mod M)=h e; the right touching phase is the corresponding s=-4u mod M. Both phases are present on the seam. If f>1-b, the exact arbitrary-phase double-extension cap b+1-f is attained in the CLOSED model at both ends of the interval (1-f,b) of admissible left phases. In the OPEN model it is attained if and only if this interval contains a lattice point STRICTLY inside: because both endpoints are lattice points and their difference in lattice units is e, this is exactly e>=2. The wrapped case itself is 0<e<4c/25. Outside the wrapped case the closed extension reaches at least b, but the open extension is strictly less than b, except potentially f=0. This exception is impossible on the seam: 25c divides 4a would imply 25 divides a, hence also c, contradicting gcd(a,c)=1. At f=1-b both contact phases coincide (e=0), the closed extension is 2b and the open one cannot attain it. The grid is finite, so failure to attain the closed optimum gives a strict difference of maxima.

In particular the maximal closure error, exactly two whole fast tooth widths 8/(25u), occurs precisely when the seam holds and c divides 4. Necessity: equality requires simultaneous touching at BOTH ends of the slow tooth, or f=1-b; 25c |4(a+c) implies c|4a, hence c|4. Sufficiency: for c in {1,2,4} the phase spacing 1/c exceeds b=4/25 and the two coincident boundary phases preclude any strict interior overlap. The open extension is then zero whereas the closed one is 2b. The loss is therefore a literal rational arithmetic phenomenon, not an epsilon in the source's real-valued walk.

## A new conditional peel sector (with an actual base witness)

If ten retained speeds <=B have a common 1/11-margin point, their guaranteed closed 2/25 window has length 6/(275B). The pair test C_open(u,v)<=6/(275B) guarantees a common safe point, because an interval of the same length as an open component cannot be contained in that component. This is stricter than using closed components, and can genuinely surpass the previous phase-uniform criterion.

Example: ten retained speeds {h,2h,...,10h}, B=10h, and the two tops u=117h, v=108h, h any positive integer. The retained witness is t=1/(11h). The actual longest open pair component is 1/(468h), the closed component 1/(351h), and the guaranteed window is 3/(1375h), strictly between the two. The separate arbitrary-phase bounds sum to the larger 1/(351h), so neither a phase-independent fee nor the closed-component compiler proves this example by that window certificate. All speeds are distinct for h>0. This is a new literal strict-endpoint sector, not evidence for a general gap counterexample or a proof of unrestricted LRC.

## Exact replay

```python
from math import gcd

def comp(u,v,closed):
    g=gcd(u,v); M=25*v; h=25*g; z=(2*(v-u))%h
    cand=set()
    for b in [0,4*v,(-4*u)%M,(4*(v-u))%M]:
        j=(b-z)//h
        for d in (-1,0,1,2): cand.add((z+(j+d)*h)%M)
    vals=[]
    for s in cand:
        t=(s+4*u)%M
        L=s if s>0 and (s<=4*v if closed else s<4*v) else 0
        R=4*v-t if (t>=0 if closed else t>0) and t<4*v else 0
        vals.append(L+R)
    return 4*u+max(vals)

def brute(u,v):
    g=gcd(u,v)
    A=[(25*u*m-2*u,25*u*m+2*u) for m in range(-2,3*v//g+3)]
    A += [(25*v*n-2*v,25*v*n+2*v) for n in range(-2,3*u//g+3)]
    A.sort()
    ans=0; l,r=A[0]
    for a,b in A[1:]:
        if a<r: r=max(r,b)   # STRICT overlap
        else: ans=max(ans,r-l); l,r=a,b
    return max(ans,r-l)
checks=seams=change=neutral=0
for u in range(1,301):
    for v in range(1,u+1):
        g=gcd(u,v); a=u//g; c=v//g
        O=comp(u,v,False); C=comp(u,v,True)
        seam=(a+c)%25==0
        e=4*((a+c)//25)%c
        assert (C>O)==(seam and not (2<=e and 25*e<4*c))
        assert (C-O==8*v)==(seam and 4%c==0)
        seams+=seam; change+=C>O; neutral+=seam and C==O
        if u<=120:
            assert O==brute(u,v)
            checks+=1
assert (checks,seams,change,neutral)==(7260,1496,1471,25)
assert comp(117,108,False)==675
assert comp(117,108,True)==900
print(checks,seams,change,neutral)
```

The 45,150 exact arithmetic seam tests through u=300 include 1,496 contact-congruence pairs; only 25 of those are neutral, while 1,471 change the actual maximum. Independent explicit interval merging checks 7,260 pairs through u=120. The theorem explains every seam, not only those examples.

Three archive lenses:
* [Largest-clock anchored triple gain/contact masks](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/lrc-largest-clock-anchored-triple-gain-contact-masks-20261225.md) places contact marks before union estimates.
* [R5 toothpick boundary owners](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/04-computation/lrc14_r5_toothpick_self_similarity_exact_codex_S73.py) keeps literal owner labels when comparing adjacent boundaries.
* [THM-2182 endpoint-grid product and tail-overlap sidecar](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-2182-endpoint-grid-product-and-tail-overlap-sidecar.md) retains aligned residue windows rather than an unmarked amplitude.

The source and transfer 752 give the next construction target: three open combs, with their physical wall-contact congruences retained. The exact two-comb closure failure is also a useful warning in the HN auxiliary surface project: incidence arithmetic can identify a shared boundary but cannot turn a forbidden contact into a legal glued edge.
