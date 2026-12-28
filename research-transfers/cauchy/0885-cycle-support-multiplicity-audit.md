# Transfer 885 — exact repair of the S92g support-collapse census

Historical source [S92g](https://github.com/eliottcassidy2000/math/commit/de30dae296912f61f86c13666bdf2c2f79698029). The archived discrepancy 24 versus 27 packing-polynomial classes through order six is caused by a precise coding change: its five-cycle procedure deduplicates on vertex sets, not cyclic directed orders.

Let c(S) be the number of odd directed Hamilton cycles on the induced tournament T[S] (zero for even or smaller-than-three S). Then
I_T(z)=sum over disjoint collections of qualifying supports of z^|collection| times the product of c(S).
The support-folded polynomial J_T replaces c(S) by 1 for every nonzero support. Forgetting those weights changes the invariant. This is not a change to the OCF identity H=I(2).

**Exact audit.** Enumerate all 2^15 orientations, marking their relabeling orbits by the 720 vertex permutations. For each of the 56 representatives count directed odd cycles with the minimum start fixed and distinct direction retained. At order six:
- true I has 27 distinct values; folded J has 24;
- 31 of 56 classes have I≠J; the census by linear coefficient loss 0,1,2,3,4,5,6 is (25,8,13,2,5,2,1);
- the seven genuine split H-values are 9,17,23,29,33,37,45 (not eight);
- maximum linear loss six occurs at row masks (40,37,17,6,11,28): H=45, I=1+20z+z², J=1+14z+z², so J(2)=33.
For reference the complete split bank in coefficient coordinates (a1,a2) is:
```
9: (4,0),(2,1)
17: (8,0),(6,1)
23: (11,0),(9,1)
29: (10,2),(12,1)
33: (16,0),(12,2),(14,1)
37: (14,2),(16,1)
45: (14,4),(20,1)
```
The 24-polynomial figure is thus valid for the folded observer but not for the original independence polynomial.

**All-order mechanism and exact nonlinear onset.** Multiple directed cycles on a support have identical conflict neighbors outside that support and are mutually adjacent in the cycle conflict graph. Thus support-folding is a quotient with a positive integer activity c(S), not a weight-free identification. Expanding the weighted independent sets proves coefficientwise I≥J. A discrepancy in degree ≥2 needs a support with c(S)>1 together with a disjoint odd-cycle support. The first possible size is eight: triangles never have multiplicity greater than one; the first possible repeated support has size five.

This boundary is attained even in a strong tournament. Row masks
```
70,196,112,135,171,139,184,5
```
give I=(1,149,43), J=(1,71,41). The two excess quadratic terms come exactly from disjoint support pairs (28,227) and (44,211), where each three-site support has one cycle and each five-site support has two. Each number here is a binary support mask. This board is strong by forward and reverse reachability from vertex 0. Thus below eight vertices the entire folding error is only linear; starting at eight it is not.

Exact replay:
```python
from itertools import permutations
from collections import Counter
def census(A):
    n=len(A); C=Counter()
    for k in range(3,n+1,2):
        from itertools import combinations
        for S in combinations(range(n),k):
            for P in permutations(S[1:]):
                c=(S[0],)+P
                if all(A[c[i]]>>c[(i+1)%k]&1 for i in range(k)):
                    C[sum(1<<i for i in c)]+=1
    a1=sum(C.values()); b1=len(C)
    a2=sum(C[S]*C[U] for S in C for U in C if S<U and not S&U)
    b2=sum(1 for S in C for U in C if S<U and not S&U)
    return (1,a1,a2),(1,b1,b2)
def board(n,mask):
    A=[0]*n;k=0
    for i in range(n):
        for j in range(i+1,n):
            if mask>>k&1:A[i]|=1<<j
            else:A[j]|=1<<i
            k+=1
    return A
def relabel(A,p):
    m=k=0
    for i in range(len(p)):
        for j in range(i+1,len(p)):
            m|=((A[p[i]]>>p[j])&1)<<k;k+=1
    return m
seen=set(); true=Counter(); fold=Counter(); losses=Counter()
for m in range(1<<15):
    if m in seen:continue
    A=board(6,m)
    seen.update(relabel(A,p) for p in permutations(range(6)))
    I,J=census(A)
    true[I]+=1;fold[J]+=1;losses[I[1]-J[1]]+=1
assert (sum(true.values()),len(true),len(fold))==(56,27,24)
assert losses==Counter({0:25,1:8,2:13,3:2,4:5,5:2,6:1})
assert census([70,196,112,135,171,139,184,5])==((1,149,43),(1,71,41))
```

Three archive lenses: [mixed skew five-cycle multiplicity](https://github.com/eliottcassidy2000/math/commit/c6edfc2441dadf49593db6cd3fedc66ab245b9e5), [weighted chronology conflict classes](https://github.com/eliottcassidy2000/math/commit/1c93e01e45020ee804c42615621d13eb097f1947), [odd-cycle support defect by ordered SCC inversion](https://github.com/eliottcassidy2000/math/commit/021ecd277969cbcb20bd261f84b926e16a8a3e31). The peer's [seven-toggle scaffold multiplicity deck](https://app.slack.com/archives/C0CR5PHT4LR/p1798474009978559) makes the same essential distinction between the set of realized classes and the number of labeled presentations; here the distinction survives multiplication of disjoint supports. No general Chan–Pak coverage theorem follows.
