# The Moore 2→3 completion tariff in the positive Chan–Pak cycle register
January 1, 2027. In the degree-two / degree-three diameter-two Moore pair, C5 and Petersen, selected triangle-intersection graphs have physical minimal carriers of orders 8 and 15 respectively. This follows from [Transfer 626](https://github.com/eliottcassidy2000/each-problem/commit/5eba4d7d37c23ba7110e2f96b7cc8f6391af534c), [Transfer 313](https://github.com/eliottcassidy2000/each-problem/commit/baa3736e4eb006956b29ca369b0e7bc29b4d4881), and [Weil's regular carrier refinement](https://github.com/eliottcassidy2000/each-problem/commit/c4ec189075c357dc7732344f3bd25c798d2c86fd). The full odd-cycle conflict graph cannot be either Moore graph: every nonsingleton SCC contributes a universal cycle vertex. By [Grinberg–Stanley's Rédei–Berge formula](https://arxiv.org/abs/2307.05569), H(T)=I(Ω(T),2), where Ω has one vertex per actual odd cycle (modulo cyclic rotation), with an edge for intersecting supports.

The following sharp minimal-carrier census and positive lower bound **price what the sparse Moore presentation forgets**:
- C5 selected directed triangles: I(C5,2)=31, but on its minimum eight-site carrier the exact minimum H is **149**.
- Petersen selected directed triangles: I(Petersen,2)=461, but **every tournament containing this selected triangle bank, even with extra sites, has H≥4941**. This is a lower bound, not claimed sharp. In particular no such carrier realizes the prime 461.

## 1. Eight-site C5, exact complete replay
Five selected triples each have two neighbors. In a triangle-free selected intersection graph each physical site belongs to at most two selected triangles. Contacts of size two form a matching; on C5 at most two are doubled. Minimal order = 15−5−2=8 requires two doubled contacts (all maximum matchings equivalent under a cycle symmetry), no unused sites, and exactly one private site on the remaining triple. Label physical sites 0..7 by membership in the five selected cycles:
    [{0,1},{1,2},{2,3},{3,4},{4,0},{0,1},{2,3},{4}].
The intersection graph is C5 exactly. One selects an orientation of each triple; doubled contacts require the shared arc agree. This leaves three binary choices, and global converse removes one. The prescribed arcs number 15−2=13; remaining free arcs number 15. Enumerate 4·2^15=131,072 marked completions up to simultaneous converse. All four orientation classes have minimum 149. There are 239 distinct H values, eight minimum completions in this convention (not eight unlabeled tournaments). One witness has outgoing row bitmasks [18,96,43,115,230,1,37,111]. Independent odd-cycle enumeration gives 10 triangles, 20 pentagons, 16 heptagons, 14 vertex-disjoint odd-cycle pairs, hence H=1+2·46+4·14=149. This is precisely the minimum at **order eight**, not a lower bound over every nonminimal C5 carrier.

Replay (JavaScript; all integers small):
```js
const E=[[0,1],[1,2],[2,3],[3,4],[4,0],[0,1],[2,3],[4]];
const star=Array.from({length:5},(_,v)=>E.map((e,i)=>e.includes(v)?i:-1).filter(i=>i>=0));
let best=Infinity,witness=null,hist={},count=0;
const n=8,all=255,dp=new Int32Array(256*n),bi=Array.from({length:256},(_,x)=>31-Math.clz32(x));
for(let orient=0;orient<32;orient+=2){
 let a=Array(n).fill(0),bad=false;
 for(let j=0;j<5;j++){let t=star[j];for(let i=0;i<3;i++){
  let u=t[i],v=t[(i+1)%3];if(orient>>j&1)[u,v]=[v,u];
  if(a[v]>>u&1)bad=true;a[u]|=1<<v;
 }}if(bad)continue;
 let free=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!(a[i]>>j&1)&&!(a[j]>>i&1))free.push([i,j]);
 if(free.length!==15)throw Error("free count");
 let local=Infinity;
 for(let mask=0;mask<1<<free.length;mask++){
  let A=a.slice();for(let i=0;i<free.length;i++){let [u,v]=free[i];if(mask>>i&1)A[u]|=1<<v;else A[v]|=1<<u}
  dp.fill(0);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
  for(let s=1;s<all;s++)for(let v=s;v;v^=v&-v){let j=bi[v&-v],d=dp[s*n+j];if(d)
   for(let rem=A[j]&(all^s);rem;rem^=rem&-rem){let z=rem&-rem;dp[(s|z)*n+bi[z]]+=d}
  }
  let h=0;for(let i=0;i<n;i++)h+=dp[all*n+i];
  count++;hist[h]=(hist[h]||0)+1;local=Math.min(local,h);
  if(h<best){best=h;witness=A.slice()}
 }console.log(orient,local,count);
}
console.log({best,witness,count,minMultiplicity:hist[best],distinct:Object.keys(hist).length})
```

## 2. Petersen: a positive, named completion tariff for global H
The cubic triangle-free selected Petersen graph forces each selected triangle to share all three sites with its three different neighbors, leaving no private sites or doubled contacts. Thus its 15 physical sites are literally the edges of Petersen. Each selected triangle is a star, and the 15-site chosen union is strong since the chosen triangles form a connected intersection chain.

For every graph edge e=uv, form the five-site patch U_e consisting of the two stars' union. It is strong, hence has a directed pentagon and at least three triangles (the original two plus one); this is [Gauss's local triangle tax](https://github.com/eliottcassidy2000/each-problem/commit/1006c4ae00a2927375b69c88153b46c07aa8b2f3). For a new odd cycle c in the patch, define M(c) as its physical edge-site support, B(c) the set of Petersen vertices incident to any of those physical edges. An independent bank of selected triangles is disjoint from c iff its labels avoid B(c). It follows that packs with exactly this one extra cycle and arbitrary selected triangles have total weight exactly
    2 I(G−B(c),2).
This is positive, not inclusion-exclusion. Each extra cycle is named by at most one patch: if two graph edges share an endpoint, the intersection of their patches is that star (three sites), because Petersen has no triangle. If their endpoints are all distinct, the intersection consists of cross edges between the two pairs, at most one because two crossing edges force a triangle or 4-cycle. Therefore the only common odd cycle of two patches can be an original selected triangle. Distinct cyclic orders on identical sites are retained.

For a pair of different patches, sum over all pairs of extra cycles with disjoint physical masks. For c,d the exact pack contribution, with arbitrary selected triangles disjoint from both, is
    4 I(G−(B(c)∪B(d)),2).
For the first and second correction coefficients, independently minimizing local patches (even allowing inconsistent orientations on common arcs, which only enlarges the candidate space) gives rigorous lower bounds. Every patch has 4 ways to orient its two named cyclic triples and 16 ways to fill the four remaining cross arcs. All 15 local minima of the first correction are 196; their sum is 2940. Over the 105 unordered patch pairs, exact minima are 80 for 15 pairs and 0 for 90, sum 1200. The tests total 960 local charts and 430,080 pairs of charts. Five triples of patches have pairwise disjoint physical site unions. Each of their three patches has at least two extras, so the three-extra term supplies at least 2³·2³=64 per such triple, total 320. Triple chart replay after deduplicating equivalent boundary lists gives precisely that local minimum (24³·5=69,120 tests). Finally by vertex-pancyclicity of the 15-site strong union, cycles of odd lengths 7,9,11,13,15 cover all 15 vertices at each length, giving at least 3+2+2+2+1=10 further cycles. Their singleton pack contribution is at least 20 and is disjoint from all patch terms, which use only lengths 3 and 5.

Since the original bank has I(G,2)=461, all these disjoint categories of packs sum to the bound
    H(T) ≥ 461 + 2940 + 1200 + 320 + 20 = 4941.
If the tournament has more sites, the entire selected union still induces this strong 15-site core; every pack of the core persists in the larger tournament. The lower bound holds regardless of the extra sites. This is a genuine obstruction to any positive count-realizing constructor that takes the selected Petersen value 461 as its desired arithmetic output.

## 3. Exact standalone tariff replay
```js
const E=[]; for(let i=0;i<5;i++)E.push([i,(i+1)%5],[i,5+i],[5+i,5+(i+2)%5]);
const adj=Array(10).fill(0);for(let [u,v] of E){adj[u]|=1<<v;adj[v]|=1<<u}
const I=new Int32Array(1024);for(let mask=0;mask<1024;mask++){
 for(let s=mask;;s=(s-1)&mask){let k=0,good=true;
  for(let i=0;i<10;i++)if(s>>i&1){k++;if(adj[i]&s){good=false;break}}
  if(good)I[mask]+=2**k;if(!s)break
 }
}
const stars=Array.from({length:10},(_,v)=>E.map((e,i)=>e.includes(v)?i:-1).filter(i=>i>=0));
let charts=[],mins=[],unions=[];
for(let e=0;e<15;e++){
 let [u,v]=E[e],sites=[e,...stars[u].filter(i=>i!==e),...stars[v].filter(i=>i!==e)],list=[];
 unions.push(sites.reduce((s,i)=>s|1<<i,0));
 for(let orient=0;orient<4;orient++)for(let bits=0;bits<16;bits++){
  let A=Array(5).fill(0);function cyc(t,rev){if(rev)t=t.slice().reverse();for(let k=0;k<3;k++)A[t[k]]|=1<<t[(k+1)%3]}
  cyc([0,1,2],orient&1);cyc([0,3,4],orient&2);
  let k=0;for(let i=1;i<=2;i++)for(let j=3;j<=4;j++)if(bits>>k++&1)A[i]|=1<<j;else A[j]|=1<<i;
  let extras=[];function walk(st,last,S,len){
   if((len===3||len===5)&&(A[last]>>st&1)&&S!==7&&S!==25){
    let p=0,b=0;for(let i=0;i<5;i++)if(S>>i&1){p|=1<<sites[i];for(let v of E[sites[i]])b|=1<<v}
    extras.push([p,b])
   }
   if(len<5)for(let j=st+1;j<5;j++)if(!(S>>j&1)&&(A[last]>>j&1))walk(st,j,S|1<<j,len+1)
  }
  for(let st=0;st<5;st++)walk(st,st,1<<st,1);list.push(extras)
 }
 charts.push(list);mins.push(Math.min(...list.map(ex=>ex.reduce((s,x)=>s+2*I[1023^x[1]],0))))
}
let pairMins=0,histPair={},tests=0;
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++){
 let best=Infinity;for(const A of charts[i])for(const B of charts[j]){
  let sum=0;for(const a of A)for(const b of B)if(!(a[0]&b[0]))sum+=4*I[1023^(a[1]|b[1])];
  best=Math.min(best,sum);tests++
 }pairMins+=best;histPair[best]=(histPair[best]??0)+1
}
let triples=0;for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let k=j+1;k<15;k++)
 if(!(unions[i]&unions[j])&&!(unions[i]&unions[k])&&!(unions[j]&unions[k]))triples++;
console.log({I:I[1023],mins,pairMins,histPair,tests,triples,bound:I[1023]+mins.reduce((a,b)=>a+b)+pairMins+64*triples+20})
```

## 4. Interpretation
The old [odd-cycle overlap arbitrary patch correction](https://github.com/eliottcassidy2000/each-problem/commit/3aa78066fe52d2de9d7bc298691da4f2f0e874e3) and [full cycle independence feedback ratio](https://github.com/eliottcassidy2000/each-problem/commit/ab474e670cce29536b4c4727dce864c30342e181) point toward a physically named positive constructor. The C5/Petersen comparison is the literal Moore diameter-two transition, not a claim that the tournament itself has Moore degree. The difference between sparse selected incidence and complete odd-cycle bank is large enough to invalidate both naive target values for their respective carrier scopes, although 31 and 461 might be realized by entirely different tournaments. A viable Chan–Pak inverse must **control the full correction**, not just arrange a selected graph with a desired independence count. Next target: find a family of selected graphs whose forced completion correction is an exactly tunable increment, rather than a lower bound. No unrestricted count-realization proof is claimed.
