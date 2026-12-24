# S228: multi-mark, multi-colour SCC saturation fence

**PROVED for all finite tournaments and all finite marked sets.** The one-root deletion obstruction extends to an arbitrary number of roots and path colours. The tariff is the sum of all but the largest 2k valuations in a new higher-cover gcd bank. At Hamilton colour q=1 the coefficient 2k is sharp for every k, even at arbitrarily large triangle-block depth. This is a necessary condition, not a Chan–Pak proof.

Three primary archive roots: [S228 universal SCC divisor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/GENERAL_DIVISIBILITY.md), [sharp 41-based triangle boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/DIVISIBILITY.md), [recursive growing moment summary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/recursive/PROOF.md), and [unsaturated H19/Q256 separated defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/unsaturated_module/PROOF.md). The peer's [factorial Smith observer](https://github.com/eliottcassidy2000/each-problem/commit/c2a1a9969a025987dd15a16f0617684dd1e3dd7a) likewise makes the factorial divisors of higher profile coordinates explicit; here the relevant bank is a gcd of all active-colour values.

## Theorem

Write Q_T(q) for ordered q-bin directed path covers of T, empty bins allowed, each empty bin counted once. For nonempty B set H(B)=Q_B(1). Let R be a marked set of k vertices in an arbitrary finite tournament T; in T-R let B_1,...,B_m be its SCCs ordered forward, or any ordered nonempty block decomposition. Define

    g_i(s) = gcd{Q_Bi(1),...,Q_Bi(s)},     s=q+k,
    G = product_i g_i(s),
    L = lcm{product_(i in I) g_i(s) : |I|<=2k}.

Then G/L divides Q_T(q). In particular for any prime p, with a_i=v_p(g_i(q+k)) and a_(1)>=... sorted decreasingly and padded with zeros,

    v_p(Q_T(q)) >= sum_i a_i - sum_(j=1)^(2k) a_(j).

For q=1,k=1 this recovers exactly the S228 result. The denominator removes distinct blocks, even when several marked contacts hit the same block. The proof works for arbitrary directed arcs between the marked vertices and other blocks.

## Proof

Partition every ordered q-coloured path cover by the ordered list of marked vertices in each bin. If any bin has consecutive marked vertices with no intervening unmarked segment, their required arc is a fixed condition on the case. Deleting all k marked vertices from the q paths creates q+k named unmarked slots, some empty: each slot follows/begins before or ends after a marked vertex, or is an entire marked-free colour.

Use only the following contact partition:
* For each slot touching a mark, specify whether it is empty. For a nonempty slot with a preceding marked vertex record its first block index; with a following marked vertex record its last block index.
* Do not constrain free initial or terminal endpoints of any colour. For a whole marked-free colour, do not specify its emptiness, so it remains an optional slot everywhere.

In a slot touching a mark, the first or last recorded block already certifies nonemptiness; if it touches both, their indices must be in valid order. Before a recorded first block, or after a recorded last block, that slot is disallowed. All other local assignments to such a slot are unrestricted, and allowed to be empty. At most 2k contact block indices were recorded, since every marked vertex has at most one predecessor and one successor in its coloured path. Count distinct indices only.

Fix one such case. The local segments in each block, assigned to these ordered slot names, concatenate across blocks uniquely because every cross-block arc follows the block order. At recorded contact blocks impose the required nonempty slots and the endpoint adjacency to the preceding/following marked vertex, giving some nonnegative integer local count. For any other block B_i let s_i be the number of slots allowed there. It is at most q+k. If s_i=0 the whole case is impossible (a nonempty block cannot be covered). Otherwise its exact contribution is Q_Bi(s_i): assign its vertices to s_i ordered paths, empty allowed, with no other restrictions.

The global case count is the product of these local counts. All marked-to-mark arcs not passing through an unmarked slot were checked separately, and the recorded contacts ensure every other join. Conversely restriction to blocks and slots recovers the cover, so the factorization is exact and the case partition has no overlap. Every noncontact block contributes a multiple of g_i(q+k); each term is therefore divisible by G/L. Summing proves the theorem.

In particular if a specific marked-contact case uses fewer than 2k distinct blocks, the stronger per-case divisor holds. The lcm form is the uniform safe floor without assumptions on cancellations. One can compute it using a heap of the 2k largest valuations, without enumerating all contact subsets.

## Sharpness for Hamilton paths

For a cyclic triangle B, Q_B(q)=q^3+2q, divisible by 3 for every positive integer q; Q_B(1)=3 implies g_B(s)=3 for all s>=1. Singleton blocks have g=1. Hence when T-R has t cyclic triangle SCCs and any number of singleton SCCs, the theorem gives

    3^max(t-2k,0) | H(T).

This is sharp for **every k>=1,t>=0**. Partition the t triangles among k rooted components with counts t_i such that sum max(t_i-2,0)=max(t-2k,0): give each up to two first, then assign excess to any component. For t_i>=2 use the inherited S228 two-triangle H=41 witness, prepending t_i-2 ordered triangle blocks, whose H is 41*3^(t_i-2). For t_i=1 use a root and one triangle, oriented so the root beats exactly one triangle vertex: the four-vertex strong tournament has H=5 (verify directly by insertion or small enumeration). For t_i=0 use a singleton marked root (H=1). Take the ordered join of these k rooted tournaments, marking their roots. Deleting them leaves exactly t ordered triangle SCCs. Hamilton counts multiply under the ordered join, attaining the claimed valuation.

This sharpness concerns all tournaments, not the subclass with T itself strongly connected for k>1. The old k=1 bound was already sharp using H41. The present construction establishes that no smaller uniform count of excused boundary blocks can replace 2k.

## Factorial bank and a lower-cost read

Write Q_B(j)=sum_{r>=1} c_r (j)_r, c_r the number of unordered covers with r nonempty paths. Finite differences at 0 give Delta^r Q_B(0)=r! c_r; the triangular relation between evaluations at j=1,...,s and these finite differences is integral unimodular (Pascal inverse). Hence

    g_B(s)=gcd_{1<=r<=s} (r! c_r).

Zeros for r>|B| do not affect gcd. Therefore the decreasing gcd sequence stabilizes by s=|B|. For triangle modules the factorial bank is saturated at 3, whereas an unsaturated H/Q2 block can already have g_B(2)=1. The whole theorem is compatible with the peer's factorial Smith observer, but uses a different basis evaluation / gcd statistic.

## Exact checks

Exhaust all labeled tournaments of orders n=1,...,5 and all marked subsets, with q=1,2,3. Compute Q_T(q) by partition DP (sum over the subset in the last colour times its Hamilton count including H(empty)=1); extract SCCs of T-R via mutual reachability; compute the local gcd bank; verify divisibility. The strong or nonstrong distinction is irrelevant to the theorem. The sharpness base H=5 and H=41 are literal known witnesses. There were 1,099 boards and 101,598 checks, of which 1,950 had a nontrivial divisor. Both base counts are exact. These finite controls supplement, rather than replace, the slot factorization proof. No prime or all-odd coverage follows.

Portable Node.js control:
```js
function qbank(A){let n=A.length,N=1<<n,DP=Array.from({length:N},()=>Array(n).fill(0)),H=Array(N).fill(0);H[0]=1;for(let i=0;i<n;i++)DP[1<<i][i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){H[s]+=DP[s][i];for(let j=0;j<n;j++)if(!(s>>j&1)&&(A[i]>>j&1))DP[s|1<<j][j]+=DP[s][i]}let Q=[Array.from({length:N},(_,i)=>i===0?1:0),H];for(let d=2;d<=n+3;d++){Q[d]=Array(N).fill(0);for(let s=0;s<N;s++)for(let t=s;;t=(t-1)&s){Q[d][s]+=H[t]*Q[d-1][s^t];if(!t)break}}return Q}
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},bits=s=>{let n=0;while(s){s&=s-1;n++}return n};
let checks=0,nontrivial=0,boards=0;
for(let n=1;n<=5;n++){let N=1<<n,pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);for(let code=0;code<1<<pairs.length;code++){let A=Array(n).fill(0);pairs.forEach(([i,j],k)=>{if(code>>k&1)A[i]|=1<<j;else A[j]|=1<<i});let Q=qbank(A);boards++;for(let R=0;R<N;R++){let mask=(N-1)^R,k=bits(R),reach=Array(n).fill(0);for(let i=0;i<n;i++)if(mask>>i&1){let s=1<<i,last=-1;while(s!==last){last=s;for(let j=0;j<n;j++)if(s>>j&1)s|=A[j]&mask}reach[i]=s}let rem=mask,B=[];while(rem){let i=Math.log2(rem&-rem),b=0;for(let j=0;j<n;j++)if((reach[i]>>j&1)&&(reach[j]>>i&1))b|=1<<j;B.push(b);rem^=b}for(let q=1;q<=3;q++){let gs=B.map(b=>{let g=0;for(let z=1;z<=q+k;z++)g=gcd(g,Q[z][b]);return g});let den=1;for(let s=1;s<(1<<gs.length);s++)if(bits(s)<=2*k){let p=1;for(let i=0;i<gs.length;i++)if(s>>i&1)p*=gs[i];den=den/gcd(den,p)*p}let K=gs.reduce((a,b)=>a*b,1)/den;if(K>1)nontrivial++;if(Q[q][N-1]%K)throw Error('divisor');checks++}}}}
function triangleBlocks(t){let n=3*t+1,A=Array(n).fill(0);for(let i=1;i<n;i++)for(let j=i+1;j<n;j++){let bi=Math.floor((i-1)/3),bj=Math.floor((j-1)/3);if(bi===bj&&j-i===2)A[j]|=1<<i;else A[i]|=1<<j}for(let i=1;i<n;i++){if(i%3===1)A[0]|=1<<i;else A[i]|=1}return A}
console.log({boards,checks,nontrivial,H5:qbank(triangleBlocks(1))[1][15],H41:qbank(triangleBlocks(2))[1][127]})
```
