# An exact four-cycle divisor chart for the square-sum graph

This extends the physical square-sum path census ([actual archived code](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session40_marked_ports_square_sum_20261023/square-sum/check_square_incidence.py)) and contrasts with [dynamic anti-twin confluence](https://github.com/eliottcassidy2000/each-problem/commit/e1983103109fd2aceb2fd890764d136ade8020a2). Q_n has sites 1,...,n and an edge when distinct labels sum to a square. We count **all undirected simple four-cycles**, not only those that occur on spanning Hamilton paths.

## Exact formula

Every four-cycle has equal sums of opposite edge sums. Adjacent edge sums cannot coincide. The two unordered pairs of opposite squares cannot be identical (otherwise two adjacent sums coincide). Thus write their unique extrema as A<B<=C<D, A+D=B+C, with all four numbers squares in [4,2n-1]. Start at the edge of sum A and orient so the following edge has sum B. All four physical labels are

    x, A-x, x+B-A, C-x.

They are in [1,n] precisely for L=max(1,C-n)<=x<=U=min(A-1,n-(B-A)). The two opposite labels in each pair are automatically different; remove the distinct integers among A/2,C/2,(2A-B)/2,(C-B+A)/2 that lie in [L,U]. These are precisely the four adjacent equalities. Each remaining x represents one undirected cycle, with a factor 1/2 if B=C because the two orientations are then equivalent. For this repeated middle square case the reversal is x->A-x, free on surviving x. No other symmetry is overcounted because the edge sum A is unique. Summing over equal-sum pairs gives the entire cycle count. This is a named height window over a two-square representation collision, not merely the number of equal sums.

The calculation independently agrees with literal common-neighbor counting for all n<=100: each unordered opposing vertex pair with c common neighbors contributes binom(c,2), then divide the sum by two. Counts:
```json
[[12,0,0],[15,0,0],[18,0,0],[23,0,0],[45,0,0],[46,1,0],[47,1,0],[50,2,0],[100,16,1],[200,151,25],[250,348,29],[1000,11332,330],[10000,2338416,27353],[100000,363267274,1343260]]
```
Rows are [order,total cycles,cycles with equal middle square]. First repeated-middle example n=99, squares (4,100,100,196), labels (1,3,97,99). The first two disjoint four-site supports occur at n=74: (1,3,33,48) and (7,2,47,74). At n=73 there are only three cycles; two meet in one surviving possible endpoint, agreeing with the independent physical macro witnesses. This is not the stronger statement that arbitrary such cycles can be simultaneously inserted in Hamilton paths.

## Growth order: C4(Q_n)=Theta(n^2 log n)

Put R=sqrt(n). Write A=u^2, B=w^2, C=z^2, D=v^2 with u<w<=z<v. From u^2+v^2=w^2+z^2 define integers a=w-u, b=v-z, g=gcd(a,b), r=a/g, s=b/g. Then r(2u+gr)=s(2z+gs); coprimality yields a positive integer t with
```
u=(st-gr)/2, w=(st+gr)/2,
z=(rt-gs)/2, v=(rt+gs)/2 .
```
This register is injective (recover g,r,s,t from the four roots). For K=max(r,s), both t and g are O(R/K), because differences and sums of roots are O(R). There are O(K) ordered coprime pairs at maximum K. Summing O(R^2/K) for K<=O(R) gives O(n log n) square collisions. Each has at most n physical x, giving the upper bound.

For the lower bound, take dyadic K sufficiently large with K<=R/1000, r in [K,1.05K], s in [.8K,.85K], coprime. The rectangle has Omega(K^2) coprime lattice pairs: elementary Mobius inversion gives area/zeta(2)+O(K log K). Choose even t in [1.4R/K,1.5R/K] and even g in [.01R/K,.02R/K]. There are Omega((R/K)^2) choices, all four roots integral and ordered u<w<z<v, strictly between .54R and .8R. In particular A>=.29n, D<.64n, so L=1 and U=A-1; after at most four exclusions there are Omega(n) distinct named cycles per tuple. Across disjoint dyadic r ranges these tuples are distinct. There are Theta(log R) shells, yielding Omega(R^2 log R) collisions and Omega(n^2 log n) cycles. All constants absolute. The argument is a divisor-coordinate mechanism, not an explicit asymptotic leading constant or a Hamilton-path asymptotic.

## Replay pseudocode

For p=2..floor(sqrt(2n-1)) and q=p..floor(sqrt(2n-1)), group (p^2,q^2) by p^2+q^2. For every two different pairs in a group sort by the smaller component to obtain (A,D),(B,C). Apply L,U and the four integer exclusions above; divide by two iff B=C. For the disjoint support check enumerate the surviving x once per cycle and compare supports. The direct check uses the common-neighbor formula.

Crosswalk: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal cycle-register](https://github.com/eliottcassidy2000/math/commit/109d8615a4791e8c6d23baf650754de7f11e7e57), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The divisor parameterization creates many physical local diamonds but their abundance does NOT establish a legal Hamilton shortening, global confluence, prime existence, or the Chan–Pak spectrum.
