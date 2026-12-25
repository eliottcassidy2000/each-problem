# S317: sparse backward-parent frontier computes the entire cover polynomial

**Theorem.** Suppose a tournament has an ordered presentation in which vertex j has at most one backward arc, to its named parent p(j)<j. At each cut let w bound the number of old vertices with a future child. Its complete ordered-cover polynomial Q_T(z), not just H=Q_T(1), is computable by O(n poly(w)(2w+3)^w) arithmetic operations, on integers with polynomial bit length. This is a parity-decorated cycle-pack analogue of the [peer's sparse Hamilton-path compiler](https://github.com/eliottcassidy2000/each-problem/commit/d3b1d37831f1c1a6935c2198503ac74d4fee832a); it computes the changing slot responses in [S317's exact-anchor program](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/COALESCENT_MENUS.md) without a subset bank.

## 1. Frontier invariant and transitions

Use the positive odd-cycle-pack identity Q_T(z)=Σ 2^c z^(n-u+c), summing over vertex-disjoint packs of c directed odd cycles using u vertices. Process vertices in their given order. Every unfinished selected component is a directed path: its head must eventually receive an arc from a later vertex (a backward arc), and its tail must eventually send a forward arc to a later vertex. Unused vertices are final singleton atoms. Closed components contribute only if odd.

The state contains one triple (s,t,b) per unfinished path:
* s is its literal head, necessarily an active old parent (has a future child);
* t is its literal tail if this tail has a future child, or one anonymous symbol otherwise;
* b is the number of vertices in the path mod2.

Heads are distinct, hence paths may be sorted canonically by s. A forgotten tail has a forward arc to every later vertex by hypothesis. Active tails are kept precisely to rule out the unique forbidden forward arc from p(v) to v. Anonymous tails remain distinguishable *by their associated heads*; no multiplicity is divided out. Other processed vertices can never interact with the future except as these endpoints, and two histories with the same state have identical legal continuations.

At vertex v, either omit v (singleton), or use it with one incoming and one outgoing edge in the selected pack. The incoming choice is any previous open tail other than p(v), or a promise of a future backward incoming edge provided v has a future child. The outgoing choice is a promise of a later forward edge, or the edge v→p(v) if p(v) is an open head. Do not decide the later child's identity when creating a head: it is decided at its own insertion. Join the chosen components through v, extend one, or open a new singleton unfinished path. If the same path supplies both edges, the cycle closes with length parity b+1 and receives weight 2 only if odd. A real cycle in a tournament has length at least three. Otherwise the new parity is the sum of merged path parities plus one modulo two. Reject any expired open head and forget any newly expired tail. At the end require the empty state. This enumerates every pack once by its literal edges, and no invalid closure or repeat is possible.

There are at most w open paths. For each subset of active head names, each has at most w+1 tail labels and two parities, giving at most (1+2(w+1))^w=(2w+3)^w states (an overcount, since active tails are exclusive). Each update uses O(w) choices and poly(w) processing, and no n-dependent subset is stored. The path pairing is an essential mark, not the multiset of endpoint labels.

## 2. Full polynomial as one exact weighted integer

Mark each selected vertex by X; when closing a cycle omit that vertex's X and instead multiply by 2. This records the exponent u−c exactly. The final generating polynomial is R_T(X)=Σ 2^c X^(u−c), so Q_T(z)=z^n R_T(1/z). To compute it in a single sweep substitute a base B>2^n n! (a safe bound on every coefficient, since any pack including its singleton complement is a permutation). All coefficients nonnegative and carry-free. Decode base-B digits to get the complete polynomial. Its degree ≤n and B needs O(n log n) bits; intermediate counts also have polynomial bit length since partial configurations are subgraphs of paths and cycles with at most n vertices, at most n! times an exponential factor, and exponent ≤n. Alternatively maintain explicit coefficient vectors and use shifts. The state count is unchanged.

## 3. Exact prime-chain replay

From [the recorded 25-site prime chain](https://github.com/eliottcassidy2000/each-problem/commit/b842ec777ba78b7072afaf408c13de34f950b9f7), the parent array is
```
[-1,-1,0,0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0,19,10]
```
All 23 prime counts through order 25 independently matched. This alternative cycle-pack sweep peaks at 25,825 states (the peer's direct H-only compiler is smaller, at 12,928). It supplies the *entire* Q polynomial with those same cycle-pack states. At order 25: H=6232326841723, Q(2)=1438645984477964. Coefficients in descending powers 25,23,...,1:
```
1, 280, 32692, 2058912, 76321322, 1716732688, 23443409266, 190005379764, 871319206378, 2079378415534, 2228667205742, 798335011370, 39383067774
```
For both certified prime extensions in [the order-26 bank](https://github.com/eliottcassidy2000/each-problem/commit/cc80e6e1cb04ef91c546a5e68b8ff05cafb8320d), the full-polynomial compiler independently gives:
- Port 6: H=155360300522183, Q(2)=27863723896980248, peak 154860 states. Descending powers 26,24,...,2: 1, 318, 44098, 3454050, 166543832, 5082698558, 97970509668, 1165319500962, 8188126019810, 31675527537040, 60133210714952, 45531236792680, 8563656706214.
- Port 12: H=52141951964471, Q(2)=11663067847308368, peak 130001 states. Descending powers 26,24,...,2: 1, 306, 39682, 2833168, 121957636, 3275202844, 55126272070, 571609849322, 3511562833890, 11948178072096, 20108827768650, 13624715117066, 2318532017740.
126 independent random small parent presentations at n=3..9 matched both H and Q(2) from ordinary subset DP. The exact data verify the new compiler, not an infinite prime-chain proof.

## 4. Replay code (JavaScript)

```js
function count(par,M=1n){let n=par.length,children=Array.from({length:n},()=>[]);for(let j=0;j<n;j++)if(par[j]>=0)children[par[j]].push(j);let last=children.map(a=>a.length?a.at(-1):-1),D=new Map([["",1n]]),sizes=[];for(let v=0;v<n;v++){let E=new Map;function add(A,w){if(A.some(([s])=>last[s]<=v))return;A=A.map(([s,t,b])=>[s,t>=0&&last[t]>v?t:-1,b]).sort((a,b)=>a[0]-b[0]);let key=A.map(a=>a.join(",")).join(";");E.set(key,(E.get(key)??0n)+w)}for(let [key,w] of D){let A=key?key.split(";").map(a=>a.split(",").map(Number)):[],J=A.findIndex(a=>a[0]===par[v]);add(A,w);for(let j of J<0?[-1]:[-1,J]){for(let i=0;i<A.length;i++){if(A[i][1]>=0&&A[i][1]===par[v])continue;let p=A[i];if(j<0){add(A.map((r,k)=>k===i?[p[0],v,p[2]^1]:r),M*w)}else if(j===i){if((p[2]^1)===1)add(A.filter((_,k)=>k!==i),2n*w)}else{let q=A[j],B=A.filter((_,k)=>k!==i&&k!==j);B.push([p[0],q[1],p[2]^q[2]^1]);add(B,M*w)}}if(last[v]>v){let B=A.filter((_,k)=>k!==j);if(j<0)B.push([v,v,1]);else B.push([v,A[j][1],A[j][2]^1]);add(B,M*w)}}}D=E;sizes.push(D.size)}return {H:D.get("")??0n,peak:Math.max(...sizes),sizes}}

const par=[-1,-1,0,0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0,19,10];
const B=1n<<192n;
for(const parent of [par,[...par,6],[...par,12]]){
  let {H:v,peak}=count(parent,B), coeff=[];
  for(let i=0;v;i++){let a=v%B;if(a) coeff.push([parent.length-i,a]);v/=B}
  console.log(coeff,peak,coeff.reduce((s,[i,a])=>s+a,0n),coeff.reduce((s,[i,a])=>s+a*2n**BigInt(i),0n));
}
```
Here the function's output named H is the base-encoded polynomial when M≠1; the final two sums are the true H and Q(2).

## 5. Archive links and next step

* [Dihedral symmetry breaking](https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c) distinguishes a named object from its orbit: our path head anchors the tail even after the tail's label expires.
* [One remote element decoupling](https://github.com/eliottcassidy2000/math/commit/b40125f07ac90d17aa6fbee3e8f3367eb6948f2e) suggests forgetting the actual coordinate only after all exceptional interactions disappear; here that is the exact last-use event, not an analytic approximation or a Lonely Runner proof.
* [Centering witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2493-from-boxeph-2026-07-18-boxeph-s118-the-centering-wit.md) shows how the right coordinate preserves the whole run. The head/tail/parity coordinate retains the exact cycle completion rather than just the number of components.
* [S317 coalescent menus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/COALESCENT_MENUS.md) require the changing whole polynomial: the same H can admit different Q(2). This compiler evaluates each such anchor if its parent presentation is sparse. With extra path-length registers the same physical sweep can mark individual cycle lengths too, at increased state cost. It does not give arbitrary exact anchors or guarantee a prime extension.

Pinned source S317 at 7aa86d85a019c1b5744e217af7c38e608234b470.
