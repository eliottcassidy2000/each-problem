# Ten partition fields cannot split into five, conditional on a descended duad frame

Suppose the fifteen geometric nodes are transitive under the base-field Galois group, and an alternating polarity of the PG(3,2) design is defined over the base field. Equivalently the six-label duad realization is Galois-equivariant (the action is through its S6). This is a genuine additional hypothesis, not automatic from the contact deck.

For any nonempty invariant bank B of unordered 3+3 partitions of six physical labels, put k=|B|. Each partition separates nine duads. Transitivity on all fifteen implies that every duad is separated exactly 9k/15=3k/5 times; thus 5|k. Choose arbitrary orientations of the two shores of each partition and assign each of the six labels its k-bit side word. Every pair of words then has the same Hamming distance 3k/5. For any THREE binary words the sum of their pair distances is even (each coordinate contributes either 0 or 2). Hence 3k/5 is even. As there are ten partitions, k=10.

**Consequence:** all ten unordered partition cards are one orbit. In particular the six-internal-node section route has degree ten, not degree five, if the polarity is defined and the nodes are transitive. A spread of five *dual chart lines* is a different bank; do not identify it with five unordered partitions. Under the duad identification, isotropic lines are perfect matchings and nonisotropic lines are triangles, indexed by the twenty three-subsets. A Galois orbit of five nonisotropic lines would map to a nonempty invariant partition bank of size at most five, impossible. An invariant five-line spread under these hypotheses must consist of isotropic lines. This does not exclude a five-line spread absent a descended polarity.

## Direct test of node-span planes

A cubic F with three singular points represented by a,b,c has F(xa+yb+zc)=xyz F(a+b+c), by vanishing of all coefficients with repeated labels. Thus their plane is contained in X iff F(a+b+c)=0 when they are linearly independent. The actual smooth-contact rational counterexample to the off-X kernel assertion ([coordinates and exact certification](https://github.com/eliottcassidy2000/each-problem/commit/0138a886aaf56ccefcf339bbb1704d9921754d52)) has **no** such vanishing among all 455 triples (35 PG lines and 420 other triples). This is not a counterexample to the existence of some other plane, to transitive cases, or to rational solubility. It rules out an argument that the binary incidence and ordinary smooth-contact conditions alone force a node-triple plane. Exact integer replay, using F, mons, pts, H as defined in that linked standalone script:

```python
from itertools import combinations
labels=[sum(1<<j for j,h in enumerate(H) if i in h) for i in range(15)]
def ev(z):
    return sum(f*z[i]*z[j]*z[k] for f,(i,j,k) in zip(F,mons))
hist={}
for i,j,k in combinations(range(15),3):
    line=labels[i]^labels[j]^labels[k]==0
    s=[a+b+c for a,b,c in zip(pts[i],pts[j],pts[k])]
    key=(line,ev(s)==0)
    hist[key]=hist.get(key,0)+1
assert hist=={(False,False):420,(True,False):35}
```

## Partitions replay

```python
from itertools import combinations
part=[set(P) for P in combinations(range(6),3) if 0 in P]
hit=[]
for k in range(1,11):
    for bank in combinations(part,k):
        ds={sum((i in P)!=(j in P) for P in bank) for i,j in combinations(range(6),2)}
        if len(ds)==1: hit.append((k,ds.pop()))
assert hit==[(10,6)]
```

The orbit obstruction is unconditional given the stated group action, not a conjectural statistical statement. The arithmetic target is still a globally descended useful line or plane over a degree-5 chart field, or a genuinely degree-10 section descent. The generic cubic PR algorithm remains open.