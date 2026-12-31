# S657 sunflower frontier: sharp rooted directed-triangle packing in regular tournaments

Source: [actual S657 frontier atlas](https://github.com/eliottcassidy2000/math/blob/90e33b1dab3048d52136580ce4463138fd6fa763/04-computation/missed_problem_frontier_s657.py) asks to retain sunflower cores/petals in odd-cycle-support hypergraphs. We close the following all-order regular tournament problem.

Let T be regular of order 2m+1, root v. A rooted triangle fan consists of directed triangles through v, pairwise disjoint outside v (a sunflower with one-site core). Define d_m=max(0,floor((m-2)/3)). Then every root has a fan of size at least m-d_m, and for each m>=1 there is a regular T with a root attaining equality. In particular all roots at orders 3,5,7,9 admit a perfect fan; the first possible defect is order11. For **every doubly regular tournament** every root has a perfect fan.

## Exact Hall reduction and bound

Let O=N^+(v), I=N^-(v), both size m. A triangle through v is v→x→y→v with x in O, y in I, so the fan size is the maximum matching in the bipartite arc graph O→I. By the Hall deficiency formula it equals m-d, where d=max_X(|X|-|N(X)|) for X subset O, nonnegative.

Suppose d>0 is attained by X, size k, N(X)=B size l=k-d. The sum of full outdegrees of X is km. There are exactly k(k-1)/2 internal wins and at most k(m-k) wins toward the rest of O, none toward v. Thus at least k(k+1)/2 wins go to I. They all go to B; at most kl, so l>=(k+1)/2, giving k>=2d+1.

Put Y=I\B, size m-l. Reverse the argument using incoming scores of Y: v receives arcs from Y, there are exactly |Y|(|Y|-1)/2 internal incoming arcs and at most |Y|(m-|Y|) from I remainder. Hence at least |Y|(|Y|+1)/2 incoming arcs come from O\X (none from X by definition). Thus m-k>=(|Y|+1)/2, or m>=k+d+1. Altogether m>=3d+2. This proves the claimed bound.

## Sharp construction, including equality structure at m=3d+2

For d>=1 let m=3d+2. Partition O into X,A of sizes 2d+1,d+1, I into Y,B of the same respective sizes. Make X,Y internally regular. Orient all arcs as follows:
* v→X,A and Y,B→v;
* X→A,B; Y→X; A,B→Y.
Take any nearly regular tournament on A∪B with score d+1 on A and d on B. It exists by deleting a vertex of a regular tournament of order 2d+3 and relabelling its two score classes. Every full vertex has score m: X gets d+2(d+1); Y gets d+(2d+1)+1; A gets (2d+1)+(d+1); B gets (2d+1)+1+d. The root is regular. N(X)=B gives deficiency d. Hence the bound is sharp.

This is also an exact necessity description at m=3d+2 for a root of maximal positive deficiency d. The inequalities force k=2d+1, l=d+1. Equality in both score-sum bounds then forces all X→A,B and A,B→Y; Y→X is automatic. The degree equalities force regular X,Y and the two nearly regular internal scores on A∪B. No uniqueness of the inner tournaments is asserted.

For m=3d+3 or 3d+4 append one or two pairs to the base. Given the current regular order 2m+1 with named X, add new a,b with v→a→b→v. Choose a to beat exactly m old nonroot sites outside X (at least m available); every old nonroot has complementary orientations to a,b. Then each old site gains exactly one win, a has m+1 wins including b, b has m+1 including v. The old X beats a and loses to b, so b belongs to I but is not a new neighbor of X. The same Hall deficiency persists and the upper bound is unchanged. For d=0 all regular tournaments already attain the guaranteed perfect fan.

## Doubly regular tournaments

For order n=4λ+3, m=(n-1)/2=2λ+1, every pair has λ common outneighbors and λ common inneighbors. Each x∈O has λ outneighbors inside O, hence m-λ=λ+1 neighbors in I. Each y∈I similarly has λ inneighbors inside I, hence λ+1 neighbors from O. The bipartite graph is (λ+1)-regular; Hall gives a perfect matching. This proves a spanning rooted triangle fan at every root of every DRT, independent of Paley arithmetic or arc transitivity.

## Exact replay and connections

Constructed the extremal family for m=1..100, checked every full score and used augmenting-path matching on each root (10,200 root checks). The named root attains m-d_m in each case. First values (n, maximum possible deficit, sharp minimum fan):
- 3: 0, 1
- 5: 0, 2
- 7: 0, 3
- 9: 0, 4
- 11: 1, 4
- 13: 1, 5
- 15: 1, 6
- 17: 2, 6
- 19: 2, 7
- 21: 2, 8
- 23: 3, 8
- 25: 3, 9
- 27: 3, 10
- 29: 4, 10
- 31: 4, 11

Algorithm: create the block orientation above; for m not 3d+2, append complementary columns as specified; compute O and I of every root, greedily augment a matching by DFS through currently matched vertices in I. All steps are integer graph operations. Independent arithmetic-bridges verifies the score equalities, Hall inequalities, append construction and DRT proof.

Three archive lenses: [disjoint odd-cycle overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The [DRT19 actual Hamilton counterexample](https://github.com/eliottcassidy2000/proven-conjectures/commit/5b4287a10f82aeed0d1d5957103c89762f972dd8) warns that perfect rooted fans do not fix Hamilton counts. The theorem concerns the one-vertex sunflower core; global disjoint triangle packing, larger odd cycles and general sunflower bounds are separate.