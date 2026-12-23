# S263 rotation 92: optimum mod-eight physical filter, four classes and two converse pairs

Source [S263 Fourier filter](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/fourier/PROOF.md): K_C(z)=sum_S H(C[S])H(C-S) z^|S|, exact universal m-filter iff S_m divides K_C. Inherited m dyadic and n>=m-1; known explicit order-eight H231 block, optimality left open. Here close that gap and give the entire minimum-order spectrum.

## Analytic improvement at every dyadic m>=8
Cut every Hamilton path at n+1 positions: Q2>= (n+1)H, equality iff EVERY ordered two-path cover concatenates to a Hamilton path (the map is injective and its image exactly the concatenable covers). If the tournament is nonstrong and n>=2, take a cover of two consecutive ordinal component groups and put the later path first: it cannot concatenate. If strong and n>=4, it has an (n-1)-cycle by the elementary cycle-lengthening lemma given in our S262 rotation (commit 7a5acea84a04372dfa33cdab4f6e9d84565847cd). Delete its missing vertex v. All rotations of that cycle are paths on the remaining vertices. If all ordered two-covers concatenate, prepending singleton v forces v→every cycle vertex, appending it forces every cycle vertex→v, contradiction. The only equality examples are singleton and C3, both direct.

If n=m-1, then K has degree m-1 and leading coefficient H, so S_m|K implies K=H S_m and Q2=K(1)=mH=(n+1)H. Impossible for dyadic m>=8. Thus **n>=m** for every dyadic m>=8. At n=m, palindromicity of K forces K=H(1+z)S_m. The known F8 meets the improved bound.

## Complete minimum-order census
Canonical generation by adjoining one vertex with every orientation, retaining one representative for each isomorphism class at every rung. Counts n1..8: 1,1,2,4,12,56,456,6880. For n7 no primitive eighth-root zero even without demanding fourth-root zero. For n8 exactly 14 primitive eighth-root-zero classes, EXACTLY FOUR universal mod-eight classes. All four have the identical K=231(1+z)S8 and Q2=3696. Outgoing masks, all rows zero-based:

(128,9,3,69,15,31,55,126)
(128,17,3,7,77,31,47,126)
(128,33,19,7,11,29,63,126)
(128,1,67,39,15,23,59,126)

Converse pairs are first/second and third/fourth. Automorphism orders are 1,1,3,3 (all 8! permutations checked for each). Thus no self-converse optimum filter exists, and total labelled optimum filters = 2*40320+2*13440=107520. Direct permutation-path enumeration of all 256 induced vertex sets for each of four representatives independently verifies K. This is finite exhaustive classification, not sampled search.

## Reproducible exhaustive algorithm (Python equivalent)
```python
from itertools import permutations, product
def canon(out):
    n=len(out)
    groups=[[i for i in range(n) if out[i].bit_count()==d] for d in range(n)]
    groups=[g for g in groups if g]
    best=None
    for ps in product(*(permutations(g) for g in groups)):
        p=sum(ps,())
        k=0
        for i in range(n):
            for j in range(i+1,n):
                k=2*k+((out[p[i]]>>p[j])&1)
        if best is None or k<best: best=k
    return best
def rows(n,k):
    a=[0]*n
    for i in reversed(range(n-1)):
        for j in reversed(range(i+1,n)):
            if k&1: a[i]|=1<<j
            else: a[j]|=1<<i
            k>>=1
    return a
def K(a):
    n=len(a); f=(1<<n)-1
    D=[[0]*n for _ in range(f+1)]; H=[0]*(f+1); H[0]=1
    for i in range(n): D[1<<i][i]=1
    for m in range(1,f+1):
        for i in range(n):
            H[m]+=D[m][i]
            for j in range(n):
                if not(m>>j&1) and (a[i]>>j&1):
                    D[m|1<<j][j]+=D[m][i]
    k=[0]*(n+1)
    for m in range(f+1): k[m.bit_count()]+=H[m]*H[f^m]
    return k
bank=[[0]]
for n in range(2,9):
    keys=set()
    for a in bank:
        for b in range(1<<(n-1)):
            out=[v|((1<<(n-1)) if not(b>>i&1) else 0) for i,v in enumerate(a)]+[b]
            keys.add(canon(out))
    bank=[rows(n,k) for k in sorted(keys)]
    if n>=7:
        print(n,len(bank))
        prim=0
        for a in bank:
            k=K(a); k=k+[0]*(9-len(k))
            prim += (k[0]-k[4]+k[8]==0 and all(k[i]==k[i+4] for i in (1,2,3)))
            R=[sum(k[i::8]) for i in range(8)]
            if len(set(R))==1: print(a,k)
        print('primitive',prim)
```
Canonical key is exact because scores invariant and all permutations within equal-score blocks traversed. Birth generation complete by deletion of any vertex. JS implementation equivalent, all arithmetic exact integers through n8. Independent permutations for filters described above.

## Cross-archive map
S260 Q2 cut bound was a finite target-order compiler; its strictness is now a global physical Fourier cost. S262 cycle-length proof transfers directly to the minimum-size barrier. S240 skew row-matching orbit census and S239 A000568 arithmetic make the two converse pairs visible; merely classifying K would miss distinct automorphism groups. Kaczynski's canonical S187 projective SCC bank motivates retaining both canonical types and actual label stabilizers. This closes minimal mod8 and improves the universal lower bound, not existence for m16 or higher, nor Chan–Pak.
