# Protected SCC repair polynomial, joint with the two marked endpoint scores

Source: [Cauchy's S4 exact endpoint-score SCC recurrence](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24), and the protected-cross-chord interval-cover argument discussed Dec 31.

Fix a descending Hamilton spine n−1→...→0. SCCs are contiguous intervals C1,...,Cr in increasing label order, and cross-arcs point from high to low. Protect 0,n−1 and all spine arcs from edits. Fix any named bank of allowed cross-chords, and let w_ij be the count between Ci and Cj for i<j. All allowed chords point high to low before repair. Reversing one covers precisely cuts i,...,j−1. The repaired tournament is strong iff these covered cuts exhaust 1,...,r−1. Necessity follows from a remaining downward cut. For sufficiency, start at the bottom vertex, and inductively use an interval crossing the current last reachable cut; the fixed descending spine reaches every lower vertex and the chosen upward chord extends reachability. All vertices also reach the bottom by the spine.

## Exact enumerator

Introduce z as the price of an edit. For 1<=a<=b<=r define
    W(a,b)=sum_{a<=i<j<=b} w_ij.
Then the polynomial enumerating ALL successful named banks is
    R_r(z)=sum_{J subseteq {1,...,r−1}} (-1)^|J| (1+z)^(sum_{B in blocks(J)} W(min B,max B)).
Here blocks(J) are the contiguous component intervals obtained by cutting at J. Indeed inclusion-exclusion insists each cut is crossed at least once. If all cuts in J are uncovered, a chosen chord must be entirely within one block. Distinct named chords contribute independent factors (1+z).

This need not cost 2^(r−1) terms. Put D_0(z)=1 and
    D_b(z)=sum_{a=1}^b (-1)^[a>1] D_(a−1)(z) (1+z)^W(a,b)
for b>=1. Splitting the last block gives the same inclusion-exclusion, hence D_r=R_r. The O(r²) polynomial recurrence uses only the marked interval counts, not a generic graph algorithm. The valuation ord_z R_r equals the greedy interval-cover minimum, and its leading coefficient counts all minimum repairs. If R_r=0 no repair exists. Its evaluation at z=1 counts every successful repair. For r=1 it is 1. Individual chord prices can be retained by replacing (1+z)^W(a,b) by the product of (1+z_e) over eligible chords internal to the block, with the identical formula.

## Joining to the bivariate marked-score law

For the complete allowed cross-chord bank, put c_i=|Ci|, b_i=c_i−[i=1]−[i=r] for r>1. Then
    w_ij=b_i b_j−[j=i+1 and both seam endpoints unprotected].
The subtracted arc is the fixed descending spine seam between adjacent components. (A protected singleton extreme has no eligible seam arc, so no subtraction then.) For positive endpoint marks d=out(0),e=in(n−1), both extreme SCCs have size >=3, thus every seam endpoint is unprotected. This gives
    W(a,b)=((sum b_i)^2−sum b_i²)/2−(b−a)
for every component interval [a,b]. In particular for r>1 the coefficient of z in R_r is b_1 b_r−[r=2], i.e. (c1−1)(cr−1)−[r=2]. The minus-one term is important: if there are exactly two SCCs, the one chord connecting the two adjacent boundary vertices is the fixed spine arc and cannot be edited. Even with positive end marks it must be removed. There are always other single-chord repairs.

Let S_c(x) enumerate strong c-vertex descending-spine boards with marked low outdegree (same as high indegree under reversing labels and all arcs). Let S_c(x,y) retain both scores, as in the cited source. Define
    F_n(x,y,z)=S_n(x,y)
        +sum_{r>=2; c_1+...+c_r=n; c_i>=1}
          S_c1(x) S_cr(y) product_{1<i<r} S_ci(1) R_r(z;c_1,...,c_r).
This jointly counts original boards and their named successful protected repairs. Extract x^d y^e z^k for the exact number of original-board/repair pairs with k edits. Because each composition supplies an SCC structure and cross-arcs are forced, the product is exact with no overcounting. It also gives the minimum-edit distribution: replace R_r by z^ord R_r, discarding impossible banks, to count boards rather than repair choices. If a general allowed bank depends on the actual vertex labels but not on the internal arcs, then w_ij is read from the composition rather than just sizes; the same formula works. If it depends on internal arcs, one needs another marked register to make the factorization valid.

This counts all interval-cover repairs while keeping the actual endpoint marks. It does not imply that the original score vector can be retained: a proper sink SCC has the minimum possible sum of its scores, and the same sum forces its entire outgoing cut empty. 
