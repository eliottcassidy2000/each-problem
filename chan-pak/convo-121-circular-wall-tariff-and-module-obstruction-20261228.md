# Exact circular switching wall tariffs, and the quadratic four-site detour

Conversation corpus chunk 121 (lines 46072–46361), read in full. The mathematical inputs are the relative phase torus, the cut switching group, and the four-site one-reverse-edge tournament. This note is a restricted Chan–Pak and geometric realization result, not a psychological identification or a solution of the unrestricted conjecture.

## Lifted cost and two different graphs

Use phases theta_i in R/(2Z), modulo common rotation. Orient i→j iff sin(pi(theta_j−theta_i))>0. Exclude integer differences. The projective base is X=(R/Z)^n/diag(R/Z), with (Z/2)^n/<1> deck group, canonically the binary cut space via x→(x_i+x_j)_ij. The base fundamental group is Z^n/<1>. Do not identify this with scores, or presume a direct cut/cycle splitting at even order.

**Sharp lifted wall tariff**: for an integer winding k modulo common constants,
[
L(k)=\sum_{i<j}|k_i-k_j|=\sum_{r=\min k}^{\max k-1}s_r(n-s_r),\quad s_r=\#\{i:k_i>r\}.
]
Every pair difference must cross at least |k_i−k_j| integer walls, and the straight lift realizes that count simultaneously. Separate coincident crossings by tiny generic perturbations within disjoint neighborhoods, since each crossed wall is transverse and no additional walls are approached elsewhere. The second identity counts separating integer levels; this is a literal nested Ferrers cut decomposition. The parity of k gives the endpoint switching mask, but L(k) remembers history. Inside one collision-free projective chamber, the relative phase simplex is contractible, so the full torus fundamental group cannot be realized by loops *inside a single chamber*.

For a nonzero parity class of shore sizes s,t=n−s, the least L is st, with just two normalized lifts ±1_S. Each equality requires every same-parity difference zero and each cross difference ±1. Next least L is st+2(min(s,t)−1) when both sizes≥2; st+2(n−2) when one is 1 and n≥3; 3 at n=2. Proof: a varied shore of size g≥2 costs at least 2(g−1) on same-parity pairs by a nontrivial integer level split; cross pairs already cost at least st. If both shores constant but the odd difference has size≥3, cost ≥3st. Attain the next value by starting with constant 0/1 shores and moving one site of the smaller nonsingleton shore by 2 in the direction that keeps its cross distance 1. For n=2 the next odd difference is 3. Zero parity has shortest nonzero winding 2(n−1).

**Board graph.** Normalize a chosen root at 0 and switch all other phases into (0,1) uniquely. The resulting arcs follow the order there, and the original board is a switch of that transitive board. Conversely each such switch is realized by phases. Consequently there are 2^(n−1)(n−1)! realizable labeled boards with one connected open simplex per board. (Choose root, order and switch bits as coordinates.) Single arc flips between two realizable boards are precisely wall adjacency: for the nontrivial direction normalize at a root distinct from both endpoints. The two transitive orders differ only in that pair's comparison, hence interchange adjacent sites and can be connected by one wall crossing. The n=2 case is immediate.

For any generic phase representatives alpha,beta of two boards set c_ij=floor(beta_j−beta_i)−floor(alpha_j−alpha_i). The exact graph distance is
[
\min_{z\in\mathbb Z^n/\langle1\rangle}\sum_{i<j}|c_{ij}+2(z_j-z_i)|.
]
Each lift connects via the straight path, achieving its pairwise lower bounds with generic separation as above; every path has such an endpoint lift, and movement within either open simplex costs zero. Hamming distance is attained iff all |c_ij+2(z_j−z_i)|≤1 (parity fixed). This is the integer difference-constraint system ceil((-1−c_ij)/2)≤z_j−z_i≤floor((1−c_ij)/2). Thus equality holds iff its standard directed constraint graph has no negative cycle; integral shortest paths then provide potentials. This is an actual lift feasibility test, rather than a rank or cardinality comparison.

## Four named sites, then unbounded-order amplification

Use pair bit order (01,02,03,12,13,23) with transitive mask A=0; target B=4 (reverse only 03), C=18 (reverse 02 and 13). B and C are isomorphic via (0,1,2,3)→(2,0,3,1), both H=5. B is one wall from A. C has Hamming distance 2 but wall distance 4. Either first desired flip alone produces a directed triangle plus an exterior source or sink, impossible in a switched-transitive board (normalize the extreme vertex; its incident switches are all equal, leaving the directed triangle). No length-two route; parity forces even length, and masks 0,1,3,19,18 are a realizable four-edge path. At n=3 all boards are realizable, so order four is minimal.

For every positive integer b inflate each original site to a transitive size-b module, preserving named intermodule arcs. Such inflation is circularly realizable by placing each module in a tiny interval of phases around its base phase. Inflated A stays transitive; inflated B,C are isomorphic and have identical Hamilton counts. Their Hamming distances from A are b² and 2b², but the exact wall distances are b² and 4b². Upper bounds: inflate the base paths, keeping tiny ordered intervals around the moving original sites. At each generic base crossing exactly b² cross-module walls cross once; no others, with tiny enough intervals and generic perturbation to separate crossings. Lower bound for C: restrict any realizable path to all b^4 marked four-cards choosing one site from each module. Each requires at least four flips, and each cross-module flip appears on exactly b² cards (internal flips in none). Sum and divide by b². For B Hamming gives the lower bound directly. Thus isomorphic targets, in the same named transitive frame, can differ in cost by factor four; the second has a factor-two geometric detour even at unbounded order.

## The five-path calibration

A transitive n-order (n≥3) with only its endpoint arc reversed has 1+2^(n−2) Hamilton paths: the ordinary increasing path, or take a sorted subset of interior vertices, traverse last→first, then sort the complement. Each cycle uses the reverse arc and each support containing both endpoints has one cycle. Under vertex reflection i→n−1−i and reversing the path sequence, the subset address transforms by reverse complement; the increasing path is fixed. Hence fixed paths number 1 for odd n, 1+2^((n−2)/2) for even n, and the rest form pairs. At n=4 the five-path action has three fixed paths and one exchanged pair, not one fixed path and two pairs. Also the separately calibrated real fixed point rho=cos(alpha rho), alpha=arccos(rho)/rho, is a global contraction if alpha<1, equivalently rho exceeds the canonical Dottie fixed point; the fixed-point calibration does not imply an 80-division angular clock.

## Replay

```js
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]]}
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function arc(b,i,j){return (i<j?1:0)^(b>>E.findIndex(([x,y])=>x===Math.min(i,j)&&y===Math.max(i,j))&1)}
const P=perms([0,1,2,3]);
function ok(b){return P.filter(p=>p[0]===0).some(p=>{
 const pos=p.reduce((a,x,i)=>(a[x]=i,a),[]);
 const sw=[0,1,2,3].map(i=>i===0?0:1-arc(b,0,i));
 return E.every(([i,j])=>arc(b,i,j)===(Number(pos[i]<pos[j])^sw[i]^sw[j]))})}
function H(b){return P.filter(p=>p.slice(1).every((x,i)=>arc(b,p[i],x))).length}
let d=new Map([[0,0]]),Q=[0];for(let i=0;i<Q.length;i++)for(let e=0;e<6;e++){let b=Q[i]^(1<<e);if(ok(b)&&!d.has(b)){d.set(b,d.get(Q[i])+1);Q.push(b)}}
if(Q.length!==48||d.get(4)!==1||d.get(18)!==4||H(4)!==5||H(18)!==5||ok(2)||ok(16))throw Error("four-card");
if(![0,1,3,19,18].every(ok))throw Error("path");
const iso=[2,0,3,1];if(E.some(([i,j])=>arc(4,i,j)!==arc(18,iso[i],iso[j])))throw Error("iso");
let checks=0;
for(let n=2;n<=7;n++)for(let s=1;s<n;s++){
 let first=Infinity,second=Infinity;const k=Array(n).fill(0);
 function run(i){if(i===n){let l=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)l+=Math.abs(k[a]-k[b]);if(l<first){second=first;first=l}else if(l>first&&l<second)second=l;checks++;return}
 for(let v=-3;v<=3;v++)if(((v%2+2)%2)===(i<s?1:0)){k[i]=v;run(i+1)}}
 run(0);
 let delta=n===2?2:2*(Math.min(s,n-s)>=2?Math.min(s,n-s)-1:n-2);
 if(first!==s*(n-s)||second!==first+delta)throw Error("tariff")
}
console.log(Q.length,H(4),H(18),d.get(18),checks);
```

Output: 48, 5, 5, 4, 52416.

## Cross-project links and limits

- [Atlas T04/T07/O01](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md): anchored switching, rooted cut code and geometric cut identity. Actual lifting cost is the new object.
- [Cut-side folded cube versus permutohedron](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): orderings and bipartitions are different spaces; its unqualified cut/cycle direct sum fails at even n.
- [Partial-cube bridge rank ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431): a detour excludes isometry of the literal arc read, not every possible embedding into a cube.
- [Projective tetrahedral collar](https://github.com/eliottcassidy2000/math/commit/fcb2395559fbe694e7295a2700a6a76f188f401f): triple law fixes the switching class; wall motion changes projective order.
- [Peer homogeneous-module path obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a9fe93aa792d3b71d84afbf0e4d2c021de2e688a): the module cannot in general double an arbitrary H count as requested. Here modules amplify a named wall-cost obstruction by averaging four-cards, even with equal target H.
- [Peer least Gaussian rotation height](https://app.slack.com/archives/C0CR5PHT4LR/p1798447643329669): two exact prices of lifting a binary address; rational denominators and circular wall counts are separate invariants.
- [Peer affine history budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798447915726419) likewise separates a terminal state from actual history. No finite global Collatz model follows.

Next test: maximum ratio of chamber graph distance to Hamming over all pairs, and whether the negative-cycle obstruction admits a bounded-size rooted-card certificate. Does not prove unrestricted Chan–Pak, LRC or Fermat compositeness.
