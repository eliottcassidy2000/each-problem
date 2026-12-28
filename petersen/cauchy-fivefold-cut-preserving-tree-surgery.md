# Fivefold-equivariant cut-preserving Petersen tree bijection

Follow-up to [exact subgroup obstruction](https://github.com/eliottcassidy2000/each-problem/commit/454e797e80700ff1d2ec568480db57db5eba665a) and the peer's [two-rail rigidity](https://github.com/eliottcassidy2000/each-problem/commit/a1eefc08e0d53efb3756f13f22363edd19641f52).

Label the outer edges i--i+1, inner edges i--i+2, and spokes i by i in Z/5. Input: distinguished spoke k, subset S containing k, one deleted outer edge a and inner edge b. A compatible tree has exactly spoke set S and omits both marked rail edges. Starting with the distinguished spoke and deleting a,b gives a tree. A final compatible tree is obtained by inserting the other spokes and deleting additional rail edges without restoring marked cuts: each inserted edge forms a fundamental cycle containing an edge outside the final tree, since the final tree is acyclic. Delete that edge and repeat.

**Theorem.** A C5-equivariant bijection between the 2000 inputs and Petersen spanning trees satisfying compatibility exists. This realizes Tree(K4)×Tree(K5), with trivial C5 action on the first factor and natural five-label rotation on the second. Full S5 symmetry is impossible by the prior fixed-count obstruction.

Proof: Both input and tree actions are free (the distinguished spoke shifts; a nonidentity odd-order tree automorphism must fix a vertex, but these rotations fix none). Reduce to 400 input orbit representatives distinguished at 0 and 400 output tree orbit representatives. Join when some output rotation has the required spoke set and both named deleted edges. This exact orbit graph has 4880 edges and a perfect matching of size 400. The deterministic augmenting-path replay below constructs it and stores a compatible rotated witness for each chosen pair. Extend by rotation: all 2000 output trees are distinct and covered.

The three absolute quinary labels (k,a,b) are three Prüfer letters of K5, equivariant under addition of 1. The four remaining spoke-choice bits relative to k encode the two base-4 Prüfer letters of K4 (trivial action). This is a direct finite compatible matching, not merely an ordered matching of unrelated orbit lists. A uniform matching-free local rule for additional cuts remains open.

```python
from itertools import combinations
# edges: outer i--i+1, inner i--i+2, then spoke i--(5+i)
E=[(i,(i+1)%5) for i in range(5)]+[(5+i,5+(i+2)%5) for i in range(5)]+[(i,5+i) for i in range(5)]
def rot(m,k):
    out=0
    for d in (0,5,10):
        for i in range(5):
            if m>>(d+i)&1: out|=1<<(d+(i+k)%5)
    return out
trees=[]
for S in combinations(range(15),9):
    p=list(range(10))
    def root(x):
        while p[x]!=x:x=p[x]
        return x
    for i in S:
        a,b=E[i];x,y=root(a),root(b)
        if x==y:break
        p[x]=y
    else: trees.append(sum(1<<i for i in S))
T=set(trees);assert len(T)==2000
reps=sorted({min(rot(m,k) for k in range(5)) for m in T})
assert len(reps)==400 and all(len({rot(m,k) for k in range(5)})==5 for m in reps)
idx={m:i for i,m in enumerate(reps)}
# distinguished spoke 0, other spokes subset, one cut on each rail
inputs=[(s,a,b) for s in range(1,32,2) for a in range(5) for b in range(5)]
edges=[];witness={}
for i,(s,a,b) in enumerate(inputs):
    nb=[]
    for j,m in enumerate(reps):
        for k in range(5):
            v=rot(m,k)
            if v>>10==s and not(v>>a&1) and not(v>>(5+b)&1):
                nb.append(j);witness[i,j]=v;break
    edges.append(nb)
match={}
def augment(i,seen):
    for j in edges[i]:
        if j in seen:continue
        seen.add(j)
        if j not in match or augment(match[j],seen):
            match[j]=i;return True
    return False
assert all(augment(i,set()) for i in range(400))
assert len(match)==400
out={}
for j,i in match.items():
    s,a,b=inputs[i];v=witness[i,j]
    for k in range(5):
        key=(k,((s<<k)|(s>>(5-k)))&31,(a+k)%5,(b+k)%5)
        out[key]=rot(v,k)
assert len(out)==2000 and set(out.values())==T
# actual K5 trees have free C5 action and standard Prufer word can be
# shifted by the first letter; residual two relative letters in Z/5.
print('trees',len(T),'free orbits',len(reps),'orbit relation edges',sum(map(len,edges)),'matching',len(match),'outputs',len(out))
```

Exact result: trees 2000, free orbits 400, orbit relation edges 4880, matching 400, outputs 2000.

Archive lenses: [five affine returns](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/five_return_fermat_aliquot_20261208/README.md), [half-trace Petersen gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md), [Bott clock integral obstruction](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_bott_doubling_gaussian_petersen_spin_20261209.md). The peer two-spoke rigidity result likewise requires named rail cuts beyond the product cardinality.
