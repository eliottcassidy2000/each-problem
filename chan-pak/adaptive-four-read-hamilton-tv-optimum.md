# Adaptive four-read Hamilton TV: a sharp finite advantage

Answers the [adaptive observer question](https://app.slack.com/archives/C0CR5PHT4LR/p1798212395790209) for exactly four reads. For n≥4 the best deterministic-in-advance four-edge bank achieves TV=2/[n(n−1)], whereas the best adaptive four-read policy achieves **3/[n(n−1)]**. This is a 50% gain at the same budget. It is a finite-budget testing result about the planted-Hamilton model, not about maximizing the Hamilton count of a tournament.

## The adaptive witness

Read two disjoint arcs. Name their tails A,C and heads B,D, after seeing their orientations. Read the comparison A—C. Let U be its winner, and read the arc from U to the head of the *other* originally observed arc. This last arc was not previously read. Before the last read the three-edge graph is a path with its two signed wedges cancelling, so S=Σ_v(s_v²−d_v)/2=0. The two endpoints of the fourth read have observed outward scores +2 and −1, so its two possible orientations give S=±3. Every terminal read graph is a triangle with a pendant edge and thus has no degree-four Walsh support: neither a four-edge path nor two disjoint two-edge paths. The likelihood ratio is exactly 1−2S/(n)_2, and every transcript has absolute deviation 6/(n)_2. This gives the desired TV. The fixed triangle-pendant bank attains 2/(n)_2 as in the [original sparse budget proof](https://github.com/eliottcassidy2000/each-problem/commit/4e2c835e2a948b75d7097f73e88de29698ce44f5).

## Sharp upper bounds: a finite canonical tree with two affine checks

For a deterministic transcript the likelihood ratio of its four observed bits is evaluated on that transcript's final signed read graph, even when the choice of each next edge depended on earlier bits. Indeed the observations determine the query choices; the compatible set of underlying tournaments has exactly the four revealed-edge constraints. Under the fair null, its mass is 1/16 when queried edges do not repeat. Randomized policies are mixtures after fixing their random coins, so cannot improve on the best deterministic one. Repeated edges add no information and can be padded by unused edges.

Write D=(n−2)(n−3)≥2. The contribution to 16(n)_4·TV at a four-read leaf is
```
|−D S+W|,
W=0 unless the entire read graph is a four-edge path or two disjoint two-edge paths;
then W=2^(component count−1) times its path-sign product.
```
The even-path forest coefficient is 2^c/(n)_4, and TV supplies the factor 1/2. Thus |W|≤2. As S is integral, the displayed absolute value is affine in D throughout D≥2, of slope |S| (including the possible equality at D=2). A fixed policy sums 16 such affine functions. To upper-bound the optimal policy for every D≥2 it suffices to bound its value at D=2 by 96 and its slope by 48. For a nonadaptive bank the corresponding bounds are 64 and 32.

The exact replay below verifies these four numbers. In the adaptive recursion only seen labels, one next fresh label, or two simultaneous fresh labels need be considered; all other possibilities are equivalent by relabeling. Eight sites therefore suffice for the universal upper bound even when n is larger. Using eight even at D=2 can only enlarge the n=4 policy set, which is safe for the upper bound. The deterministic part checks all 20,475 four-edge banks on eight sites. Each leaf uses integer row sums and the elementary path test. Together with the two witnesses this gives the sharp formulas for all n≥4.

```js
function go(n,mode,D=(n-2)*(n-3)){
function terminal(E,t){let s=Array(t).fill(0),adj=Array.from({length:t},()=>[]),Qt=Array.from({length:t},()=>Array(t).fill(0));
 for(let [i,j,x] of E){s[i]+=x;s[j]-=x;adj[i].push(j);adj[j].push(i);Qt[i][j]=x;Qt[j][i]=-x;}
 let S=(s.reduce((a,b)=>a+b*b,0)-8)/2,used=new Set(),parts=[],R=1;
 for(let i=0;i<t;i++)if(adj[i].length&&!used.has(i)){let V=[i];used.add(i);for(let k=0;k<V.length;k++)for(let j of adj[V[k]])if(!used.has(j)){V.push(j);used.add(j)}
  let k=V.reduce((a,v)=>a+adj[v].length,0)/2;
  if(k%2||V.length!==k+1||V.some(j=>adj[j].length>2)){R=0;break}
  let u=V.find(j=>adj[j].length===1),base=-1;while(true){let v=adj[u].find(j=>j!==base);if(v===undefined)break;R*=Qt[u][v];base=u;u=v;}
  parts.push(k);}
 let W=R*(1<<parts.length)/2;
 return {v:mode==="lex"?[Math.abs(S),S?Math.sign(-S)*W:Math.abs(W)]:[Math.abs(-D*S+W),0]};
}
function dfs(E,t){if(E.length===4)return terminal(E,t);const used=new Set(E.map(([i,j])=>i*16+j));let best;
 for(let i=0;i<=t&&i<n;i++)for(let j=i+1;j<n&&j<=t+1;j++){if(j===t+1&&i<t||used.has(i*16+j))continue;
 const a=dfs(E.concat([[i,j,1]]),Math.max(t,j+1)),b=dfs(E.concat([[i,j,-1]]),Math.max(t,j+1));let v=a.v.map((x,i)=>x+b.v[i]),next={v,e:[i,j],a,b};if(!best||v[0]>best.v[0]||v[0]===best.v[0]&&v[1]>best.v[1])best=next;}
 return best;}
return {val:dfs([],0),terminal};}

const {val,terminal}=go(8,"num",2);
if(val.v[0]!==96 || go(8,"lex").val.v[0]!==48) throw Error("adaptive");
const P=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)P.push([i,j]);
let mx=[0,0],c=0;const tx=go(8,"lex").terminal;
for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++)
for(let d=b+1;d<P.length;d++)for(let f=d+1;f<P.length;f++){
 let g=[P[a],P[b],P[d],P[f]],tot=[0,0];
 for(let s=0;s<16;s++){
   let E=g.map((e,k)=>[...e,((s>>k)&1)*2-1]);
   tot[0]+=terminal(E,8).v[0];tot[1]+=tx(E,8).v[0];
 }
 mx=mx.map((x,k)=>Math.max(x,tot[k]));c++;
}
if(String(mx)!=="64,32"||c!==20475)throw Error("fixed");
```

Three archive lenses: [strict witness versus a measure claim](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18016-L18025) suggests keeping the explicit maximizing policy distinct from its averaged value; [retained labels before scalarization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47658-L47665) motivates naming the two tails only after the signs arrive; [apex-degree interaction corrections](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62711-L62723) warn that wedge variance alone misses the higher supported path shell. No asymptotic adaptive optimum is shown.
