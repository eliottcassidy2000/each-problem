# A coaxial-cut twist repairs the Petersen reflection debt

The [literal-spoke theorem](https://github.com/eliottcassidy2000/each-problem/commit/8ee701a75e41b187daecd89789696572c65c5e4a) proved 40 unavoidable reflection failures for the old register. There is a 2,000-address replacement, with exactly the same oriented rotation action, admitting a fully dihedral, cut-preserving tree code.

Use the usual two pentagonal rails of steps 1 and 2 on labels modulo 5. Mark S, the chosen spoke set, and cuts e,f. Say the packet is **coaxial** if e,f have the same midpoint z modulo 5, S is invariant under reflection about z, and z belongs to S. On such a packet replace the physical spoke r by its offset r−z, read as a *rotation-only* index (unchanged under reflection). On every other packet retain the ordinary physical spoke. For g(i)=s i+k the two rules are r→r+(s−1)z+k and r→s r+k, respectively. The packet condition is invariant, and the first rule follows from the invariant offset, so this is an action. It differs from the old reflection on exactly 40 addresses: at each of five axes the two invariant 3-sets contribute two changes each, and the invariant 5-set contributes four. The fixed-code counts become 1,3,3,5, precisely those of the tree packet. Omitting the z∈S guard instead gives 20 fixed codes per reflection, so the central spoke is essential.

Compatibility still means the same S and absence of e,f. Match the 206 dihedral orbits: an orbit with representative c can be matched to one with representative t iff some g(t) is compatible with c and has the identical stabilizer subgroup. This condition lets the entire matching lift bijectively and equivocariantly. The following finite certificate finds a perfect matching and verifies all 20,000 equivariance identities and all 2,000 physical cut constraints. It is a code using a matching, not yet a matching-free local surgery.

```python
from itertools import combinations
E = [(i,(i+1)%5) for i in range(5)] + [(i+5,(i+2)%5+5) for i in range(5)] + [(i,i+5) for i in range(5)]
idx = {frozenset(e):j for j,e in enumerate(E)}
G = [(s,k) for s in (1,-1) for k in range(5)]
def v(x,g):
    s,k=g
    return 5*(x//5)+(s*(x%5)+k)%5
P = {g:[idx[frozenset(v(x,g) for x in e)] for e in E] for g in G}
def tree_act(t,g):
    return frozenset(P[g][i] for i in t)
def code_act(c,g):
    S,r,e,f = c
    s,k=g
    z=3*sum(E[e])%5
    coax = z==3*sum(E[f])%5 and z in S and all((2*z-i)%5 in S for i in S)
    return (frozenset(v(i,g) for i in S), (r+(s-1)*z+k if coax else s*r+k)%5, P[g][e],P[g][f])
T=[]
for t in combinations(range(15),9):
    p=list(range(10))
    def root(x):
        while p[x]!=x: x=p[x]
        return x
    for j in t:
        a,b=map(root,E[j])
        if a==b: break
        p[a]=b
    else: T.append(frozenset(t))
C=[(frozenset(S),r,e,f) for n in range(1,6) for S in combinations(range(5),n)
   for r in S for e in range(5) for f in range(5,10)]
def reps(X,act):
    seen=set()
    for x in X:
        if x not in seen:
            seen.update(act(x,g) for g in G)
            yield x
def stab(x,act): return tuple(g for g in G if act(x,g)==x)
def compatible(c,t):
    S,r,e,f=c
    return e not in t and f not in t and S==frozenset(j-10 for j in t if j>=10)
C0,T0=list(reps(C,code_act)),list(reps(T,tree_act))
assert len(C0)==len(T0)==206
targets=[]
for t in T0: targets.append([(u,stab(u,tree_act)) for u in dict.fromkeys(tree_act(t,g) for g in G)])
adj=[]
for c in C0:
    H=stab(c,code_act)
    adj.append([(j,next(u for u,K in O if H==K and compatible(c,u)))
                for j,O in enumerate(targets) if any(H==K and compatible(c,u) for u,K in O)])
M={}
def aug(i,seen):
    for j,u in adj[i]:
        if j in seen: continue
        seen.add(j)
        if j not in M or aug(M[j][0],seen):
            M[j]=(i,u)
            return True
    return False
assert all(aug(i,set()) for i in range(len(C0)))
F={code_act(C0[i],g):tree_act(u,g) for i,u in M.values() for g in G}
assert len(F)==len(set(F.values()))==len(C)==len(T)==2000
assert all(compatible(c,F[c]) and all(F[code_act(c,g)]==tree_act(F[c],g) for g in G) for c in C)
```
