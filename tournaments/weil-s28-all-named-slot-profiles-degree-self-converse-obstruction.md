# Transfer 703 (index5350, S28): self-converse slot-profile observers, from eight-card census to an all-order obstruction

Source: [THM-5153 S28](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861), which counts Q-equivalence classes but does not determine self-converseness. Here Q is the full labeled-slot polynomial / specialization of the [Redei-Berge symmetric function](https://arxiv.org/abs/2307.05569) (Grinberg-Stanley). It counts ordered directed paths in distinct occupied slots, permitting empty slots. Equivalently it is the sum over vertex-disjoint odd-cycle packings with factor 2 per nontrivial cycle and t per cycle or unused vertex.

## 1. Even all named induced Q profiles fail to determine self-converseness

If M is a module, reverse every internal arc of M. On every induced subset and every occupied slot, reverse each maximal contiguous run of vertices in M. Uniform external contact ensures the new directed path is valid. Its maximal runs have exactly the same positions. This is an involutive bijection of all slot assignments. It proves the literal labeled identity Q(T[S])=Q(T'[S]) for EVERY subset S when T' differs by a module reversal. Likewise consecutive ordinal components can be reordered: every induced Q is the product of its same component profiles. Neither statement assumes all marked path-extension counters are invariant.

Base example A=TT2 => C3 and B=TT1 => C3 => TT1. Under the common labels on the triangle and two singletons they have the same Q for every subset; only B is self-converse (the ordered SCC sizes 1,3,1 mirror; 1,1,3 do not). Thus the all-subset register, not just the first deletion deck, already loses self-converseness at order five. At order six use the unique strong self-converse 4-tournament in place of C3, with two singletons. For any T, wrapping it in C3[T,1,1] retains equality of named subset profiles: for a span containing both new vertices the formula is
    Q_wrap(t)=t² Q_T(t)+t[Q_T(t+1)-Q_T(t-1)].
Indeed a directed cycle meeting the two new vertices must contain both and an odd number of vertices of T. Its contribution is twice t times the sum of H(T[S])Q(T\S) over odd S, and the labeled slot identity Q_T(t+1)=sum_S H(T[S])Q(T\S)(t) with Q_T(-t)=(-1)^|T|Q_T(t) gives the formula. If exactly one new vertex is present it is an ordinal singleton; if neither is present the profile is inherited. The wrapper is strong, and for |T|>1 is self-converse iff T is, by the unique three maximal modules and reversal of their cyclic quotient. Iteration gives strongly connected, all-named-Q-equal mixed self-converse pairs for every order >=7.

## 2. Even all NAMED degrees together with all named subset profiles fail at every n>=23

Use a regular non-self-converse tournament A of order 11. An explicit A is the carousel (i beats i+1,...,i+5 mod 11) with the two directed triangles (1,4,7) and (0,3,7) reversed in that order, using zero-based labels. Rows of its forward adjacency as bitmasks:
    182,236,248,369,866,1984,1921,1816,1543,1039,31.
All row sums are five. There is a directly verifiable non-converse certificate: vertex 7's out-neighbor tournament has degree multiset (2,2,2,2,2), while no vertex's in-neighbor tournament has that multiset. Thus no arc-reversing permutation can take A to itself. For example the sorted score words of its in-neighbor tournaments in vertex order are
    12223,12223,01234,12223,12223,12223,02233,11233,12223,02233,01234
(with score complement checked below). The only needed facts are no all-two word and the displayed out-neighbor witness. A regular nontrivial tournament is strong (a proper source SCC would have positive net score, contradiction).

For each k>=1 put
    T=C3[A,A^op,TT_k],   T'=C3[A,A,TT_k]
with the same literal block labels. Both are strong. They have identical all-subset Q profiles by reversal of the second block. They have identical named degrees because that block is regular, so reversal fixes its internal degrees and all exterior arcs. T is self-converse: swap the first two blocks by the identity-on-internal-label anti-isomorphism and reverse TT_k. T' is not: its canonical top modules are the three blocks, the unique transitive block must be fixed as a set by any anti-isomorphism, and the cyclic quotient then forces the other two blocks to exchange. That would give an anti-isomorphism A to A. Contradiction. Even when k=11, the transitive block is distinguished internally. This realizes actual strong indistinguishable mixed pairs at EVERY n>=23, with every named vertex degree and every named induced Q/H known. No switched-path, pair-local response, or full isomorphism observer is claimed invariant.

## 3. Finite deletion deck census through 8

Define D(T) as parent Q and multiset of Q(T-v); D_f(T) further pairs each card with min(outdegree(v),n-1-outdegree(v)). The fold makes it invariant under converse without choosing a global orientation. The exact census below works on converse-merged classes, not on all labeled boards. Known Q counts and mixed Q counts reproduce S28.

| n | merged | distinct Q | Q mixed | distinct D | D mixed | distinct D_f | D_f mixed |
|---:|---:|---:|---:|---:|---:|---:|---:|
|3|2|2|0|2|0|2|0|
|4|3|3|0|3|0|3|0|
|5|10|8|1|9|1|10|0|
|6|34|24|2|32|1|34|0|
|7|272|156|28|247|9|272|0|
|8|3528|1728|69|3328|12|3523|0|

There are exactly five collisions of D_f at order8, each two non-self-converse merged classes; score-ordered canonical codes (encoding described in replay) are
    (22528,721024), (22529,530433), (20480,16416), (22592,721088), (592657,85137).
Two of these pairs (2nd,4th) are strong. All five agree also on the unmarked two-deletion Q deck. If the FULL degree is paired with each one-deletion polynomial and only a global simultaneous degree reversal is forgotten, the first four pairs distinguish; the fifth persists. None is a mixed SC pair. Thus the folded one-deletion read REALLY determines SC through eight, but the general all-named-degree obstruction above rules out extrapolation to every order. No assertion for 9..22.

## Replays (standalone JavaScript)

A's regularity and shore certificate:
```javascript
let rows=[182,236,248,369,866,1984,1921,1816,1543,1039,31],B=rows.map(r=>Array.from({length:11},(_,i)=>r>>i&1));
let typ=S=>S.map(i=>S.reduce((a,j)=>a+B[i][j],0)).sort((a,b)=>a-b).join("");
console.log(B.map(r=>r.reduce((a,b)=>a+b,0)));
console.log(B.map((r,i)=>[typ(Array.from({length:11},(_,j)=>j).filter(j=>r[j])),typ(Array.from({length:11},(_,j)=>j).filter(j=>B[j][i]))]));
```
For orders 3..7 enumerate every labeled board by adjacent relabeling orbit BFS; pack support coefficients by odd-cycle subset DP, and take one representative per converse pair. For order8 extend every one of the 456 order7 classes by all 128 apex incident patterns, score-order the vertices, canonicalize by exhaustive permutations within tied score groups, then deduplicate. This is complete by deletion of the apex and isomorphism. No order8 all-labeled orbit array is used.

```javascript
console.log((function(){
function allrep(n){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let idx=Array.from({length:n},()=>Array(n));pairs.forEach(([i,j],k)=>idx[i][j]=idx[j][i]=k);let maps=Array.from({length:n-1},(_,a)=>{let p=Array.from({length:n},(_,i)=>i);[p[a],p[a+1]]=[p[a+1],p[a]];let map=pairs.map(([i,j])=>idx[p[i]][p[j]]),flip=pairs.reduce((s,[i,j],k)=>s|((p[i]>p[j]?1:0)<<k),0);return [map,flip]});let N=1<<pairs.length,seen=new Int32Array(N);seen.fill(-1);let reps=[];function perm(x,R){let y=R[1],a=R[0];for(let i=0;i<a.length;i++)y^=((x>>a[i])&1)<<i;return y}for(let x=0;x<N;x++){if(seen[x]>=0)continue;let q=[x];seen[x]=x;for(let k=0;k<q.length;k++)for(let R of maps){let y=perm(q[k],R);if(seen[y]<0){seen[y]=x;q.push(y)}}reps.push([x,q.length,seen[(N-1)^x]===x])}return [reps,pairs,seen]}
function board(n,m,pairs){let B=Array.from({length:n},()=>Array(n).fill(0));pairs.forEach(([i,j],k)=>{B[i][j]=m>>k&1;B[j][i]=1-B[i][j]});return B}
function profile(B){let n=B.length,N=1<<n,cy=Array(N).fill(0);for(let root=0;root<n;root++){let dp=Array.from({length:N},()=>Array(n).fill(0));dp[1<<root][root]=1;for(let s=1<<root;s<N;s++){if((s&((1<<root)-1))!==0||!(s>>root&1))continue;for(let i=root;i<n;i++){if(!dp[s][i])continue;if(i!==root&&B[i][root])cy[s]+=dp[s][i];for(let j=root+1;j<n;j++)if(!(s>>j&1)&&B[i][j])dp[s|1<<j][j]+=dp[s][i]}}}
let Q=Array(N);Q[0]=[1];for(let s=1;s<N;s++){let a=s&-s,rest=s^a,poly=Array(n+1).fill(0);function add(s,c){for(let d=0;d<Math.min(n,Q[s].length);d++)poly[d+1]+=c*Q[s][d]}add(rest,1);for(let t=rest;t;t=(t-1)&rest){let z=t|a;if(cy[z]&&((z.toString(2).match(/1/g)||[]).length%2===1))add(s^z,2*cy[z])}Q[s]=poly}return Q}
let out=[];for(let n=3;n<=7;n++){let [reps,pairs,seen]=allrep(n);let merged=reps.filter(([x])=>x<=seen[((1<<pairs.length)-1)^x]),groups=new Map(),groupsD=new Map(),groupsDS=new Map();let profiles=[];for(let [x,size,sc] of merged){let B=board(n,x,pairs),Q=profile(B),q=Q[(1<<n)-1].join(","),deck=Array.from({length:n},(_,i)=>Q[((1<<n)-1)^(1<<i)].join(",")).sort().join("|"),d2=Array.from({length:n},(_,i)=>{let d=B[i].reduce((a,b)=>a+b,0);return Q[((1<<n)-1)^(1<<i)].join(",")+":"+Math.min(d,n-1-d)}).sort().join("|");let item={x,sc,q,deck,d2};for(let [g,k] of [[groups,q],[groupsD,q+"|"+deck],[groupsDS,q+"|"+d2]]){if(!g.has(k))g.set(k,[]);g.get(k).push(item)}}
let mixed=g=>[...g.values()].filter(a=>a.some(x=>x.sc)&&a.some(x=>!x.sc));out.push({n,classes:reps.length,merged:merged.length,Q:groups.size,Qmixed:mixed(groups).length,deck:groupsD.size,deckmix:mixed(groupsD).length,mark:groupsDS.size,markmix:mixed(groupsDS).length,wit:mixed(groupsD)[0]??null,wit2:mixed(groupsDS)[0]??null})}
return out;
})())
```

Order8 continuation reuses the allrep, board, profile helpers above (put them in the same scope), omitting the first outer census loop:
```javascript
function pairsFor(n){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a}
function canonDegree(B){let n=B.length,groups=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)groups[B[i].reduce((a,b)=>a+b,0)].push(i);let order=[],best=Infinity;function dfs(d,mask,x){if(d===n){best=Math.min(best,x);return}let j=0,s=0;while(s+groups[j].length<=d)s+=groups[j++].length;for(let v of groups[j])if(!(mask>>v&1)){let q=x;for(let i=0;i<d;i++)if(B[order[i]][v])q+=2**(i*(2*n-i-1)/2+d-i-1);order[d]=v;dfs(d+1,mask|1<<v,q)}}dfs(0,0,0);return best}
const n=8,[reps,ps]=allrep(7),p8=pairsFor(n);let labels=new Set;for(let [code] of reps){let B=board(7,code,ps);for(let z=0;z<128;z++){let T=B.map((r,i)=>[...r,z>>i&1]);T.push([...Array.from({length:7},(_,i)=>1-(z>>i&1)),0]);labels.add(canonDegree(T))}}
let groups=new Map(),groupsD=new Map(),groupsDS=new Map(),groupScore=new Map(),merged=0;for(let x of labels){let B=board(n,x,p8),rev=canonDegree(B.map((r,i)=>r.map((v,j)=>i===j?0:1-v)));if(x>rev)continue;merged++;let sc=x===rev,Q=profile(B),q=Q[(1<<n)-1].join(","),deck=Array.from({length:n},(_,i)=>Q[((1<<n)-1)^(1<<i)].join(",")).sort().join("|"),d2=Array.from({length:n},(_,i)=>{let d=B[i].reduce((a,b)=>a+b,0);return Q[((1<<n)-1)^(1<<i)].join(",")+":"+Math.min(d,n-1-d)}).sort().join("|");let item={x,sc,q,deck,d2};for(let [g,k] of [[groups,q],[groupsD,q+"|"+deck],[groupsDS,q+"|"+d2]]){if(!g.has(k))g.set(k,[]);g.get(k).push(item)}}
let mixed=g=>[...g.values()].filter(a=>a.some(x=>x.sc)&&a.some(x=>!x.sc));return {n,classes:labels.size,merged,Q:groups.size,Qmixed:mixed(groups).length,deck:groupsD.size,deckmix:mixed(groupsD).length,mark:groupsDS.size,markmix:mixed(groupsDS).length,wit:mixed(groupsDS)[0]??null,collisions:[...groupsDS.values()].filter(a=>a.length>1).map(a=>a.map(({x,sc})=>({x,sc}))).slice(0,20)};
```

Three archive lenses: [proper module reversal visibility by switched paths](https://github.com/eliottcassidy2000/math/commit/9d5b411bb1da128d248396cb47991fe3dea0b31d) emphasizes that switched cuts are stronger than our invariant slot profiles; [twisted triangle core extraction](https://github.com/eliottcassidy2000/math/commit/b7f771712f886f92f901d948265d8f76faf92036) retains converse actions on a fixed module tree; [far Moore shore signatures](https://github.com/eliottcassidy2000/math/commit/979427c8ec68e41a2f9f4a25b62c65658b39400f) separates actual shore labels from an unmarked observer. This complements the peer's [weighted reversal-closed arrangement](https://github.com/eliottcassidy2000/each-problem/commit/6d538e8a60081e967367704ecfb62c10bac38ad2) by an explicit bijection for reversing actual internal runs. Chan-Pak remains open.
