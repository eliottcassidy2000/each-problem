# Archive pass 793 (Opus S407): canonical positive Pfaffian gauge and the heptad modal split

Source [THM-1450, actual two scripts and outputs](https://github.com/eliottcassidy2000/math/commit/e602c4af2f2d9fd8050f2b6334681d8d81c27383). It finds the eleven skew-polynomial types of 7-tournaments, asks why eleven, and asks whether isoclinic is equivalent to Paley at every prime p=3 mod4. The literal polynomial is x(x²+7)(x⁴+14x²+17). Its modal role is verified below. The archived numerical Gauss sum is correct, but its nsimplify intermediate "8i/3" is not the exact i√7.

## General canonical gauge

Let S be the skew sign matrix of an odd n-tournament. Over F2 every even-size principal submatrix of order 2r is J+I, whose square is I, because J²=0 in this even dimension. Thus every such determinant is odd, and every maximal Pfaffian is an odd, nonzero integer. In particular rank(S)=n-1. The signed principal Pfaffian vector v_i=(-1)^i Pf(S with row/column i deleted) spans its nullspace, by Pfaffian expansion (indices start at 0). This yields a **unique positive-kernel switching gauge**: choose diagonal D with entries signs of v_i, then DSD annihilates |v|. Divide by gcd(|v_i|) for the primitive positive integer weight vector w. Changing the global sign of v changes D by -1 and does not change DSD. Because the kernel is one-dimensional and each coordinate nonzero, any switching making the kernel strictly positive is this gauge.

The gauge is natural under vertex permutations. It recovers a weighted balanced tournament: at each vertex the sum of weights of out-neighbors equals the sum of weights of in-neighbors, each equal to (sum w - w_i)/2. Ordinary regularity is precisely w=(1,...,1). Every labeled switching class has exactly one such positively weighted representative, and at most one ordinary regular representative. The largest principal characteristic coefficient is c_1=g² sum w_i², where g=gcd(|v_i|). This observer forgets the individual marked weights.

## Exact 7-site classification

Use root gauge S_0i=+1 for i>0, which is uniquely obtained by switching. Enumerate the 15 upper entries on vertices 1,...,6 in lexicographic order, bit 1 for +1. Use principal Pfaffian recurrence to obtain c3 (sum of squared size-4 Pfaffians) and c1 (sum of squared size-6 Pfaffians), not numerical eigenvalues. Sort the seven absolute maximal Pfaffians to add the kernel shape. For a representative of each observed (c3,c1,sorted Pfaffians) triple, generate its full S7 orbit and normalize the root gauge. The orbit count equals the entire frequency of that triple in every case; hence the twelve rows below are exactly the twelve unlabeled switching classes. The stabilizer order is 7!/frequency, also the automorphism group size of the canonical positive gauge.

mask | c3 / c1 | sorted absolute Pfaffians | labeled switching classes | stabilizer
---|---|---|---:|---:
0 | 35 / 7 | 1,1,1,1,1,1,1 | 720 | 7
2 | 67 / 39 | 1,1,1,3,3,3,3 | 1680 | 3
4 | 83 / 23 | 1,1,1,1,1,3,3 | 5040 | 1
10 | 99 / 71 | 1,1,1,3,3,5,5 | 5040 | 1
12 | 99 / 7 | 1,1,1,1,1,1,1 | 1680 | 3
72 | 115 / 183 | 1,1,1,3,3,9,9 | 1680 | 3
73 | 115 / 119 | 1,1,1,3,3,7,7 | 5040 | 1
80 | 99 / 135 | 3,3,3,3,3,3,9 | 560 | 9
81 | 115 / 119 | 1,1,3,3,5,5,7 | 5040 | 1
140 | 115 / 55 | 1,1,1,1,1,5,5 | 1008 | 5
146 | 131 / 231 | 1,1,5,5,7,7,9 | 5040 | 1
1332 | 147 / 343 | 7,7,7,7,7,7,7 | 240 | 21

All 32,768 switching classes and 60,480 relabelings in the twelve representative orbits checked exactly. Therefore **eleven spectra occur because exactly one pair of distinct unlabeled switching classes collides**: the modal (115,119) splits into two rigid classes of 5,040 labeled switching classes each. The profiles (1,1,1,3,3,7,7) and (1,1,3,3,5,5,7) even have different positive weight sums, 23 and 25. This is a sharp marked refinement, not a claim that kernel shape and spectrum classify every higher order. The regularizable classes are exactly the three rows with constant absolute Pfaffian values (720+1680+240=2640 labeled regular representatives). The uniform primitive gauge of the isoclinic heptad uses the 7-vector before dividing out the factor seven.

## Isoclinic is equivalent to switching into a doubly regular tournament, not to Paley

For n odd, if all nonzero skew singular values equal sqrt(n), then SS^T=n(I-uu^T) for a unit nullvector u. The known diagonal entries n-1 force every u_i²=1/n. Switching to positive gauge therefore gives SS^T=nI-J and S1=0. For a regular tournament, agreement of rows at a pair counts twice the common out-neighborhood (common in-neighborhood has the same cardinality). Thus the off-diagonal Gram entry is 4c-(n-2); requiring -1 gives exactly c=(n-3)/4. Conversely a doubly regular tournament has this Gram identity, hence equal singular values. This is the exact all-order mechanism. It also proves uniqueness of the regular gauge, so a nonisomorphic doubly regular board cannot secretly be a switch of the Paley board once both are in positive gauge.

The first prime counterexample to the archive's Paley equivalence is n=19, from Brendan McKay's [doubly regular tournament catalogue](https://users.cecs.anu.edu.au/~bdm/data/digraphs.html) (one class at orders 3,7,11; two at 19). This uses the curator's classification for minimality; the counterexample itself is directly checked. Both 19-site boards in [the actual source data](https://users.cecs.anu.edu.au/~bdm/data/drtourn19.txt), upper-triangular row words, are:
```
111111111000000000111100001111100000110110011000111100011000111110110111010110011101010110011010110001011000011011011110101100101010110000111011001010100110001011000011101
111111111000000000111100001111100001101010010010111110101001011101110111011000110111010111010100110001011101001011011011101100101010110010011100100110100101110011000011101
```
Each row has outdegree nine, and every pair of distinct out-neighborhoods has intersection four (verified all pairs). We then counted actual directed Hamilton paths on each of their named 9-site out-neighborhoods using exact subset-endpoint DP. First board has constant 3357, as does the directly generated Paley19 board. Second board has values 3275 (3 vertices), 3281 (3), 3299 (6), 3333 (7). The second is not vertex-transitive, hence not Paley; its regular gauge is unique, so it is not even switching equivalent up to relabeling. Nevertheless both have precisely x(x²+19)^9. The numerical neighborhood counts are an independently verified witness, not an appeal to count collision alone. For the classical DRT/skew-Hadamard equivalence see Reid and Brown, [1972 paper](https://doi.org/10.1016/0097-3165(72)90098-2).

## Reproduction of marked heptad census

```python
from itertools import permutations
from collections import Counter, defaultdict
n=7; free=[(i,j) for i in range(1,n) for j in range(i+1,n)]
def mat(mask):
    A=[[0]*n for _ in range(n)]
    for i in range(1,n): A[0][i]=1; A[i][0]=-1
    for h,(i,j) in enumerate(free):
        A[i][j]=1 if mask>>h&1 else -1; A[j][i]=-A[i][j]
    return A
def key(A):
    pf={0:1}; c3=0
    for m in range(1,128):
        k=m.bit_count()
        if k%2: continue
        ii=[i for i in range(n) if m>>i&1]; i=ii[0]
        pf[m]=sum((-1)**j*A[i][h]*pf[m^(1<<i)^(1<<h)] for j,h in enumerate(ii[1:]))
        if k==4:c3+=pf[m]**2
    co=tuple(sorted(abs(pf[127^(1<<i)]) for i in range(n)))
    return c3,sum(x*x for x in co),co
counts=Counter(); rep={}
for mask in range(32768):
    k=key(mat(mask)); counts[k]+=1;rep.setdefault(k,mask)
assert len(counts)==12 and len({k[:2] for k in counts})==11
for k,m in rep.items():
    A=mat(m); orb=set()
    for p in permutations(range(n)):
        d=[1]+[A[p[0]][p[i]] for i in range(1,n)]
        mask=sum((d[i]*A[p[i]][p[j]]*d[j]==1)<<h for h,(i,j) in enumerate(free))
        orb.add(mask)
    assert len(orb)==counts[k]
```

Connection with S406: a marked kernel carries information absent from the inherited eigenvalue involution. This is also the reason that a scalar spectrum cannot supply the degree-sensitive Hamilton or marked Chan-Pak register. No general Hamilton path count conjecture or Paley classification beyond the scoped statement follows.
