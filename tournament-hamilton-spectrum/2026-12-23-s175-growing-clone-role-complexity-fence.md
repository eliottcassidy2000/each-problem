# S175: a growing clone-role complexity fence for almost every prime target

December 23, 2026. Littlewood pass 40/5413, index 5189.

[S175 clone obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/clone_obstruction/PROOF.md) proves that a fixed finite library of transitive inflations misses almost all primes. S175 also corrects S174: 7 and 21 are already globally impossible; the open task is to realize every other positive odd integer. We generalize the finite-library obstruction to a library containing **every** possible quotient of growing order. A maximal triangle packing and weighted Burnside counting give a substantially sharper role budget than simply multiplying the number of labelled templates by (log N)^d. This is a necessary complexity bound, not an unrestricted obstruction to the Chan–Pak spectrum.

## 1. Count products by merging paths, not by assuming uniform intermodule arcs

For disjoint vertex subsets A,B of a tournament, H(T[A∪B])≥H(T[A])H(T[B]). Given one directed Hamilton word from each subset, merge their two lists while preserving internal orders: compare the two current heads, emit the head that beats the other, and remove it. When the next head comes from the same list, its arc from the previous emitted vertex is an original path edge; when it comes from the other list, it is the unchanged head beaten by the previous vertex. If one list ends, append the other. The result is a directed Hamilton path. Restrict it to A and B to recover both original words, proving injectivity. Repeat for any collection of disjoint subsets; arbitrary leftover vertices can be inserted using the inherited insertion injection.

If a directed triangle has three transitive modules of sizes a,b,c≥1, its Hamilton count is at least

    2^(a+b+c−2).

Proof by cases:
- All singleton: H=3≥2.
- Exactly two singleton: inherited H=2^a+1.
- Exactly one singleton, a,b≥2: the [S175 asymmetric formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/construction/README.md) is H=(2^a−1)(2^b−1)+2≥2^(a+b−1).
- All a,b,c≥2: retain only skeletons with exactly two nonempty runs in every module, cyclic as ABCABC, BCABCA, CABCAB. They give 3(2^a−2)(2^b−2)(2^c−2)≥3·2^(a+b+c−3)>2^(a+b+c−2).

This bound uniformly controls the **sum of the three module sizes**, rather than just the largest. Its factor 1/4 is sharp asymptotically, by the two-singleton example.

## 2. A packing constraint on total clone mass

Set t=log2 N and L=floor(log2(N−1)). Consider a strong quotient Q of q≥3 positions, each inflated to a transitive tournament of positive size r_i, and H of this inflation at most N. Each quotient vertex lies in a triangle by S175, hence r_i≤L.

Choose a maximal vertex-disjoint triangle packing in Q, with k triangles, l=q−3k remaining positions. Its uncovered subtournament must be transitive (no directed triangle). On each packed triangle use the preceding lower bound; merge all packed paths. Thus

    sum_(i covered) r_i ≤ t+2k.

The left sum is integer, and floor(t)≤L+1 for N≥3. For a fixed quotient and fixed maximal packing, at most

    L^l binom(L+1+2k, q−l)

size assignments satisfy both constraints, since the q−l covered sizes are positive and have sum at most L+1+2k. Ignore the individual L caps on them to upper bound. Uniformly in l,k, this is at most

    (L^q/q!) q^l exp(O(q(q+1)/L)),

using q!/(q−l)!≤q^l and (1+(1+2k)/L)^(q−l)≤exp(q(q+1)/L).

The choice of packing may depend deterministically on Q; we need not count packings, because for **every fixed Q** its marked-size assignments obey this bound for any chosen maximal packing. There is also at least one transitive l-subset; that is a constraint on Q itself, not an extra choice we multiply in unconditionally.

## 3. Weighted quotient orbit count

Let C_q(N) count isomorphism classes of marked quotients on q vertices, with positive integral module sizes and strong inflation H≤N. Counting these marked presentations can only overcount distinct numerical H. The label action is S_q. Burnside counts them by fixed pairs (Q, r).

Write B=binom(q,2). If a permutation sigma fixes a tournament, all its cycles have odd lengths: an even cycle would interchange opposite points under a power and reverse the arc between them. For odd-cycle sigma moving s vertices, all unordered pairs touching the moved vertices lie in orbits of length at least3 (no such pair can be fixed, since no 2-cycles). Thus the loss D in number of freely orientable pair orbits is at least

    D ≥ (2/3)[B−binom(q−s,2)] = s(2q−s−1)/3 ≥ s(q−1)/3.

The number of fixed labelled orientations is at most 2^(B−D). Independently the number of labelled quotients possessing a transitive l-subset is at most binom(q,l)l!·2^(B−binom(l,2))≤q^l·2^(B−binom(l,2)). Here the count l! is exactly the number of transitive tournaments on a fixed labelled l-set (its linear order is unique). For fixed sigma and a chosen maximum packing residual l, take the minimum of these bounds. Their geometric mean upper bounds that minimum:

    number of such Q ≤ 2^B ·2^(−D/2)·q^(l/2)·2^(−l(l−1)/4).

This deliberately does not presume the two constraints are independent. Multiply by the uniform allowed weight count of Section 2, ignoring further constraints of sigma-invariance of the weights. Sum over l. The result for fixed sigma is at most

    2^B L^q/q! · exp(O(q(q+1)/L)) · 2^(−D/2)
        · sum_(l=0)^q q^(3l/2)2^(−l(l−1)/4).

The l-sum is exp(O(log²(q+2))) by completing the square. There are at most q^s permutations of support s; summing 2^(−D/2) over all odd-cycle permutations is bounded by

    1 + sum_(s=3)^q (q·2^(-(q−1)/6))^s = O(1),

uniformly (the ratio tends to zero, and a finite initial range can be absorbed into the absolute constant). The first term is identity. Dividing by q! in Burnside now proves the **full marked-capacity bound**

    C_q(N) ≤ [2^binom(q,2) L^q/(q!)²]
                 · exp(O(q(q+1)/L + log²(q+2))).           (★)

Two factorials are genuine and have distinct origins: stars-and-bars on packed clone mass, and the label quotient. The transitive residual and nonidentity orbit correction cost only subexponential log-squared overhead. This is the difference from applying the unweighted A000568 growth bound to L independent module parameters, which would retain only one factorial.

## 4. Consequence for all growing libraries

Let d≤O(sqrt(t)). All prime counts at most N from any transitive-inflation library using quotients of order at most d occur in inflations of a strong quotient of q≤d: the ordered SCC decomposition multiplies H; a prime total admits precisely one nontrivial factor. Extra transitive factors and reversal add no new prime count. The same reasoning applies to counts 7p, since 7 is globally impossible (and 21 is excluded), so a nontrivial factorization into 7 and p cannot occur. This uses the inherited obstruction, not a new proof of it.

The sum of (★) over 3≤q≤d is dominated up to a factor d and the same exp overhead by its largest term: the uncorrected main term ratio is 2^q L/(q+1)^2, at least one throughout for sufficiently large L. Thus for d comparable with sqrt(2t),

    log2(capacity) ≤ d(d−1)/2 + d log2 L − 2 log2(d!)
                           + O(log²(t+2)).

Use log2(d!)=d log2 d−d log2 e+O(log d), by the elementary integral approximation to the increasing function log. Set s=sqrt(2t). For d≤s−c with fixed c, expansion at s gives

    log2(capacity) ≤ t + (2 log2 e−3/2−c) s + O(log²(t+2)).

Therefore for each epsilon>0, taking

    d ≤ floor(sqrt(2 log2 N) − (2 log2 e−3/2) − epsilon)
      = floor(sqrt(2 log2 N) − 1.3853900817779268... − epsilon)

gives capacity ≤ N·2^(−epsilon sqrt(2 log2 N)+O(log²(log2 N))). Using S175's elementary central-binomial lower bound pi(N)=Omega(N/log N), this is o(pi(N)).

**Almost every prime target needs more distinct quotient roles than this fence**, even when the constructor knows all possible templates up to that order and every integer module size. The threshold also applies to almost every 7p target when N bounds the total; a fixed factor seven changes t by a constant, which is negligible at this scale. This is an asymptotically necessary role complexity, not a lower bound on the ordinary vertex count, and not evidence that just crossing it suffices.

For comparison, treating all module sizes independently gives a role fence only near sqrt(2t)−(1/2)log2 t + O(1). The triangle packing restores that logarithm through a global mass constraint. The user's degree-two/degree-three Moore motif here has a literal meaning: the smallest cyclic three-role gadget pays a joint exponential mass tariff, and maximal such disjoint gadgets reduce the effective parameter entropy even though the leftover graph may be arbitrary transitive.

## 5. Controls and archive connections

The finite controls independently checked the triangle lower bound on every triple a,b,c∈{1,...,8} (512 cases) by enumerating cyclic run skeleton counts via ordered surjections, and the order-preserving merge on every cross-arc board between two directed chains of each length1..4 (74,954 boards). They support the lemmas, while the estimates above do not rely on extrapolation.

```python
from itertools import product
def surj(r,k):
    a=[1]+[0]*k
    for _ in range(r):
        a=[0]+[j*(a[j]+a[j-1]) for j in range(1,k+1)]
    return a[k]
for a,b,c in product(range(1,9),repeat=3):
    h=0
    for i,j,k in product(range(1,a+1),range(1,b+1),range(1,c+1)):
        if max(i,j,k)-min(i,j,k)<=1:
            h+=(3 if i==j==k else 1)*surj(a,i)*surj(b,j)*surj(c,k)
    assert h>=1<<(a+b+c-2)
for a,b in product(range(1,5),repeat=2):
    for mask in range(1<<(a*b)):
        def arc(x,y):
            if (x<a)==(y<a): return x<y
            return bool(mask>>(x*b+y-a)&1) if x<a else not bool(mask>>(y*b+x-a)&1)
        x=0;y=a;path=[]
        while x<a and y<a+b:
            if arc(x,y): path.append(x);x+=1
            else: path.append(y);y+=1
        path+=list(range(x,a))+list(range(y,a+b))
        assert all(arc(u,v) for u,v in zip(path,path[1:]))
```

Credit the older [binary-product density](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/BINARY_PRODUCT_DENSITY.md), which already proves X log2 word mass and the 30.685% missing-odd density for deletion-one-transitive/intercyclic spectra; no rediscovery claimed. Credit the S175 projective Burnside quotient and its earlier S98/S105 equivalence: we use raw weighted orbit counts to lower-bound necessary role complexity, not a new projective dynamic program.

Three further lenses: [S166 integral sector gluing](https://github.com/eliottcassidy2000/each-problem/commit/2bb76d6b0e719724a4f930fd18c771e5405f9c6a) distinguishes choosing coordinates from actual orbits; [S153 p-orbit support tariff](https://github.com/eliottcassidy2000/each-problem/commit/fbdb972be59a82d523f5a132440bb20e6a131667) and peer S196/S197 prime cube/fourth rigidity address automorphisms of prime-power Hamilton targets; [S171 integer head resource](https://github.com/eliottcassidy2000/each-problem/commit/d32f02508611499718bc6d8afcd4b37a6b13b9c4) measures query compression instead of class capacity. The old S175 fixed-library obstruction and the peer S199 balanced-word capacity now sit beside an all-quotient growing-role entropy fence. Can the peer S5904 three-run lower bound be used to replace the joint triangle mass constraint by a stronger packing cost in quotient graphs rich in marked overlaps? No global attainment is implied.
