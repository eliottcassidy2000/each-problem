# All-order deletion-increment inverse through 24, with logarithmic physical certificates

Status: proved finite reduction for arbitrary positive increment and exact exhaustion through 24 (all tournament orders). Extends [S214 forced shuffle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md), which classified increments 2,4,6,8. No ambient new forbidden Hamiltonian-path count.

Let a marked extension T have parent h=H(T−v), child H(T)=h+2k with k≥1. The S214 shuffle gives h≤4k−1, H(T)≤6k−1. Since singleton components contribute one and a positive marked increment cannot involve a singleton component, remove every singleton strong component; this leaves both parent and child counts unchanged. For every nontrivial strong component C of order s, [Busch's theorem](https://doi.org/10.37236/1141) implies H(C)≥3^(s/3): exactly at s=3, and for s≥4 because 5^((s−1)/3)≥3^(s/3). Components multiply, so the *entire* resulting marked witness has at most

    floor(3 log_3(6k−1))

vertices. In particular every positive increment fiber admits a complete finite inverse of quasi-polynomial arithmetic cost 2^O((log k)^2) by enumerating labelled tournaments with this bound and all marked vertices, and evaluating each using subset DP. The inverse is an exact physical graph compiler for the increment fiber, not a compiler for all odd total counts. Arbitrarily padded singleton components do not add new answers.

## 1. Smaller core exhaustion and exact table

Let S be the child strong component containing v, and g the product of all other strong-component H's. Then k=g d, 2d=H(S)−H(S−v), and h=gH(S−v). For k≤12, H(S)≤71, so the exact strong minimum (Busch) excludes order 9 or more (H≥75). Thus all strong marked cores have order at most 8.

External g is an odd divisor of k, hence at most 11. The possible values in this range are 1,3,5,9,11. All have witnesses (1 by empty component bank; 3 and 5 by small strong cores; 9 as two triangles; 11 by a size-five strong tournament). The missing 7 can be excluded for this argument directly: its component product would require one strong component of H=7, which by Busch has order at most 4, while the only strong H at orders 3,4 are 3,5. Those small facts are also checked by the core census.

The following parent sets are complete, including arbitrarily large ambient order:

| positive increment | possible parent counts |
|---:|---|
| 2 | 1, 3 |
| 4 | 1, 5 |
| 6 | 3, 5, 9 |
| 8 | 1, 5, 9, 11 |
| 10 | 1, 3, 5, 9, 13, 15, 17 |
| 12 | 3, 5, 11, 13, 15, 17, 19 |
| 14 | 1, 3, 5, 9, 11, 15, 17, 19, 23 |
| 16 | 1, 9, 13, 15, 17, 19, 23, 29 |
| 18 | 1, 5, 9, 11, 13, 15, 17, 19, 23, 25, 27, 33 |
| 20 | 3, 5, 9, 13, 15, 19, 23, 25, 29, 31, 33 |
| 22 | 1, 3, 9, 11, 15, 17, 23, 29, 31, 33, 35, 39 |
| 24 | 1, 3, 5, 9, 11, 13, 15, 17, 19, 23, 25, 27, 29, 31, 33, 35, 37 |

In particular the next rung after 8 includes 7 parent values, then 7,9,8,12,11,12,17. These are finite *increment-fiber* lists, not ambient H exclusions; parent 7 is not in any of them.

## 2. Exhaustive marked-core replay

Rather than exhaust 2^28 labelled 8-boards, enumerate the 1,2,4,12,56,456 isomorphism classes of base orders 2,…,7 using explicit permutation-orbit marking. Add one marked vertex in every possible way to each base representative. This visits every marked strong child up to order 8: any child minus its marked vertex has such a representative, and its incidences transfer by the parent isomorphism. Test strongness, compute H via endpoint subset DP, and retain increments 2…24. This examines 62,420 extensions (53,734 strong); the first four rows reproduce S214 exactly. The following standard Python replay has no external database dependence. The explicit permutation generation is slow but finite; the counts above were produced with an independent JS implementation of this procedure.

```python
from itertools import permutations
def pairs(n): return [(i,j) for j in range(1,n) for i in range(j)]
def adj(n,b):
    A=[0]*n
    for k,(i,j) in enumerate(pairs(n)):
        if b>>k&1: A[i]|=1<<j
        else: A[j]|=1<<i
    return A
def reps(n):
    E=pairs(n); seen=bytearray(1<<len(E))
    maps=[]
    for p in permutations(range(n)):
        maps.append([(max(p[i],p[j])*(max(p[i],p[j])-1)//2+min(p[i],p[j]),p[i]>p[j]) for i,j in E])
    for b in range(len(seen)):
        if seen[b]: continue
        yield b
        for m in maps:
            v=0
            for j,(k,f) in enumerate(m): v|=(((b>>k)&1)^f)<<j
            seen[v]=1
def H(A):
    n=len(A); full=(1<<n)-1
    D=[[0]*n for _ in range(full+1)]
    for i in range(n): D[1<<i][i]=1
    for s in range(1,full+1):
        for i in range(n):
            if not D[s][i]: continue
            t=A[i]&~s
            while t:
                v=t&-t; t-=v; D[s|v][v.bit_length()-1]+=D[s][i]
    return sum(D[-1])
def strong(A):
    n=len(A); full=(1<<n)-1
    for rev in (False,True):
        r=1; prev=0
        while prev!=r:
            prev=r
            for i in range(n):
                if prev>>i&1: r |= ((full^A[i])&~(1<<i)) if rev else A[i]
        if r!=full: return False
    return True
core=[set() for _ in range(13)]; total=0; st=0
for n in range(3,9):
    for b in reps(n-1):
        h=H(adj(n-1,b))
        for a in range(1<<(n-1)):
            A=adj(n,b|(a<<((n-1)*(n-2)//2))); total+=1
            if not strong(A): continue
            st+=1; k=(H(A)-h)//2
            if 1<=k<=12: core[k].add(h)
for k in range(1,13):
    ans={g*h for g in (1,3,5,9,11) if k%g==0 for h in core[k//g]}
    print(2*k,sorted(ans))
print(total,st)
```

### Literal witnesses (machine-readable)

Each entry is [parent h, {g,n,mask,parent,child}] with mask in the *child* core ordering (i,j) for j increasing, then i increasing, bit 1 means i→j; the marked v is n−1. Take the ordinal product of that core with any external g witness. This gives all 94 positive entries without relying on a symbolic scalar synthesis.

```json
[[[1,{"g":1,"n":3,"mask":2,"parent":1,"child":3}],[3,{"g":1,"n":4,"mask":10,"parent":3,"child":5}]],[[1,{"g":1,"n":4,"mask":8,"parent":1,"child":5}],[5,{"g":1,"n":5,"mask":264,"parent":5,"child":9}]],[[3,{"g":3,"n":3,"mask":2,"parent":1,"child":3}],[5,{"g":1,"n":5,"mask":72,"parent":5,"child":11}],[9,{"g":3,"n":4,"mask":10,"parent":3,"child":5}]],[[1,{"g":1,"n":5,"mask":64,"parent":1,"child":9}],[5,{"g":1,"n":5,"mask":136,"parent":5,"child":13}],[9,{"g":1,"n":6,"mask":16448,"parent":9,"child":17}],[11,{"g":1,"n":6,"mask":16456,"parent":11,"child":19}]],[[1,{"g":1,"n":5,"mask":192,"parent":1,"child":11}],[3,{"g":1,"n":5,"mask":194,"parent":3,"child":13}],[5,{"g":5,"n":3,"mask":2,"parent":1,"child":3}],[9,{"g":1,"n":6,"mask":12352,"parent":9,"child":19}],[13,{"g":1,"n":6,"mask":16465,"parent":13,"child":23}],[15,{"g":5,"n":4,"mask":10,"parent":3,"child":5}],[17,{"g":1,"n":7,"mask":525312,"parent":17,"child":27}]],[[3,{"g":3,"n":4,"mask":8,"parent":1,"child":5}],[5,{"g":1,"n":6,"mask":4104,"parent":5,"child":17}],[11,{"g":1,"n":6,"mask":1096,"parent":11,"child":23}],[13,{"g":1,"n":6,"mask":1105,"parent":13,"child":25}],[15,{"g":3,"n":5,"mask":264,"parent":5,"child":9}],[17,{"g":1,"n":7,"mask":1049619,"parent":17,"child":29}],[19,{"g":1,"n":7,"mask":1999880,"parent":19,"child":31}]],[[1,{"g":1,"n":6,"mask":9216,"parent":1,"child":15}],[3,{"g":1,"n":6,"mask":9218,"parent":3,"child":17}],[5,{"g":1,"n":6,"mask":1032,"parent":5,"child":19}],[9,{"g":1,"n":6,"mask":1088,"parent":9,"child":23}],[11,{"g":1,"n":6,"mask":8264,"parent":11,"child":25}],[15,{"g":1,"n":7,"mask":1934338,"parent":15,"child":29}],[17,{"g":1,"n":7,"mask":525331,"parent":17,"child":31}],[19,{"g":1,"n":7,"mask":1049608,"parent":19,"child":33}],[23,{"g":1,"n":7,"mask":1999936,"parent":23,"child":37}]],[[1,{"g":1,"n":6,"mask":1024,"parent":1,"child":17}],[9,{"g":1,"n":6,"mask":9280,"parent":9,"child":25}],[13,{"g":1,"n":6,"mask":4177,"parent":13,"child":29}],[15,{"g":1,"n":6,"mask":2128,"parent":15,"child":31}],[17,{"g":1,"n":7,"mask":787456,"parent":17,"child":33}],[19,{"g":1,"n":7,"mask":525320,"parent":19,"child":35}],[23,{"g":1,"n":7,"mask":1049664,"parent":23,"child":39}],[29,{"g":1,"n":8,"mask":237010963,"parent":29,"child":45}]],[[1,{"g":1,"n":6,"mask":5120,"parent":1,"child":19}],[5,{"g":1,"n":6,"mask":2056,"parent":5,"child":23}],[9,{"g":9,"n":3,"mask":2,"parent":1,"child":3}],[11,{"g":1,"n":6,"mask":4168,"parent":11,"child":29}],[13,{"g":1,"n":6,"mask":20561,"parent":13,"child":31}],[15,{"g":3,"n":5,"mask":72,"parent":5,"child":11}],[17,{"g":1,"n":7,"mask":33811,"parent":17,"child":35}],[19,{"g":1,"n":7,"mask":1606664,"parent":19,"child":37}],[23,{"g":1,"n":7,"mask":525329,"parent":23,"child":41}],[25,{"g":1,"n":7,"mask":1049681,"parent":25,"child":43}],[27,{"g":9,"n":4,"mask":10,"parent":3,"child":5}],[33,{"g":1,"n":8,"mask":67141632,"parent":33,"child":51}]],[[3,{"g":1,"n":6,"mask":11266,"parent":3,"child":23}],[5,{"g":5,"n":4,"mask":8,"parent":1,"child":5}],[9,{"g":1,"n":6,"mask":10304,"parent":9,"child":29}],[13,{"g":1,"n":6,"mask":5201,"parent":13,"child":33}],[15,{"g":1,"n":7,"mask":787458,"parent":15,"child":35}],[19,{"g":1,"n":7,"mask":1836040,"parent":19,"child":39}],[23,{"g":1,"n":7,"mask":1606673,"parent":23,"child":43}],[25,{"g":5,"n":5,"mask":264,"parent":5,"child":9}],[29,{"g":1,"n":7,"mask":1934469,"parent":29,"child":49}],[31,{"g":1,"n":8,"mask":203456667,"parent":31,"child":51}],[33,{"g":1,"n":8,"mask":262176776,"parent":33,"child":53}]],[[1,{"g":1,"n":6,"mask":3072,"parent":1,"child":23}],[3,{"g":1,"n":6,"mask":3074,"parent":3,"child":25}],[9,{"g":1,"n":6,"mask":4162,"parent":9,"child":31}],[11,{"g":11,"n":3,"mask":2,"parent":1,"child":3}],[15,{"g":1,"n":6,"mask":6224,"parent":15,"child":37}],[17,{"g":1,"n":7,"mask":918528,"parent":17,"child":39}],[23,{"g":1,"n":7,"mask":1737745,"parent":23,"child":45}],[29,{"g":1,"n":7,"mask":1049733,"parent":29,"child":51}],[31,{"g":1,"n":7,"mask":1934466,"parent":31,"child":53}],[33,{"g":11,"n":4,"mask":10,"parent":3,"child":5}],[35,{"g":1,"n":8,"mask":203456714,"parent":35,"child":57}],[39,{"g":1,"n":8,"mask":262176832,"parent":39,"child":61}]],[[1,{"g":1,"n":7,"mask":819200,"parent":1,"child":25}],[3,{"g":3,"n":5,"mask":64,"parent":1,"child":9}],[5,{"g":1,"n":6,"mask":5128,"parent":5,"child":29}],[9,{"g":1,"n":6,"mask":2112,"parent":9,"child":33}],[11,{"g":1,"n":7,"mask":524360,"parent":11,"child":35}],[13,{"g":1,"n":6,"mask":2129,"parent":13,"child":37}],[15,{"g":3,"n":5,"mask":136,"parent":5,"child":13}],[17,{"g":1,"n":7,"mask":263168,"parent":17,"child":41}],[19,{"g":1,"n":7,"mask":1934344,"parent":19,"child":43}],[23,{"g":1,"n":7,"mask":1573952,"parent":23,"child":47}],[25,{"g":1,"n":7,"mask":33873,"parent":25,"child":49}],[27,{"g":3,"n":6,"mask":16448,"parent":9,"child":17}],[29,{"g":1,"n":8,"mask":134250515,"parent":29,"child":53}],[31,{"g":1,"n":7,"mask":1049730,"parent":31,"child":55}],[33,{"g":3,"n":6,"mask":16456,"parent":11,"child":19}],[35,{"g":1,"n":8,"mask":134250698,"parent":35,"child":59}],[37,{"g":1,"n":8,"mask":262176840,"parent":37,"child":61}]]]
```

## 3. Cross-session connections and next question

- [March S4 perspectives versus classes](https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6): rooted extension relations are many-to-many; this census keeps every incidence from each parent representative rather than identifying perspectives with classes.
- [July S118 nonmonotone first-gap arithmetic](https://github.com/eliottcassidy2000/math/commit/49655361494cc6581fee544ddae93b9db5a18944): a threshold on height does not decide a discrete gap. Here the logarithmic certificate bound makes the finite inverse complete, while the actual lists remain irregular.
- [July S21 Kikuchi level-slice and named even covers](https://github.com/eliottcassidy2000/math/commit/f3528a7bba2e36094dafbb88a4723d1063d980da): the perspective chart retains named extension edges before quotienting; that is the analogue of preserving the level-slice labels.
- [Lagrange's reflected extreme-support collision law](https://github.com/eliottcassidy2000/each-problem/commit/924f3d30c3781186fd66a03cf89541196f6a818d): arithmetic collision and low increment both bound a physical address rather than just a scalar. Here the marked-core length is logarithmic independently of padding.

Next: prove a structural formula for the allowed parent sets as k grows, especially the near-upper frontier h≈4k−1. This packet establishes the exact finite decision mechanism, not the asymptotic shape of all its lists.
