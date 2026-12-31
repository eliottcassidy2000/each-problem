# S222: generic SC cube, full halo, and exact finite spine corrections

Historical [S222 script, output and summary](https://github.com/eliottcassidy2000/math/commit/cd7cf2a5bac82bdf54e2c13001ac107c73f505a8) studies the self-converse induced spine of the converse-merged tournament flip metagraph, with its external non-self-converse halo. Its bridge-node test at n=8 incorrectly calls all 176 vertices bridges by testing connectivity of an already disconnected graph; actual articulation means an INCREASE in component number. Its n=8 longest increasing-H path is greedy rather than exact. Its H-decrease count uses arbitrary class IDs; strict H-oriented edges form a DAG by definition, but reaching an H-maximum is another question.

We extend the [S197 sealed chart result](https://github.com/eliottcassidy2000/each-problem/commit/004dec9ae55a4da36b7461e0b81ffa9dfb6c2543) to a class-uniform asymptotic and distinguish every merged external neighbor.

## All-order generic full halo theorem

Write m=floor(n/2), N=binom(n,2), q=(N+m)/2. Fix a standard anti-involution alpha, pair vertices under it (one fixed site if odd). An alpha-compatible board has m free internal (alpha-fixed unordered) edges, and d=(N-m)/2 independent fair exterior signs on two-edge alpha-orbits. For the fixed exterior word choose ANY internal word.

**Claim:** except for a fraction 2^(-Omega(n)) of exterior words, simultaneously for every internal word:
* no nonidentity permutation maps the board to one differing in <=2 arcs;
* no nonidentity relabeling maps it to any other board in the SAME exterior chart, even if many internal bits change.

Here is the common exterior rank proof. Suppose pi is a nonidentity permutation moving k vertices and agreeing with alpha on c vertices. If c>=3, among three agreement vertices all three physical arcs reverse because alpha is anti, so pi cannot be a <=2-error automorphism. Also at least two of the three pairs are exterior (only one can be an alpha-fixed pair), with forced sign conflict for any comparison of two words sharing the exterior assignment. Thus such pi cannot identify two words of the same exterior either.

Assume c<=2. The permutation moves at least L0=k(n-k/2-1) physical unordered edges, since a setwise fixed edge either has both endpoints fixed or is a transposition of pi. Among these moved edges, at most k+1 have pi(e)=alpha(e): such an edge is either among the c agreement vertices (at most one pair) or is a transposition of alpha^(-1)pi that touches the moved support of pi (at most k). Remove moved edges that are alpha-fixed or whose pi-images are alpha-fixed; at most k in each direction because the corresponding fixed pair touches the moved support. We retain at least
```
L=k(n-k/2-4)-1
```
physical constraints between distinct independent exterior orbit bits. Each pi-comparison writes one signed equality on these bits. The multigraph on alpha exterior-orbit names has degree <=4, because each orbit has two outgoing and two incoming physical edge uses. Each connected component with v>=2 names has at most 2v multiedges and spanning-forest rank v-1>=v/2, so the independent forest rank R>=L/4>=k(n-9)/8 (k>=2). This lower bound uses only exterior bits. If pi is to compare boards with at most two physical errors, at most two of those equations can fail; removing their constraints loses at most two independent bits. A union bound over the at most (N+1)^2 possible deleted equation pairs, and over at most n^k permutations moving k sites, gives
```
P(any such pi) <= 4(N+1)^2 sum_{k=2}^n n^k 2^{-k(n-9)/8}
                = 2^(-Omega(n)).
```
The same bad exterior event also covers comparisons of two internal words with identical exterior, which require zero exterior errors instead. All internal assignments are covered without multiplying by 2^m. Call remaining exteriors good.

### What a good chart implies in the actual quotient

First each board is rigid. If a physical flip T^e is SC, let beta be its anti-involution. On T itself beta is an anti-map with at most two mismatching arcs (the original flip and its image). Composing with alpha gives a <=2-error automorphism of T, hence identity. Therefore beta=alpha, so exactly the m internal-edge flips preserve self-converse status. All those flips stay in the good chart. No two of its 2^m words are isomorphic by the second claim. Every one-flip path through SC classes lifts to literal internal flips, by transporting labels at each edge. So the full ordinary SC component is exactly Q_m.

If T^e and T^f are isomorphic, their isomorphism is a <=2-error automorphism of T, so identity and e=f. No flip is self-neutral by the same argument. Furthermore T^e and T^f are converse-isomorphic exactly when f=alpha(e), since alpha sends an e-flip to the converse of the alpha(e)-flip and the preceding uniqueness applies. Thus total ordinary degree is N and in the simple converse-merged graph there are exactly m SC neighbors and d=(N-m)/2 distinct NS halo neighbors. No anonymous edge count was used to identify these pairs.

### Class-uniform statement, not just random labelled anti charts

The centralizer C(alpha) has size 2^m m!. Its orbits on alpha-compatible labelled boards correspond bijectively to unmarked self-converse classes: every SC board has an anti-involution, all anti-involutions are conjugate within the automorphism/anti-automorphism group by Sylow-2 conjugacy, and conjugation by an anti-automorphism can equivalently be achieved by composing with the involution to use an ordinary automorphism. Consequently a relabeling between two alpha-compatible representatives can be adjusted to centralize alpha. (Only this elementary group fact, not any asymptotic automorphism theorem, is needed.) Goodness is C(alpha)-invariant.

For the uniform 2^q labelled alpha bank, the expectation of the number of nonidentity automorphisms is bounded by the same union SUM above (each automorphism forces the exterior constraints), not merely by the probability of a bad word. Thus
```
E[1_bad |Stab_C(T)|] <= P(bad) + E[|Aut(T)|-1] = 2^(-Omega(n)).
```
Orbit counting weighted by stabilizer now proves that a uniform SC isomorphism class lies in a good exterior chart with probability 1-2^(-Omega(n)), with no invalid division by n!. In particular S_n = (1+2^(-Omega(n))) 2^q/(2^m m!), and almost every SC class is in an actual full Q_m component, with degree m within SC and halo d in the merged graph. Average degrees differ from these values by O(n² 2^(-Omega(n))). The result is stronger than the earlier logarithmic component bound; it makes no assertion that every finite component is a cube.

## Exact S222 spine replay (through n9)

Subset DP computes H on the exact canonical SC bank, every physical flip is classified independently, and both ordinary and merged degrees are deduplicated. Recursive Tarjan DFS gives articulation vertices and bridges in each actual component (not global connectivity after deletion); strict H DAG dynamic programming gives all reachable classes and the longest increasing path from the transitive class.

```json
[{"n":2,"SC":1,"haloEdgeSum":0,"halos":{"0":1},"degreeTriples":{"0,0,0":1},"articulation":0,"bridges":0,"components":1,"level":0,"longest":[1],"reachable":1,"maxH":1,"reachedMax":true},{"n":3,"SC":2,"haloEdgeSum":0,"halos":{"0":2},"degreeTriples":{"1,0,1":2},"articulation":0,"bridges":1,"components":1,"level":0,"longest":[1,3],"reachable":2,"maxH":3,"reachedMax":true},{"n":4,"SC":2,"haloEdgeSum":2,"halos":{"1":2},"degreeTriples":{"1,1,3":2},"articulation":0,"bridges":1,"components":1,"level":0,"longest":[1,5],"reachable":2,"maxH":5,"reachedMax":true},{"n":5,"SC":8,"haloEdgeSum":8,"halos":{"0":2,"1":4,"2":2},"degreeTriples":{"2,2,6":1,"4,1,6":3,"2,1,4":1,"3,0,3":1,"3,2,7":1,"2,0,2":1},"articulation":0,"bridges":0,"components":1,"level":1,"longest":[1,9,11,13,15],"reachable":7,"maxH":15,"reachedMax":true},{"n":6,"SC":12,"haloEdgeSum":45,"halos":{"1":2,"2":1,"4":4,"5":5},"degreeTriples":{"2,4,10":2,"2,5,12":3,"3,4,11":2,"3,5,13":2,"2,1,4":1,"1,2,5":1,"1,1,3":1},"articulation":5,"bridges":5,"components":1,"level":0,"longest":[1,5,37],"reachable":4,"maxH":45,"reachedMax":false},{"n":7,"SC":88,"haloEdgeSum":550,"halos":{"0":2,"1":2,"2":5,"3":6,"4":4,"5":7,"6":14,"7":17,"8":13,"9":18},"degreeTriples":{"3,6,15":1,"3,7,17":5,"5,6,17":8,"6,5,16":2,"4,7,18":3,"3,3,9":2,"3,4,11":3,"4,3,10":2,"5,2,9":1,"3,1,5":2,"3,9,21":17,"5,7,19":9,"7,5,17":4,"3,8,19":7,"4,8,20":6,"6,6,18":5,"8,4,16":1,"3,0,3":1,"1,2,5":2,"3,2,7":2,"2,9,20":1,"1,3,7":1,"5,5,15":1,"5,3,11":1,"1,0,1":1},"articulation":5,"bridges":6,"components":1,"level":6,"longest":[1,9,11,13,15,123],"reachable":14,"maxH":189,"reachedMax":false},{"n":8,"SC":176,"haloEdgeSum":1894,"halos":{"3":8,"4":4,"8":1,"9":6,"10":21,"11":50,"12":86},"degreeTriples":{"3,9,21":1,"3,10,23":9,"3,11,25":15,"4,10,24":7,"5,9,23":1,"4,11,26":29,"3,12,27":30,"4,9,22":2,"1,3,7":2,"3,3,9":4,"2,4,10":2,"4,12,28":54,"2,12,26":2,"5,10,25":4,"5,11,27":6,"6,9,24":2,"4,8,20":1,"2,3,8":2,"1,4,9":2,"6,10,26":1},"articulation":8,"bridges":8,"components":7,"level":2,"longest":[1,5,37,389],"reachable":8,"maxH":661,"reachedMax":false},{"n":9,"SC":2752,"haloEdgeSum":41354,"halos":{"0":3,"1":4,"2":3,"3":8,"4":20,"5":26,"6":12,"7":7,"8":31,"9":41,"10":3,"11":5,"12":35,"13":58,"14":177,"15":469,"16":1850},"degreeTriples":{"4,12,28":1,"4,13,30":7,"4,14,32":36,"5,13,31":6,"6,12,30":9,"6,13,32":26,"7,12,31":11,"8,11,30":2,"5,14,33":35,"4,15,34":250,"4,7,18":2,"4,8,20":12,"4,9,22":39,"5,8,21":19,"5,7,19":2,"6,7,20":3,"7,6,19":1,"4,3,10":3,"4,4,12":18,"5,3,11":2,"4,16,36":1840,"6,14,34":106,"8,12,32":14,"5,15,35":217,"7,13,33":19,"9,11,31":3,"4,1,6":2,"10,10,30":1,"4,0,4":2,"2,5,12":14,"4,5,14":12,"5,6,17":1,"7,4,15":1,"3,3,9":1,"2,0,2":1,"3,16,35":10,"2,6,14":10,"6,10,26":2,"2,1,4":2,"3,15,33":2,"3,9,21":2,"4,2,8":2,"2,3,8":2,"2,4,10":1,"2,2,6":1},"articulation":20,"bridges":1,"components":75,"level":20,"longest":[1,9,11,13,15,123,1479],"reachable":28,"maxH":3357,"reachedMax":false}]
```

At n8 the actual articulation count is 8, not the archived 176. There are eight bridges; strict H reachability from transitive covers just eight SC classes. At n9, 1,840 of 2,752 SC classes have the full degree triple (4,16,36), 1,850 have the full halo 16, 75 components contain 20 articulation vertices and just one bridge. Only 28 SC classes are reachable along strict H-increasing paths from transitive; longest increases 1,9,11,13,15,123,1479. The maximum 3357 is NOT reachable in the strict SC gradient (nor are the maxima at n6-8). The finite genus is E-S+K, e.g. 5843-2752+75=3166 at n9; it is the graph cycle rank, not a surface genus.

Combinatorial rank check: every nonidentity permutation at n=3..8 with <=2 agreement sites with the fixed alpha, 42,513 permutations total, satisfies the exact lower bound on retained exterior constraints and 4R>=L_actual. This is independent of the census of tournaments.

## Reproducible JS

```js


const pop=new Uint8Array(512);for(let i=1;i<512;i++)pop[i]=pop[i&(i-1)]+1;
const low=new Int8Array(512);for(let i=1;i<512;i++)low[i]=31-Math.clz32(i&-i);
function canon(rows,n){
 const g=new Int16Array(n);for(let i=0;i<n;i++)g[pop[rows[i]]]|=1<<i;let cells=[];for(let x of g)if(x)cells.push(x);
 function solve(g){
   for(;;){
    if(g.length===n){let k=0;for(let i=0;i<n;i++){let u=low[g[i]];for(let j=i+1;j<n;j++)k=k*2+((rows[u]&g[j])?1:0);}return k;}
    const gg=[];let split=false;
    for(let cell of g){
      if(!(cell&(cell-1))){gg.push(cell);continue;}
      const groups=new Map();for(let z=cell;z;z&=z-1){let v=low[z],s=0;for(let c of g)s=s*10+pop[rows[v]&c];groups.set(s,(groups.get(s)||0)|(1<<v));}
      if(groups.size>1){split=true;for(let s of [...groups.keys()].sort((a,b)=>a-b))gg.push(groups.get(s));}else gg.push(cell);
    }
    g=gg;if(!split)break;
   }
   let i=g.findIndex(c=>c&(c-1)),cell=g[i],best=Infinity;
   for(let z=cell;z;z&=z-1){let v=z&-z;let h=[...g.slice(0,i),v,cell^v,...g.slice(i+1)];let k=solve(h);if(k<best)best=k;}
   return best;
 }
 return solve(cells)
}
function decode(k,n){let r=new Int16Array(n);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(k%2)r[i]|=1<<j;else r[j]|=1<<i;k=Math.floor(k/2);}return r}
function grow(prev,n){let out=new Set(),attempts=0;for(let k of prev){let r=decode(k,n-1);for(let b=0;b<(1<<(n-1));b++){let s=pop[b],ok=true;for(let i=0;i<n-1;i++)if(pop[r[i]]+((b>>i&1)?0:1)<s){ok=false;break;}if(!ok)continue;let rows=new Int16Array(n);for(let i=0;i<n-1;i++)rows[i]=r[i]|((b>>i&1)?0:1<<(n-1));rows[n-1]=b;out.add(canon(rows,n));attempts++;}}return {keys:[...out],attempts};}
function edges(keys,n,start=0,end=keys.length){let sum=0,loops=0,rawloops=0,degreeHist=Array(n*(n-1)/2+1).fill(0);const mp=new Map(keys.map((k,i)=>[k,i]));for(let ci=start;ci<end;ci++){let r=decode(keys[ci],n),adj=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){r[i]^=1<<j;r[j]^=1<<i;let q=canon(r,n),id=mp.get(q);if(id===undefined)throw Error("not found");if(id===ci)rawloops++;adj.add(id);r[i]^=1<<j;r[j]^=1<<i;}if(adj.delete(ci))loops++;sum+=adj.size;degreeHist[adj.size]++;}return {start,end,sum,loops,rawloops,degreeHist}}

function H(A,n){let N=1<<n,dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++){let off=S*n;for(let p=S;p;p&=p-1){let i=low[p],h=dp[off+i];if(h)for(let q=A[i]&~S;q;q&=q-1){let j=low[q];dp[off+(1<<j)*n+j]+=h}}}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h}

function compute(keys,n){let F=(1<<n)-1,all=new Set(keys),SC=new Set();for(let k of keys){let A=decode(k,n),ss=A.map(x=>pop[x]).sort();if(ss.some((x,i)=>x+ss[n-1-i]!==n-1))continue;if(canon(A.map((r,i)=>F^r^(1<<i)),n)===k)SC.add(k)}let ad=new Map(),hs=new Map(),halos={},pairs={},autH={},trans=null,ext=0,level=0;for(let k of SC){let A=decode(k,n),h=H(A,n);hs.set(k,h);if(h===1)trans=k;let nb=new Set(),halo=new Set(),ord=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i]^=1<<j;A[j]^=1<<i;let z=canon(A,n);if(z!==k)ord.add(z);if(z!==k&&SC.has(z))nb.add(z);else if(z!==k){let w=canon(A.map((r,i)=>F^r^(1<<i)),n);halo.add(Math.min(z,w));}A[i]^=1<<j;A[j]^=1<<i}ad.set(k,nb);halos[halo.size]=(halos[halo.size]||0)+1;pairs[[nb.size,halo.size,ord.size]]=(pairs[[nb.size,halo.size,ord.size]]||0)+1;ext+=halo.size}
for(let k of SC)for(let z of ad.get(k))if(k<z&&hs.get(k)===hs.get(z))level++;let dis=new Map(),lowD=new Map(),arts=new Set(),bridges=0,t=0,comp=[];function dfs(u,parent){let d=++t;dis.set(u,d);lowD.set(u,d);let kids=0;for(let v of ad.get(u)){if(v===parent)continue;if(!dis.has(v)){kids++;dfs(v,u);lowD.set(u,Math.min(lowD.get(u),lowD.get(v)));if(parent!==null&&lowD.get(v)>=d)arts.add(u);if(lowD.get(v)>d)bridges++;}else lowD.set(u,Math.min(lowD.get(u),dis.get(v)))}if(parent===null&&kids>1)arts.add(u)}for(let k of SC)if(!dis.has(k)){let i=t;dfs(k,null);comp.push(t-i)}
let len=new Map([[trans,1]]),pr=new Map();for(let k of [...SC].sort((a,b)=>hs.get(a)-hs.get(b))){let l=len.get(k);if(!l)continue;for(let z of ad.get(k))if(hs.get(z)>hs.get(k)&&l+1>(len.get(z)||0)){len.set(z,l+1);pr.set(z,k)}}let top=[...len].reduce((a,b)=>b[1]>a[1]?b:a,[trans,1]),path=[];let u=top[0];while(u!==undefined){path.push(hs.get(u));u=pr.get(u)}let maxH=Math.max(...hs.values()),reachedMax=[...len.keys()].some(k=>hs.get(k)===maxH);return {n,SC:SC.size,haloEdgeSum:ext,halos,degreeTriples:pairs,articulation:arts.size,bridges,components:comp.length,level,longest:path.reverse(),reachable:len.size,maxH,reachedMax}}
let keys=[0],out=[];for(let n=2;n<=9;n++){keys=grow(keys,n).keys;let x=compute(keys,n);out.push(x);if(n>=6)console.log(x)}console.log(out);
```
Exterior rank check:
```js
function perms(n,cb){let a=Array.from({length:n},(_,i)=>i);function f(i){if(i===n){cb(a);return}for(let j=i;j<n;j++){[a[i],a[j]]=[a[j],a[i]];f(i+1);[a[i],a[j]]=[a[j],a[i]]}}f(0)}
let out=[];for(let n=3;n<=8;n++){let alpha=Array.from({length:n},(_,i)=>i%2===0&&i+1<n?i+1:i%2===1?i-1:i);let P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);let ix=new Map(P.map(([i,j],k)=>[i*n+j,k]));let edge=(i,j)=>ix.get(Math.min(i,j)*n+Math.max(i,j)),orb=P.map(([i,j],k)=>Math.min(k,edge(alpha[i],alpha[j]))),fix=P.map(([i,j],k)=>edge(alpha[i],alpha[j])===k);let checks=0,min=Infinity;perms(n,p=>{let k=p.filter((x,i)=>x!==i).length,c=p.filter((x,i)=>x===alpha[i]).length;if(!k||c>2)return;let root=P.map((_,i)=>i),find=x=>{while(root[x]!==x)x=root[x];return x},L=0,R=0;for(let i=0;i<P.length;i++){let [a,b]=P[i],j=edge(p[a],p[b]);if(!fix[i]&&!fix[j]&&orb[i]!==orb[j]){L++;let x=find(orb[i]),y=find(orb[j]);if(x!==y){root[x]=y;R++}}}if(L+1e-9<k*(n-k/2-4)-1||4*R<L)throw Error("rank");checks++;min=Math.min(min,R/k)});out.push({n,checks,min})}console.log(out);
```

Three source bridges:
* [Anti-orbit and signed rank correspondence](https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670): actual exterior pair labels.
* [Ordinary transition orbit deficit](https://github.com/eliottcassidy2000/math/commit/c1c3e32debda39f7a8d02ef391c898d1a88c54ac): distinguishing raw flip and orbit multiplicity.
* [Full-tiling thickness](https://github.com/eliottcassidy2000/math/commit/c2ed46e1165710625b9c1c8caf9954b5fc5eb7b2): quotient pairs before counting the halo.

Connects to the exact clone distribution of [Littlewood](https://github.com/eliottcassidy2000/proven-conjectures/commit/355a7109a6952c2ce2df85a178498743bc213385), where stabilizers likewise change the unmarked observer count. Here exponential control of the stabilizer-weighted bad bank, rather than a raw labelled fraction, is essential. No general Hamilton extremal theorem or Chan-Pak result.
