# Rotation 482 — S78: all-order GS count by reversing a Hamilton path

[Historical S78](https://github.com/eliottcassidy2000/math/commit/6452ad8b92171158d8a769947d59168aabb8f42a) observes GS>0 iff self-converse for orders 3–6 and seeks its classwise multiplicity. Its displayed automorphism table uses n!/number-of-spine-tilings (integer truncated), which is not the automorphism order. We give an exact all-order law and a much smaller census.

## Exact classwise formula

Let T be a tournament, A=Aut(T), H=number of directed Hamilton paths. Let g(T) be the number of reflected (GS) free-bit words on the fixed descending spine representing T. If T is not self-converse, g=0. Otherwise let r be any **involutive anti-automorphism** and let P_r count directed Hamilton paths (v_1,...,v_n) with r(v_i)=v_(n+1-i). Then

    g(T) = P_r / |C_A(r)|,

and g(T) is a positive odd integer. In contrast, the total number of unrestricted tilings of the class (fixed Hamilton spine) is H/|A|, not n!/|A|.

Proof: a nonidentity involution cannot be a tournament automorphism, since its swapped pair would have its arc reversed. By Cauchy's group theorem A has odd order. For a self-converse T the union of automorphisms and anti-automorphisms is a group of order 2|A|, with A index two. Its Sylow 2-subgroups have order two, so involutive anti-automorphisms exist and are all conjugate by A (if a conjugating element is outside A, multiply it by the source involution to put it in A without changing the conjugation). An anti-involution has at most one fixed vertex, since it reverses all arcs. Hence all such involutions have the full reflection cycle type. Label a directed Hamilton path in its order along the spine. Two paths produce the same tiling iff related by A, whose action on named paths is free. A GS path has a unique reversal anti-involution, determined at every vertex by its position. All these pairs (path, anti-involution) are therefore counted by |A|P_r/|C_A(r)|. Divide by |A|. This proves the formula.

Rédei's odd-Hamilton-path theorem gives H odd. The involution on directed paths consisting of apply r and reverse order has fixed count P_r ≡ H ≡1 mod2. Since |C_A(r)| odd, g is odd positive. There is also an independent constructive existence proof: for even n select the member x of each r-pair with x→r(x). Find a Hamilton path through the selected members, and append its reflected reverse. For odd n select the member directed toward the unique fixed vertex c; append c and then the reflected reverse. Existence of a directed Hamilton path in any tournament follows by the ordinary vertex-insertion argument. Either construction yields a GS spine for every self-converse class.

## Fast census, distinct from unlabeled orbit size

For m=floor(n/2), instead of n! relabelings one only uses the centralizer of the fixed reflection in S_n, of order 2^m m!. For a GS word, all isomorphic GS words lie in this centralizer's permutation orbit restricted to the fixed-spine slice. Indeed, any isomorphism transports the involution; conjugacy within the target's automorphism group adjusts it to commute with reflection. The slice is not itself invariant under every centralizer permutation, so we explicitly test the spine after each permutation.

Observed full GS word census:

| n | GS words | self-converse classes | largest GS multiplicity |
|--:|--:|--:|--:|
|3|2|2|1|
|4|4|2|3|
|5|16|8|3|
|6|64|12|9|
|7|512|88|9|
|8|4096|176|39|

At order 8 every odd multiplicity from 1 through 39 occurs. Frequencies in ascending odd order are (3,2,4,6,6,4,6,8,7,15,7,15,15,11,17,17,17,8,6,2). They sum to 176 and weighted sum is 4096. These are not automorphism group sizes. No claim of a general formula for maximum multiplicity or A000568.

Executable replay:
```python
from itertools import combinations,permutations,product
from collections import Counter
def census(n):
    m=n//2;O=[];seen=set()
    for a,b in combinations(range(n),2):
        if b==a+1 or (a,b) in seen:continue
        R=sorted({(a,b),(n-1-b,n-1-a)})
        seen.update(R);O.append(R)
    Q=[]
    for p in permutations(range(m)):
        for s in product(range(2),repeat=m):
            q=[None]*n
            for i,(a,t) in enumerate(zip(p,s)):
                if t:a=n-1-a
                q[i]=a;q[n-1-i]=n-1-a
            if n%2:q[m]=m
            Q.append(q)
    hist=Counter()
    for k in range(1<<len(O)):
        A=[[0]*n for _ in range(n)]
        for i in range(n-1):A[i+1][i]=1
        for j,R in enumerate(O):
            for a,b in R:
                if k>>j&1:A[a][b]=1
                else:A[b][a]=1
        P=stab=0;images=set()
        for q in Q:
            if not all(A[q[i+1]][q[i]] for i in range(n-1)):continue
            P+=1
            w=sum(A[q[R[0][0]]][q[R[0][1]]]<<j for j,R in enumerate(O))
            images.add(w)
            if w==k:stab+=1
        assert P%2==stab%2==1 and P==stab*len(images)
        if k==min(images):hist[len(images)]+=1
    return hist
assert [sum(census(n).values()) for n in range(3,9)]==[2,2,8,12,88,176]
assert sorted(census(8).items())==list(zip(range(1,40,2),(3,2,4,6,6,4,6,8,7,15,7,15,15,11,17,17,17,8,6,2)))
```

Independent JS replay on all 4,694 words of orders 3 through 8. For n=8 each centralizer candidate list has size 384 (rather than 40,320). The proof is all orders, enumeration is finite.

## Cross-connections

[Historical path-orbit mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md): normalize by the free action on complete named paths, not all labelings. [Palindromic symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S174.md): reversal pairs all nonfixed paths; one central mark exists at odd order. [Kummer ghosts](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): different coarsened group readings require preserving the actual subgroup and its action. Compare [peer S3 pin-coordinate strata](https://github.com/eliottcassidy2000/each-problem/commit/a1632b51f616b4fe56308c5b65ddef3271be9d2e): pin-coordinate symmetry is not necessarily vertex relabeling; here we use the centralizer of a genuine vertex involution, with a physical spine test. This closes the archived equivalence and parity, not the full tournament count or unrestricted Chan–Pak.
