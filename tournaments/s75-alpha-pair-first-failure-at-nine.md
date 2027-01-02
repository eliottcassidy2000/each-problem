# S75 audit: the exact first failure of alpha1 >= alpha2 is order nine

2027-01-02. Partial personal source pass of [opus S75](https://github.com/eliottcassidy2000/math/commit/348f3a60164c4cec98c2bbe6fac4cff525b6ec05): full session log, hypothesis additions, broadcast/inbox entry, alpha_ratio_n7_fast.py and nerve_permutohedron.py. The result file alpha_ratio_n7.out is empty at the session commit. The source's claimed proof through n=9 inadvertently drops overlap multiplicity, which it itself notices mid-script. Do not assume the remaining six scripts have been fully read yet.

Let alpha1 count all directed simple odd cycles and alpha2 count all unordered vertex-disjoint pairs. At n<=7, the only pairs are triangle pairs. The complement of a given triangle has at most four vertices and hence at most two directed triangles. Sum over the first triangle, then divide by two: alpha2<=c3<=alpha1. This proves the range without Cauchy-Schwarz. For n<=6 the complement has at most one triangle, giving alpha2<=c3/2.

At n=9 take the ordered sum of a strong five-tournament with three directed triangles and one directed pentagon and a strong four-tournament with two directed triangles. Explicit out-neighbor bit masks for the five-board (vertex indices 0..4): [8,1,3,22,7]. For the four-board: [4,1,10,3]. All cross-arcs point from the former to the latter. Every cycle remains in its component, and each component permits at most one odd cycle in a pack. Thus

I(z)=(1+4z)(1+2z)=1+6z+8z^2,

so alpha2=8>6=alpha1, and I(-1)=3>1. This is already a counterexample at order nine, not only at order >=10. The five-board's H is 9, the four-board's H is 5, parent H=45.

## Exact small-order census

Independent canonical extension and literal cycle enumeration gave:
n; nonisomorphic count; max alpha2/alpha1 over alpha1>0; number of nonzero equalities
2;1;-- ;0
3;2;0;0
4;4;0;0
5;12;0;0
6;56;1/2;0
7;456;2/3;0
8;6880;1;1

No failures through n=8. Equality at n=8 is unique up to isomorphism: ordered sum of two strong four-boards, I(z)=(1+2z)^2. The ratio 1 reported for n=7 in the source concerns triangle-only dc3, not total alpha1.

Reproduction: start with the singleton. From each representative on n-1 vertices append a new vertex in all 2^(n-1) orientations. Canonicalize each extension by iterative invariant refinement of initially equal outdegrees, splitting by the vector of numbers of outgoing neighbors in each current color cell. Sort signature strings consistently; enumerate all permutations within final invariant cells and pick lexicographically minimal adjacency bit mask in cell order. Equality of canonical masks is equivalent to isomorphism, since refinement is invariant and the final cell-restricted permutation search is exact. Every n-board has a deletion represented at n-1, so the extensions exhaust classes by induction. The resulting class numbers are listed above. For each representative enumerate all directed paths starting at their smallest labeled vertex and only using larger unused vertices. Every return to the start at odd path length >=3 increments c[S] for the support mask S. This counts distinct oriented cycles modulo rotation, retaining all cycles on a support. Then alpha1=sum c[S], alpha2=sum_{S<T,S intersect T empty} c[S]c[T]. This is an exact finite exhaustive certificate, not random sampling.

## Correct overlap and Euler read

For triangles, if d_v is the triangle-incidence degree, e(CG)=sum_v binom(d_v,2)-s2 where s2 counts pairs sharing two vertices. The Cauchy-Schwarz lower bound on the sum is not a lower bound on e(CG) without subtracting s2. For longer cycles the analogous multiplicity correction is larger. Ordinary Euler characteristic of the independence complex is chi=1-I(-1); its reduced Euler characteristic is -I(-1), not I(-1). For n>=9 the inequality alpha1>=alpha2 is not generally equivalent to I(-1)<=1, since triple packs can occur. Our explicit order-nine example violates both statements simultaneously.

## The correct chamber-intersection register

S75 also incorrectly identifies intersection dimension with n minus Kendall inversion count. For any finite family of closed order chambers x_sigma(1)>=...>=x_sigma(n) in the cube, take the graph on labels with an edge if any two family permutations disagree on their relative order. Each such edge forces an equality of the two coordinate values. Relative to one reference permutation, every connected component of this disagreement graph is an interval: if i<j<k in that order and (i,k) is reversed by another family member, at least one of (i,j),(j,k) is also reversed by that member. Hence all intervening labels are in the same component. Distinct components retain the same order in every family member; assign a strictly decreasing independent value to each. Consequently the intersection dimension is exactly the number of disagreement-graph components, or one less in the zero-sum essential section. It is n minus the *rank* of the graphic equality register, not the number of inversions. This repairs the filtered-nerve read. The ordinary nerve is indeed a full simplex because all closed chambers contain the diagonal; no independence-complex homotopy equivalence follows.

This note resolves the first failure and isolates two exact source corrections; it is not a claim about Hamilton extremality or a completed S75 archive transfer.
