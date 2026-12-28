# Transfer 513 (S71e): exact all-order small odd-cycle budget and first fixed-budget Hamilton ambiguity

Source: https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c . The archived conjecture that alpha1=3 always forces alpha2=2 misses the three-C3 ordered join at nine sites. The actual classification extends to alpha1<=10 at every tournament order, using a finite strong-core bank.

## Global size bound

Write I_T(z) for the independence polynomial of actual odd directed cycles, and alpha1 for their total count. Strong-component decomposition gives the product of the component polynomials; alpha1 adds and H=I(2) multiplies. Singleton components contribute 1. For a strong tournament on n>=3, c_k>=n-k+1 for all k=3,...,n. Indeed Moon's vertex-pancyclicity gives an induced strong (n-1)-vertex subboard (support of an (n-1)-cycle), and a k-cycle through the omitted vertex; induction proves the assertion. See Moon's original theorem cited by Alspach https://doi.org/10.4153/CMB-1967-028-6 and the proof in Bang-Jensen/Gutin, Theorem 1.5.1 https://www.math.ucdavis.edu/~saito/data/digraphs/bang-jensen-gutin_digraph-book.pdf#page=37 . Summing over odd k yields alpha1>=floor((n-1)^2/4). Thus alpha1<=10 implies every strong component has at most seven vertices. The approach is a global resource constraint, not extrapolation from small total order.

## Exact strong core bank

All labeled strong tournaments up to six were enumerated. At seven only c3=5 or 6 can qualify, since c3>=5, c5>=3 and c7>=1. All 2^21 orientations were tested; 270144 passed c3 filter, of which 99120 were strong. These yield precisely the following distinct polynomial factors, with minimum possible strong size in parentheses. Counts below are labeled, not isomorphism classes.

|order|alpha1, alpha2 : count|
|---|---|
|3|1,0:2|
|4|2,0:24|
|5|4,0:240; 5,0:120; 6,0:120; 7,0:64|
|6|6,1:720; 7,0:1440; 8,0:720; 9,0:1440; 9,1:1440; 10,2:720|
|7|9,3:5040; 10,2:10080|

No alpha3 can occur on these strong sizes. The literal factor list is P=1+z (3), Q=1+2z (4), R_j=1+jz for j=4,5,6,7 (5), j=8,9 (6), S6=1+6z+z² (6), S9=1+9z+z² (6), T9=1+9z+3z² (7), S10=1+10z+2z² (6). The four quadratics are irreducible over Q by nonsquare discriminants. Every product of these factors of total linear coefficient <=10 occurs by ordered joins; no other polynomial can occur. Unique factorization also shows that the minimum order is the sum of the minimum sizes of the factors. At fixed alpha1=k the exact number of distinct polynomials is the coefficient of t^k in
1/[(1-t)(1-t²)(1-t⁴)(1-t⁵)(1-t⁶)^2(1-t⁷)(1-t⁸)(1-t⁹)^3(1-t^10)].
For k=0..10 these counts are **1,1,2,2,4,5,9,11,17,23,33**.

In particular alpha1=3 gives exactly PQ (order>=7, alpha2=2, H=15) and P³ (order>=9, alpha2=3, alpha3=1, H=27). The archive's small-order observation is valid only below nine. Also H=7 impossible: alpha1<=3 and neither these nor the preceding factors give 7.

## First fixed-alpha1 Hamilton ambiguity

Evaluating every finite product above at z=2, the counts of distinct H at each k=0..10 are 1,1,2,2,4,5,9,11,17,23,31. Thus H determines I among tournaments with the same alpha1 through k=9, but **first fails at k=10**, with exactly two collision values:
* H=153: R4*S6 versus P²*R8, minimum orders 11 and 12 respectively.
* H=405: Q*R4² versus P³*R7, both minimum order 14.

These are all-order statements within the linear coefficient budget; e.g. transitive padding can align order for the first. This is stronger than a fixed-small-n lookup. It is not a claim that H alone determines the cycle packing polynomial or that all odd H occur.

The familiar H=21 exclusion can be read as a corollary of the same bank: H=21 forces alpha1<=10. No factor evaluation divides 21 except 3 (from P); a product using only that factor cannot give 21. This is an alternate finite-core proof of the already known exclusion, not a new unrestricted Chan–Pak solution.

## Replay

```python
from collections import Counter
from itertools import combinations
def bank(n):
    edges=list(combinations(range(n),2)); full=(1<<n)-1; hist=Counter()
    for mask in range(1<<len(edges)):
        A=[0]*n
        for k,(i,j) in enumerate(edges):
            if mask>>k&1: A[i]|=1<<j
            else:A[j]|=1<<i
        if n==7:
            c3=35-sum(d*(d-1)//2 for d in map(int.bit_count,A))
            if c3 not in (5,6): continue
        X=Y=1
        for _ in range(n):
            for j in range(n):
                if X>>j&1: X|=A[j]
                if A[j]&Y: Y|=1<<j
        if X!=full or Y!=full: continue
        C=[]
        for r in range(n):
            def dfs(u,s,l):
                if l>=3 and l%2 and A[u]>>r&1: C.append(s)
                if len(C)>10:return
                for v in range(r+1,n):
                    if A[u]>>v&1 and not s>>v&1: dfs(v,s|1<<v,l+1)
                    if len(C)>10:return
            dfs(r,1<<r,1)
            if len(C)>10:break
        if len(C)<=10:
            hist[len(C),sum(not (a&b) for a,b in combinations(C,2))]+=1
    return hist
for n in range(3,8): print(n,bank(n))
G=[("P",1,3),("Q",2,5),("R4",4,9),("R5",5,11),("R6",6,13),("R7",7,15),("R8",8,17),("S6",6,17),("R9",9,19),("S9",9,23),("T9",9,31),("S10",10,29)]
out=[{} for k in range(11)]
def products(i,k,H,labels):
    if i==len(G):
        out[k].setdefault(H,[]).append(labels); return
    name,w,h=G[i]
    for j in range((10-k)//w+1):products(i+1,k+j*w,H*h**j,labels+((name,j),) if j else labels)
products(0,0,1,())
assert [sum(map(len,r.values())) for r in out]==[1,1,2,2,4,5,9,11,17,23,33]
assert [len(r) for r in out]==[1,1,2,2,4,5,9,11,17,23,31]
assert list(sorted(h for h,l in out[10].items() if len(l)>1))==[153,405]
```

Three archive lenses: S71e simplex construction above, https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81 named disjoint-pair onset, and https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033 degree-dependent detection. The first fixed-budget ambiguity illustrates why preserving a global resource like alpha1 is not a complete scalar certificate, even though it reduces the search to a bounded core. Similar logic underlies the recent exact even-budget Collatz ghost classification.
