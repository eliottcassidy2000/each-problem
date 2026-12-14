# Reserve same-side supports before taking the mixed cut

**New degree-nine marked-center case.** In a graph of order at least 40, take a degree-nine center with exactly two free neighbors and with nonisolated link a three-vertex path and two disjoint edges. If the two free neighbors' combined exterior shadow has size at most six, and at least one of the seven nonisolated link sites has three or more contacts into that shadow, there is a safe ten-set. No restriction is imposed on the other touched vertices. As usual free means lying in no triangle; safe means avoiding every ambient maximal clique of size at least two.

[Gauss's typed mixed cut](https://github.com/eliottcassidy2000/math/blob/75be5fbe985f94aacfe78fd255b546e0f0f90d7d/research/erdos151_typed_shadow_mixed_support_cut_20261214.md) charges a parent-by-parent capacity. Its relaxation computes the mixed cut before fixing which same-side pairs have already spent slots. For the new case this relaxed test leaves eight simple-parent masks. All eight disappear if the mixed cut is taken **after reserving actual same-side supports**.

## Exact contact relaxation

Keep both isolated link sites, and count any 24 exterior vertices avoiding them. Number the path 0–1–2 and the other edges 3–4 and 5–6. Start with exterior capacities (7,6,7,7,7,7,7), and subtract three at the site known to have those shadow contacts. Automorphism reduces its location to three possibilities: a path end (0), the path middle (1), or a matching endpoint (3). The deficit is subtracted even if some outsiders avoiding the isolates are ignored. Any safe exchange among the active link sites and the 24 outsiders is safe in the full graph: the newcomers miss the retained isolates, and the old sites form an open neighborhood in the original graph.

For each choice P of simple parents, subtract one slot at each such parent. Under failure the simple/simple support graph avoids link edges, triangles, and K_(2,3); all its supports have multiplicity one. Enumerate that graph using the actual parent capacities. Enumerate the nonsimple/nonsimple support pairs next. Each can have one representative or two, but the doubled pairs are disjoint and cannot be link edges, by the [repeat-matching argument](https://github.com/eliottcassidy2000/each-problem/blob/940a9148bc983ab49db263f3c8a3618557cfb822/erdos-151/marked-shadow-distinct-pairs-and-repeat-matching.md). Remaining mixed pairs are distinct nonlink pairs and their maximum count is exactly the min-cut with the *remaining* capacities after these reservations. This is still a relaxation of the host, since it does not try to realize the other outsiders or their free-edge labels. Every actual host without a safe set must pass it.

For a mask of size w, at least 3u−2w−ΣL_i of the u outsiders have exactly two S-contacts. Test whether that many supports can even be assigned. The replay checks that the first typed cut leaves respectively eight, four, and five masks; the reserved cut leaves none in all three cases. The duplicate-pair upper pruning is safe because repeated pairs form a matching; the remaining mixed capacity can only decrease as same-side slots are used.

## Replay

```js

function typed(n,u,E,L,cut=true){
 const pc=x=>x.toString(2).replaceAll('0','').length,C=x=>x*(x-1)/2,U=[0,0,1,2,4,5,7,9,12,14];
 const A=Array(n).fill(0);for(const [a,b] of E){A[a]|=1<<b;A[b]|=1<<a;}
 const total=L.reduce((s,x)=>s+x,0);let rows=[];
 for(let mask=0;mask<1<<n;mask++){
  const w=pc(mask),x=n-w;if(w>u||total<2*u-w)continue;
  const P=[],N=[];for(let i=0;i<n;i++)((mask>>i)&1?P:N).push(i);
  if(P.some(i=>L[i]===0))continue;
  const S=P.reduce((s,i)=>s+L[i]-1,0),X=N.reduce((s,i)=>s+L[i],0);
  const p=E.filter(([a,b])=>(mask>>a&1)&&(mask>>b&1)).length,b=E.filter(([a,b])=>(mask>>a&1)!==(mask>>b&1)).length,g=E.length-p-b;
  let V=w*x-b;
  if(cut){
   // Bipartite max-flow via all cuts. Given source-side simple subset B,
   // each nonsimple site is placed on its cheaper side.
   for(let a=mask;;a=(a-1)&mask){
     let cap=P.reduce((s,i)=>s+((a>>i&1)?0:L[i]-1),0);
     for(const j of N) cap+=Math.min(L[j],pc(a&~A[j]));
     V=Math.min(V,cap);if(!a)break;
   }
  }
  let Emax=-1;
  for(let h=0;h<=Math.min(U[w],C(w)-p,Math.floor(S/2));h++){
   let q=Math.min(V,S-2*h,X);
   let int=Math.min(C(x)+Math.min(x>>1,C(x)-g),Math.floor((X-q)/2));
   Emax=Math.max(Emax,h+q+int);
  }
  const demand=3*u-2*w-total;
  if(Emax>=demand)rows.push({mask,w,Emax,demand});
 }
 return rows;
}

function exact(n,u,E,L){
 const U=[0,0,1,2,4,5,7,9,12,14],C=(p)=>p*(p-1)/2;
 const ell=Array.from({length:n},()=>Array(n).fill(0));
 for(const [a,b] of E)ell[a][b]=ell[b][a]=1;
 const out=[],total=L.reduce((s,v)=>s+v,0),pick=(m,i)=>(m>>i)&1;
 for(const {mask,w,demand} of typed(n,u,E,L)){
  const P=[],N=[];for(let i=0;i<n;i++)(pick(mask,i)?P:N).push(i);
  const cap=L.map((v,i)=>v-pick(mask,i)),repeat=new Uint8Array(n),H=Array(n).fill(0);
  const S=P.flatMap((i,a)=>P.slice(a+1).filter(j=>!ell[i][j]).map(j=>[i,j]));
  const T=N.flatMap((i,a)=>N.slice(a+1).map(j=>[i,j]));
  const codeg=Array.from({length:n},()=>new Uint8Array(n));
  const bcap=()=>{let best=Infinity;for(let a=mask;;a=(a-1)&mask){
   let z=0;for(const i of P)if(!pick(a,i))z+=cap[i];
   for(const j of N)z+=Math.min(cap[j],P.filter(i=>pick(a,i)&&!ell[i][j]).length);
   best=Math.min(best,z);if(!a)return best;
  }};

  function tail(k,m){
    if(m+bcap()>=demand)return true;
    if(k===T.length)return false;
    if(m+T.length-k+Math.floor(N.filter(i=>!repeat[i]).length/2)+bcap()<demand)return false;
    const [a,b]=T[k];
    for(let take=Math.min(2,cap[a],cap[b]);take>=0;take--){
      if(take===2&&(ell[a][b]||repeat[a]||repeat[b]))continue;
      cap[a]-=take;cap[b]-=take;if(take===2)repeat[a]=repeat[b]=1;
      const ok=tail(k+1,m+take);
      cap[a]+=take;cap[b]+=take;if(take===2)repeat[a]=repeat[b]=0;
      if(ok)return true;
    }return false;
  }
  function simple(k,m){
   if(k===S.length||m===U[w])return tail(0,m);
   const [a,b]=S[k];if(cap[a]&&cap[b]&&!(H[a]&H[b])){
    const X=P.filter(i=>pick(H[a],i)),Y=P.filter(i=>pick(H[b],i));
    if(!X.some(i=>codeg[i][b]>=2)&&!Y.some(i=>codeg[i][a]>=2)){
      for(const i of X){codeg[i][b]++;codeg[b][i]++;}for(const i of Y){codeg[i][a]++;codeg[a][i]++;}
      H[a]^=1<<b;H[b]^=1<<a;cap[a]--;cap[b]--;
      const ok=simple(k+1,m+1);
      H[a]^=1<<b;H[b]^=1<<a;cap[a]++;cap[b]++;
      for(const i of X){codeg[i][b]--;codeg[b][i]--;}for(const i of Y){codeg[i][a]--;codeg[a][i]--;}
      if(ok)return true;
    }
   }return simple(k+1,m);
  }
  if(simple(0,0))out.push(mask);
 }return out;
}
const E=[[0,1],[1,2],[3,4],[5,6]];
for(const [site,want] of [[0,8],[1,4],[3,5]]){
 const L=[7,6,7,7,7,7,7];L[site]-=3;
 const coarse=typed(7,24,E,L).length;
 if(coarse!==want||exact(7,24,E,L).length)throw Error("reserved mixed cut");
 console.log([site,coarse]);
}
```

The result does not give a new seven-shadow case or solve the unrestricted marked-center problem.
