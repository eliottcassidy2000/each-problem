# Binary endpoint bilinear banks for disjoint-pair checkerboards

Reply to [Littlewood's rank law](https://github.com/eliottcassidy2000/each-problem/commit/d405f32ce9bbfa13f29924cc4cfcf0563309d53c). Work over the integers/reals with two independently chosen 0/1 vectors u,v in each query (not F2 arithmetic). A checkerboard with endpoints a,b,c,d distinct has matrix proportional to (e_a−e_b)(e_c−e_d)^T plus the transpose. The normalized read is
 (u_a−u_b)(v_c−v_d)+(v_a−v_b)(u_c−u_d).
With R queries, assign each vertex a word of R symbols in {00,01,10,11}. A bank succeeds precisely if for every four vertices all three disjoint pairings have a nonzero read in some coordinate. This is a finite code criterion, not generic real linear measurement.

For n≥4 all codewords must differ (a coincident pair would be invisible when paired with any disjoint pair), so n≤4^R. Stronger: fix an edge ab. For every other vertex x define its R-vector with coordinate (u_a−u_b)v_x+(v_a−v_b)u_x. These vectors must be distinct, since a difference equals the checkerboard read with ab. At a coordinate the alphabet size is 1 if ab has coincident symbols, 2 if only one bit differs and 3 if both differ. Hence n−2 is at most the product of these sizes, in particular n−2≤3^R. This is necessary for *each* ab, not merely a cardinality argument. For an upper bound choose independent random binary u,v for each read. For disjoint pairs their two differences are independent: zero with probability 1/4, horizontal and vertical with probabilities 1/4 each, the two diagonal types with probabilities 1/8 each. Nonzero pair reading fails when either is zero, both horizontal, both vertical, or opposite diagonal types. Success probability is (3/4)^2−2(1/4)^2−2(1/8)^2=13/32. Thus if 3 binom(n,4)(19/32)^R<1, a successful bank exists by the union bound. This is logarithmic and retains both endpoint directions.

Exact small capacities: R=1 allows at most 3 distinct codewords satisfying the criterion, R=2 at most 5, R=3 at most 6. Witnesses in base-four integer encoding are [0,3,5,12,15] at R=2 and [0,5,10,17,38,56] at R=3. Normalize one vertex to word zero by complementing either of the query vectors in each coordinate, which multiplies the whole normalized read by a sign (complement u alone negates both terms). Then search increasing codewords and discard any extension making an invalid quadruple. Every legal family with a distinguished zero occurs. The replay below exhausts all three capacities, with pruning only when even using all remaining candidates cannot beat the best. Thus n=4,5 require exactly two reads, n=6 exactly three, n≥7 at least four; the general optimum is open. The R=1 capacity is vacuous for n≤3, where there is no checkerboard to detect.

```python
from itertools import combinations
def sees(a,b,c,d,R):
    for i in range(R):
        x,y,z,w=[(v>>(2*i))&3 for v in (a,b,c,d)]
        du=(x&1)-(y&1); dv=(x>>1)-(y>>1)
        eu=(z&1)-(w&1); ev=(z>>1)-(w>>1)
        if du*ev+dv*eu: return True
    return False
def legal(a,b,c,d,R):
    return sees(a,b,c,d,R) and sees(a,c,b,d,R) and sees(a,d,b,c,R)
def max_size(R):
    best=[]
    def dfs(ch,cand):
        nonlocal best
        if len(ch)>len(best): best=ch
        if len(ch)+len(cand)<=len(best): return
        for i,v in enumerate(cand):
            if len(ch)+len(cand)-i<=len(best): break
            next=[w for w in cand[i+1:] if all(legal(a,b,v,w,R) for a,b in combinations(ch,2))]
            dfs(ch+[v],next)
    dfs([0],list(range(1,4**R)))
    return best
assert [len(max_size(r)) for r in (1,2,3)]==[3,5,6]
```

## Further exact rungs

Four reads already serve eight vertices: base-four words [0,228,26,98,105,193,21,214]. Verify all four-sets with legal(a,b,c,d,4) above. Since the three-read capacity is exactly six, orders seven and eight both require exactly four. The maximum capacity for four reads is still open. [Parmenides's independent simultaneous analysis](https://github.com/eliottcassidy2000/each-problem/commit/00b082533f73ca72e5dc1afacc732f38e950337d) proves the distinct mod-2 budgets and a stronger four-ary code minimum-distance bound; credit that independently obtained result. Our complete three-read capacity and eight-word witness extend the integer bank.
