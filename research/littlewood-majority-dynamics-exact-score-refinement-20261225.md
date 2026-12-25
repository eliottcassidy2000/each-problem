# Synchronous two-path majority: exact periodic states, refinement tree and linear delay

Pass 503/5413, pinned 239. Source [Kind-Pasteur March 14 S71](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4), HYP-1190. The actual [archived tournament dynamics script](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/04-computation/tournament_dynamics.py) specifies simultaneous updating and retaining the old arc only on a tie. This literal rule, rather than an asynchronous edge choice, is the subject here. The degree-drop conjecture was proved all orders in [pass 501](https://github.com/eliottcassidy2000/each-problem/commit/1024e2868a9790450f09ec1d932838e39161a542).

## 1. Majority is a deterministic score partition

For vertices i,j, let A_ij=1 if i→j and let d_i be outdegree. Counting two-step supporters directly,

```
#(i→w→j) − #(j→w→i) = d_i − d_j − (A_ij−A_ji).
```

This follows since for each w≠i,j the difference of the two indicators equals A_iw−A_jw. Therefore the rule does exactly this in one update:

* for unequal scores, orient the arc from higher to lower (if difference is one and it already agrees, the two-path comparison is tied and the old direction stays);
* for equal scores, reverse the old arc.

In particular the original regular odd-order tournaments reverse all arcs every step. A directed triangle is an immediate labelled two-cycle, H remains 3. This disproves unconditional instant transitivity, and cyclic interval tournaments provide counterexamples of unbounded size.

Partition the tournament by equal scores, in descending order. After one step every cross-block contact agrees with this order. Each block's new scores lie in an interval of consecutive integers of length equal to its size; those intervals are disjoint. Thus cross-block orientation never changes again. Inside a block the first step was converse, and thereafter majority acts exactly on that induced tournament, because the exterior contributes the same score offset to each block vertex. The update commutes with converse. Recurse within each block according to its own equal-score partition, reversing the order of these subblocks when the inherited orientation is converse. This is an exact recursive partition tree of the original board, not a random process or a generic sort analogy.

If all cross contacts of a score partition already agree, every equal-score block is internally regular (the exterior contribution is identical). That board is already periodic. Otherwise one round permanently fixes a backward cross contact, and one recurses in the blocks. The exact transient time tau is 1+max of the child transient times in that case, and zero when aligned. Eventual period is the maximum of the terminal block periods (1 for a singleton, 2 for a regular block of size at least three). The order orientation of a terminal block can alternate but its score is fixed.

## 2. Complete periodic-state classification and a Lyapunov check

Every recurrent board is an ordinal sum of regular tournaments, with nonempty blocks of odd orders. Conversely every such sum is periodic, and T→converse independently in each regular block. The sole fixed boards are transitive tournaments, because a nontrivial regular block cannot equal its named converse. All other periodic boards have exact period two. There are no longer cycles.

These blocks are actual SCCs: a nontrivial regular tournament is strong, since in any ordinal SCC split the earlier and later score intervals are disjoint, contradicting regularity. If r_j counts labelled regular tournaments of order j (r_1=1, r_even=0), the EGF for periodic states including the empty board is formally
```
1 / (1 − Σ_{j odd} r_j z^j/j!).
```
This is just the ordered SCC composition, not a convergence estimate for a numerical series. Fixed states alone number n!.

There is also a strict scalar Lyapunov function until the two-cycle/one-cycle stage. Let d' be the score vector after a round. On each old arc flipped from lower-score tail to higher-score head, d·(d'−d) increases by their old score difference, at least 1. Equal-score reversals contribute zero. Hence
```
||d'||²−||d||² = 2d·(d'−d)+||d'−d||² > 0
```
if any unequal-score arc was misoriented. Since number of triangles is binom(n,3)−Σ_i binom(d_i,2), it strictly decreases in every nonperiodic round. When there is no unequal-score reversal, the ordinal regular blocks are already periodic. This proves termination independently of the tree and avoids confusing "majority" with H-gradient ascent.

## 3. Sharp linear transient bound at odd order

A nonperiodic tournament can have no score class of size n−1. For an equal class size n−1 with common score d and exceptional score s, (n−1)d+s=n(n−1)/2. If n is odd, this forces s=d=(n−1)/2 (all equal). If n is even, s is 0 or n−1, so exception is actual sink/source and remaining block is regular. In either case the board is already periodic. Thus each nonperiodic recursion into a child reduces size by at least two, and no board on ≤3 vertices is nonperiodic. This implies
```
tau(T) ≤ floor((n−2)/2), n≥2.
```
At n=1 tau=0. At odd n≥3 the bound is attained exactly by the following explicit doubling-of-boundary construction. Start with T_3 a directed triangle (terminal period two), or a transitive triple (terminal period one). Inductively maintain an odd-sized board U of order l with all scores equal to the mean, except possibly one at mean+1 and one at mean−1. Add p→q. Every upper-score exception loses to both new vertices, every lower-score exception beats both. Each neutral site wins one of its two new contacts; if there are two exceptions, assign p wins over (l−1)/2 neutrals and q over (l−3)/2 neutrals. In the regular case assign (l+1)/2 and (l−1)/2 respectively. Then every old vertex has new common degree (l+1)/2; p,q have degrees (l+1)/2±1. A nontrivial fraction of neutral contacts is misoriented relative to these new score extremes, so the new board is not periodic. One update fixes p as source and q as sink and reverses the old block; the old score partition then recurses exactly as before. Therefore each padding pair adds one transient round. For either terminal period, n=2r+3 yields tau=r. At even n we get tau≥(n−4)/2 by adding a source to an odd-order construction, within one round of the upper bound. The exact even-order maximum beyond the checked small orders is not asserted. Hence neither worst-case constant time nor universal transitivity holds for the literal synchronous rule.

## 4. Exact census

Enumerate all isomorphism types by extension through order eight, weigh each by n!/Aut. Compare the actual synchronous trajectory to the independently implemented recursive formula, using stable score/color canonization with all final within-color permutations. The class counts and full labelled (transient,period) histograms are:
```json
[
 {
  "n": 1,
  "classes": 1,
  "stats": {
   "0,1": 1
  },
  "max": 0,
  "ex": [
   0
  ]
 },
 {
  "n": 2,
  "classes": 1,
  "stats": {
   "0,1": 2
  },
  "max": 0,
  "ex": [
   2,
   0
  ]
 },
 {
  "n": 3,
  "classes": 2,
  "stats": {
   "0,1": 6,
   "0,2": 2
  },
  "max": 0,
  "ex": [
   6,
   4,
   0
  ]
 },
 {
  "n": 4,
  "classes": 4,
  "stats": {
   "0,1": 24,
   "1,1": 24,
   "0,2": 16
  },
  "max": 1,
  "ex": [
   6,
   12,
   8,
   1
  ]
 },
 {
  "n": 5,
  "classes": 12,
  "stats": {
   "0,1": 120,
   "1,1": 600,
   "1,2": 160,
   "0,2": 144
  },
  "max": 1,
  "ex": [
   14,
   28,
   24,
   16,
   1
  ]
 },
 {
  "n": 6,
  "classes": 56,
  "stats": {
   "0,1": 720,
   "1,1": 20160,
   "1,2": 6240,
   "0,2": 1328,
   "2,1": 4320
  },
  "max": 2,
  "ex": [
   14,
   60,
   24,
   48,
   33,
   5
  ]
 },
 {
  "n": 7,
  "classes": 456,
  "stats": {
   "0,1": 5040,
   "1,1": 1149120,
   "1,2": 606368,
   "0,2": 15744,
   "2,1": 287280,
   "2,2": 33600
  },
  "max": 2,
  "ex": [
   30,
   124,
   120,
   48,
   96,
   65,
   9
  ]
 },
 {
  "n": 8,
  "classes": 6880,
  "stats": {
   "0,1": 40320,
   "1,1": 129507840,
   "1,2": 79644544,
   "0,2": 187392,
   "2,1": 49754880,
   "2,2": 8816640,
   "3,1": 483840
  },
  "max": 3,
  "ex": [
   30,
   60,
   184,
   240,
   96,
   65,
   135,
   51
  ]
 }
]
```
At order eight, 88,648,576 of the 268,435,456 labelled boards converge to period two (roughly 33%), rather than transitive fixed points. The remaining boards do reach a fixed point. There are already 483,840 boards needing three genuine rounds (all of these at n=8 eventually fixed).

```js

function pc(x){let s=0;for(;x;x&=x-1)s++;return s}
function step(A){let n=A.length,B=Array(n).fill(0),d=A.map(pc);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let f=d[i]>d[j]||(d[i]===d[j]&&!(A[i]>>j&1));if(f)B[i]|=1<<j;else B[j]|=1<<i}return B}
function orbit(A){let seen=new Map;for(let t=0;;t++){let k=A.join();if(seen.has(k))return [seen.get(k),t-seen.get(k)];seen.set(k,t);A=step(A);if(t>A.length+2)throw Error(t)}}
function recur(A){let n=A.length,d=A.map(pc),grp=new Map;for(let i=0;i<n;i++){let l=grp.get(d[i])??[];l.push(i);grp.set(d[i],l)}if(grp.size===1)return [0,n===1?1:2];let depth=0,p=1;for(let l of grp.values()){let B=l.map(i=>l.reduce((s,j,k)=>s+((A[i]>>j&1)?2**k:0),0)),[t,q]=recur(B);depth=Math.max(depth,t);p=Math.max(p,q)}let aligned=true;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(d[i]>d[j]&&!(A[i]>>j&1))aligned=false;return [aligned?0:depth+1,p]}
function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity,mult=0;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best){best=code;mult=1}else if(code===best)mult++;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return [best,mult]}

let rep=[{A:[0],aut:1}],res=[];for(let n=1;n<=8;n++){if(n>1){let next=new Map;for(let {A} of rep)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let [k,aut]=canon(B,n);if(!next.has(k))next.set(k,{A:B,aut})}rep=[...next.values()]}let stats={},max=-1,ex,f=1;for(let i=2;i<=n;i++)f*=i;for(let {A,aut} of rep){let a=orbit(A),b=recur(A);if(a.join()!==b.join())throw Error([A,a,b]);stats[a.join()]=(stats[a.join()]??0)+f/aut;if(a[0]>max){max=a[0];ex=A}}res.push({n,classes:rep.length,stats,max,ex})}console.log(JSON.stringify(res));
```

## 5. Connections

The [same-shore repair windows](https://github.com/eliottcassidy2000/math/commit/c37052526a58d2df21e844f42b1d780dbbb5ccb8) and [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) suggest keeping ordinal components rather than a score-variance scalar. [Ordinal component exchange](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-4181-ordinal-sum-capacity-transfer-and-parity-component-exchange.md) is an analogous multiplicative breakdown. The peer's [genuinely new antipodal blocks](https://github.com/eliottcassidy2000/each-problem/commit/4e8fed2d8e8a2fecb5a1b998bd656829f62f644f) deal with a different dynamics, regular pair insertion; both show why a regular score certificate alone does not select a Hamilton value. Here the entire recursively refined oriented partition, not merely the starting scores, determines the actual attractor. This exact majority rule result does not imply an H-landscape extremal or arbitrary consensus theorem.
