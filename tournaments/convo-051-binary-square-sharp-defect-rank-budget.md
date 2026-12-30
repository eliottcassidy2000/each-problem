# Corpus 51: sharp all-rank defect budget for the binary tournament square

Source coverage: convo.md passage 51, lines 27716–28381, bytes [671251,687190), SHA256 dfb56086512346a9c710f301376a4e2438163545065d5126e613a1a5cec367de. Entire range read/hash verified. It moves from the two-triangle matrix dictionary to Gaussian orientation/defect coordinates, matching defects, convex-order interpolation and odd Burnside sectors. This installment solves the *arbitrary defect graph* rank-budget optimization, rather than extrapolating its matching formula.

## The rank tariff

For any loopless binary directed adjacency A on n vertices, K=A+Aᵀ over F₂. Define its undirected defect graph E by equal opposite entries, equivalently missing or reciprocal pair. Then K=J+I+Adj(E), and set B=I+Adj(E). The exact rank formula is

    rank K = rank B − (rank B mod 2).

Proof: B is symmetric with every diagonal entry 1. For x∈ker B, 0=xᵀBx=Σ x_i, because all off-diagonal terms cancel in characteristic two. Thus the all-ones vector 1 is perpendicular to ker B and belongs to im B. Choose v with Bv=1. An element of ker K satisfies Bx=(Σx_i)1. If its coordinate sum is zero, x∈ker B. If sum is one, x∈v+ker B; such a coset occurs exactly when Σv_i=1, independent of the choice of v. Hence dim ker K is dim ker B or dim ker B+1. But K is alternating, so its rank is even; this determines which and proves the formula. This applies to every defect graph, not just a matching.

A useful direct interpretation: in the B-register the forgotten characteristic vector has rank tariff exactly one iff the closed-neighborhood rank is odd, never two. The physical orientation signs, missing-versus-reciprocal marks, and diagonal loop bits are invisible to K.

## Sharp minimum number of defect pairs at every target rank

For even k with 0≤k≤n, put s=min(n,k+1), write n=sq+u, 0≤u<s. The least possible number of defect pairs among all binary adjacency matrices with rank(K)≤k is

    e_min(n,k) = (s−u) binom(q,2) + u binom(q+1,2).

If k<n, every minimizer has E the disjoint union of s balanced cliques (u of size q+1 and s−u of size q). The complementary nondefect graph is the balanced complete s-partite Turán graph. Conversely every such defect graph gives rank(K)=k (for k<n), and any orientation of its complementary pairs or missing/reciprocal assignment of its defect pairs attains equality. When n is even and k=n, the unique minimal E is empty.

Proof: by the rank formula, rank B≤k+1. Every independent set of E gives an identity principal submatrix of B, so α(E)≤rank B≤k+1. Equivalently the complement is K_(k+2)-free. Turán's theorem implies the lower bound with unique equality structure up to labels: a balanced complete (k+1)-partite complement. If k+1≥n the bound is trivially zero. For the indicated balanced clique union, B is a direct sum of s all-ones matrices, so rank B=s. If k<n, s=k+1 is odd, hence rank K=s−1=k. This proves attainment and uniqueness. This reduces the finite field rank optimization to the ordinary extremal graph theorem without confusing rank over F₂ with real rank.

The exact number of labeled minimum defect carriers is

    n! / ((q!)^(s−u) ((q+1)!)^u (s−u)! u!).

For each carrier the loopless unrestricted directed matrix has 2^binom(n,2) possibilities: two choices per unordered pair regardless of its defect bit. In the oriented-only or semicomplete-only ternary subspace, each defect has a single choice (missing or reciprocal respectively), so the number of matrices per carrier is 2^(binom(n,2)−e_min). With arbitrary loops multiply by 2^n. This is a complete minimum-layer census, not a count of unlabelled digraphs or tournament Hamilton paths.

### The 24→20 example

n=24,k=20 gives s=21, q=1,u=3. Exactly *three disjoint equal-bit pairs* are necessary and sufficient for alternating rank 24→20. There are 2,018,940 named defect matchings of size three. Their B rank is 21, K rank 20. Neither two separated defects nor two sharing a vertex can suffice. This is an output rank compression of a binary skew register, not a restriction or quotient of the 24-variable cubic map. It differs from the peer's characteristic-two symplectic 24→20 subspace-choice tariff.

More generally in the range s≥n/2 the minimum layer is a matching of n−s=n−k−1 pairs when k<n. For lower target rank the optimal defect support begins to coalesce into complete cliques rather than remain a matching. n=24,k=10 gives s=11 with nine 2-cliques and two 3-cliques, 15 defect pairs. At k=0 all pairs must be equal-bit. The "3→5" lesson is a genuine finite geometry: the discrete grouping law controls rank, and neither a scalar edit count nor the Gaussian unit for one pair alone remembers grouping.

## Complete finite replay

All 33,867 undirected graphs on orders 1..6 are checked by binary elimination. For every even target k, verify lower bound, rank identity, and count equality carriers. Examples: n=6 ranks at most 0,2,4,6 have minimal defects 15,3,1,0 with 1,15,15,1 labeled carriers. n=5 ranks 0,2,4 require 10,2,0 defects with 1,15,1 carriers. Code:

```python
from math import comb,factorial
from itertools import combinations
def rank(rows,n):
    rows=list(rows); r=0
    for c in range(n):
        i=next((i for i in range(r,n) if rows[i]>>c&1),None)
        if i is None: continue
        rows[i],rows[r]=rows[r],rows[i]
        for j in range(r+1,n):
            if rows[j]>>c&1: rows[j]^=rows[r]
        r+=1
    return r
total=0
for n in range(1,7):
    P=list(combinations(range(n),2)); best={k:[len(P)+1,0] for k in range(0,n+1,2)}
    for z in range(1<<len(P)):
        B=[1<<i for i in range(n)]; e=z.bit_count()
        for h,(i,j) in enumerate(P):
            if z>>h&1: B[i]^=1<<j;B[j]^=1<<i
        b=rank(B,n); k=rank([x^((1<<n)-1) for x in B],n)
        assert k==b-b%2
        for t in range(k,n+1,2):
            s=min(n,t+1); q,u=divmod(n,s)
            l=(s-u)*comb(q,2)+u*comb(q+1,2)
            assert e>=l
            if e<best[t][0]: best[t]=[e,1]
            elif e==best[t][0]: best[t][1]+=1
        total+=1
    for t,(e,c) in best.items():
        s=min(n,t+1);q,u=divmod(n,s)
        assert e==(s-u)*comb(q,2)+u*comb(q+1,2)
        assert c==factorial(n)//(factorial(q)**(s-u)*factorial(q+1)**u*factorial(s-u)*factorial(u))
assert total==33867
```

## Connections and limitation

- [THM-5041 matrix-tiling pair dictionary](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-5041-matrix-tiling-pair-dictionary.md) gives the literal equal versus opposite pair; this now prices the defect-layer slice by a prescribed alternating rank.
- [Square and product](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/quarter_traces_matrix_tiling_transport_20261209/SQUARE_AND_PRODUCT.md) keeps ordered hypothetical metagraph endpoints; these are not just defect counts. The minimizers have a specific labeled partition and 2^binom(n,2) orientation/mutuality choices even at the same rank.
- [Expanded ternary carries](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-expanded-ternary-carries.md) realizes local Hamilton count patches; our rank budget imposes no Hamilton-count condition, so it cannot claim that this optimal defect geometry realizes all residues or proves Chan–Pak.
- The peer's [characteristic-two exterior ring compression](https://github.com/eliottcassidy2000/each-problem/commit/86e14eeb1197c1f2ab280dde2f53ffcf97b26695) and [starGL 24→20 comparison](https://github.com/eliottcassidy2000/each-problem/commit/475d8aad63b3bb77c494ac0fe16a6d636d2fd74d) retain named symmetry subspaces. This result is independent of specific symmetry: it identifies the cheapest physical bit defects producing a desired rank of an alternating observer, not a dimension cost for a group representation.

Next ask whether adding an actual Hamiltonian count or a named physical symmetry constraint to this optimal Turán carrier forces a strictly higher defect tariff. The unconstrained rank theorem is exact.
