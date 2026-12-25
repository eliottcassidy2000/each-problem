# Triangle reversal: exact quartic variance and threefold stronger lower bound

Rotation receipt 311 — March 5 kind-pasteur S4, [workflow-only archive session](https://github.com/eliottcassidy2000/math/commit/7aa5c2bace0ea7db569663098fa2d4a13a3d95a3). Its named mathematical target was [Claim A](https://github.com/eliottcassidy2000/math/blob/7aa5c2bace0ea7db569663098fa2d4a13a3d95a3/01-canon/theorems/CONJ-001-claim-a.md), the root odd-cycle correction to Hamilton paths. Rather than count a workflow change as a theorem, extend the root-local Hamilton correction in response to [the peer's triangle-neutral Walsh bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798180761717419). This is separate from a global Chan–Pak realization or Collatz convergence proof.

## Theorem
For a uniform labeled tournament on n>=4 vertices conditioned on a named triangle being cyclic, let Z=H/(n!/2^(n-1)) and D=Z(after reversing the triangle)-Z(before). Then

    E[D^2] >= 288*((n-3)_3+(n-3)_2)/(n)_4^2.

Here (n)_k is falling factorial, zero if k>n. Equality holds for the exterior Walsh projection of degree three, and its expected square is asymptotic to 288 n^-5. The previous single-family bound was 96 n^-5. No claim about equality for the full jump or its limiting distribution.

## Proof
Set the triangle signs s01=s12=1, s02=-1; the opposite triangle orientation negates D. All other signs are independent symmetric bits. In the normalized Hamilton path expansion, a support F of d edges has coefficient zero unless F is a disjoint union of paths of positive even lengths. Otherwise its coefficient is 2^c/(n)_d times the product of canonical orientation signs along a traversal of each component, where c is the number of components. Reason: contract each path; the (n-d)! arrangements and 2^c choices of orientations sum to zero if a length is odd and otherwise give the stated signed number. A triangle's three edges cannot appear together, since they form a cycle. Therefore reversal changes only supports with exactly one triangle edge. In the exterior projection of degree three, the only possible terms are degree-four supports, with integer coefficient numerator

    -2*(B(E+01)-B(E+02)+B(E+12)),

where E is the exterior three-edge set and B is the signed 2^c if valid, zero otherwise. No higher Walsh term can alias this coefficient: it would have to contain all three triangle edges, impossible. For an exterior degree-one support, the two even wedges through the marked vertex cancel by the directed-triangle signs, and the other possibilities are disallowed.

The exact finite histogram below uses r distinct outside vertices, all of which must occur in E. There are at most six, since E has three edges.

| r | count abs numerator 4 | count abs numerator 8 |
|---|---:|---:|
|0|0|0|
|1|0|0|
|2|12|6|
|3|36|18|
|4|0|0|
|5|0|0|
|6|0|0|

All other coefficients vanish. For example, with three exterior vertices u,v,w, the marks a-u, a-v, b-w contribute magnitude 8: a-b would make degree three at a, while a-c also makes degree three, so instead the sole valid completion is b-c, a separate wedge; this is a different family from a-u,b-v,v-w. The two types of magnitude 8 and 4 contribute 1152 and 576 respectively on a fixed three-set. The two-site numerator-square sum is 576. Hence orthogonality gives exactly [1728 binom(n-3,3)+576 binom(n-3,2)]/(n)_4^2, the displayed formula. 

## Exhaustive finite certificate (pure Python)
The table is a complete enumeration of an n-independent set of at most six outside sites, not a sample at large n. Code:

```python
from itertools import combinations

def B(E,n):
    adj=[[] for _ in range(n)]
    for i,j in E:
        adj[i].append(j); adj[j].append(i)
    if any(len(x)>2 for x in adj): return 0
    seen=set(); p=1
    for i in range(n):
        if len(adj[i])!=1 or i in seen: continue
        u=i; prev=-1; d=0; sign=1
        while True:
            seen.add(u)
            nxt=[v for v in adj[u] if v!=prev]
            if not nxt: break
            v=nxt[0]
            sign*=1 if u<v else -1
            d+=1; prev,u=u,v
        if d%2: return 0
        p*=2*sign
    return p if all(not a or i in seen for i,a in enumerate(adj)) else 0

for r in range(7):
    n=r+3; hist={}
    for E in combinations([(i,j) for i in range(n) for j in range(i+1,n) if j>=3],3):
        if not set(range(3,n)) <= set(v for e in E for v in e): continue
        k=abs(-2*(B(E+((0,1),),n)-B(E+((0,2),),n)+B(E+((1,2),),n)))
        if k: hist[k]=hist.get(k,0)+1
    assert hist==({4:12,8:6} if r==2 else {4:36,8:18} if r==3 else {})
```
The literal same enumeration was executed in JavaScript and returned the displayed table.

## Archive connections (provenance and limits)
- [S57 dihedral cycle pairing and spectral flatness](https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15): the relative sign between two named completions matters more than just the cycle stock; the exact quartic coefficient is a three-port signed read, not a scalar spectral invariant.
- [S122 Lonely Runner defect-count correction](https://github.com/eliottcassidy2000/math/commit/9b132a7529a727b8a30a8fccda2197e45dae0e24): count of defects alone fails. Here the number of exterior arcs is fixed, but their endpoint incidences distinguish coefficients 0,4,8. This is an analogy of sufficient statistics, not a transfer of the LRC proof.
- [S128c58 floating wide-cluster guard](https://github.com/eliottcassidy2000/math/commit/769db7477636c5877f48b99edfc4a783c63426ed): retain the named endpoint positions before optimizing. The three possible internal completions play the role of alternative local guard positions; cancellation is an exact sum, not an independent-event estimate.
- Prior root-local formula: [conditional Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/87a482cbae014abf381b7d67f7db09093321cf34). This is the triangle-neutral analogue; the score-order projection is now identically zero. A possible Chan–Pak application needs exact *integer* jumps in deliberately designed founders, not typical random squared jumps.

Open: bound the full conditional higher-exterior-degree remainder at o(n^-5) and identify a law for the cubic projection. 
