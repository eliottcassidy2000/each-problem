# S228 transfer: the actual Hamilton-gradient poset has vanishing width fraction

Primary historical source [S228 effective tournament / BBK descent](https://github.com/eliottcassidy2000/math/commit/ec5e8a40b0d2f65aef9543de7ad7050b71dd03cc), both duplicate archived messages read. Blue means same self-converse status at joined vertices; black means different. Consequently every triangle does have an even number of black edges. But this type relation is not transitivity of adjacency: blue AB,BC forces same type at A,C, not an edge AC. A blue connected component need not be a clique or total order. Orient strict Hamilton increases and discard ties. Reachability is genuinely a poset, but the maximum equal-H level is merely a lower bound for its width. We remove both conflations.

## 1. True finite width, by transitive closure and Dilworth

Generate every ordinary isomorphism class by exact minimum-score rooted augmentation, identify converse, compute Hamilton paths by subset DP, and direct just strict blue edges. Compute reachability by descending H topological order, then maximum bipartite matching in the reachability DAG (not merely original edge set). By Dilworth width = vertices - matching size, and height is longest path length. Exact results:
```json
[{"n":2,"N":1,"strictBlue":0,"comparabilities":0,"width":1,"maxLevel":1,"height":1},{"n":3,"N":2,"strictBlue":1,"comparabilities":1,"width":1,"maxLevel":1,"height":2},{"n":4,"N":3,"strictBlue":1,"comparabilities":1,"width":2,"maxLevel":1,"height":2},{"n":5,"N":10,"strictBlue":12,"comparabilities":21,"width":4,"maxLevel":2,"height":5},{"n":6,"N":34,"strictBlue":96,"comparabilities":228,"width":8,"maxLevel":3,"height":11},{"n":7,"N":272,"strictBlue":1519,"comparabilities":13676,"width":41,"maxLevel":8,"height":34},{"n":8,"N":3528,"strictBlue":43148,"comparabilities":4297002,"width":177,"maxLevel":25,"height":118}]
```
The actual n8 width is 177 versus the archived level width 25. The difference already appears at n4 (2 versus 1); blue is not a total order. At n8 even the all-blue directed paths are far from total (4,297,002 comparable pairs out of binom(3528,2)). The calculation uses the [S217/S221 canonical code](https://github.com/eliottcassidy2000/each-problem/commit/3f3cbadc3b00ef0b797945a24dd6e28b6717dab3).

## 2. Asymptotic width theorem

Let V_n be merged class count, w_n the width of the strict-H blue reachability poset. For large n, with mu=n!/2^(n-1),

    c V_n sqrt(n)/mu <= w_n <= C V_n n^(-1/3).

In particular w_n/V_n tends to zero, while log2 w_n = binom(n,2)+O(n log n). This is an unconditional shrinking fraction, despite exponentially many incomparable classes. It is not an assertion that the upper or lower scale is sharp.

### Walsh control of the sign of a physical flip

Use independent fair signs X on the M=binom(n,2) unordered arcs. The [proved even-block Walsh formula and global tail bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) yield H/mu-1=P+R, where P is degree 2,
P=1-||BX||^2/[n(n-1)], B the signed incidence matrix, and the energy at degree 2j is at most (4/n)^j/j!. In particular sum_{d>=4} d E_d=O(n^-2). For a named arc e, the normalized residual difference Delta_e R changes exactly Fourier terms containing e, with squared mean 4 sum_{S contains e} c_S^2. Relabeling symmetry makes this the same across all M arcs, hence E[(Delta_e R)^2]=4/M sum_{d>=4} d E_d=O(n^-4).

Choose a fixed matching of k=floor(n/2) disjoint physical arcs; fix all signs outside this matching. On this k-cube the degree-2 score polynomial is affine linear because no wedge contains two disjoint arcs. Its direction along uv is determined by its exterior signed score difference:
P(X_e=+1)-P(X_e=-1)=-4(s_u^0-s_v^0)/[n(n-1)].
Under random exterior bits s_u^0-s_v^0 is the sum of 2(n-2) independent fair signs. Its maximal integer atom is O(n^-1/2) by the central binomial bound. At threshold tau=n^(-11/6), the probability that |Delta_e P|<=tau is O((n^2 tau+1)/sqrt(n))=O(n^-1/3). Markov on residual squared difference gives P(|Delta_e R|>=tau)=O(n^-4/tau^2)=O(n^-1/3). Thus orient this entire cube coordinate by its preferred score direction (arbitrarily if zero). Each random edge fails to strictly increase H along that preferred direction with probability O(n^-1/3), without requiring independence between edges.

The lifted edge also needs to be blue. The [S226 planted rarity bound at p=0](https://github.com/eliottcassidy2000/each-problem/commit/c0e3887e17e6f4c82704da1406ac354c6ca8de00) gives exponentially small probability of SC for either endpoint, and strict H difference rules out immediate quotient identification. Hence the bad edge probability beta=O(n^-1/3). Keep all physically named matching edges, not independent random scalar H values.

### Chain partition with a repair tariff

In any Boolean k-cube with the chosen directions, split the standard coordinatewise order into symmetric chains. Existence follows by induction: from a symmetric chain a0<...<al use the two-copy chain (a0,0)<...<(al,0)<(al,1) and, if l>0, the second chain (a0,1)<...<(a(l-1),1). The number of chains is binom(k,floor(k/2)). Randomly permute coordinates in a fixed such decomposition. All j-to-j+1 edges have equal probability of being used. At most min(binom(k,j),binom(k,j+1)) edges at that rank are used, among binom(k,j)(k-j) possibilities, so the probability is <=1/max(k-j,j+1)<=2/(k+1).

Now CUT each used bad edge. Every surviving chain maps to a strictly increasing blue path in the actual merged metagraph, so the inverse image of any antichain occupies at most one member of it. This remains true if quotient classes repeat between different chains. For a fixed exterior cube with B_bad bad edges the expected number of pieces is <=binom(k,floor(k/2))+2 B_bad/(k+1). Some decomposition meets the bound. Average over exterior choices; the expected bad-edge count is <=beta k2^(k-1) by the per-edge estimate (each unoriented edge equally represented by its two ends). Therefore the labeled proportion of any lifted antichain is <=binom(k,floor(k/2))/2^k+beta = O(n^-1/3). The S226 rarity at p=0, E_L[A-1+B]=2^(-Omega(n)) with A=|Aut| and B anti-map count, implies the uniform merged law, with density (A+B)/E_L(A+B), differs in total variation from the pushed-forward labeled law by exponentially little. This gives the upper bound uniformly over all antichains.

For the lower bound, Chebyshev and Var(H)/mu^2=O(1/n) from the Walsh theorem put a fixed positive mass within O(mu/sqrt(n)) of the mean. Under the class law the same mass bound follows by the exponential TV error. Among only O(mu/sqrt(n)) integer H levels one has at least c V_n sqrt(n)/mu vertices, all incomparable under strict H. Finally log2 V_n=M-log2(n!)-1+o(1) by the same rarity and orbit quotient, giving the log width estimate.

## 3. Effective dimension correction

The source's m_eff≈n-0.25 is an arbitrary real interpolation of a discrete class sequence. With log-linear interpolation between A000568(n-1) and A000568(n), the solution V_n=A000568(m_eff) instead has
n-m_eff=(1+o(1))/(n-1-log2 n),
because V_n/A000568(n)→1/2 and the log2 ratio of successive ordinary class counts is n-1-log2 n+o(1). No natural dimension drop of a fixed fraction follows. Also blue edge count E_blue~M V_n/2 from generic ordinary rigidity and rarity of near-converse maps (S226). Solving binom(q,2)=E_blue gives q~sqrt(M V_n), so q/V_n→0 at exponential scale, not a nonzero density limit.

## Replay for the finite true poset widths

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

function width(keys,n){
 let F=(1<<n)-1,idx=new Map,merged=[],sc=[],hs=[];
 for(let k of keys){let A=decode(k,n),c=canon(A.map((r,i)=>F^r^(1<<i)),n),q=Math.min(c,k);if(!idx.has(q)){idx.set(q,merged.length);merged.push(q);sc.push(k===c);hs.push(H(A,n))}}
 let N=merged.length,E=Array.from({length:N},()=>new Set),blue=0,black=0;
 for(let i=0;i<N;i++){let a=decode(merged[i],n);for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){a[u]^=1<<v;a[v]^=1<<u;let c=canon(a,n),d=canon(a.map((r,j)=>F^r^(1<<j)),n),j=idx.get(Math.min(c,d));a[u]^=1<<v;a[v]^=1<<u;
 if(j===undefined)throw Error("label"); if(sc[i]===sc[j]&&hs[j]>hs[i])E[i].add(j);}}
 let m=Math.ceil(N/32),R=Array.from({length:N},()=>new Uint32Array(m));let order=Array.from({length:N},(_,i)=>i).sort((a,b)=>hs[b]-hs[a]);for(let i of order)for(let j of E[i]){R[i][j>>>5]|=1<<(j&31);for(let k=0;k<m;k++)R[i][k]|=R[j][k]}
 let adj=R.map(row=>{let a=[];for(let k=0;k<m;k++)for(let b=row[k];b;b&=b-1)a.push(32*k+31-Math.clz32(b&-b));return a});
 let L=new Int32Array(N).fill(-1),RR=new Int32Array(N).fill(-1),dist=new Int32Array(N),size=0;
 function bfs(){let Q=[];dist.fill(-1);for(let u=0;u<N;u++)if(L[u]<0){dist[u]=0;Q.push(u)}let any=false;for(let t=0;t<Q.length;t++)for(let v of adj[Q[t]]){let w=RR[v];if(w<0)any=true;else if(dist[w]<0){dist[w]=dist[Q[t]]+1;Q.push(w)}}return any}
 function dfs(u){for(let v of adj[u]){let w=RR[v];if(w<0||(dist[w]===dist[u]+1&&dfs(w))){L[u]=v;RR[v]=u;return true}}dist[u]=-1;return false}
 while(bfs()){let a=0;for(let u=0;u<N;u++)if(L[u]<0&&dfs(u)){size++;a++}if(!a)break}
 let levels=new Map;for(let h of hs)levels.set(h,(levels.get(h)||0)+1);
 // longest strict directed path and width on actual transitive closure
 let len=Array(N).fill(1);for(let u of order)for(let v of E[u])len[u]=Math.max(len[u],1+len[v]);
 return {n,N,strictBlue:E.reduce((s,a)=>s+a.size,0),comparabilities:adj.reduce((s,a)=>s+a.length,0),width:N-size,maxLevel:Math.max(...levels.values()),height:Math.max(...len)}
}
let keys=[0],out=[];for(let n=2;n<=8;n++){keys=grow(keys,n).keys;out.push(width(keys,n))}console.log(out)

```

No Hamilton extremal or Chan–Pak conclusion. The geometric idea is a symmetric chain cover repaired at genuinely bad signed edges, rather than a claim that an arbitrary H-oriented graph is a total order.
