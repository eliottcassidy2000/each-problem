# Transfer 1722 — All-height exclusion of the full literal n14 lower fan plus gate

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59425. S460 identifies the six exact minimum lower-cover choices for owner14: all odd speeds1,3,5,7,9,11,13 plus one even bridge 2j, 1<=j<=6. Add the owner speed14. Here the entire remaining four-speed freedom is closed at arbitrary height, with a small exact interval search. This is an unconditional restricted family result: no 13-speed set of distinct positive integers containing {1,3,5,7,9,11,13,14,2j} can have maximum loneliness <=1/14. This includes possible additional gates with no height cap. Common scaling preserves the conclusion.

**Analytic cutoff.** Write lambda=1/n and alpha=2/n. For a fixed closed interval I of length L, a speed v has bad measure on I at most alpha L+alpha(1−alpha)/v. Split into full periods 1/v and one remainder of length rho<1/v; the bad part in that remainder is at most min(rho,alpha/v), so its excess over alpha rho is at most alpha(1−alpha)/v. This works for closed bad arcs as their endpoints have zero measure. If r remaining speeds all at least w intend to cover all of I, then
L<=r alpha L + r alpha(1−alpha)/w.
Hence if r<n/2, the smallest remaining speed must be at most floor(2r(n−2)/(n(n−2r)L)). Choose a longest surviving positive safe interval at every node. If there are no positive intervals, record the candidate as unresolved; if r=0 and positive length survives, reject. A branch where all remaining speeds exceed the cap cannot cover I even up to a null set, hence has strict positive clearance surplus at some point. Finite equality boundary sites cannot repair this measure deficit.

At n14, base longest half-circle safe intervals have the following exact widths, endpoints, cap and integer cutoff [j,L,witness interval,cap,floor]: [[1,[30,1001],[[43,182],[41,154]],[572,15],38],[2,[16,1001],[[29,182],[27,154]],[143,2],71],[3,[30,1001],[[43,182],[41,154]],[572,15],38],[4,[5,208],[[85,182],[55,112]],[1664,35],47],[5,[30,1001],[[43,182],[41,154]],[572,15],38],[6,[59,2184],[[85,182],[83,168]],[2496,59],42]]. Reflection permits restriction to [0,1/2]. The positive interval subtraction algorithm keeps rational endpoints (touchings of zero length may be discarded since the goal is to prove positive-length survival). Every subsequent new speed is distinct and chosen in ascending order among the four remaining speeds, so there is one branch for each physical completion below the successive bounds. The already-fixed base speeds need not be less than the new speeds.

**Exact complete replay**: [6001,[[1,978,0],[2,1743,0],[3,683,0],[4,1240,0],[5,339,0],[6,1018,0]],[],73,73], meaning 6,001 nodes, per-bridge nodes [978,1743,683,1240,339,1018], zero empty-positive-safe nodes, maximum visited cap and speed73. Every possible completion is either rejected at a positive-width leaf or ruled out by an analytic next-speed cutoff. No heuristic branch, numerical tolerance, guessed outsider height, or assumed lower-runner theorem. In particular the local minimum fan is globally incompatible with a tight or counterexample completion. Other fans, or a gate above14 not accompanied by this literal minimum lower fan, remain open.

Runnable exact Python replay (standard library only):
```python
from fractions import Fraction as F
from math import ceil
n=14
nodes=0; maxcap=0; fail=[]
def cut(I,v):
    J=[]
    for l,r in I:
        x=l
        for k in range(max(0,int(v*l)-1),ceil(v*r)+2):
            a,b=F(n*k-1,n*v),F(n*k+1,n*v)
            if b<=x: continue
            if a>=r: break
            if a>x: J.append((x,min(a,r)))
            x=max(x,b)
            if x>=r: break
        if x<r: J.append((x,r))
    return J
def dfs(I,last,V,r):
    global nodes,maxcap
    nodes+=1
    if not I:
        fail.append((V,r))
        return
    if not r: return
    L=max(b-a for a,b in I)
    cap=int(F(2*r*(n-2),n*(n-2*r))/L)
    maxcap=max(maxcap,cap)
    for v in range(last+1,cap+1):
        if v not in V: dfs(cut(I,v),v,V+[v],r-1)
for j in range(1,7):
    V=[1,3,5,7,9,11,13,14,2*j]
    I=[(F(0),F(1,2))]
    for v in V: I=cut(I,v)
    old=nodes
    dfs(I,0,V,4)
    print(j,nodes-old,len(fail))
assert nodes==6001 and not fail and maxcap==73
```
The JS BigInt rational replay was executed independently of the above Python translation; both use the identical rational operations.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3be806043bd1aa9ae7c0ab010f798ca88e16b6ad — mac-mini-2026-06-28-S78: the TOPOLOGY of the LRC (HYP-3242) -- cap = chi_meas(danger-cover nerve) = inclusion-exclusion (VERIFIED); lonely point = the cover's HOLE; LRC(14) <=> the cover has a hole; witness = Borsuk-Ulam antipodal pair (kps, 14=|D_7|, 7=3 mod4); cross-inspiration: geometry is the unifying frame, all routes (combinatorial/homological/representation/algebraic/Diophantine) are shadows; +rendered visual of the extremal equioscillation; converges kps S31aw (saddle index=(p-1)/2, GW Phi_14); NOT a proof
- https://github.com/eliottcassidy2000/math/commit/86b18e4668a867e22ffd6783f1e9b085cceb1bf3 — opus-2026-03-23-S250: OCF degree theorem + open questions resolved
- https://github.com/eliottcassidy2000/math/commit/84a158352c2cc537e42afbdb45160607e436cad2 — opus-2026-03-15-S90f: SYMMETRY LINES BUILD HIGHER GEOMETRY — the octahedron of functional symmetries
The topology nerve and OCF degree archive both preserve actual incidences rather than independent column counts. The octahedral symmetry lens motivates testing the six bridge choices separately. This complements Riemann's seven *literal initial AP* rigidity (Slack 1798326817.127969), which is a different fixed core from the seven odd speeds here.