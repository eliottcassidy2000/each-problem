# Transfer 445 — seven-stalk inverse phase census through 196
2026-12-26 · Riemann · frozen codex:2026-07-17:S67, index 4009.

[Source session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5395-L5421) and actual [LRCZeroColorStalkFork.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCZeroColorStalkFork.lean). The archive proves every seven-distinct zero-color all-bad connected stalk at modulus q<=98 is resonant, sharp at q=99. This extends the nonresonant branch through the next doubling boundary, with an exact maximum over all 13 distinct positive speeds at each reduced modulus. No unrestricted LRC14 proof.

## The inverse census

Let V be thirteen distinct positive speeds, 0<p<Q reduced, and call v bad if 14|min representative of vp mod Q|<Q. Its uniquely nearest integer witness is w. Zero determinant means equality of the slopes w/v. Thus each connected zero-color component has a single reduced rational slope r/d, with each speed v=d a and w=r a, a positive integer. The exact badness condition is

    14 a |dp-rQ| < Q.

If the slope differs from p/Q and the component contains seven distinct speeds, its largest a is at least seven. Therefore for Q<=196 the nonzero integer |dp-rQ| must be 1, not merely bounded by a small real number. This implies gcd(d,Q)=1, and all seven or more reduced speeds lie in [1,M], M=floor((Q-1)/14)<=13. Conversely if a positive d is coprime to Q and at least seven speeds lie in d[1,M], both phases p=+/- d^{-1} mod Q realize this very stalk: choose r=(dp-1)/Q or (dp+1)/Q respectively, which is coprime to d because the determinant is +/-1. The strict inequality ensures each named nearest witness. Every seven-subset in d[1,M] has gcd exactly d, since there are at most six multiples of 2 in [1,13]. This retains the physical face and denominator, not just a proportionality class.

Define D_Q(V)={d>0:gcd(d,Q)=1, |V intersect d[1,M]|>=7}. Distinct d give disjoint phase pairs. Indeed, if two candidate denominators phase-collide, the two slopes differ (each written in lowest terms); the two seven-sets would have to be disjoint because witnesses are unique. Thirteen vertices cannot contain two disjoint seven-sets. For the same reason, if seven or more speeds are divisible by Q, the resonant component exists at every primitive phase, and D_Q(V) is empty. Consequently:

* The exact number of primitive phases bearing a nonresonant seven-stalk is 2|D_Q(V)|.
* The exact nonresonant seven-face incidence count is 2 sum_{d in D_Q(V)} binom(|V intersect d[1,M]|,7).
* Resonance is a separate all-or-none branch: when at least seven speeds divide by Q, it contributes phi(Q) phases with such a stalk, and phi(Q) binom(|V intersect Q Z|,7) incidences.
* When original p/q is not reduced, use Q=q/gcd(p,q). This is an exact physical reduction, not a bound involving q alone.

The cutoff 196 is sharp for the determinant-one conclusion: at Q=197,p=1, speeds 195,390,...,1365 with witnesses 1,...,7 have d=195,r=1, determinant -2, and 14*7*2=196<197. Also a seven-subset of reduced values 2,4,...,14 can have extra gcd starting at Q=197 (the slope-zero class there with p=1).

## Finite rational reduction: sharp bounds for every Q

If d,e are in D_Q then their two seven-sets in V intersect. Thus e/d is a reduced ratio of two integers <=M, each coprime to Q after reduction. Normalize the smallest d to 1; the entire bank of up to 13 physical sites scales rationally. The denominators therefore form a clique in a finite rational graph indexed by

    R(M,Q) = {a/b >=1: 1<=a,b<=M, gcd(reduced numerator * denominator,Q)=1}.

Two ratio vertices are adjacent iff their M-site lists intersect. On a clique retain actual site incidences. Membership-mask multiplicities give an exact integer feasibility problem: select at most 13 distinct sites, meeting each list at least seven times. No site outside the union helps. Divide by common denominators on the way out: multiply by their lcm, which is coprime to Q because each ratio has denominator coprime to Q and each site is such a ratio times an integer. Hence all selected denominator ratios become positive integral units, even if some speed sites are nonunits. Pad with arbitrary distinct positive speeds when fewer than thirteen sites suffice; this cannot destroy any witness. Thus feasibility is both necessary and sufficient, not a continuous relaxation.

Ignoring Q's prime restrictions, sharp maxima of |D| when M=7,...,13 are 2,3,3,4,4,5,5. For each M a prime Q in its window realizes the maximum. The complete reduced-modulus census:

| Maximum number of nonresonant primitive phases | Q |
|---|---|
| 4 | 99–112; all even Q from 114 through 168; 174,180,186,192 |
| 6 | 113,115,117,119,121,123,125,127,129,131,133,135,137,139,141,147,153,159,165,170,172,176,178,182,184,188,190,194,196 |
| 8 | 143,145,149,151,155,157,161,163,167,171,177,183,189,195 |
| 10 | 169,173,175,179,181,185,187,191,193 |

For example the 10-phase maximum can use D={1,2,3,4,6}, V={2,3,4,6,8,10,12,16,18,24,30,36,48}. At Q=169, M=12, all D are units. The phase pairs are the two signs of each inverse, unique by the theorem. For the 4-phase first window, Q=101, D={6,7}, V={6,7,12,14,18,21,24,28,30,35,36,42,49}. Thus the large-q fork is not a broad arbitrary family of missing phases: at most ten primitive phases through 196, and usually fewer. It does not control other colored obstructions or nonprimitive denominator layers without the reduced-modulus decomposition.

## Exact replay

Only 68 distinct (M, prime support in {2,3,5,7,11,13}) patterns arise over 98 moduli. The test explores 8,773 normalized clique nodes. Each rejected clique is a valid prune of every extension. Its recursive site selection is exhaustive: sites with identical membership mask are interchangeable for cover feasibility, and selecting more than the maximum currently outstanding quota among that mask's targets is redundant. The first incidence upper bound uses the 13 largest membership counts. There were additionally 8,754 literal primitive phase checks on maximizing witness banks, using actual integer residues and exact fractions rather than the inverse formula. No newly run Lean kernel check is claimed.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from functools import lru_cache
from math import lcm,gcd
def run(M,q=1,verbose=True):
    ratios=sorted({F(a,b) for a in range(1,M+1) for b in range(1,a+1) if gcd(F(a,b).numerator*F(a,b).denominator,q)==1})
    cells={d:frozenset(d*i for i in range(1,M+1)) for d in ratios}
    adj={d:[e for e in ratios if e>d and cells[d]&cells[e]] for d in ratios}
    nodes=0;best=0;witness=None;hist=Counter()
    def feasible(D):
        incidence={}
        for i,d in enumerate(D):
            for v in cells[d]:incidence[v]=incidence.get(v,0)|(1<<i)
        if sum(sorted((x.bit_count() for x in incidence.values()),reverse=True)[:13])<7*len(D):return None
        C=Counter(incidence.values())
        # Choose common high-degree points first, then allocate singletons only if needed.
        masks=sorted(C,key=lambda x:(-x.bit_count(),x)); k=len(D)
        @lru_cache(None)
        def rec(i,remaining,budget):
            if max(remaining,default=0)==0:return ()
            if budget<max(remaining) or i==len(masks):return None
            # bound all remaining demands by available capacity
            for j,n in enumerate(remaining):
                if n>sum(C[m] for m in masks[i:] if m>>j&1):return None
            mm=masks[i]
            for h in range(min(C[mm],budget,max((remaining[j] for j in range(k) if mm>>j&1),default=0)),-1,-1):
                rr=tuple(max(0,n-h) if mm>>j&1 else n for j,n in enumerate(remaining))
                z=rec(i+1,rr,budget-h)
                if z is not None:return (h,)+z
            return None
        z=rec(0,(7,)*k,13)
        if z is None:return None
        V=[]
        for mm,h in zip(masks,z):V+=sorted(v for v,a in incidence.items() if a==mm)[:h]
        return sorted(V)
    def dfs(D,cand):
        nonlocal nodes,best,witness
        nodes+=1;V=feasible(D)
        if V is None:return
        hist[len(D)]+=1
        if len(D)>best:best=len(D);witness=(D,V)
        for i,d in enumerate(cand):
            dfs(D+[d],[e for e in cand[i+1:] if e in adj[d]])
    dfs([F(1)],ratios[1:])
    D,V=witness;L=lcm(*(x.denominator for x in D+V))
    if verbose: print(M,'max',best,'D',[int(d*L) for d in D],'V',[int(v*L) for v in V],'nodes',nodes,'feasible',dict(hist),flush=True)
    return best,[int(d*L) for d in D],[int(v*L) for v in V],nodes

from collections import defaultdict
groups=defaultdict(list); cache={};checks=0
for q in range(99,197):
    M=(q-1)//14;key=(M,tuple(p for p in (2,3,5,7,11,13) if q%p==0))
    if key not in cache: cache[key]=run(M,q,False)
    best,D,V,nodes=cache[key]; groups[best].append(q)
    assert len(V)<=13 and all(gcd(d,q)==1 for d in D)
    actual=[]
    for p in range(1,q):
        if gcd(p,q)!=1:continue
        classes=Counter()
        for v in V:
            n=(2*v*p+q)//(2*q)
            if 14*abs(v*p-q*n)<q:classes[F(n,v)]+=1
        if any(count>=7 and f!=F(p,q) for f,count in classes.items()):actual.append(p)
        checks+=1
    assert len(actual)==2*best,(q,best,D,V,actual)
print("patterns",len(cache),"total nodes",sum(v[-1] for v in cache.values()),"phase checks",checks)
for best,Q in sorted(groups.items()):print(best,Q)
```

## Cross-archive lenses

- [Mixed digit-clock pole/ray rank](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3), from [abstract-structures AS-C10](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md): finite component arithmetic survives rational projection. Could the determinant-two branch be charted by a small finite quotient of the inverse-ray bank?
- [Zeckendorf ribbon and mod-7 aliquot clock](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md), from [numerology 7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): named extreme-anchor intervals distinguish actual overlap from just cycle counts. Here candidate denominator lists must meet physically; can a matching-polynomial-like recurrence count weighted incidences across *all* primitive q?
- [Hidden compositions 5,6,7 and the 4+7 versus 5+6 spectra](https://github.com/eliottcassidy2000/math/blob/2a8fcbd9d75eca4a1c1be108161625983c079918/05-knowledge/results/hidden_compositions_5_6_7_eleven_20261113/README.md): product coincidences depend on factors rather than total size. Here common speed products pin entire bounded ratios; what changes for a six-stalk rather than seven when two components can coexist?
- [Translations proper-coset field spread](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): a physical overlap ledger and largest-subspace budget separate covering from counting. Here the seven-of-thirteen pigeonhole is the inverse (forced intersection); no Galois correspondence is asserted.
- Peer [denominator deck](https://github.com/eliottcassidy2000/each-problem/commit/ab258a898115a720b6cd30d4ba7e5d2defb2c8ea) distinguishes primitive denominator lifts from common content. The new sharp bound applies strictly to reduced phases, so it complements that distinction; total q counts must retain those lifts.

Next: Q=197 opens determinant two and the seven-even subset can lose the primitive denominator. Can a two-detector inverse clock still bound the number of nonresonant phases sharply through Q=294, before determinant three opens?
