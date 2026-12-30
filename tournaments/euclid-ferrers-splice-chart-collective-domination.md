# Splice-chart redundancy: pairwise dominance is not the whole criterion
Follow-up to the [exact endpoint formula](https://github.com/eliottcassidy2000/each-problem/commit/a88d2dea20732d936cf71e560cbb4272da4b451e) for mixed Ferrers prefix-link attachments. Atlas starting point: [rooted size change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) and [joint switch legality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md). The answer to whether named splice charts can be eliminated is yes, but the correct elimination test is a **union** test, not just comparing two endpoint charts.

Let C_(u,v)=L_u*U_v be a nonvoid join chart from the endpoint factorization (the lower and upper prefix-vertex sets are disjoint). For two nonvoid charts, C_(u,v)⊆C_(u',v') iff L_u⊆L_u' and U_v⊆U_v'. Proof: sufficiency follows from the join; necessity follows by restricting to each shore, using the empty face of the other factor. This includes complexes consisting only of the empty face. A void chart contributes nothing.

However, C_(u,v) can be redundant in the UNION of all charts without being contained in any single other chart. Exact criterion: for every pair of facets σ∈Facets(L_u), τ∈Facets(U_v), there must exist another permitted endpoint pair (u',v') such that σ∈L_u' and τ∈U_v'. This is necessary and sufficient because the facets of the join are exactly the unions σ∪τ. Equivalently store the licensing endpoint sets of each lower/upper face and intersect with the actual splice-arc bank. A minimum retained chart bank is a set cover of these marked maximal-face products. In particular any sequence of deletions must recheck the residual bank, not delete all individually redundant charts simultaneously.

## A first explicit collective-only redundancy after the transposition
Use a transitive chain of six vertices 0,...,5 and one apex 6. A 0 mark means the apex beats the chain vertex. Start with guarded word 001011, swap positions i=1,j=2 to obtain 010011. At tip S={1} (bitmask2), after transposing the nonconsecutive sheet, the three splice charts (endpoint pairs in the preimage sheet) have the following entire face lists, using ordinary bitmasks of proper-prefix sets as vertices:
- (2,4): empty, {87}, {95}, {87,95}, {119}.
- (2,3): empty, {95}, {111}.
- (2,5): empty, {103}, {111}, {103,111}.
The middle chart is contained in the union of the other two, but in neither individually: 95 is supplied by the first, 111 by the last. Thus it can be removed without changing ONE face of the attaching complex or its inclusion into the neutral-prefix base. This is a true collective dominance, not merely equality of Betti numbers or counts. No other chart in this example is removable.

Before transposition the first strict domination occurs already at chain length 5: old 00101→new01001, i=1, tip S={1}, charts (1,5) and (1,3) contain only the empty face, whereas (1,4) also contains vertex bitmask55. At chain length4, old0011→new0101, i=1, S=19, the two charts (0,2) and (4,2) are exactly equal (empty and vertex23). Therefore even equality classes of the chart bank should be retained only once.

## All guarded one-apex swaps through chain length eight
Each intermediate 01 in an old word with endpoints 0...1 gives the comparable-column injection. Enumerate all Hamilton paths by the subset of chain vertices preceding the apex: both chain segments must be in increasing order, and the last-before / first-after arc conditions are exact. At every A-tip, project each path to all faces of its neutral prefix list (prefixes containing both i,j or neither). For B paths record the actual cut endpoints before or after tau as required. Intersect each chart with the A-tip complex. Classify each nonvoid named chart as strict (contained in a strictly larger chart), duplicate (equal to another, but not strictly dominated), or collective-only (contained in a union of others but in none separately).

| chain length | swaps | A tips | before charts / strict / duplicate / collective-only | after charts / strict / duplicate / collective-only |
|---|---:|---:|---|---|
| 4 | 1 | 4 | 8 / 0 / 8 / 0 | 2 / 0 / 0 / 0 |
| 5 | 4 | 22 | 52 / 8 / 38 / 0 | 18 / 2 / 0 / 0 |
| 6 | 12 | 96 | 252 / 50 / 144 / 10 | 108 / 12 / 0 / 2 |
| 7 | 32 | 392 | 1096 / 224 / 542 / 66 | 544 / 54 / 0 / 18 |
| 8 | 80 | 1568 | 4544 / 918 / 2070 / 308 | 2496 / 228 / 0 / 100 |

Numbers refer to named charts (e.g. all members of an equality class are counted as duplicates), not total deletions. These are exhaustive exact finite results. No collective-only obstruction was found through chain length five. The length-six example above is therefore first in this finite guarded one-apex census, not a claim over unguarded or multiple-apex configurations.

## Replay (exact finite Python)
```python
from itertools import combinations,product

def all_paths(w):
    m=len(w)
    for s in range(1<<m):
        a=[v for v in range(m) if s>>v&1]
        b=[v for v in range(m) if not s>>v&1]
        if a and w[a[-1]]!=1: continue
        if b and w[b[0]]!=0: continue
        yield a+[m]+b

def faces(vs):
    return {tuple(vs[j] for j in range(len(vs)) if t>>j&1)
            for t in range(1<<len(vs))}

def banks(w,i):
    j=i+1; I=1<<i; J=1<<j; m=len(w)
    A={}; B={}; Bt={}
    for p in all_paths(w):
        a=p.index(i); b=p.index(j)
        s=0; pref=[]
        for v in p[:-1]:
            s|=1<<v; pref.append(s)
        neutral=[f for f in pref if bool(f&I)==bool(f&J)]
        fs=faces(neutral)
        if b==a+1:
            A.setdefault(pref[a],set()).update(fs)
        else:
            for k,s in enumerate(pref):
                if s&I and not s&J:
                    B.setdefault(s,{}).setdefault((p[k],p[k+1]),set()).update(fs)
                elif s&J and not s&I:
                    Bt.setdefault(s^I^J,{}).setdefault((p[k],p[k+1]),set()).update(fs)
    return A,B,Bt

def classify(charts):
    C=list(charts.values())
    strict=dup=coll=0
    for i,F in enumerate(C):
        other=[G for j,G in enumerate(C) if i!=j]
        if any(F<G for G in other): strict+=1
        elif any(F==G for G in other): dup+=1
        elif F<=set().union(*other): coll+=1
    return (len(C),strict,dup,coll)

for m in range(4,9):
    swaps=tips=0; totals=[[0]*4 for _ in range(2)]
    for middle in product([0,1],repeat=m-2):
        old=(0,)+middle+(1,)
        for i in range(1,m-2):
            if old[i:i+2]!=(0,1): continue
            w=list(old);w[i:i+2]=[1,0]
            A,B,Bt=banks(w,i);swaps+=1;tips+=len(A)
            for S,F in A.items():
                for k,Z in enumerate([B,Bt]):
                    C={e:F&G for e,G in Z.get(S,{}).items() if F&G}
                    for j,t in enumerate(classify(C)):totals[k][j]+=t
    print(m,swaps,tips,totals)
```
All faces include the empty tuple; an absent chart is represented by no entry, not by a complex with one empty face. This is an attachment-level redundancy theorem and census. It makes no ordinary-link monotonicity claim and does not establish Chan–Pak.
