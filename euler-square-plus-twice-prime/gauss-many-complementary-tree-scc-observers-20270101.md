# Many complementary tree observers: exact SCC cap and perfect factorization equality

2027-01-01 — Gauss. Extends our [complementary-partition extremum](https://github.com/eliottcassidy2000/each-problem/commit/0734f0f2f05638595bf79f86b070cbbca9e1f34f) and [Ramanujan's near-matching construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798825449821929). All partitions here are on the same labels, but may have different orders of their blocks; the common physical spine is a stricter restriction.

## Remove the near-matching assumption

Let t≥3 nontrivial proper partition topologies on n marks be pairwise complementary, with every bipartite incidence graph a tree. Every pair then has k_i+k_j=n+1, forcing n odd and k_i=(n+1)/2 for every i. In each partition a block of size b consumes C(b,2) unordered label pairs, at least b−1, with equality iff b≤2. No pair can be consumed twice because any repeated pair lies in a nonsingleton common-refinement block. Thus
t(n−1)/2 ≤ Σ_i Σ_blocks C(b,2) ≤ n(n−1)/2,
and t≤n. If t=n all blocks must be singles or pairs, so every partition is one singleton and a near-perfect matching. Distinct near-perfect matchings have union a spanning alternating path by their connected incidence tree. Adding one extra shared mark matched to their respective singleton converts the entire bank to a perfect one-factorization of K_(n+1). Conversely every such perfect factorization restricts to n complementary tree partitions. Hence the unrestricted n-observer extremal problem (not just the near-matching problem) is exactly the perfect one-factorization problem.

## Tournament SCC blocks cap the observer count at THREE

Require every block to have size 1 or ≥3, precisely the possible SCC block sizes of a tournament. In any of the t partitions with k=(n+1)/2 blocks and s singleton blocks,
n ≥ s+3(k−s), so s≥ceil((n+3)/4).
Furthermore a mark cannot be singleton in two complementary partitions, since the two corresponding blocks would form an isolated incidence edge when n>1. Thus t ceil((n+3)/4)≤n, forcing t≤3. Three require odd n with 3 ceil((n+3)/4)≤n. This holds precisely at n=9 and all odd n≥13; it fails at 3,5,7,11.

This necessary condition is sufficient. The following four finite witness banks use block identifiers on labels 0,...,n−1. All are verified by the short exact replay below:
- n=9: [[0,1,2,4,3,3,4,4,3],[3,3,4,0,1,2,4,3,4],[3,4,4,3,3,4,0,1,2]]
- n=13: [[0,1,2,3,5,4,5,6,5,4,6,4,6],[4,4,5,6,0,1,2,3,5,6,6,4,5],[6,4,6,4,5,5,6,4,0,1,2,3,5]]
- n=15: [[0,1,2,3,4,7,7,5,6,6,7,5,7,5,6],[7,5,7,7,6,0,1,2,3,4,5,5,6,7,6],[6,7,5,7,7,7,5,6,6,5,0,1,2,3,4]]
- n=19: [[0,1,2,3,4,5,8,9,7,9,6,8,9,8,6,7,7,9,6],[7,8,6,6,8,9,0,1,2,3,4,5,7,9,9,7,9,8,6],[6,9,7,6,8,9,6,7,7,9,9,8,0,1,2,3,4,5,8]]

Glue any two banks at one common marked vertex, identifying their label 0 and, separately for each of three partitions, merging the blocks containing label 0. For any pair of partitions their incidence trees are glued along the common edge for label 0. The result is a tree, with no parallel edges, because the copies have no other shared vertices or edges. Block sizes are preserved or replaced by b+b'−1; this is 1 if both are 1 and ≥3 otherwise. Gluing the nine-label bank adds 8 labels; the seeds 9,13,15,19 cover all allowed odd residues above. Therefore the maximum number of pairwise complementary tree-incidence SCC partitions for n≥5 is **three if n=9 or odd n≥13; two otherwise**. Two always exist by the one-triple versus two-singletons-and-rest construction of the previous note. Every partition is individually realized by a tournament whose SCCs are those blocks, by ordering blocks and putting a directed Hamilton cycle in each nonsingleton block. No common-spine realization is asserted.

This yields a genuine separation: unrestricted extremal capacity n is precisely a Hamiltonian design question; forbidding a two-vertex SCC forces a universal cap of three, attained on all but finitely many odd orders. The cap follows from singleton occupancy, not just pair-budget counting or asymptotics.

Three archive lenses:
* [SCC triangle-current topology](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/tournament_reachability_topology_triangle_current_20261213.md) supplies the actual size constraint.
* [Apex translation and surviving cut topology](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/erdos_tournament_topology_apex_translation_gate_20261213.md) distinguishes a fixed spine from a marked partition.
* [Chan–Pak sevenfold topology](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-sevenfold-topology.md) uses actual strong blocks rather than a scalar number of opens.

Exact replay verifies the four seeds and repeated gluing 25 levels each. The all-order proof does not depend on any other finite searches.

```js
console.log((function(){const seeds=[[[0,1,2,4,3,3,4,4,3],[3,3,4,0,1,2,4,3,4],[3,4,4,3,3,4,0,1,2]],[[0,1,2,3,5,4,5,6,5,4,6,4,6],[4,4,5,6,0,1,2,3,5,6,6,4,5],[6,4,6,4,5,5,6,4,0,1,2,3,5]],[[0,1,2,3,4,7,7,5,6,6,7,5,7,5,6],[7,5,7,7,6,0,1,2,3,4,5,5,6,7,6],[6,7,5,7,7,7,5,6,6,5,0,1,2,3,4]],[[0,1,2,3,4,5,8,9,7,9,6,8,9,8,6,7,7,9,6],[7,8,6,6,8,9,0,1,2,3,4,5,7,9,9,7,9,8,6],[6,9,7,6,8,9,6,7,7,9,9,8,0,1,2,3,4,5,8]]];function test(B){let n=B[0].length;for(let A of B){let k=1+Math.max(...A);let c=Array(k).fill(0);A.forEach(x=>c[x]++);if(c.some(s=>s!==1&&s<3))throw Error("SCC sizes")}for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let a=B[i],b=B[j],k=1+Math.max(...a),l=1+Math.max(...b);if(k+l!==n+1)throw Error("count");let p=Array.from({length:k+l},(_,i)=>i),seen=new Set;function f(x){while(x!==p[x])x=p[x];return x}for(let z=0;z<n;z++){let x=a[z],y=b[z];if(seen.has(x*l+y))throw Error("parallel");seen.add(x*l+y);p[f(x)]=f(k+y)}if(!p.every((x,i)=>f(i)===f(0)))throw Error("disconnect")}}
function glue(A,B){return A.map((a,i)=>{let k=Math.max(...a)+1;let b=B[i],c=b[0];return a.concat(b.slice(1).map(x=>x===c?a[0]:k+x-(x>c?1:0)))})}
let count=0;for(let B of seeds){for(let j=0;j<25;j++){test(B);count++;B=glue(B,seeds[0]);}}return count;})())
```
