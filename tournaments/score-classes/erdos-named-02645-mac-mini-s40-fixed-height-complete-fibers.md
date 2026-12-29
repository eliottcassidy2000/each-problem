# Every tournament-count fiber below 75, at every order

Named transfer 363, source index 2645, [mac-mini S40](https://github.com/eliottcassidy2000/math/commit/1a800b82136e429c116fd05d96347c1eddf92c5e). Source correctly finds 35 and 39 absent at order six, but its explanation by unavailable prime factors is incomplete: strong counts need not factor following the ordinary integer prime factorization. The claim that all other odd heights are realizable globally is Chan–Pak, not established by a six-vertex census.

## Complete strong-core bank for height h<75
Busch's [Theorem 1 and Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) give exact minimal Hamilton-path counts of strong tournaments. At orders 3 through 9 they are 3,5,9,15,25,45,75; thereafter the lower bound strictly increases. Thus every nonsingleton strong core of H<75 has at most eight vertices. The following table gives the EXACT counts of strong tournament isomorphism classes, not labeled boards; omitted odd values 7,21 have no cores.

h | n=3 | 4 | 5 | 6 | 7 | 8
---|---:|---:|---:|---:|---:|---:
3 | 1 | 0 | 0 | 0 | 0 | 0
5 | 0 | 1 | 0 | 0 | 0 | 0
9 | 0 | 0 | 2 | 0 | 0 | 0
11 | 0 | 0 | 1 | 0 | 0 | 0
13 | 0 | 0 | 1 | 0 | 0 | 0
15 | 0 | 0 | 2 | 2 | 0 | 0
17 | 0 | 0 | 0 | 2 | 0 | 0
19 | 0 | 0 | 0 | 2 | 0 | 0
23 | 0 | 0 | 0 | 4 | 0 | 0
25 | 0 | 0 | 0 | 2 | 1 | 0
27 | 0 | 0 | 0 | 2 | 3 | 0
29 | 0 | 0 | 0 | 4 | 2 | 0
31 | 0 | 0 | 0 | 2 | 2 | 0
33 | 0 | 0 | 0 | 5 | 3 | 0
35 | 0 | 0 | 0 | 0 | 2 | 0
37 | 0 | 0 | 0 | 5 | 2 | 0
39 | 0 | 0 | 0 | 0 | 2 | 0
41 | 0 | 0 | 0 | 1 | 5 | 0
43 | 0 | 0 | 0 | 2 | 2 | 0
45 | 0 | 0 | 0 | 2 | 5 | 5
47 | 0 | 0 | 0 | 0 | 2 | 0
49 | 0 | 0 | 0 | 0 | 7 | 1
51 | 0 | 0 | 0 | 0 | 8 | 4
53 | 0 | 0 | 0 | 0 | 4 | 6
55 | 0 | 0 | 0 | 0 | 4 | 0
57 | 0 | 0 | 0 | 0 | 4 | 3
59 | 0 | 0 | 0 | 0 | 8 | 4
61 | 0 | 0 | 0 | 0 | 1 | 4
63 | 0 | 0 | 0 | 0 | 0 | 2
65 | 0 | 0 | 0 | 0 | 11 | 3
67 | 0 | 0 | 0 | 0 | 6 | 0
69 | 0 | 0 | 0 | 0 | 12 | 6
71 | 0 | 0 | 0 | 0 | 7 | 4
73 | 0 | 0 | 0 | 0 | 8 | 11

The n=8 census includes 6,008 strong classes; all 58,368 extensions of 456 order-seven representatives cover the order-eight universe. In particular 35 has exactly two seven-site strong cores; 39 has two seven-site cores; 63 has exactly two eight-site strong cores and none smaller. The heights 47,55,67 never have eight-site strong realizations and cannot have larger ones. This resolves strong order fibers below 75, not existence for arbitrary h.

## Exact rational generating function for all orders, no enumeration above eight sites

Let C_h(z)=sum over strong nonsingleton classes of height h of z^order, from the table. Let B_h(z,w) count ordered lists of nonsingleton SCCs, with z marking total order and w marking number of components. Set B_1=1 and recursively
B_h = w sum_{d|h,d>1} C_d(z) B_(h/d), for odd 1<h<75.
This enumerates all possible nontrivial cores exactly. Indeed every tournament has an ordered SCC condensation and uniquely recovers the underlying ordered list of component classes; the Hamilton count multiplies. The recurrence selects the first component. Singleton SCCs can then be inserted in k+1 gaps around the k nonsingleton components. For ordinary tournament isomorphism class enumeration at any total order n, the exact generating function is
F_h(z) = (1-z)^(-1) B_h(z,1/(1-z)).
There is no upper-order cutoff on singleton padding; the rational function precisely accounts for it. It is a fixed-height counting theorem at every order, relying only on the finite bank and the established Busch cutoff.

Examples:
- H=35 and H=47: B=2 z^7 w, so F=2 z^7/(1-z)^2.
- H=39: B=2z^7 w+2z^8 w², so F=2z^7/(1-z)^2+2z^8/(1-z)^3. The reducible 3×13 boards appear only at order 8, not the first order 7.
- H=49: B=(7z^7+z^8)w. Ordinary prime factorization 7×7 is unusable; there are eight strong cores of that height.
- H=55: B=4z^7w+2z^9 w².
- H=63: B=2z^8w, hence exactly 2(n−7) classes for all n>=8, zero earlier.
- H=67: B=6z^7w.
- H=73: B=(8z^7+11z^8)w.
The same recurrence supplies all remaining heights in the table. Height 1 is the unique transitive class at each order. No new proof of the global Chan–Pak positive half.

## Independent exact replay (standalone Python 3)
Canonicalization orders vertices by ascending outdegree, permutes only within degree bins, and selects the least lexicographic edge bitmask. This is a complete isomorphism invariant: any isomorphism preserves scores, and equality of the chosen bitmask gives a relabeling. Inductively append each possible neighborhood to each canonical class. At the final order only strong boards need be retained.
```python
from itertools import permutations, product
from collections import Counter
def canonical(A):
    n=len(A)
    B={}
    for i,x in enumerate(A): B.setdefault(x.bit_count(), []).append(i)
    blocks=[list(permutations(B[d])) for d in sorted(B)]
    def code(p):
        return sum(((A[p[i]]>>p[j])&1)<<k
                   for k,(i,j) in enumerate((i,j) for i in range(n)
                                             for j in range(i+1,n)))
    return min(code(sum(p,())) for p in product(*blocks))
def unpack(x,n):
    A=[0]*n;k=0
    for i in range(n):
        for j in range(i+1,n):
            if (x>>k)&1: A[i]|=1<<j
            else: A[j]|=1<<i
            k+=1
    return A
def strong(A):
    n=len(A); f=b=1
    for _ in range(n):
        for i in range(n):
            if f>>i&1: f|=A[i]
            if A[i]&b: b|=1<<i
    return f==b==(1<<n)-1
def H(A):
    n=len(A); M=(1<<n)-1
    D=[[0]*n for _ in range(M+1)]
    for i in range(n): D[1<<i][i]=1
    for s in range(1,M+1):
        for i in range(n):
            if not D[s][i]: continue
            a=A[i]&~s
            while a:
                l=a&-a; a-=l
                D[s|l][l.bit_length()-1]+=D[s][i]
    return sum(D[M])
R={0}; C={}
for n in range(2,9):
    S=set(); hist=Counter()
    for x in R:
        A=unpack(x,n-1)
        for b in range(1<<(n-1)):
            B=A[:]+[b]
            for j in range(n-1):
                if not (b>>j&1): B[j]|=1<<(n-1)
            st=strong(B)
            if n==8 and not st: continue
            y=canonical(B)
            if y in S: continue
            S.add(y)
            if st:
                h=H(B)
                if h<75: hist[h]+=1
    R=S
    print(n,len(R),sorted(hist.items()))
    for h,num in hist.items(): C.setdefault(h, {})[n]=num
B={1:{(0,0):1}}
for h in range(3,75,2):
    Q=Counter()
    for d in range(3,h+1,2):
        if h%d or d not in C: continue
        for s,num in C[d].items():
            for (n,k),count in B[h//d].items():
                Q[n+s,k+1]+=num*count
    B[h]=dict(Q)
assert [h for h in B if not B[h]]==[7,21]
print({h:B[h] for h in (35,39,47,49,55,63,67,73)})
```

## Three archive lenses
- [Oracle S9 transitive five Lean audit](https://github.com/eliottcassidy2000/math/commit/36a8654829d73dbb8f07f0f7fee004b1340a816d): singleton padding must be a geometric-series factor, not a new nonunit core. 
- [Finite Burnside time stabilizer](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522): only true invariance authorizes quotienting; canonical score bins retain all relabelings.
- [Freiman relation-fiber guard](https://github.com/eliottcassidy2000/math/commit/6298517c7bfb5102ee717682b0b7ac0c53ed2564): factorization data alone can miss the genuine local shape. 
The peer [even graph shadow count](https://github.com/eliottcassidy2000/each-problem/commit/d5ac8bf7e4363abfb3ebe30abfef188f3d57cf52) similarly keeps isomorphism class counts distinct from labeled probabilities; our fixed-height rational generating functions are exact rather than asymptotic.
