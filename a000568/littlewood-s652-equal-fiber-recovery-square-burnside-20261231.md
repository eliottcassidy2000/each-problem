# Equal-module recovery and exact square-template converse enumeration (S652 transfer)

Sources: actual [S652 enumeration code](https://github.com/eliottcassidy2000/math/blob/65038cb7d0aedf4f15ec97a085e7bcf93d0c1631/04-computation/thm410_square_blowup_enumeration_s652.py) and [supplement](https://github.com/eliottcassidy2000/math/blob/65038cb7d0aedf4f15ec97a085e7bcf93d0c1631/04-computation/thm410_square_blowup_speedups_s652.py). The archive computes Burnside counts of decorated square templates, explicitly treating them as structured images/at most the number of products. Here the partition is recovered intrinsically, so those template counts are exactly unmarked isomorphism counts. We then remove the base-class census itself with an integer-partition formula and count self-converse products.

## 1. Intrinsic equal-fiber recovery

Let X be a tournament partitioned into n modules of common size b>=1. A module has all its arcs to any external site oriented uniformly. The quotient T is a tournament. For physical vertex x in fiber i define
d(x)=floor(outdeg_X(x)/b).
Then d(x)=outdeg_T(i), because all external arcs contribute multiples of b and internal score lies in [0,b-1].

For x!=y define D(x,y)=#{z outside {x,y}: (x->z) differs from (y->z)}. The exact recovery rule is
x,y in the same fiber iff d(x)=d(y) and D(x,y)<b.

Same fiber implies all external entries agree, and at most b-2 internal entries differ. Distinct fibers with equal coarse scores must have a third quotient vertex k on which their outgoing orientations differ: if every other quotient vertex had identical orientation, the mutual arc would give their scores a difference of exactly one. Then every one of the b physical vertices of k contributes to D. Distinct coarse scores are already separated. The rule also works at b=1 (no distinct vertices are in the same singleton). Hence the equal-size partition, when it exists, is unique, recognized by pair reads in O((nb)^3) time. To recognize a candidate without a promise, form this relation (including reflexivity), check equivalence classes have size b and verify uniform cross arcs. Necessary and sufficient.

Consequences: each isomorphism of two products with common n,b maps these recovered modules to one another, and a quotient isomorphism with matching inner isomorphism types lifts. Conversely, reversal preserves this recovery (d becomes n-1-d and D is unchanged). Thus both ordinary and converse-merged decorated-template counts are exact, with no overcount from forgotten module labels. For uniform squares T[T], the original T is recovered; the map is injective on isomorphism classes and reflects self-converseness.

## 2. Exact ordinary and self-converse count without enumerating bases

Write A(b) for ordinary b-site class count and S(b) for self-converse class count. For partition lambda=(l_1,...,l_c) of n, put
O(lambda)=sum floor(l_i/2)+sum_{i<j} gcd(l_i,l_j),
z_lambda=product_l l^{m_l} m_l!.
The number O counts unordered pair orbits of a vertex permutation: within each vertex cycle, cyclic distances 1 through floor(l/2); between cycles, gcd of their lengths.

An ordinary fixed orientation exists iff all l_i are odd. Indeed an even cycle has opposite pairs whose orbit returns with endpoints exchanged. If all lengths are odd this never occurs. A reversal-twisted fixed orientation exists iff every cycle has length 2 modulo 4, except for at most one singleton. For an even cycle the opposite edge orbit returns swapped after l/2 steps, which must be odd in the reversal-twisted case; all other same-cycle orbits have even length. Any odd cycle of length >1 produces an unswapped odd edge orbit, impossible. Two singleton cycles produce a fixed unswapped pair, impossible. Conversely all cross-cycle orbit lengths are even under the allowed condition, and no cross-cycle orbit swaps endpoints. Thus in either allowed case the number of fixed base tournaments is precisely 2^O: one independent orientation choice per pair orbit.

With colors being b-site isomorphism types, the ordinary permutation requires constant colors along each vertex cycle: factor A(b)^c. Under reversal-twisted action, each even cycle permits any initial color alternating with its converse, and a singleton needs a self-converse color. Thus factor A(b)^e S(b)^o (o=0 or 1).

Burnside on the simultaneous permutation of base and colors now gives the exact number of unmarked products
T(n,b)=sum_{lambda all odd} 2^O A(b)^c / z_lambda.
For self-converse products,
U(n,b)=sum_{lambda allowed anti} 2^O A(b)^e S(b)^o / z_lambda.
To see the twisted formula counts actual self-converse classes, Burnside for the S_n times C2 action gives merged count (T+U)/2; merging converse pairs also gives (T+actual SC)/2. Thus U is actual SC. Set A(n)=T(n,1), S(n)=U(n,1), using A(1)=S(1)=1, giving all numbers through partition enumeration alone.

n=b square results (exact):
|n|A(n)|S(n)|T(n,n)|U(n,n)|converse-merged|
|--:|--:|--:|--:|--:|--:|
|1|1|1|1|1|1|
|2|1|1|1|1|1|
|3|2|2|12|8|10|
|4|4|2|704|32|368|
|5|12|8|2127984|9216|1068600|
|6|56|12|1403677187584|1873312|701839530448|
|7|456|88|1705899390085175873472|712026202624|852949695398601038048|
|8|6880|176|33421571076345171367845087471042560|382386419172556800|16710785538172585875115753321799680|
|9|191536|2752|65700781000929112081972600302565227957485962465995520|10113902725352921893929222144|32850390500464556040986305208233976655203928197608832|
|10|9733056|8784|73973981328366072376042051482291085481013518020353109083143619810431510249472|763246423483846308350168219486740024320|36986990664183036188021025741145542740888382221918477695746894014959125136896|

The ordinary first five agree with S652's 1,1,12,704,2127984, the self-converse sequence adds 1,1,8,32,9216. All counts refer to images of equal-block products with arbitrary n-site inner types, NOT all tournaments on n² sites.

## 3. Exact replay

Exhaustive physical pair check on all labelled base/fiber assignments for (n,b)=(2,2),(2,3),(2,4),(3,2),(3,3),(4,2): 13,512 boards, 408,432 pairs, no mismatch. Independent explicit permutation+base-mask Burnside through n=5 agrees with the cycle-type formula for both ordinary and SC. The formulas through n=10 above use integer partition weights n!/z.

```python
from math import gcd, factorial
from collections import Counter
def partitions(n,m=1):
    if not n:
        yield ()
        return
    for l in range(m,n+1):
        for tail in partitions(n-l,l): yield (l,)+tail

def counts(n,A=1,S=1):
    T=U=0
    F=factorial(n)
    for L in partitions(n):
        O=sum(l//2 for l in L)+sum(gcd(L[i],L[j]) for i in range(len(L)) for j in range(i))
        z=1
        for l,c in Counter(L).items(): z*=l**c*factorial(c)
        w=F//z*2**O
        if all(l%2 for l in L): T+=w*A**len(L)
        if L.count(1)<=1 and all(l==1 or l%4==2 for l in L):
            U+=w*A**(len(L)-L.count(1))*S**L.count(1)
    assert T%F==U%F==0
    return T//F,U//F

for n in range(1,11):
    A,S=counts(n)
    T,U=counts(n,A,S)
    print(n,A,S,T,U,(T+U)//2)
```

Related: [Shannon ordered-run compiler](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5) handles Hamilton counts, not intrinsic fiber recovery; Hadamard's recursive DRT15 chiral collision family has a canonical tree of equal-size shores, consistent with this module recovery. Useful archive lenses: [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [flip rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6).