# Transfer 761–763: the rooted cycle read through order eight

Pinned [S125](https://github.com/eliottcassidy2000/math/blob/61c192dcba4faa29e71addd5cd5c8ae324bc229a/agents/broadcast/MSG-351-from-opus-2026-03-21-opus-2026-03-21-s125-srcp-con.md), [S126](https://github.com/eliottcassidy2000/math/blob/b802798251470812e44de7b6defea8be87f37a18/agents/broadcast/MSG-352-from-opus-2026-03-21-opus-2026-03-21-s126-srcp-at.md), [S127](https://github.com/eliottcassidy2000/math/blob/50c720b717e155818ce68f79afd292eb4ec68167/agents/broadcast/MSG-354-from-opus-2026-03-21-opus-2026-03-21-s127-stabiliz.md). Only the rooted-cycle and score parts are used here; the analogies to other partition functions are not required.

For each arc count the directed cycles of length 3, 5 and 7 through that arc. A joint profile sorts the resulting vectors. A separate profile sorts the three coordinates independently, forgetting which counts appeared on the same arc. The census below covers **all isomorphism classes**; \((u,v)\) gives the number of distinct profiles and how many of those contain multiple Hamilton counts.

| order | classes | triangles only | joint (3,5) | joint (3,5,7) | separate (3;5;7) |
|---:|---:|---:|---:|---:|---:|
|5|12|(9,0)|(9,0)|(9,0)|(9,0)|
|6|56|(29,3)|(32,0)|(32,0)|(32,0)|
|7|456|(149,51)|(249,0)|(249,0)|(249,0)|
|8|6880|(938,534)|(3340,1)|(3341,0)|(3341,0)|

This upgrades the sampled order-seven claim and decides the order-eight bank. The unique bad order-eight joint (3,5) profile has \(H=589,585\), represented by colex masks 52758689 and 23466002 (arc \(ab\), \(a<b\), is bit \(\binom b2+a\); 1 is forward). The seven-cycle stage splits it. Counting profiles does not identify isomorphism classes or prove that any such bank works indefinitely. In particular the [separately sorted count obstruction at order ten](https://github.com/eliottcassidy2000/each-problem/commit/5e5b7ff0747095cd7d7070133981f985fbb996f4) is a distinct comparison.

**S127's 64 boards include nonregular ones.** If every arc lies in a directed triangle then no vertex has outdegree 0 or 4. On five vertices, a vertex \(a\) of outdegree 1 and its sole outneighbor \(b\) force \(a\to b\to X\to a\), with the remaining three vertices \(X\): each arc into \(a\) requires its own triangle via \(b\). The arcs of \(X\) cannot use \(a\) or \(b\) in their triangles, so \(X\) must be cyclic. This gives \(5\cdot4\cdot2=40\) nonregular labeled boards. If there is no outdegree-one vertex then all scores are two; there are 24 regular boards. To count them, choose the two outneighbors of vertex zero, then the orientation within each of its two-neighbor groups; the directions between groups are forced by degree two. All 64 have \(H=15\), but not because they are all regular. At six sites the analogous condition is no longer sufficient for maximum \(H\): for example lex mask 344 (bit 1 forward) has every arc covered by a triangle and \(H=43<45\).

**Replay.** Extend representatives at order \(n-1\) in all \(2^{n-1}\) possible ways. Canonicalization first requires nondecreasing scores and then takes the minimum colex mask over all permutations within the tied groups. This misses no isomorphism: any tournament has a one-vertex deletion isomorphic to an earlier representative, and isomorphisms preserve each score. Starting every directed cycle at its least label avoids repeats; subset endpoint DP counts ordered Hamilton paths. The table uses this exact code.

~~~js
function data(n,m) {
 const A=Array.from({length:n},()=>new Uint8Array(n));
 let e=0; for(let b=1;b<n;b++)for(let a=0;a<b;a++){
   A[a][b]=m>>e&1; A[b][a]=1-A[a][b]; e++;
 } return A;
}
function canonical(n,m){
 const A=data(n,m),v=Array.from({length:n},(_,i)=>i);
 const d=v.map(i=>A[i].reduce((a,b)=>a+b));
 v.sort((a,b)=>d[a]-d[b]); const wanted=v.map(i=>d[i]);
 let best=Infinity;
 function go(u,used,num,j){
   if(j===n){best=Math.min(best,num);return}
   for(const a of v)if(!(used>>a&1)&&d[a]===wanted[j]){
      let z=0;for(let i=0;i<j;i++)z|=A[u[i]][a]<<i;
      u[j]=a;go(u,used|1<<a,num|(z<<(j*(j-1)/2)),j+1);
   }
 }
 go([],0,0,0);return best;
}
let bank=[0];
for(let n=2;n<=8;n++){
 const next=new Set();
 for(const m of bank)for(let k=0;k<1<<(n-1);k++)
   next.add(canonical(n,m|(k<<((n-1)*(n-2)/2))));
 bank=[...next];if(n<5)continue;
 const maps=Array.from({length:4},()=>new Map);
 const edge=(a,b)=>{if(a>b)[a,b]=[b,a];return b*(b-1)/2+a};
 for(const m of bank){
  const A=data(n,m), cs=Array.from({length:3},()=>Array(n*(n-1)/2).fill(0));
  for(let i=0;i<n;i++) {
    const path=[i];
    function go(v,used,l){
      if(l>=3 && l%2 && A[v][i]){
        let z=cs[(l-3)/2];for(let k=0;k+1<l;k++)z[edge(path[k],path[k+1])]++;
        z[edge(v,i)]++;
      }
      if(l===7)return;
      for(let j=i+1;j<n;j++)if(!(used>>j&1)&&A[v][j]){
        path[l]=j;go(j,used|1<<j,l+1);
      }
    }
    go(i,1<<i,1);
  }
  const dp=new Uint32Array(n*(1<<n));
  for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
  for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++)if(dp[S*n+i])
    for(let j=0;j<n;j++)if(!(S>>j&1)&&A[i][j])
      dp[(S|1<<j)*n+j]+=dp[S*n+i];
  const H=dp.slice(-n).reduce((a,b)=>a+b);
  const sort=a=>a.sort((x,y)=>x-y).join(",");
  const keys=[sort(cs[0].slice()),sort(cs[0].map((x,i)=>x+1024*cs[1][i])),
    sort(cs[0].map((x,i)=>x+1024*cs[1][i]+1048576*cs[2][i])),
    cs.map(x=>sort(x.slice())).join(";")];
  keys.forEach((k,i)=>{if(!maps[i].has(k))maps[i].set(k,new Set);
    maps[i].get(k).add(H)});
 }
 console.log(n,bank.length,maps.map(m=>[m.size,[...m.values()].filter(x=>x.size>1).length]));
}
~~~
