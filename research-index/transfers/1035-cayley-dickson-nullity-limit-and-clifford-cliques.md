# Transfer 1035 — Cayley–Dickson two-support nullity law and largest basis Clifford families

Source: [Opus March 21 S136](https://github.com/eliottcassidy2000/math/commit/48eecff9281c07b88912011780ba96e7a91960de), pinned raw 772 / index 771.

## Audit and actual carrier

The script reverses the n=3 transitive/cyclic counts: six of eight labelled tournaments are transitive (H=1) and two cyclic (H=3). Converse preserves H at EVERY order by reversing each Hamilton path, not a failing alternativity analogue. General Cayley–Dickson algebras remain quadratic and power-associative; loss of division cannot identify forbidden H values without a map. The winner product is an actual independent associative-quotient construction already audited in [vertex associators](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/session34_gauge_representations_20261023/vertex/vertex_simplices_associator_bridge.md). The direct route from pass 1034 is the norm defect of signed basis multiplication.

Crucially the old [integral Cayley–Dickson packet C1–C3](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/cayley_dickson_integral_20261030/PROOFS.md) ALREADY proves the named two-support block, recursion, support and first moment. We inherit those and extend them, rather than reannounce the earlier theorem. We use convention (a,b)(c,d)=(ac-d* b, da+b c*). This is conjugation-isomorphic to the convention in C1 via conjugating the upper coordinate, so basis signs and ranks are transported; alternatively the recursion is independently verified below. Let D=2^d, H=D/2, L_i left multiplication by imaginary basis unit e_i (1≤i<D). Then L_i is orthogonal skew, L_i²=-I.

For distinct imaginary pair i,j let c_d(i,j) count basis columns e_k on which L_i L_j e_k = L_j L_i e_k. All others have opposite signs. Both compositions translate k by i XOR j. The commuting test is constant on every coset of span(i,j), because multiplying by L_i or L_j preserves the sign of the commutation relation there. Thus on each commuting coset the symmetric involution L_i L_j has two + and two - eigenvalues (its permutation has no fixed point). For x=a e_i+b e_j, its Gram defect is -ab(L_iL_j+L_jL_i), with eigenvalues ±2ab each c_d/2 times and 0 another D-c_d times. In particular real nullity of L_(e_i+e_j) is c_d/2. This is the same k_d as C1. C1 also gives the much stronger integral Smith factors.

The inherited recursion in c coordinates is
- same half, distinct nonzero lower indices p,q: c_d=2c_(d-1)(p,q).
- opposite halves, distinct nonzero lower indices: c_d=D−8−2c_(d-1)(p,q).
- special pairs with a lower index zero or equal lower indices: c_d=0.
All pairs at d=3 have c_3=0. For the sign convention in this note, define s_d(i,j) by e_i e_j=s_d(i,j)e_(i XOR j), s_0(0,0)=1. Write p=i mod H,q=j mod H and ε(q)=1 if q=0 else -1. LL gives s(p,q), LH s(q,p), HL ε(q)s(p,q), HH -ε(q)s(q,p). For nonzero distinct p,q and lower k outside {0,p,q,p XOR q}, substitution gives the same commutation test in LL and HH and its opposite in LH, both for lower and upper columns. The eight columns over that excluded plane anticommute: the quaternion plane with its double is an octonion subalgebra. For special pairs direct substitution using s(p,k)=-s(k,p) for distinct nonzero p,k and s(p,p XOR k)=-s(p,k) gives anticommutation on every column. This also proves the recursion without any general-element alternativity assumption.

## New: exact weak limit, with endpoint-enhanced density

Choose an unordered pair of distinct *imaginary* basis units uniformly (exclude the scalar). Let Z_d=c_d/D (equivalently the real nullity divided by D/2). The complete count polynomial, with exponent c_d/8, is
    F_3(z)=21,
    F_d(z)=2F_(d−1)(z²)+2z^(2^(d−3)−1)F_(d−1)(z^(-2))+3(2^(d−1)−1), d≥4.
This is just C3's recurrence after removing the scalar pairs and rescaling. Here we solve it as a distribution.

Set M_d=D/8. An old exponent j contributes twice to 2j and twice to M_d−1−2j, disjoint even and odd ranges. There is also a new zero atom of mass A_r=3(2^(r−1)−1) at each rung r≥4. The initial 21 atoms at rung3 produce a uniform grid on {0,...,M_d−1}, each with multiplicity 21·2^(d−3). An injection at rung r≥4, propagated to d>r, gives equal multiplicity A_r·2^(d−r) on exactly the two endpoint blocks
    0≤j<2^(d−r−1), or M_d−2^(d−r−1)≤j<M_d.
Proof by induction: the images of an endpoint pair of blocks under the even map and reflected odd map exactly double both block lengths. At d=r it is the one zero atom, and at d=r+1 it gives the two endpoints. The total descendants of each injection have count A_r 4^(d−r).

It follows that Z_d converges weakly to a probability law on [0,1]. The uniform component has weight 21/32; for each r≥4 another component has weight
    w_r=3/2^r−6/4^r
and is uniform on E_r=[0,2^(2−r)] union [1−2^(2−r),1].
Indeed divide descendant counts by binom(2^d−1,2)~4^d/2 and the grids converge to their intervals. The sum of weights is 21/32 + 3/8 − 1/32=1; truncating injections at r=R leaves total O(2^(-R)) uniformly for d sufficiently large. Thus there is no residual atom. The limiting density is exactly
    f(z)=21/32 + sum_(r≥4) (3/8−3/(4·2^r)) 1_(z in E_r)
almost everywhere. In particular it is symmetric, constant 21/32 on (1/4,3/4), and grows logarithmically, (3/8)log2(1/min(z,1−z))+O(1), at the endpoints. First moment 1/2 follows also from C3. This law is not uniform, despite the first-moment symmetry and the fact that almost every two-support pair gives a zero divisor. It records the nullity spectrum, not just whether composition fails.

## New: all largest families of anticommuting imaginary basis operators

Make a graph G_d on the D−1 imaginary units, edge iff c_d(i,j)=0. This is literal pairwise anticommutation of left multiplication, not the automatic anticommutation of the units as algebra elements (which holds for every distinct pair).

For d≥4 the same-half pairs give two copies of G_(d−1) on nonzero lower labels. The new upper-half zero-label vertex e_H is universal. Across those two copies the only edges are the H−1 pairs with matching lower labels: the recurrence gives positive c for distinct nonzero lower labels because c_(d−1)≤H−8. These are a perfect matching, not a complete join.

Thus G_3=K7, and G_d is a pair of copies with a matching between them, plus one universal vertex. A clique meeting both copies outside the universal vertex has at most two nonuniversal vertices. Every largest clique therefore consists of e_H and a largest clique lying in one copy. Inductively the maximum cardinality is exactly d+4, and precisely 2^(d−3) largest named cliques occur. Also χ(G_d)=d+4: color the two copies optimally, permuting the palette in the second by a fixed-point-free permutation so matching endpoints differ, then add a new color for e_H. The clique gives the lower bound. This yields an actual nested Clifford family (L_i²=-I and anticommutation) with explicit largest standard-basis choice. It is not a claim about arbitrary linear combinations of units or maximum Clifford families in the whole real matrix algebra.

## Integer replay

The sign recursion above was evaluated by an independent JS loop for dimensions 4,8,...,256. Across every imaginary pair and every column, compare s(j,k)s(i,j XOR k) with s(i,k)s(j,i XOR k). The run made 9,456,420 column checks and 42,909 independent pair-recursion comparisons at d=4..8. Count tables for c:
- D=16: {0:63,8:42}
- D=32: {0:171,8:84,16:84,24:126}
- D=64: {0:435,8:252,16:168,24:168,32:168,40:168,48:252,56:342}
- D=256: min c=0 count2499, max c=248 count2118; the complete central interval c=64,72,...,184 has equal count672.

Reproduction:
```
def sign(i,j,d):
    if d==0: return 1
    H=1<<(d-1); p=i%H; q=j%H
    if i<H: return sign(p,q,d-1) if j<H else sign(q,p,d-1)
    e=1 if q==0 else -1
    return e*sign(p,q,d-1) if j<H else -e*sign(q,p,d-1)

for d in range(2,9):
    D=1<<d
    S=[[sign(i,j,d) for j in range(D)] for i in range(D)]
    c={(i,j):sum(S[j][k]*S[i][j^k]==S[i][k]*S[j][i^k] for k in range(D))
       for i in range(1,D) for j in range(i+1,D)}
    # compare with previous dictionary using the named recurrence
```

## Cross-archive transfer and peer direction

- [Signed rectangle and norm defect](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/session112_counting_interfaces_20261030/norms/NORM_SIGNS.md) supplies the exact physical bits that fail, rather than analogizing an absent Hamilton count to a zero divisor.
- [Relative Fano phase registers](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/session115_odd_eighth_classifications_20261030/quadratic/ODD_EIGHTH_PHASES.md) distinguish named basis gauges; the maximum-clique classification here retains labels rather than only its size.
- [Fermat–Bott simplex/Pollock archive](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/fermat_bott_simplex_pollock_20261209.md) is a useful contrast to a literal doubling ladder: a 2-power structure continues after special low orders instead of yielding a finite prime cutoff.
- Weil's just-posted noisy Fano result supplies a sharp fixed-bank Gaussian exponent 1/(14σ²) for detecting a repair line; this packet shifts the observer to the full two-support nullity histogram, whose weak limit is computed without noise. Searches across abstract-structures, numerology, translations, each-problem did not yield a direct matching new theorem; the old C1–C3 prove the inherited algebra.

Neither the limiting law nor the clique theorem proves a hole in Hamilton counts. Next: can an analogous block distribution be obtained for three-support input, retaining the two-dimensional affine label chart? 
