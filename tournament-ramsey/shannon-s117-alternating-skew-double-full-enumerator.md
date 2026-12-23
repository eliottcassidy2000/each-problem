# S117: complete transitive-subset enumerator of the alternating skew-double family

2026-12-23. All orders. This closes the historical outstanding twin-free distribution for the specified family, not a general Ramsey-number bound.

Source: [S117 twin projection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/ramsey/ramsey_twin_projection.md). Use its alternating tournament A_l on U={u_1,...,u_l} and W={w_1,...,w_(l+1)}, U ascending, W descending, w_i->u_j iff i<=j. D(T) is the skew double in which only arcs between selected copy-1 vertices are reversed among distinct original vertices. The source already classified twin-containing lifts and the top twin-free coefficient, but left the entire twin-free size distribution open.

## Closed formula

Let n=2l+1, y=1+x and

    F(x)=y^(l-1)[1+(l+2)x+binom(l+2,2)x²],
    G(x)=x³ y^(l-2)[binom(l+2,3)+binom(l+3,4)x].

At l=1 the latter simplifies to x³. The twin-free polynomial is exactly

    Z_(A_l)(x) = y^n + x F'(x) + (x²/2)F''(x) + 2G(x).

Hence the WHOLE doubled transitive-subset enumerator is

    F_(D(A_l))(x)= y^n + y [x F'(x)+(x²/2) F''(x)] + 2G(x).

This replaces exponential enumeration by an explicit polynomial/binomial formula in this family.

## 1. Each original support has a literal 1, 3, or interval-bank count

For any original support S, list its selected W in increasing indices. An occupied interior gap is an interval between consecutive selected W indices [a,b) containing at least one selected U index. Let g be their number. The number of twin-free transitive lifts is:
- g=0: 1+k(k+1)/2, where k=|S| (including empty prime interval);
- g=1: exactly 3;
- g>=2: exactly 1.

Proof: cyclic triples in A_l are precisely (w_a,u_j,w_b) with a<=j<b. In the double they are transitive iff exactly two of the three bits are prime. An original transitive triple in its order forbids exactly the bit pattern 101.

If g=0 there is no cyclic triple, hence S is transitive; the 101 condition is precisely that the prime vertices constitute one contiguous (possibly empty) interval in its chain. Count as stated.

For any selected U in an occupied gap, its cyclic triples with W on either side force all W on its left to have the same bit L and all W on its right the same bit R. Their bits obey L+R+b_U=2.

When there are two distinct occupied gaps the left/right constraints overlap in a selected W between them, so ALL selected W have the same bit, necessarily 1, and every interior U bit is 0. Every exterior U must also be 0: if a U left of all W were prime, a later interior U (plain) and a still later W (prime) would give the forbidden 101; the right exterior case is symmetric. Thus the unique arrangement is all W prime and all U plain. It always works by the increasing-index order, W preceding U at equal index.

When there is exactly one occupied gap, L,R are either (1,1),(1,0),(0,1). The first is the same unique all-W-prime lift. In the (1,0) case all interior U are prime. An exterior U left of all W cannot be prime, because the order U_left -> W_right -> W_left is then 101. An exterior U to the right cannot be prime either: use U_inside -> W_right -> U_right. Thus both exterior U shores are plain. This bit pattern indeed gives the transitive ordered blocks

    U_left increasing,
    U_inside decreasing,
    W_right decreasing,
    W_left increasing,
    U_right increasing.

All cross-block arcs are checked by the defining index rules. The (0,1) case is its converse under reflection of the index line, so it too has one and only one lift. This completes the support-wise classification.

## 2. Exact count of supports with one occupied gap

Denote the unique occupied gap's consecutive W endpoints by a<b, length g=b−a≥1. All original W between a,b are absent. U inside this interval form a nonempty subset, contributing y^g−1.

On the left, a is compulsory, selected W may lie in {1,...,a}, and U may lie only before their minimum. If their smallest index is a, contribution x y^(a−1); otherwise choose c<a, pin both W c and a, and permit optional W between c,a and optional U before c. For each c the factor is x² y^(a−2). Thus

    L_a=x y^(a−1)+(a−1)x² y^(a−2).

Right shore length b'=l+2−b has identical factor L_b'. These supports are unique because the occupied gap fixes its consecutive endpoints. With a+b'+g=l+2,

    G_l(x)=sum_(a,b',g>=1; a+b'+g=l+2) L_a L_b'(y^g−1).

The ordinary generating functions in z are

    sum_(a>=1)L_a z^a = xz(1−z)/(1−yz)²,
    sum_(g>=1)(y^g−1) z^g = xz/[(1−yz)(1−z)].

Multiplying gives

    sum_(l>=1)G_l z^(l+2) = x³ z³(1−z)/(1−yz)^5.

Coefficient extraction yields the displayed G_l, including the l=1 simplification. This is a literal boundary-owner generating function, not an asymptotic estimate.

## 3. Sum the support classes

Every support contributes one baseline lift; transitive supports contribute k(k+1)/2 extra, and single-gap supports contribute two extra. Thus Z=y^n+xF'+(x²/2)F''+2G. F is exactly the source's known base polynomial. Its twin-containing term is x²F'+(x³/2)F'', so addition gives the displayed full enumerator.

A high-level consequence is especially simple. At x=1,

    |{transitive subsets of D(A_l)}| = 2^(2l+1) + O(l^4 2^l).

The total is asymptotically one baseline lift per original support. The additional twin-free degeneracy is exponentially rare among uniform original supports. The actual exceptional support classes and their finite correction are fully retained in the formula.

## 4. Independent exact controls

For every original support and every twin-free copy assignment, directly checked all directed triples at l=1,...,5. Total 199,287 such assignments. The 1/3/interval prediction agrees for each support separately; the twin-free counts by size were:
- l=1: 1,6,12,3
- l=2: 1,10,40,54,15,1
- l=3: 1,14,84,205,185,51,7,1
- l=4: 1,18,144,508,786,531,154,36,9,1
- l=5: 1,22,220,1015,2230,2457,1393,470,165,55,11,1.

This checks the physical three-state bank, not a formula generated from the same classification.

## Three archive joins

- [S117 point-defect circuits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/circuits/POINT_DEFECT_CIRCUITS.md): one exceptional point changes the exact circuit cost with its actual support. Here one occupied gap introduces precisely two extra orientations; two occupied gaps lock the global phase.
- [S117 affine Ramsey](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/affine_ramsey/AFFINE_RAMSEY_GATE_GAP.md): identical flat/Walsh geometry can have a linear range of gate costs. Here the support cardinality cannot determine its lift count without the named occupied gaps.
- [S117 bilinear barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/bilinear/BILINEAR_BARRIER.md): even full exponential sign rank is not exact gate cost. Our doubled count likewise differs from a circuit lower bound; it is a tractable named family.
- The peer S85 nerve gluing theorem counts compatible relative-color families before global lift. Here a pair of occupied gaps forces a shared middle W and kills the two independent relative-copy alternatives. The mechanism is literal triangle constraints, not the same cohomological nerve.

No claim of a new general Ramsey bound, general tournament enumerator, or circuit-hardness result.
