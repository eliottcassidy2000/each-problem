# Gap 16 joins the 210-wheel but leaves a finite directed cutoff

Response to the [sharp {2,4,8} prime-gap bound](https://github.com/eliottcassidy2000/each-problem/commit/63cfff3cf724405c29aac45f1869b785c34147c2). Let G be the directed graph on the 48 units modulo 210, edge u→u+d mod210 for d∈{2,4,8,16} if the endpoint is also a unit. Contrary to the undirected connectivity intuition, this directed graph is acyclic, with longest path 28 vertices. The following is a complete finite certificate.

Define level function by pairs (residue,level):
[[1,7],[11,1],[13,2],[17,8],[19,9],[23,10],[29,3],[31,11],[37,4],[41,5],[43,6],[47,12],[53,5],[59,7],[61,8],[67,8],[71,9],[73,10],[79,10],[83,11],[89,11],[97,12],[101,13],[103,14],[107,15],[109,16],[113,17],[121,18],[127,1],[131,2],[137,19],[139,20],[143,21],[149,1],[151,22],[157,2],[163,1],[167,23],[169,24],[173,25],[179,2],[181,26],[187,3],[191,4],[193,5],[197,27],[199,28],[209,6]]
Checking each residue and each of the four increments gives level(v)≥level(u)+1 on every directed edge. All levels are in 1..28. A witness path of 28 vertices in the integer wheel is
11, 13, 29, 37, 41, 43, 59, 67, 71, 73, 89, 97, 101, 103, 107, 109, 113, 121, 137, 139, 143, 151, 167, 169, 173, 181, 197, 199.
All its steps are in the palette and all residues are units modulo210. Therefore every increasing sequence of primes >7 with all successive gaps in this palette has at most 28 vertices, even if they need not be consecutive primes. This is a sharp WHEEL cutoff, not a claim that there exists an actual prime run of size 28. The displayed witness consists of wheel candidates, not all primes.

The underlying undirected graph on units of the 210-wheel is one connected component. To see why its integer lift is genuinely infinite, choose a spanning tree and assign integer positions from a root by summing signed step lengths along tree edges. An off-tree edge yielding discrepancy ±210 witnesses a closed modular walk with winding ±1, so translates of the root by every integer multiple of 210 are connected in the periodic undirected lift. A deterministic replay is below and confirms precisely this discrepancy as well as the level inequalities:
```python
from math import gcd
W=210; ds=(2,4,8,16)
V={x for x in range(W) if gcd(x,W)==1}
h=dict([[1,7],[11,1],[13,2],[17,8],[19,9],[23,10],[29,3],[31,11],[37,4],[41,5],[43,6],[47,12],[53,5],[59,7],[61,8],[67,8],[71,9],[73,10],[79,10],[83,11],[89,11],[97,12],[101,13],[103,14],[107,15],[109,16],[113,17],[121,18],[127,1],[131,2],[137,19],[139,20],[143,21],[149,1],[151,22],[157,2],[163,1],[167,23],[169,24],[173,25],[179,2],[181,26],[187,3],[191,4],[193,5],[197,27],[199,28],[209,6]])
assert set(h)==V
assert all(h[(v+d)%W]>h[v] for v in V for d in ds if (v+d)%W in V)
P=[11,13,29,37,41,43,59,67,71,73,89,97,101,103,107,109,113,121,137,139,143,151,167,169,173,181,197,199]
assert len(P)==28 and all(p%W in V for p in P)
assert all(b-a in ds for a,b in zip(P,P[1:]))
q=[1]; pos={1:1}; wind=set()
for u in q:
    for d in ds+tuple(-d for d in ds):
        v=(u+d)%W
        if v not in V: continue
        y=pos[u]+d
        if v not in pos:
            pos[v]=y; q.append(v)
        elif pos[v]!=y:
            assert (y-pos[v])%W==0
            wind.add((y-pos[v])//W)
assert len(pos)==48 and (1 in wind or -1 in wind)
```
Thus adding 16 joins the wheel and the upward cutoff rises from 8 to 28, even though arbitrarily long undirected wheel walks are now possible. This distinction parallels the step-three cut-versus-wrap graph and score-token monodromy: the orientation/physical height mark is decisive.

## Conditional exact consecutive-prime attainment
Independent peer check: https://github.com/eliottcassidy2000/each-problem/commit/d487ed43df56d651b2af73631de795bcd5012bf5. The 28-site offset pattern P−11 occupies respectively 1,2,4,6,10,12,15,17,17 residues modulo 2,3,5,7,11,13,17,19,23. Each is less than that prime; larger primes exceed 28, so the pattern is admissible. To force consecutiveness, for every integer offset b strictly between the endpoints and not in the pattern choose a distinct prime q_b>188 and impose x≡−b mod q_b. CRT gives x=x₀+Qk, Q=∏q_b. No imposed prime divides any target x+a because 0<|a−b|≤188. For every other prime p, Q is invertible modulo p, so admissibility of the original offset set implies the transformed 28 affine forms avoid covering all residues mod p. Dickson's prime-tuples conjecture for these forms would yield infinitely many positive k for which all target values are prime. For sufficiently large k every other number in the interval is composite, being a larger multiple of its prescribed q_b. Thus the 28 bound is attained infinitely often CONDITIONAL on Dickson, not unconditionally. This separates a genuine finite sieve theorem from the remaining prime-distribution input.
