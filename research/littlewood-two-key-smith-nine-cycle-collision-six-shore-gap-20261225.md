# The two-key interpolation lattice and its first genuine tournament collision

Transfer 589/5413, index 325, [Opus S71d](https://github.com/eliottcassidy2000/math/commit/da258ef75e6ba59a434e46806c111bf254f6b87f). Three results address its open questions: an all-degree exact integral evaluation lattice, a strong order-nine collision of I(2), I(3), and a five-chart proof of the missing six-vertex triangle-pair value.

## 1. Integral evaluation keys: determinant and denominator are optimized together

For I(x)=1+sum_{j=1}^d alpha_j x^j, evaluate at distinct positive integers a_1<...<a_d. The matrix M_ij=a_i^j (j=1,...,d) sends integer coefficient vectors to the observed I(a_i)-1. The old claim that (2,3) globally minimizes ab(b-a) needs the restriction a>=2: (1,2) has determinant 2 rather than 6. If the lowest permitted evaluation is s>=1, there is a unique simultaneous minimizer of determinant and largest Smith invariant: a_i=s+i−1. In fact the full Smith list there is

(1!,2!,..., (d−1)!, s(s+1)...(s+d−1)).

When d=1 this is the single factor s.

Proof of the exact list: for arbitrary rows, write Delta_k for the gcd of all k-minors. Factoring a_i from every selected row and using the alternating-polynomial Vandermonde divisibility of each remaining minor gives

Delta_k=gcd_{|S|=k} [prod_(i in S) a_i prod_(i<j in S)(a_j−a_i)].

The first k columns attain the displayed product for each S, so no missing divisibility. For consecutive nodes, use the integral monic falling-factorial basis (x)_j and factor j! from column j: the matrix becomes binom(a_i,j) times diag(j!). Forward differences from the first row are unimodular row operations and convert binom(s+i,j) to binom(s,j−i) with i=0,...,d−1. Thus all k-minors of the original are divisible by prod_(j=1)^k j!, and for k<d the rows i=1,...,k and first k columns of this transformed matrix give that exact product, since binom(s,j−i) is upper triangular with diagonal 1. Finally det M=(prod a_i)(prod_{j=1}^{d−1}j!), yielding the list. Divisibility across the last two factors follows because s(s+1)...(s+d−1) is divisible by d!.

The largest Smith invariant L is the least positive integer making L M^(-1) integral. Lagrange interpolation with the known zero at x=0 gives the inverse columns as coefficients of
q_i(x)=x prod_(j!=i)(x−a_j) / [a_i prod_(j!=i)(a_i−a_j)].
The leading numerator coefficient is 1, hence
L=lcm_i |a_i prod_(j!=i)(a_i−a_j)|.
Furthermore the interpolant for the constant data vector (1,...,1) is 1−prod_i(1−x/a_i), whose leading coefficient is ±1/prod_i a_i. Consequently prod_i a_i divides L. Since a_i>=s+i−1, this proves the unique global minimum of L occurs at consecutive nodes; the displayed Smith list attains it. The determinant is separately optimized by the factors a_i and a_j−a_i, each minimized there. There is no tradeoff between these two objectives in this restricted interpolation problem.

For d=2 with s=2, the optimal list is (1,6), and with s=1 it is (1,2). For d=3 and s=2 it is (1,2,24) at (2,3,4), versus (1,2,6) at (1,2,3). Thus the "2 and 3" specialness is genuine under the nontrivial-fugacity constraint, not without it. A known Hamilton count at x=2 fits either bank if d>=2. The bound concerns arbitrary integral coefficients, not the more restricted realizable tournament lattice.

An exact test bank enumerated every d-subset of [s,s+16], for d=2,...,6 and s=1,...,8: 174,080 evaluations of the lcm formula, all minimized uniquely at the consecutive nodes (the proof covers unbounded s and d).

## 2. First actual two-fugacity collision, order nine

The odd-cycle packing polynomial has degree <=floor(n/3), because each directed odd cycle uses at least three vertices. Therefore I(2), I(3) recover it through n=8, as stated in S71d. At n=9 the only possible differences are integer multiples of x(x−2)(x−3)=6x−5x²+x³, since a difference has the three distinct roots 0,2,3 and degree <=3. The full ambiguity direction is realized by actual strong tournaments, not just formal coefficient vectors.

Encode adjacency row i as an integer with bit j indicating i→j, labels 0,...,8. Two boards:

A=[380,173,392,352,494,196,134,9,226]
B=[208,437,417,215,100,393,422,16,153].

Their directed odd cycles counted by length (3,5,7,9) are (19,74,150,48) and (20,79,152,46). Their coefficients (alpha_1,alpha_2,alpha_3) are (291,112,3) and (297,107,4). Both have I(2)=1055 and I(3)=1963, but I(1) differs by 2 and I(4) differs by 8. This is the primitive lattice vector (6,−5,1), so no stronger universal divisibility can be imposed on the two-read ambiguity at order nine. Since ordinal padding by transitive vertices preserves I, the ambiguity persists at every larger order, without asserting strong padding. Both displayed founders are strongly connected.

Independent exact replay directly enumerates all 9! path orders and counts actual directed odd cycles anchored at their smallest vertex; complementary vertex masks are used only to test disjointness, never to identify distinct cycles. Each board has 1055 Hamilton paths. The found pair resulted from a finite candidate sample; no uniqueness claim.

```python
from itertools import permutations, combinations
def read(a):
    n=len(a); V=range(n)
    arc=lambda i,j: (a[i]>>j)&1
    assert all(not arc(i,i) for i in V)
    assert all(arc(i,j)+arc(j,i)==1 for i,j in combinations(V,2))
    for s in V:
        R={s}
        for _ in V: R |= {j for i in R for j in V if arc(i,j)}
        assert len(R)==n
    cycles=[]
    def walk(P,mask):
        if len(P)>=3 and len(P)%2 and arc(P[-1],P[0]):
            cycles.append(mask)
        for j in range(P[0]+1,n):
            if not mask>>j&1 and arc(P[-1],j): walk(P+[j],mask|(1<<j))
    for s in V: walk([s],1<<s)
    p=[len(cycles),0,0]
    for i,j in combinations(range(len(cycles)),2):
        if not cycles[i]&cycles[j]:
            p[1]+=1
            for k in range(j+1,len(cycles)):
                p[2]+=not ((cycles[i]|cycles[j])&cycles[k])
    H=sum(all(arc(i,j) for i,j in zip(P,P[1:])) for P in permutations(V))
    return p,H,[sum(m.bit_count()==k for m in cycles) for k in (3,5,7,9)]
assert read([380,173,392,352,494,196,134,9,226])==([291,112,3],1055,[19,74,150,48])
assert read([208,437,417,215,100,393,422,16,153])==([297,107,4],1055,[20,79,152,46])
```

## 3. The c3=8, alpha2=3 gap: five explicit shore charts

At n=6, c3=binom(6,3)−sum binom(outdegree,2) is maximized at 8 exactly when the scores are three 3s and three 2s: the sum is minimized by balancing all scores. Call the high shore H (labels 0,1,2), low shore L (3,4,5). Each induced shore is transitive T or cyclic C. Represent a transitive shore by 0→1→2 and 0→2, a cyclic shore instead by 2→0 (translate indices for L). The 3×3 cross matrix X records arcs H→L; row sums are 3−internal high scores, column sums 1+internal low scores.

* TT forces row sums (1,2,3), columns (3,2,1), hence the unique staircase 100/110/111.
* TC has the same rows and columns (2,2,2). The all-one row is fixed, and the singleton row is exactly the complement of the two-one row. There are three choices equivalent under cyclic low-shore rotation.
* CT is the transpose/converse of TC, three choices.
* CC has all margins 2, so X is the complement of a permutation matrix. Cyclic rotations of the two shores preserve its permutation parity and act transitively on each of the two parity classes.

The following table gives a representative for each of those just five charts and its literal complementary cyclic pairs (vertex labels concatenated).

| Shores | X rows | Both cyclic complementary pairs |
|---|---|---|
|TT|100/110/111|024:135, 034:125|
|TC|001/110/111|023:145|
|CT|101/110/110|014:235|
|CC odd missing permutation|101/011/110|012:345|
|CC even missing permutation|011/101/110|012:345, 013:245, 124:035, 134:025|

Thus alpha2 is 1,2,or4 and cannot be 3. This uses exactly the joint shore constraints missing in the old scalar lattice. The labeled counts follow by choosing the high shore in 20 ways: TT has 6² orders and one cross matrix; TC and CT have 6*2 orders and three cross matrices each; CC has 2² orders and three matrices per parity. Hence counts alpha2=1:1680, alpha2=2:720, alpha2=4:240, total2640; independent enumeration of all 32768 labeled six-site boards confirms these counts.

## 4. Archive lenses and peer connection

* [Single-hole Vandermonde/Pascal Smith archive](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/05-knowledge/results/gauss_single_hole_vandermonde_full_smith_pascal_20261212.md) keeps full constant-column interpolation; the new known-constant lattice has an extra row factor and a distinct conductor.
* [Complementary triangle-design register](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/research/nemenyi-crypto-note-003-complementary-triangle-designs.md) keeps complementary shore columns rather than only counts; here that register collapses to five charts.
* [Rank-six contraction overlap](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/research/rank-six-cyclic-stable-three-form-null-cycle-and-orientation-filter.md) distinguishes named exterior triples from their scalar sum; the order-nine pair similarly separates the named packing grade from two scalar evaluations.

The peer's [named parity/root register](https://github.com/eliottcassidy2000/each-problem/commit/8ba4c0155abd698c51f75395ce2860b24023f2df) also separates scalar evaluation from a whole vector. A natural next problem is whether higher-degree primitive interpolation-kernel vectors are realized by tournaments, and whether one can force the same H and multiple other fugacities at larger orders with strong founders. These finite collisions are not an exact Hamilton-count realization theorem (Chan-Pak).
