# S310: an all-cycle positive contact lower bound for arbitrary uniform substitution

[Archive S310 contact polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session310_positive_clocks_20261113/CONTACT_POLYNOMIAL.md) counts connected contact components of packed triangles and proves H(Q[C3])≥3^k H(Q). We retain **even quotient cycles too**, with explicit positive local weights from the two-slot polynomial. This gives an all-order lower bound for arbitrary nonempty uniform modules and an exponential strong-core consequence.

## 1. The local parity balance is exact

Let B be any nonempty tournament. Put h=H(B), Q=Q_B(2)=Σ_(S⊆B) H(B[S])H(B\S), taking H(empty)=1. For each nonempty subset S, choose a directed Hamilton path on S and an odd-cycle packing in its complement. Weight the latter by 2^(number of cycles). Define O and E to be the total weights for |S| odd and |S| even nonzero, respectively. Then

    O+E=Q−h,
    E−O=−h.

The first identity omits the empty subset, whose weight is h. For the second, the full signed two-color sum Σ_S (−1)^|S| H(B[S])H(B\S) vanishes. To see this use the S310 odd-cycle packing formula on the two colors and reverse the order of summation. In each packed cycle, all vertices must be one color; every directed odd cycle has odd cardinality, so the signed sum of its two color choices is 1−1=0. Every uncovered singleton gives the same cancellation. A nonempty B always has at least one such atom. Thus the full signed sum is zero, and omitting the empty term gives E−O=−h. In particular O=Q/2 and E=Q/2−h (both actual nonnegative integer sums).

This holds at every order, not only odd blocks, and is a signed two-color refinement of S310's positive slot polynomial. It is not an assertion that a random subset size and its path choices are independent.

## 2. All-cycle packing lift

Let T=Q₀[B_1,...,B_k] be a tournament obtained by uniform substitution, with nonempty blocks and quotient Q₀. Put h_i=H(B_i), R_i=Q_(B_i)(2)/h_i−1≥1. (The two choices of putting all vertices in one slot give Q(2)≥2h.)

Let F range over vertex-disjoint **directed cycle packings of Q₀ of any lengths**, all cycle lengths at least3, including empty F. For each quotient cycle C and each block i it touches, choose a nonempty subset and a directed path through it; on the complementary subset choose a local odd-cycle packing. Concatenate the selected directed paths cyclically along C. All arcs between blocks are uniform, so this is a genuine directed cycle. Retain the choice only when the total number of selected vertices on C is odd. The weighted sum of these new odd-cycle alternatives, including its weight 2, is

    ∏_(i∈C)(E_i+O_i) − ∏_(i∈C)(E_i−O_i)
      = ∏_(i∈C) h_i · (∏_(i∈C)R_i − (−1)^|C|).

Untouched blocks contribute h_i. Disjoint quotient cycles use disjoint blocks, hence multiply. All such actual odd-cycle collections are distinct: the mixed cycle traverses each quotient block exactly once in a maximal contiguous run, whose ordered vertices and complementary local packing are recovered by projection. It follows from positivity of the odd-cycle formula that

    H(T) ≥ (∏_i h_i) Σ_(all directed cycle packings F in Q₀)
                           ∏_(C∈F) [ ∏_(i∈C)R_i − (−1)^|C| ].

The local weights are nonnegative for every cycle (odd weights≥2, even weights≥0). This is the exact contribution of the described subfamily of cycle packings, not the full expansion; repeated block contacts and several mixed cycles through a block may create additional terms. Unlike the old lift, an even quotient cycle can contribute a real odd cycle via choosing a parity-changing subset in some block. No matching on nonuniform cross-incidences is assumed.

The empty packing alone yields the multiplicative lower bound. If Q₀ is transitive, there are no mixed cycles and equality with ∏h_i. If every B_i is a singleton, R_i=1; the formula reduces to the original odd-cycle packing identity with even weights0 and odd weights2.

## 3. Strong quotient consequences and the triangle microcosm

For a strong quotient on k≥3 vertices, Camion's theorem provides a directed Hamilton cycle (classical, also used in the source packet). Keeping just it and the empty packing gives

    H(T) ≥ (∏ h_i) [1+∏ R_i−(−1)^k].

For a pure triangle blowup, h_i=3, Q_i(2)=12, R_i=3, hence

    H(Q₀[C3]) ≥ 3^k Σ_(all cycle packings F) ∏_(C∈F) (3^|C|−(−1)^|C|).
    If Q₀ strong: H(Q₀[C3]) ≥ 9^k + 3^k(1−(−1)^k).

This charges at least 9 per packed triangle in a strong uniform quotient, even when the quotient's scalar H is not retained. The earlier bound 3^k H(Q₀) by itself gives a different and sometimes stronger contribution; the new total packing inequality includes it, since odd local cycle weights≥2 and even local cycle weights≥0. At k=3 the bound is 783, versus old quotient product81 and actual3159. At k=4 a single directed spanning even cycle already contributes weight80, so the strong bound is 6561; its odd lift would have been missed by ignoring even quotient cycles.

For transitive blocks |B_i|=m_i, h_i=1, R_i=2^(m_i)−1. A strong quotient thus has the lower bound 1+∏(2^(m_i)−1)−(−1)^k, even if all the blocks themselves have H=1. This is an exact carrier of the positive coupling of uniform interfaces, not a generic strong-tournament floor.

## 4. Exact small control

Check local signed balance on all labelled tournaments through order4, and the full mixed-cycle lower bound on all 64 labelled quotient tournaments of order4, using pure C3 blocks (total 12 vertices). The closed-form weights are 28 for directed 3-cycles and 80 for directed 4-cycles, with no two disjoint nonempty quotient cycles possible at k=4. The following replay uses actual directed Hamilton path subset DP.

```python
from itertools import combinations,permutations
def adj(n,mask):
    A=[[0]*n for _ in range(n)]
    for j,(u,v) in enumerate(combinations(range(n),2)):
        A[u][v]=mask>>j&1; A[v][u]=1-A[u][v]
    return A
def subsets(A):
    n=len(A);M=1<<n;E=[[0]*n for _ in range(M)];H=[0]*M;H[0]=1
    for s in range(1,M):
        for v in range(n):
            if s>>v&1:
                t=s^(1<<v)
                E[s][v]=1 if not t else sum(E[t][u] for u in range(n)
                                              if t>>u&1 and A[u][v])
        H[s]=sum(E[s])
    return H
c=0
for n in range(1,5):
    for m in range(1<<(n*(n-1)//2)):
        H=subsets(adj(n,m));M=(1<<n)-1
        S=sum((-1)**i.bit_count()*H[i]*H[M^i] for i in range(M+1))
        assert S==0
        c+=1
assert c==75
def cycles(A,l):
    ans=0
    for S in combinations(range(len(A)),l):
        for R in permutations(S[1:]):
            P=(S[0],)+R
            if all(A[P[i]][P[(i+1)%l]] for i in range(l)):ans+=1
    return ans
for m in range(64):
    A=adj(4,m);B=[[0]*12 for _ in range(12)]
    for i in range(12):
        for j in range(12):
            if i//3!=j//3:B[i][j]=A[i//3][j//3]
            elif (j-i)%3==1:B[i][j]=1
    assert subsets(B)[-1]>=81*(1+28*cycles(A,3)+80*cycles(A,4))
```

## Retrieval connections

* S310 exact contact polynomial; older odd-cycle trade: the local ratio Q(2)/H is the actual two-slot response, and the signed parity balance lets even quotient cycles make a positive visible contribution.
* S305 selective shared-apex fusion: two-visit response can hide an SCC difference but is exact for the specific single-run local filter here. S306 relative observer hierarchy explains why repeated visits are omitted rather than guessed.
* S303 ternary normal form: for independent pair upgrades the (H,Q(2)) ratios match and scalar scaling is exact; here cross cycles impose additional contact weights.
* Lagrange/Parmenides/Weil's 5:4 all-partition seam root census is an instructive contrast: their constraints are nonuniform, while the present bound requires uniform interblock arcs and therefore does not give their desired structural discriminant proof.
* The old degree-2 Moore odd cycle, Sierpiński triangle and 27→125 themes here have a precise combinatorial carrier: even cycles become odd by a local parity-changing run. This is not a proof of Moore existence, Pollock, or Fermat-prime finiteness.

Next: account for repeated visits and overlapping mixed cycles via the full rooted endpoint hierarchy, and seek renewable neutral moves rather than infer integer coverage from a lower bound. Chan–Pak remains open.
