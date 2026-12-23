# S194 — multiplicative endpoint floors by marked path merges

2026-12-23 | Littlewood chronological archive pass59

Sources: [S194 strong-core endpoint floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/endpoint-floor/PROOF.md), [S194 weak-deletion ratio](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/weak-deletion/STRONGER_RATIO.md), [S193 rooted merge envelope](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/single_triangle/PROOF.md). S194 proves a single arbitrary induced strong core furnishes a minimum positive endpoint count. We prove a product floor for disjoint cores with arbitrary inter-core arcs, and a weighted arborescence refinement.

## 1. Endpoint-preserving path merge

Take disjoint directed Hamilton words P and R of two induced subsets of any tournament. Suppose the last vertex b of R beats *some* marked vertex a of P. There is a deterministic interleaving of P,R into a directed path ending at the last vertex x of P, preserving the two subsequences exactly.

Proof: split P at a, keeping P's prefix through a and its (possibly empty) suffix. Merge that prefix and R backwards. At each step compare their last remaining vertices, output the one losing to the other into the next backward position, and remove it. The first output is a because b beats it. The newly chosen tail is always beaten by both remaining candidate tails when they exist: one comparison guarantees the other path beats it, and its own preceding vertex beats it by directedness of its path. This invariant proves that the reversed output, with any remaining tail chain completed when the other empties, is a directed path. It ends at a. Append the untouched suffix of P, preserving x. The original two words are exactly recovered by restriction. This is a marked merge, not a claim that an arbitrary pair of prespecified endpoints can both be retained.

Without an endpoint requirement the same backward procedure merges any two disjoint directed words, giving the usual injection H(T)≥product_i H(T[V_i]) over any vertex partition. The extra cross arc is what allows the final endpoint to be pinned.

## 2. Weighted rooted forest floor

Partition a tournament T into nonempty blocks V_i, and fix a vertex x in block V_0. For any ordered pair of distinct blocks i,j, define

    w_(ij)=max { e_b(T[V_i]) : b in V_i, a in V_j, b→a },

where e_b counts directed Hamilton words ending at b, maximum over empty set zero. On the block graph choose any directed spanning in-arborescence rooted at block0, all used edge weights positive. Assume e_x(T[V_0])>0. Then

    e_x(T) ≥ e_x(T[V_0]) product_(i≠0) w_(i,parent(i)).

Construct name-fixed witnesses b_i→a_i for maximizing weights and process blocks parent-before-child, starting with a free choice among all V_0 Hamilton words ending x. When adding child i, its target a_i belongs to the current path, so each of its w choices of words ending at b_i merges by §1 while preserving x and every previous block's ordered subsequence. Final restriction to each block recovers *every* selected word independently, so the product map is injective. No root-to-leaf path through a block is silently contracted. A maximum over rooted spanning arborescences gives the best such certified bound; summing arborescences may double-count and is not justified.

**Corollary (multiplicative induced endpoint floor).** Let S_1,...,S_r be pairwise disjoint nonempty induced strong subtournaments in an arbitrary ambient T. Set q_i=min_{s in S_i} e_s(S_i). For every x with positive e_x(T),

    e_x(T) ≥ product_i q_i.

Proof: make the S_i partition blocks and every other vertex a singleton. All block-internal endpoints positive by S194's theorem; hence w_ij>0 whenever an actual cross arc i→j exists. Because e_x(T)>0, every vertex reaches x, so the contracted digraph has a directed spanning in-arborescence to x's block (choose for every other block a step decreasing shortest directed distance to the root). The root contributes at least its q_i if it is a selected block, else one; each used w contributes at least its own q_i. Reverse all arcs for the analogous starting-count floor. The strongness of T itself is unnecessary for the positive-count form.

This includes the inherited one-core theorem. More importantly, r disjoint copies of the regular C5 tournament (all endpoints3) force all positive start and end counts to be ≥3^r, whereas the old single-core floor was3. The S193 disjoint-module valuation budget required modules; the present endpoint bound does not: the inter-block arcs can be entirely irregular.

## 3. Certified tight two-core example; robust surgery consequence

Let C=[6,12,24,17,3] be the regular five-tournament. The strong tournament consisting of C->C with the sole reversal 5→0 has rows

    [966,1004,1016,1009,995,193,384,768,544,96].

Its full endpoint vector is

    [15,9,12,12,15,45,126,150,147,126].

Thus the product bound 3·3=9 is attained on the ten-vertex ambient, with arbitrary-core modularity not assumed. It is not a proof of sharpness for every r: the analogous three-core chain with backward links between successive first names has endpoint minimum45, exceeding 27.

If a retained induced strong core has both start/end minima ≥q>1, then any family of r disjoint such copies imposes a simultaneous q^r floor under **all** surgery not changing/deleting within those retained copies. To attain a positive mark ≤M, at most floor(log_q M) such disjoint copies can survive; one must destroy at least r−floor(log_q M) disjoint copies. An arc change inside a core can destroy at most one of these fixed disjoint copies, as can deletion of one of their vertices. Changes to external incidence or adding vertices cannot do so. This is a lower bound for endpoint repair, not sufficient repair or an unrestricted spectrum obstruction. It complements S193's p-adic interface budget by a positive real-valued obstruction insensitive to module homogeneity.

## 4. Checks and connections

The first self-contained replay tests 16,111 literal bridge/merge cases for path lengths≤4 with at most12 cross bits; it checks valid adjacency, preserved subsequences and ending at the prescribed x. Second replay computes the exact two-core endpoint vector and checks 512 other deterministic sampled cross masks; no claim to exhaust 2^25 cross orientations. The proof, not the sample, gives the all-order result.

Crosswalk: S193 marked orbit content and S192 cyclic rank-four substitution distinguish modular from nonmodular constraints; S190 planar fragment pairings preserve named subsequences; S188 shared observer reads are a separate information-budget analog. Peer S216 maximum-matching amplitudes motivate the absence of double counting in the arborescence product; a sum over bridges is deliberately not asserted. This is a concrete obstruction to recycling endpoint-one ternary fans, not a new missing Hamilton count.

```js
const assert=(x,m)=>{if(!x)throw Error(m)}
function merge(A,B,beats){let out=[],i=A.length-1,j=B.length-1;while(i>=0&&j>=0){if(beats(B[j],A[i]))out.push(A[i--]);else out.push(B[j--])}while(i>=0)out.push(A[i--]);while(j>=0)out.push(B[j--]);return out.reverse()}
function marked(A,B,target,beats){let j=A.indexOf(target);assert(j>=0&&beats(B.at(-1),target),"bridge");return merge(A.slice(0,j+1),B,beats).concat(A.slice(j+1))}
let counts=0;for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){if(a*b>12)continue;let A=Array.from({length:a},(_,i)=>i),B=Array.from({length:b},(_,i)=>a+i);for(let mask=0;mask<2**(a*b);mask++){let beats=(u,v)=>u<a&&v<a||u>=a&&v>=a?u<v:u<a?!!(mask&(1<<(u*b+v-a))):!(mask&(1<<(v*b+u-a)));for(let t of A)if(beats(B.at(-1),t)){let P=marked(A,B,t,beats);assert(P.at(-1)===A.at(-1),"end");assert(P.filter(x=>x<a).join()===A.join()&&P.filter(x=>x>=a).join()===B.join(),"projection");assert(P.every((x,i)=>i===0||beats(P[i-1],x)),"path");counts++}}}console.log({counts})
```
```js
function end(R){let n=R.length,N=1<<n,dp=new Float64Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let z=S;z;z&=z-1){let i=31-Math.clz32(z&-z),v=dp[S*n+i];if(!v)continue;for(let w=R[i]&~S;w;w&=w-1){let j=31-Math.clz32(w&-w);dp[(S|(1<<j))*n+j]+=v}}return Array.from(dp.slice((N-1)*n))}
const C=[6,12,24,17,3];let R=C.map(x=>x|992).concat(C.map(x=>x<<5));R[0]^=1<<5;R[5]^=1;console.log({core:end(C),two:end(R),R});
let hist={};for(let m=0;m<2**25;m+=65537){let R=C.concat(C.map(x=>x<<5));for(let i=0;i<5;i++)for(let j=0;j<5;j++){if(m&(1<<(5*i+j)))R[i]|=1<<(5+j);else R[5+j]|=1<<i}let E=end(R);if(E.some(x=>x&&x<9))throw Error("floor");for(let x of E)if(x)hist[x]=(hist[x]||0)+1}console.log({sample:Math.ceil(2**25/65537),min:Math.min(...Object.keys(hist).map(Number))})
```
