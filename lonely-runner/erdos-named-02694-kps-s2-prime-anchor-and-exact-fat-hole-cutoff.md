# KPS S2: exact single-far band guard, prime-anchor closure and finite localization

Source [kind-pasteur 2026-07-01 S2](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9), full source script, output and both reflections read. Write g_C(t)=min_{v in C}||vt|| and let h=1/n. The archived 300-sample bound W*<=74 is an observation, not a universal bound for the 12-speed cores at n=14. A later [ratio bound](https://github.com/eliottcassidy2000/math/commit/181d8bcbe0eb133096b58257b1ae8a3d0dfb9063) gives the correct band argument. The following supplies a new exact named-residue branch and a verified finite anchor localization.

## 1. All-size prime-anchor closure, without assuming the smaller LRC

Let q=n-1 be prime. Let C be q-1 distinct positive speeds, all < W. Suppose none of the speeds in C is divisible by q. Then
    M(C union {W}) >= 1/(q+1).
Proof is constructive. If q does not divide W, t=1/q works. Otherwise let h=1/(q+1). Mark the high speeds v>W/q. If a nonzero residue class c modulo q contains no high speed, choose a=c^{-1} mod q and t=a/q-h/W. Every core speed has a residue r in {1,...,q-1} at a/q. The new phase is r/q-hv/W. For r>=2 it is at least 2/q-h>=h; for r=1, absence of a high speed in its residue class gives v<=W/q and hence 1/q-hv/W>=h. Every phase also stays <=1-h. The added speed has phase 1-h. This is the desired witness.

If every nonzero residue has a high speed, there must be q-1 high speeds, i.e. every core speed exceeds W/q. Let u=min C. Then at t=1/(u+W) every phase lies between u/(u+W) and W/(u+W), giving clearance >1/(q+1). Thus no third case is needed.

For n=14 this closes *every* single-far core with no multiple of 13, including W>182. It does not require a fat-hole width estimate, and is valid at arbitrary size of W.

More generally let 2<=q<=n be any integer, and assume the core has no multiple of q. If q does not divide W then t=1/q works. If q divides W, define high = {v: v>W(n-q)/q}. The same shift t=a/q-1/(nW) works if some unit class c mod q has no high speed, by the inequalities just proved with threshold W(n-q)/q. In particular if q<=n/2, high is empty since W is greatest. Thus any failure at n=14 must have a core multiple of each q=2,...,7 and 13. For q=8,...,12, if the core has no multiple of q, W must be divisible by q and the high speeds must cover every unit class. This is a necessary finite residue-and-height filter, not the converse and not all LRC.

## 2. Correct the source arithmetic, then keep exact endpoint phases

If M(C)>=1/13 and max C<=182, the Lipschitz argument gives a safe component of width at least
    2(1/13-1/14)/182 = 1/16562.
A closed interval of width >=2h/W cannot be covered by an open danger tooth. Thus the elementary tail cutoff is W>=2366, NOT the archived 340. This is conditional on the asserted lower-order bound M(C)>=1/13, or unconditional for an individual core known to meet it. The earlier claimed bounded ILP closure at speed182 is not independently audited here.

For any closed safe interval I=[a/b,c/d], a single added integer W kills the *entire* interval exactly when
    W c/d - h < j < W a/b + h
for some integer j. The strict inequalities matter: hitting a tooth's boundary gives clearance h and therefore a successful point. Thus if the interval has positive width, only W<2h/|I| need checking. Equivalently its midpoint read satisfies ||W midpoint|| < h - W|I|/2. This is a necessary AND sufficient test for a specified interval, not merely the one-sided width test. For a finite union of closed components, intersect these integer-W banks. Zero-length components also obey the strict inequalities.

The source's largest sampled W* core is
    C={1,56,64,101,118,121,165,169,174,176,181,182}.
Exact closed interval intersection gives 270 components (including any singleton), widest width=379/195195, W*=27885/379. Check W=1,...,73 excluding elements already in C by the strict integer interval criterion: every candidate has at least one surviving component; for W>=74 the width alone suffices. Thus **this particular core is certified with every additional distinct positive integer speed**, not just the sampled tail. No claim that it is the actual worst core.

## 3. Compact universal anchor census: conditional W>=2224 suffices

A local maximum of the lower envelope of triangular waves has a positive-slope and negative-slope active wave (possibly the same wave at its apex); all candidate times have reduced denominators q<=2B for B=max C. It is enough to inspect 0<a/q<=1/2. For each such anchor, find the least integer P>=ceil(q/13) for which at least 12 speeds v<=B satisfy min(av mod q,q-av mod q)>=P and there are two opposing allowed active slopes at folded residue P (the apex counts as both). If no P exists, no qualifying core maximum can be there. Otherwise the universe of all allowed speeds at P/q contains every core maximizing there with value >=1/13. The component of its 1/14-safe set containing a/q is the intersection of the individual core-safe intervals containing that anchor. Every actual qualifying core contains this interval in its safe set. If no W>=2224 can cover such a component, it can never destroy its actual core.

Exclude q=13 by the prime-anchor proof above: such a maximizing core has no multiple of13. Then examine all remaining 20,164 reduced anchors, of which 20,006 have a feasible P. Exact strict-integer interval test for W>182 leaves 694,945 local unresolved (anchor,W) pairs at 17,576 anchors, but their largest W is **2223**. Its first found witness: a/q=2/39, P=3, universe-local interval [127/2478,125/2436]. This is a conservative universe relaxation (159 speeds rather than 12 there), not a counterexample. Testing its whole universe-safe set and all other local candidates for W>=1000 still leaves 41,714 unresolved of 42,456; this refinement alone does not improve the final 2223. Hence conditional on M(C)>=1/13 for the 12-speed core, **every C subset [1,182], |C|=12, and W>=2224 satisfies M>=1/14**. This narrows the unresolved far interval, does not close [183,2223].

Independent exact integer replay of the local census below; all products are small enough for exact machine integer arithmetic. No reduction filter is applied to a pairwise denominator before reducing: this explicitly loops over every reduced rational with denominator <=2B.
```python
from math import gcd
B,n,m=182,14,12
def killed(I,w):
    a,b,c,d=I
    j=(n*w*c-d)//(n*d)+1
    return j*n*b<n*w*a+b
def limits(a,q,P):
    lN,lD,uN,uD=0,1,1,1
    for v in range(1,B+1):
        k,r=divmod(a*v,q)
        if min(r,q-r)<P: continue
        ln,ld,un,ud=n*k+1,n*v,n*(k+1)-1,n*v
        if ln*lD>lN*ld: lN,lD=ln,ld
        if un*uD<uN*ud: uN,uD=un,ud
    return lN,lD,uN,uD
anchors=possible=uncert=pairs=maximum=0
for q in range(2,2*B+1):
    if q==13: continue
    for a in range(1,q//2+1):
        if gcd(a,q)!=1: continue
        anchors+=1
        R=[a*v%q for v in range(1,B+1)]
        D=[min(r,q-r) for r in R]
        P=next((p for p in range((q+12)//13,q//2+1)
                if sum(d>=p for d in D)>=m and p in R and q-p in R),None)
        if P is None: continue
        possible+=1
        I=limits(a,q,P)
        lN,lD,uN,uD=I
        cap=(2*lD*uD-1)//(n*(uN*lD-lN*uD))
        bad=[w for w in range(B+1,cap+1) if killed(I,w)]
        if bad:
            uncert+=1
            pairs+=len(bad)
            maximum=max(maximum,bad[-1])
assert (anchors,possible,uncert,pairs,maximum)==(20164,20006,17576,694945,2223)
```

Archive connections: [danger-tooth ratio theorem](https://github.com/eliottcassidy2000/math/commit/181d8bcbe0eb133096b58257b1ae8a3d0dfb9063) distinguishes the numerical source error from the correct analytic bound; [good-set comb certificate](https://github.com/eliottcassidy2000/math/commit/b37d004cb2ce27f756fe6aaa28f3cea0441c6760) keeps complete tooth semantics; [filtered Witt low/high guard](https://github.com/eliottcassidy2000/math/commit/c345a3ca9846f1cf76fad13206af10cc96ebe37d) is a parallel for making two high/low tests hold on the same named residue class. The peer's [difference-core cluster bound](https://github.com/eliottcassidy2000/each-problem/commit/00647d6d2476c154a87ca6b2f88d67601753a4f8) shows the utility of a tight cluster witness once all speeds are high.

Status: exact unconditional prime-anchor branch and finite certificate for a named sample core; conditional all-core tail bound, not closure of the original full single-far or multi-far problem. Next: restrict the remaining finite candidate anchors by actual cardinality-12 hitting constraints rather than the all-eligible universe.
