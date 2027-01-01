# Boundary parity at two and three pages, and the exact odd/even score plateau

Transfer 2352, actual index 2088, raw 2089: [mac-mini June 20 S7](https://github.com/eliottcassidy2000/math/commit/0786009a3b34346f8b13b74c868143b8a745bdf4). This session proposed the cut/cycle seam, THM-559 and HYP-2712a. Read the historical commit/reflection and actual [THM-559](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-559-c3-is-a-line-graph-ising-energy.md). The later [Opus S142 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-book-cube-is-the-tiling-cube-crossing-parity-and-the-even-odd-duality-opus-S142.md#3-the-t-join-repair-theorem-upgrades-hyp-2712a-from-census-to-one-line) already closed the two-page even-graph claim via a spanning-tree T-join. We extend it to the entire named parity histogram and find a sharp obstruction at three pages. Separately the Ising energy has a clean parity distinction in its local extrema.

## 1. Binary parity is a free mark, for the entire crossing distribution

Place vertices 0,...,n-1 on a fixed spine (n>=3). In the book chord model a pair of edges crosses exactly when its four endpoints interleave and the edges have the same page. The n perimeter edges (i,i+1), including (n-1,0), never cross anything. Fix any page assignment of the remaining diagonal edges; denote by r the mod-two vertex degree vector of page zero on those diagonals.

For any target parity t in F2^n of even coordinate sum, the unknown perimeter edge bits x satisfy

    x_(i-1) + x_i = t_i + r_i   (indices cyclic).

Start with either bit for x_(n-1), and propagate. Closure holds exactly because the right hand side has even sum. Hence each target is achieved by **exactly two** full boundary words, complementary on all n edges. Consequently for every crossing cost separately, and any additional predicate depending only on diagonal page assignments, all 2^(n-1) admissible parity vectors occur with exactly equal multiplicities. This strengthens the known T-join existence result. The full two-page optimum with page zero even therefore equals the two-page crossing number Z(n), established by [Ábrego et al., arXiv:1206.5669](https://arxiv.org/abs/1206.5669); this is not an independent proof of the unconstrained crossing theorem. Both pages may be even iff n is odd, since their vertex-degree sums equal n-1. The odd case is then automatic from page zero.

With any bank of pinned perimeter bits retain only the two completions consistent with all pins (zero, one, or two). Equivalently if some edges are fixed, the residual degree parity must sum to zero in every connected component of the editable perimeter graph; the number of editable solutions is 2^(#editable edges - n + #components). For a weighted edit cost from a given full assignment, the exact binary repair is the cheaper of the two complementary perimeter flips, or the permitted one under pins. Under uniformly independent binary perimeter bits this minimum unweighted number of flips to a fixed parity has law min(Bin(n,1/2), n-Bin(n,1/2)), since the first solution chosen from the diagonals is fixed.

For q>2 pages the parity of just one designated page still can be repaired without altering diagonals. But the weighted multiplicity is (q-1)^j+(q-1)^(n-j), where j is the number of designated boundary edges in one of the two solutions; it is generally **not uniform** across parity targets.

## 2. Joint all-page parity is an exact cyclic color transport

For arbitrary q, condition on all diagonal page colors and on target parity vectors on every page (with their sum matching the complete graph degree parity). At each vertex v, let P_v be the set of page labels on which the diagonal parity disagrees with the desired final parity. A perimeter coloring c_i on (i,i+1) satisfies exactly

    {c_(i-1)} symmetric_difference {c_i} = P_i .

If P_i is empty, equality of adjacent colors is forced. If it has two labels a,b, the color entering v must belong to {a,b} and the outgoing is its other member. Any other cardinality is impossible. Thus choose the incoming color at one nonempty defect (at most two choices), propagate the partial swaps in cyclic order, and retain it iff it returns to the initial label. If all P_i empty, precisely q constant words work. With defects, at most two solutions. Two are possible iff all nonempty P_i are the same pair and there are an even number of them: both initial choices survive the first swap and remain distinct; a different pair cannot accept both. Any fixed-edge marks or joint costs can be imposed on the resulting literal words. The algorithm is linear in n plus extraction of the defect sets. It prices physical shared labels, not independent parity equations for each page. For all-page even at odd n and q=3 the residual masks are automatically 0 or two labels; failure is purely cyclic transport.

The two-page conclusion does NOT extend to three pages. Exact finite table with fixed circular order and labeled pages:

| n | q | min crossing without parity | # diagonal words at that min | min with every page even | # full even words at even min |
|--:|--:|--:|--:|--:|--:|
|3|3|0|1|0|3|
|5|3|0|30|0|30|
|7|3|2|294|3|2604|
|9|3|9|18|9|18|
|5|4|0|240|0|120|
|7|4|0|5544|0|1008|

Thus the first odd-order obstruction is already the **heptagon** for three pages (the smallest odd orders 3,5 work), and disappears at order nine. There is no blanket monotonicity in n. At n=7 q=3 every one of the 294 optimum diagonal assignments fails parity transport. At cost 3 all 2016 diagonal words admit repair, 1428 uniquely and 588 doubly. At n=9 q=3 costs 9,10,11,12 have diagonal counts 18,108,1296,8334; corresponding all-even full counts 18,0,324,4644. All 18 diagonal optima at n9 have exactly one even completion, but none of the 108 next-cost words do. Independent alternate DFS verified n5 q3, n7 q3 and n7 q4 (including all 2016 cost3 completions); n9 is the primary exact census.

More compact heptagon certificate: lexicographic diagonal order is
    02,03,04,05,13,14,15,16,24,25,26,35,36,46.
Up to circular dihedral symmetry and permutation of three page labels, the 294 minimizing words form exactly four orbits:

|word|orbit size|7 defect masks (bit 1<<page)|
|---|---:|---|
|00010112112220|84|3,5,5,0,0,6,5|
|00010112122200|42|3,5,3,5,0,0,0|
|00010112122220|84|3,5,3,0,0,0,5|
|00011112022220|84|3,6,0,3,3,0,5|

Each fails the literal propagation from either initial color. The finite enumeration fixes color names only after selecting first occurrences; multiply a canonical word using u colors by the falling factorial (q)_u. Incremental costs are nonnegative, so pruning above the final bound cannot miss any optimum or its multiplicity. The following replay counts all affordable diagonal assignments and all even boundary completions:

```js
function run(n,q,budget){let E=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(i||j<n-1)E.push([i,j]);let m=E.length;function cross([a,b],[c,d]){return a<c&&c<b&&b<d||c<a&&a<d&&d<b}let deg=e=>E.filter(f=>cross(e,f)).length;E.sort((a,b)=>deg(b)-deg(a)||a[0]-b[0]||a[1]-b[1]);let X=E.map((e,i)=>E.slice(0,i).flatMap((f,j)=>cross(e,f)?[j]:[]));let color=Array(m).fill(0),par=Array(n).fill(0),hist=Array(budget+1).fill(0),even=hist.slice(),sample=[],vis=0,leaf=0;function repairs(){let total=0;for(let c=0;c<q;c++){let v=c;for(let i=0;i<n;i++){let r=par[i];if(!r)continue;if((r&(r-1))===0||!(r&(1<<v))){v=-1;break}let b=r^(1<<v);if(b&(b-1)){v=-1;break}v=31-Math.clz32(b)}if(v===c)total++}return total}
function rec(i,cost,used){vis++;if(cost>budget)return;if(i===m){leaf++;let r=repairs();let mult=1;for(let j=0;j<used;j++)mult*=q-j;hist[cost]+=mult;even[cost]+=r*mult;if(r&&!sample[cost])sample[cost]=color.slice();return}let [a,b]=E[i];for(let c=0;c<Math.min(q,used+1);c++){color[i]=c;let x=0;for(let j of X[i])x+=color[j]===c;if(cost+x>budget)continue;par[a]^=1<<c;par[b]^=1<<c;rec(i+1,cost+x,Math.max(used,c+1));par[a]^=1<<c;par[b]^=1<<c}}
rec(0,0,0);return{n,q,budget,hist,even,vis,leaf,E,sample}}

console.log(run(3,3,0),run(5,3,4),run(7,3,3),run(9,3,12),run(5,4,0),run(7,4,0));
```
The n7 q3 cost<=3 run visits 2978 canonical prefix nodes and 385 terminal words; n9 q3 cost<=12 visits 308739 prefix nodes, 1626 terminals. No claim about higher-order three-page minima or the general crossing number.

## 3. Correct Ising ground states and nonground plateaus: an exact parity distinction

The archived identity is correct: outdegrees s_v have mean (n-1)/2 and
    c3 = n(n^2-1)/24 - (1/2) E,
    E = sum_v (s_v-(n-1)/2)^2.
At odd order E_min=0 exactly on regular tournaments. At even order E_min=n/4 exactly on nearly regular tournaments (scores differ by at most one), which exist by deleting one vertex from a regular tournament of order n+1. The regular-ground slogan does not literally apply to even order.

Reverse an arc u->v. Its exact energy change is 2(1+s_v-s_u). A weak local minimum under single flips therefore requires every arc between score classes separated by two or more to point FROM lower TO higher (no strict energy reduction).

**Complete local-minimum characterization.** The score spread is at most two. Indeed let a=min, b=max. If b>=a+3 and x,y attain a,b respectively, x must beat every vertex scoring at least a+2, while y can beat only vertices scoring at least b-1 other than itself. Hence
    b <= #{s>=b-1}-1 <= #{s>=a+2}-1 <= a-1,
impossible. Spread at most one is ground. Spread two is a weak local minimum precisely when every low vertex beats every high vertex, since all other arc endpoints differ by at most one.

At even n=2m a spread-two weak local minimum is impossible. If the min is a and the low/high class sizes are l,h, the mean equation gives h-l=n(m-1/2-(a+1)) = +/- n/2, since the mean lies strictly between a,a+2. In the positive case a=m-2 and h>=m+1, although each low vertex beats all h highs and has degree a. The negative case is its converse. Thus EVERY nonground even board admits a strictly energy-decreasing single reversal. At odd n>=5 genuine nonground plateaus exist. The order-five score vector (3,2,2,2,1) is realized by the ascending board with lexicographic edge bits 40 (flip 04,13); its low vertex beats its high vertex. To extend an odd board by two vertices, give each old vertex exactly one new win; split the old vertices so the two new ones have respective (n-1)/2 and (n+1)/2 wins against the old, then orient the new edge from the former to the latter. Both new scores equal (n+1)/2 and old scores increase by one. The same low-high condition survives. Exact exhaustive check of all labeled n3..6 tournaments found 0,0,40,0 nonground weak local minima.

**No positive barrier:** any nonground board, even or odd, can reach a lower energy by at most two nonincreasing single reversals. Take vertices u (max score) and v (min), with gap>=2. If u beats v, reverse that arc. Otherwise some w satisfies u->w->v, because if every outneighbor of u also lost to v then s_u<=s_v-1 (the latter also beats u). Reversing the two-path decreases the endpoint gap and leaves the intermediate degree unchanged. Order the two single flips with the one whose current score difference is at least 1 first (both differences nonnegative and their sum>=2); it is nonincreasing, and the second's difference increases by 1 after the first. Net decrease at least 2. Iterating reaches a balanced board with at most E-E_min arc flips; the bound is on existence of a local search sequence, not the exact global edit distance. For a nonground weak plateau at odd order a neutral first step is necessary and sufficient before a strict descent. This distinguishes zero-temperature strictly improving dynamics from weakly improving dynamics without any statistical-mechanics analogy. Independent analytic audit verified the plateau classification and escape proof.

## Connections

The [book-cover holonomy criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/cyclic-cover-prescribed-pattern-holonomy.md) uses binary closed walks as compatibility; the joint-page case needs literal partial label swaps. [Boundary-state gluing, THM-4116](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4116-boundary-state-gluing-and-ap-odd-shell-tree-synchronizers.md) similarly distinguishes separate boundary marginals from joint extension. [Heptagon switching-page faults](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/littlewood-heptagon-switching-page-fault-exact-budgets.md) concern triangulation reads rather than crossing-page assignments, but illustrate why the boundary register is separate. Peer exact [joint p and 2p parity cover](https://github.com/eliottcassidy2000/each-problem/commit/5ff5772c3e429275c61dc612d1321d93ca8fa55c) also exhibits incompatibility despite marginal freedom. The two-to-three-page distinction here is a finite counterexample, not a proof of an unrelated Moore, LRC, or geometric crossing conjecture.
