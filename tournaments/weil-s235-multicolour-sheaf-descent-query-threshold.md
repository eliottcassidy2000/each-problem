# Multicolour packing descent: sharp local arity and equality-query tariff

Transfer 605 / 5415; chronological index 5252; opus-2026-11-07-S85, audited THM-4892. Source: [audit commit](https://github.com/eliottcassidy2000/math/commit/2a3f0dae2cc7cb851786a5d7f357d3eb7f1cdc66), [packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sheafification_plus_construction_20261107/README.md). Status: elementary unconditional transfer theorems; not an unconditional Chan–Pak proof. The equality-query result is a combinatorial decision-tree deduction, not a claim of literature novelty.

## 1. Actual fibers beyond the binary swap

Fix a tournament and a named odd-cycle packing P. On each occupied SCC C_i fix the local orbit of a colouring by q named colours under S_q. This orbit is exactly a partition of the cycles on C_i into r_i nonempty colour blocks, 1≤r_i≤q. Empty components can be included with r_i=0. The global orbit quotient Q_q is the set of partitions into at most q nonempty blocks. On restriction, intersect each block with the retained cycles, and discard empty blocks. In particular the presheaf of q-coloured packings modulo global S_q has a one-point empty value, so its strong-component plus construction is the product of the local orbit sets, by the audited S85 comparison formula.

**Fiber theorem.** Let B be the disjoint union of the named local colour blocks and give it the graph consisting of cliques K_{r_i}. The fiber of Q_q → Q_q^+ over the prescribed local packings and their local orbit types consists exactly of the proper colour partitions of B with at most q parts. Its size is

    F_q(r_1,...,r_c) = sum_{s=0}^q (1/s!) sum_{j=0}^s (-1)^j binom(s,j) product_i (s-j)_{r_i},

where (x)_r is the falling factorial, zero for integer x<r. For s=0 use the usual empty-colouring convention. 

Proof: colour the local blocks injectively in each clique; then forget the names of the global colours. Onto s-colour assignments are counted by inclusion-exclusion, and the action of S_s on onto assignments is free. This counts every global partition once. The fiber depends only on r_i, not on the sizes of the local colour blocks. For q=2, any occupied local component admits exactly two labelled assignments, and global swap is free on a nonempty packing, recovering 2^{c-1} exactly. There need not be a group torsor of this simple form for q>2. For instance r=(1,1), q=3 gives two partitions, while r=(2,2), q=3 gives six (two using exactly two colours and four using three). 

The local and global quotients are distinct even when the original Hamilton count multiplies: only the two-colour packing cardinality equals H by OCF. No q-colour H interpretation for q≠2 is assumed.

## 2. Sharp arity of complete local observations

Fix the local partitions as above. A partial orbit observation for a subset of SCCs records the induced colour partition on all its blocks. Suppose observations for all subsets of at most k components are pairwise compatible on their restrictions. For q≥2 and arbitrary number of components, k=q+1 is sufficient and is the least uniform arity, in the following sense: with that arity every compatible family has a unique extension (when fewer than k components exist, the full observation is included).

Proof: pair observations determine the equality relation between every pair of blocks. Within each component it is equality of named blocks; between components it is given by the two-component observation. Each triple of blocks lives in at most three components, so k≥3 ensures transitivity. The relation is now an equivalence relation. If it has q+1 classes, choose one representative from each; they lie in at most q+1 components. Their observation would have q+1 colours, impossible. Therefore the global partition is legal, and reconstructs every local observation by its pair equalities. Sharpness: take q+1 SCCs, each a directed triangle carrying one named cycle. On every subset of at most q components declare all those cycles different. All restrictions agree, but no global q-colour orbit exists. This also supplies explicit tournament examples: the order join of q+1 C3s. For q=2 the threshold is three; for q=4 it is five. The obstruction changes from a triangle to a five-component test because of the number of colour classes, NOT because odd Moore graph degree forces it. With q=2, transitivity itself can already fail on three components (pair values same, same, different). For arbitrary q, if the number of components is unbounded, comparison of pairs alone cannot certify the colour budget.

## 3. The cost of discovering the lost orbit

Specialize to m occupied components, one named cycle per component (realized by the order join of m directed triangles). The unknown orbit is an arbitrary partition of m names into at most q blocks. A query asks whether two names have the same colour. Let r=min(q,m), q≥2, m≥1. The exact deterministic worst-case number of adaptive equality queries needed to recover the partition is

    (r-1)m - binom(r,2).

Upper bound: process names in order, keeping one representative of each class already discovered. When fewer than q representatives exist, compare to each until equality or create a class. When q exist, compare to at most q-1: a string of inequalities forces the remaining class. For item i the budget is min(i-1,q-1); sum gives the formula. 

Lower bound: the adversary says unequal whenever some proper colouring with ≤q colours of all inequalities so far can satisfy the new inequality. Otherwise it says equal, which is forced by the inequalities already present. Inductively, the entire consistent set of partitions is exactly the proper colour partitions of the accumulated graph G of negative answers; positive answers add no restriction. At a successful leaf G has exactly one such partition. It must have r blocks: if there are fewer, some independent block can be split into two, contradicting uniqueness. Between every pair of colour classes, the induced bipartite graph must be connected, since swapping colours on one proper component would yield another partition, unless the swap is the entire pair of classes. A disconnected induced graph always provides a genuine change (including isolated vertices; if each class is a singleton, their missing edge instead allows merging). More explicitly, with two singleton components whose swap merely renames the colours, the two named vertices have no edge and merging is allowed. For every other disconnected case the partial swap changes an equality; if necessary select a component whose swap is not just a global interchange. Thus the number of negative edges between classes i,j is ≥s_i+s_j-1. Summing gives (r-1)m-binom(r,2); each such edge required one query. This is a worst-case bound for a valid orbit, not merely a constraint-count heuristic.

Fixed (nonadaptive) bank:
* q=2: m-1 queries suffice along any spanning tree; fewer cannot suffice (independent swap on a graph component). 
* q≥3: every pair is necessary. If uv is not queried, put all other names into colour 3 and compare the two partitions with u,v together in colour 1 or separated into colours 1,2. All queried equalities agree. Thus the exact fixed cost is binom(m,2), even when the adaptive tariff is linear for fixed q. The case m=1 requires zero.

Example: q=4 on m≥4 named directed triangles requires 3m-6 adaptive reads but every one of binom(m,2) fixed pair reads. This is a precise resource analogy for the arithmetic-tensor pigeonhole programme. It computes the hidden colour register, not the original Hamilton-number realization. A natural next question is the exact adaptive cost when each SCC contains several known local blocks (the clique graph is already partly constrained).

## 4. Independent finite replay

Enumerate restricted-growth words of length n with at most q letters; these are actual global partitions, not counts taken from the formula. For arbitrary local block counts r_i, filter by injectivity inside each clique, and compare with inclusion-exclusion. For n=2..5, q=2..5, solve the entire equality-query minimax problem on subsets of those words. The recurrence is 0 for a singleton candidate set, otherwise 1+min over nonconstant pair queries of max of the two child values. Result matrix (rows n, columns q):

    1 1 1 1
    2 3 3 3
    3 5 6 6
    4 7 9 10

All 16 minimax cases and 206 fiber cases (q=2..4, three local r_i in 0..q, sum≤9) agree. Exact reproducible JS:

```js
function partitions(n,q){
 let out=[]; function go(a,k){if(a.length===n){out.push(a.slice());return}
 for(let j=0;j<Math.min(k+1,q);j++){a.push(j);go(a,Math.max(k,j+1));a.pop()}}
 go([],0);return out
}
for(let n=2;n<=5;n++)for(let q=2;q<=5;q++){
 let P=partitions(n,q),masks=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let m=0n;P.forEach((p,k)=>{if(p[i]===p[j])m|=1n<<BigInt(k)});masks.push(m)
 }
 let memo=new Map;function f(s){if((s&(s-1n))===0n)return 0;
  if(memo.has(s))return memo.get(s);let v=1e9;
  for(let m of masks){let a=s&m,b=s^a;if(a&&b)v=Math.min(v,1+Math.max(f(a),f(b)))}
  memo.set(s,v);return v
 }
 let r=Math.min(n,q);if(f((1n<<BigInt(P.length))-1n)!==(r-1)*n-r*(r-1)/2)throw Error("minimax")
}
function fall(n,k){let a=1;for(let i=0;i<k;i++)a*=n-i;return a}
function choose(n,k){return fall(n,k)/fall(k,k)}
for(let q=2;q<=4;q++)for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)for(let c=0;c<=q;c++){
 let sizes=[a,b,c],N=a+b+c;if(N>9)continue;
 let count=partitions(N,q).filter(p=>{let off=0;for(let s of sizes){
  if(new Set(p.slice(off,off+s)).size!==s)return false;off+=s}return true}).length;
 let pred=0;for(let s=0;s<=q;s++){let v=0;for(let j=0;j<=s;j++)
  v+=(-1)**j*choose(s,j)*sizes.reduce((x,k)=>x*fall(s-j,k),1);pred+=v/fall(s,s)}
 if(count!==pred)throw Error("fiber")
}
```

## 5. Cross-archive and peer links

* [THM-796 three-sorted recursive metagraph](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/agents/broadcast/MSG-2271-from-boxeph-2026-07-14-codex-s9-thm-796-three-sort.md): one missing apex bit in the two-face gluing, as opposed to independent labels on every SCC.
* [THM-801 seven-term Čech descent](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/agents/broadcast/MSG-2273-from-boxeph-2026-07-14-codex-s12-thm-801-seven-ter.md): compatibility of small faces need not force total descent without holonomy data; here there is also a capacity obstruction even when the equality relation is transitive.
* [THM-818 three-way equality-relation join](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-818-n9-lower-collision-relation-reduction.md): explicit join of named equality relations, rather than marginal counts.
* Peer [fixed forest local move theorem](https://github.com/eliottcassidy2000/each-problem/commit/139186e6d7da0df542ff30659d1003c2d44334c7) distinguishes local connectivity under score-preserving triangle/square moves from mere linear span. Here the pair-class bipartite connectedness criterion instead certifies uniqueness of an actual orbit under inequality comparisons. These are different carriers but both require a literal connected support.

Transfer receipt: 605 contiguous, index 5252. No new H-values: Chan–Pak, Collatz and Hardy remain open.
