# Pass 364 — KPS S39b: all doubly regular tournaments have identical cycle counts through length eight

Pinned index 100/raw101, [S39b source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67653-L67675). This historical session studied trace formulas, the invalid non-Paley circulant example at order 11, and a spectral H-maximizer hypothesis. The latter is not implied by double regularity: every DRT satisfies the same skew conference identity, not just Paley. Also tr(A^5)=5c_5 exactly in every tournament; no compound walk of length five exists because every directed cycle has length at least three. We prove a deeper finite spectral rigidity: all DRTs of a given order have the same simple cycle counts up to and including eight.

## 1. Two-cycle correction ledger
For a tournament with 0/1 adjacency A, let c_l count oriented simple directed cycles modulo rotation; c_l(S) counts those containing the marked set S. Write O_ab for the number of ordered pairs (C_a,C_b) with nonempty intersection, allowing equality if a=b. Then
  O_ab=sum_{s=1}^{min(a,b)} (-1)^(s+1) sum_{|S|=s} c_a(S)c_b(S).
The exact formal identity det(I-zA)=sum over collections of vertex-disjoint directed simple cycles (-1)^(#cycles) z^(total length) follows from permutations. In -log det(I-zA)=sum tr(A^k) z^k/k, disconnected pairs cancel against the disjoint-packing term. Up through k=8 at most two cycles can occur (minimum length three), so
  tr(A^6)=6c_6+3O_33,
  tr(A^7)=7c_7+7O_34,
  tr(A^8)=8c_8+8O_35+4O_44.
This is the low-order specialization of the [all-length connected correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), with ordered pairs and repetitions explicitly accounted for.

## 2. DRT incidence formulas
Let n=4l+3, d=2l+1. DRT adjacency has A²=l A+(l+1)A^T, and A+A^T=J-I, so all powers belong to span{I,A,A^T}. Every trace and every coefficient in this algebra depends only on n. For j=3,4,5 define v_j=(A^j)_xx (independent of x) and, for any x->y,
  b_3=(A²)_yx=l+1;
  b_4=(A³)_yx+(A²)_xy(A²)_yx;
  b_5=(A⁴)_yx+(A²)_xy(A³)_yx+(A³)_xy(A²)_yx.
These are c_j({x}) and c_j({x,y}), respectively. To see the pair formulas, split a cycle at x,y into two directed paths. In lengths <=5, a concatenated walk has no repeated vertices: any repeated-vertex closed walk would contain two directed cycles and length >=6. Hence products of the two walk counts are legitimate simple cycles. No factor of two enters because the split begins at the named x.

For triples:
- If abc is cyclic, t_4=c_4({a,b,c})=3l. Every external vertex with a mixed contact to the triangle inserts into exactly one cyclic arc. If N_i counts external vertices beating exactly i of abc, then N_1+N_2=sum i N_i - sum binom(i,2)N_i =3(d-1)-3l=3l by the DRT pair-neighbor count.
- If abc is transitive, a->b->c and a->c, the unique possible order in a directed 4-cycle is a,b,c,x, hence c_4({a,b,c})=(A²)_ca=l+1.
- For cyclic abc define t_5=c_5({a,b,c})=3(A³)_ab+3l². The reverse cyclic visitation order would need three extra vertices to bridge three forbidden direct arcs, impossible at length five. In forward visitation order, place the two extra vertices either on one arc (length-three connecting path) or on two arcs (two length-two paths). For a->b the third vertex c cannot be a length-three intermediate (a->c and c->b both false). In two different arcs the extra vertices cannot coincide, since that would create opposite edges at the common endpoint. Therefore precisely the stated counts, independent of the marked cyclic triple.
- Each four-set supports at most one directed quadrangle: two Hamilton cycles on four tournament vertices are impossible (one can check the six cyclic listings anchored at a vertex; any two distinct ones would require some reversed common arc). Thus sum_{|S|=4} c_4(S)^2=c_4.

Plug into the overlap identities:
  O_33 = n v_3² - binom(n,2)b_3² + c_3;
  O_34 = n v_3 v_4 - binom(n,2)b_3 b_4 + c_3 t_4;
  O_35 = n v_3 v_5 - binom(n,2)b_3 b_5 + c_3 t_5;
  O_44 = n v_4² - binom(n,2)b_4² + c_3 t_4² + (binom(n,3)-c_3)(l+1)² - c_4.
Everything depends only on n. The trace corrections therefore give c_6,c_7,c_8 universally. These are cycle counts, not Hamilton path optimality.

## 3. Replay and motivation
For Paley orders 3,7,11,19,23 and a skew-conference doubled DRT at order15, direct simple-cycle DFS (fix smallest vertex as start; count length up to eight) agrees exactly with each formula. For the doubling construction, if K=[0,1^T;-1,S] is the skew conference matrix of order8 from Paley7, take K'=[[K,K+I],[K-I,-K]], which is skew, satisfies K'^2=-15 I, and has all + off-diagonal entries in its first row; deleting the first index gives the DRT15.
[{"n":3,"c":[1,0,0,0,0,0],"o":[1,0,0,0],"b":[1,0,0],"triple":[0,0]},{"n":7,"c":[14,21,42,35,24,0],"o":[182,294,588,441],"b":[2,6,20],"triple":[3,12]},{"n":11,"c":[55,165,594,1595,3960,7425],"o":[2035,7260,29040,24585],"b":[3,18,108],"triple":[6,42]},{"n":15,"c":[140,630,3276,14490,61200,228690],"o":[10220,56700,340200,303030],"b":[4,36,312],"triple":[9,90]},{"n":19,"c":[285,1710,11628,71250,424080,2349540],"o":[34485,259920,2079360,1903230],"b":[5,60,680],"triple":[12,156]},{"n":23,"c":[506,3795,31878,249205,1912680,14003550],"o":[91586,872850,8728500,8125095],"b":[6,90,1260],"triple":[15,240]}]
For example at order11 cycles of lengths 3..8 are 55,165,594,1595,3960,7425. Order15 yields 140,630,3276,14490,61200,228690. The valid DRT11 census previously reported [here](https://github.com/eliottcassidy2000/each-problem/commit/4d7860c) is distinct from the false {1,2,3,5,8} circulant; we do not rely on its completeness.

## Cross-index
- [S39b source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67653-L67675): extends trace-to-cycle analysis beyond length five.
- [DRT composition](https://github.com/eliottcassidy2000/math/commit/0d8aa0df3f3863f9f365be5299d6581c98c536a0): physical doubling witness, not only Paley.
- [Projective seam/elliptic tournament Gram](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/gauss_collatz27_projective_seam_elliptic_tournament_gram_20261212.md): pair-neighbor balance is the shared invariant; triple contacts need explicit counting.
- [Peer K5-free conflict classification](https://github.com/eliottcassidy2000/each-problem/commit/cbc00e574a309ea286e9d9664eec66896c98b599) similarly retains actual triangle/pentagon supports rather than trace alone; [earlier cubic overlap counterexample](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7) demonstrates why the DRT restrictions matter.

At length nine, three-cycle clusters enter, along with triangle/hexagon and quadrangle/pentagon overlaps. Open: do all DRTs agree through nine, or can different triples' joint distributions split the trace correction there? No global Hamilton extremal theorem follows.
