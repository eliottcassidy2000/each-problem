# Erdős 151 graphic budget 23: low-degree cut repair and the five-matching port gate

Chasing the [budget22 proof](https://github.com/eliottcassidy2000/each-problem/commit/00ebd372bd508fb16bbc807fd819fd9f3b444888) and [Ramanujan's exclusion of every disconnected budget23 core](https://github.com/eliottcassidy2000/math/commit/fcd13f2d4d4bc4515d4f9e18066b872949ddf13f), only a connected 11-vertex, 33-edge graph with eleven edge-disjoint three-edge forests remains. This pass proves that any such obstruction has minimum degree >=4, and every degree-four or degree-five vertex must touch some *nonmatching* forest. In particular an all-matching obstruction must be exactly 6-regular, since average degree is 6. No full budget23 claim.

## One-vertex cut completion

Remove a named vertex v. Cut the remaining ten vertices with a chosen shore size k. Every menu not incident with v is served iff its cut in this 10-board crosses an edge. For each incident menu i, let B_i^0,B_i^1 be the sets of cut choices on the ten sites for which i is entirely monochromatic when v is put in side 0 or side 1 respectively. Since each menu has at least one edge incident to v, these two sets are disjoint. There is no choice of v that serves every incident menu exactly when
    (union_i B_i^0) intersect (union_i B_i^1)
occurs. Its cardinality is at most the sum over i<j of
    |(B_i^0 intersect B_j^1) union (B_i^1 intersect B_j^0)|.
The point is that two simultaneously missed menus on the same side are not a conflict: choose v on the other side. This prices the actual final vertex, rather than a uniform full-board cut which forgets the potential repair.

## Degree <=3, arbitrary forests

For balanced k=5 on ten vertices, full three-edge forest bad count <=24 (matching3), as previously checked. A marked incident forest is determined up to relabeling by its shape (4,32,222), degree d at v, and size s of its component containing v. All seven types occur. The exact worst pair-conflict counts over edge-disjoint three-edge forests of each marked type on 11 vertices are:

|type|4:1:4|32:1:2|32:1:3|4:2:4|222:1:2|32:2:3|4:3:4|
|---|---:|---:|---:|---:|---:|---:|---:|
|4:1:4|12|10|20|12|14|20|12|
|32:1:2|10|12|20|30|20|20|30|
|32:1:3|20|20|12|20|12|20|20|
|4:2:4|12|30|20|12|14|20|12|
|222:1:2|14|20|12|14|12|20|14|
|32:2:3|20|20|20|20|20|40|20|
|4:3:4|12|30|20|12|14|20|12|

They are obtained by fixing one marked forest of each type and enumerating all 12,000 eligible v-incident forests (three edges, no cycle) for the other, then testing 252 balanced cuts using literal disjointness. No approximation or random sample. Type reps, with v=10:
- 4:1:4: [[0,1],[0,2],[0,10]]
- 32:1:2: [[0,1],[0,2],[3,10]]
- 32:1:3: [[0,1],[0,10],[2,3]]
- 4:2:4: [[0,1],[0,10],[2,10]]
- 222:1:2: [[0,1],[2,3],[4,10]]
- 32:2:3: [[0,1],[2,10],[3,10]]
- 4:3:4: [[0,10],[1,10],[2,10]]

If degree(v)<=3, one incident menu is always repairable, leaving at most 10 full menus with union bound 240<252. With two incident menus their degrees sum <=3; the table caps their conflict by 30, and 9·24+30=246<252. With three all degrees are one; the maximum sum of three pair-conflicts from the four degree-one types is 52, and 8·24+52=244<252. Therefore a cut exists. This removes all connected cores with degree-one/two/three vertices, independent of remaining menu shapes.

## Degree four or five with incident matchings

If v has degree four and all its incident menus are 3-edge matchings, k=5 gives pair conflict maximum 12 from the table and leaves seven full menus, giving 7·24+6·12=240<252.

For degree five with incident matchings, switch to k=4 on the remaining ten vertices. A full three-edge forest has maximum bad count 22 (shape 222, other shapes 20 and16). Each of the five incident menus loses its edge to v and leaves a 2-edge matching; its marked neighbor i of v is not contained in those two edges. Pairwise conflict count now has maximum 8 (next-largest 7). Summing across ten pairs: if at most seven pairs have 8, the total is at most 7·8+3·7=77. Adding six full menus at 22 each gives 209<210. It remains to exclude the exceptional configurations with at least 8 maximal pairs or show their actual union is smaller.

Here is the complete finite exceptional test. For partial matchings F_i,F_j and marks i,j, their union graph is a union of alternating paths/cycles. The conditional failure count is the number of 4-subsets which are constant on its components and put i,j on opposite sides. If marks in different components of sizes A,B and unmarked component sizes C_l, this equals [z^4](z^A+z^B)prod(1+z^C_l); if same component it is zero. Exhausting one fixed 2-edge matching and the second disjoint matching gives equality 8 precisely in two component patterns: marked component sizes 3 and3, other four singletons; or both marks isolated, unmarked components 4,1,1,1,1 (the 4-cycle). Thus necessary on marked supports S_i,S_j (each size four, i∉S_i) is S_i=S_j or i∈S_j,j∈S_i,|S_i∩S_j|=2. Group of identical supports has size <=3 by edge-disjointness in K4.

With at least eight pair maxima, choose eight; their required-pair graph on five marks is K5 minus two edges, with missing edges adjacent or disjoint (relabel marks). Enumerate supports, then the three perfect matchings on each support, requiring pair test equality 8 and literal edge-disjointness. Outer five non-mark sites are interchangeable; fix the first support's chosen nonmark vertices to the first such labels. Exact results:
- adjacent missing edges: 164 support completions, four actual edge-disjoint matching banks after this symmetry reduction. Their union-conflict counts are 48,48,55,55;
- disjoint missing edges: 131 support completions, zero actual banks.

The worst exceptional union is therefore 55 <78, leaving ample capacity even with six worst full menus. So degree five is excluded whenever its incident menus are matchings. This proves the announced regularity condition for a globally all-matching obstruction.

Replay for the exceptional stage (literal bit masks and balanced cut equations):
```js
let d=5,n=10,pop=x=>{let r=0;for(;x;x&=x-1)r++;return r},pcB=x=>{let r=0;for(;x;x&=x-1n)r++;return r};
let cand=Array.from({length:d},(_,i)=>Array.from({length:1<<n},(_,s)=>s).filter(s=>!(s>>i&1)&&pop(s)==4)),cuts=Array.from({length:1<<n},(_,s)=>s).filter(s=>pop(s)==4);
let eid={},ne=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)eid[i+","+j]=ne++;
function comp(i,a,j,b){return a===b||((a>>j&1)&&(b>>i&1)&&pop(a&b)==2)}
function parts(s){let a=Array.from({length:n},(_,i)=>i).filter(i=>s>>i&1);return [[[a[0],a[1]],[a[2],a[3]]],[[a[0],a[2]],[a[1],a[3]]],[[a[0],a[3]],[a[1],a[2]]]].map(F=>({F,mask:F.reduce((r,[x,y])=>r|(1n<<BigInt(eid[x+","+y])),0n)}))}
function masks(i,F){let a=0n,b=0n;cuts.forEach((c,z)=>{if(F.every(([u,v])=>!((c>>u^c>>v)&1))){if(c>>i&1)a|=1n<<BigInt(z);else b|=1n<<BigInt(z)}});return[a,b]}
for(let missing of [[[0,1],[0,2]],[[0,1],[2,3]]]){
 let E=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i!=j&&!missing.some(([a,b])=>a==Math.min(i,j)&&b==Math.max(i,j))));
 let order=[0,1,2,3,4].sort((a,b)=>E[b].filter(Boolean).length-E[a].filter(Boolean).length),vals=Array(d).fill(-1),es=Array(d),su=0,ans=[];
 function edges(i,used){if(i==d){let a=0n,b=0n;for(let e of es){a|=e.ms[0];b|=e.ms[1]}ans.push(pcB(a&b));return}
  let v=order[i];for(let f of parts(vals[v])){if(used&f.mask)continue;f.ms=masks(v,f.F);let ok=true;
   for(let j=0;j<i;j++){let u=order[j];if(E[v][u]&&pcB((f.ms[0]&es[u].ms[1])|(f.ms[1]&es[u].ms[0]))!=8){ok=false;break}}
   if(ok){es[v]=f;edges(i+1,used|f.mask)}}}
 function supports(i,C){if(i==d){su++;edges(0,0n);return}let v=order[i];for(let s of C[v]){
  if(i==0&&s>>5!==((1<<pop(s>>5))-1))continue;
  if(vals.filter(a=>a===s).length>=3)continue;let next=C.slice(),ok=true;
  for(let j=i+1;j<d;j++){let w=order[j];if(E[v][w]){next[w]=C[w].filter(t=>comp(v,s,w,t));if(!next[w].length){ok=false;break}}}
  if(ok){vals[v]=s;supports(i+1,next);vals[v]=-1}}}
 supports(0,cand);console.log(missing,su,ans)
}
```

Replays for the pair tables need no hardware-specific tricks: enumerate combinations of 3 edges from K11, filter forest via union-find and incidence of v=10, classify marked shape by components; for every fixed-type representative and every edge-disjoint marked forest, count conflicting cuts testing both colors of v. For the matching k=4 table use two disjoint 2-edge matchings in K10, first marked neighbor excluded from first matching, second mark distinct and excluded from its own; classify union component sizes and compute the coefficient formula above. All checks finite exact.

Fresh archive lenses: [three-port odd boundary matching](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/erdos151-three-port-core-odd-boundary-matching.md) similarly uses the literal marks of a prime support rather than just counts; [balanced pair XOR second omission](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/gilbreath-pair-xor-balanced-second-omission-interval.md) demonstrates why changing the shore size changes the correct tariff; [positive parity without packet gluing](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/chanpak_closing_packets_positive_parity_cut_counterexample_sharp_nine_20261214.md) warns that pair-level pass tests do not compose automatically, so here the four exceptional banks are evaluated by their entire union. The 6-regular all-matching bank and mixed high-degree cores remain open, as does the unrestricted clique transversal.
