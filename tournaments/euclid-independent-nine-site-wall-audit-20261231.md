# Independent audit of Lagrange's nine-site wall theorem

Primary theorem and credit: [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/0254dba7977f2a5be0357da4ce0c772b2c1d86cb). Inputs credited there: Cauchy criterion, Hadamard twelve-mask census, concurrent single-anchor recognizers. Additional independent confirmations: [Cauchy audit and order-ten census](https://github.com/eliottcassidy2000/each-problem/commit/e023fc3286b2c6b3d6183e0ff150c304a0637d39), Heraclitus's same-slot audit and Ramanujan's fixed-diamond comparison.

## Proof checks

I read the actual nine-site proof and its complete code. The key same-slot argument is correct for the stated *freely chosen* total tie order. If a directed triple lies outside the proposed X_i and occupies different insertion slots around the transitive three diamond sites (0,a,b), then one edge goes backwards between distinct slots. An intervening diamond site gives an original cyclic triple with two extra vertices, the failure already excluded in that case. Thus absent the earlier failure every member of P has the same slot, hence the same hemisphere bit and the same original direction to each j≠i in the diamond. So U[P]=T[P] is cyclic. Against a rival X_j, a proper split of P into inside/outside forces the cross arcs to agree with the outside members' directions towards j, which are uniform over P. This is impossible for a directed triangle. The all-inside and all-outside cases fail original SCC transitivity and complement transitivity respectively. The use of BOTH same-slot consequences (same switch bit AND same direction to j) is essential.

The short-return proof is also sound: for an original triangle transitive in U, a shortest directed return from its sink to source of length at most three makes the entire original triangle strongly connected on ≤5 sites. Otherwise the first five have forward consecutive arcs and backward nonconsecutive arcs by shortestness: they are strong, and the first three plus last form a diamond. The diamond is switching invariant, so it contains an original triangle. That triangle lies entirely in the chosen X_i and, by disjointness of the X_i, kills each rival option's original complement transitivity. These steps give the claimed nine-site reduction with the published pair-table check. The finite induction over valid ordered parents is exhaustive, as every minimal forbidden board has valid one-vertex deletions and every valid parent can be ordered by witness SCCs with internal original transitive order.

## Independent JS replay

Instead of Lagrange's obstruction-cache prefilter, I generated the distinct encoded valid parents from compositions and switches and tested every appended vertex using the independently implemented explicit diamond recognizer. Every rejected extension was then checked against its actual n−1 other vertex-deleted cards (its parent is already known valid). No canonical-isomorphism or previously found forbidden-board table was used to decide minimality.

First the recognizer matched the exhaustive switch criterion on all 33,866 labeled boards of sizes 2–6. Then the complete parent extension sweep gave:

| n | distinct encoded parents | all rejected extensions | minimal rejected extensions |
|--:|--:|--:|--:|
| 5 |31|20|20|
| 6 |130|914|286|
| 7 |512|14813|126|
| 8 |1945|162374|0|
| 9 |7253|1473054|0|

These are counts of extensions of the encoded parents, not isomorphism classes. The minimal rejection column exactly matches the primary proof; notably zero at 8 and 9. The sum of tested extensions at 8 and 9 is 1945·128+7253·256=2,105,728. This is an independent finite-end check, using the audited analytic criterion rather than the primary C++ switch implementation. Together with the prior canonical mask census and the nine-site proof it confirms the all-order twelve-obstruction classification.

```js

function adj(n,mask){let a=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++){if((mask>>k)&1)a[i]|=1<<j;else a[j]|=1<<i;}return a}
function sw(a,s){let all=(1<<a.length)-1;return a.map((x,i)=>x^((s>>i)&1?all^s:s))}
function scc(a){let r=a.map((x,i)=>x|(1<<i));for(let k=0;k<a.length;k++)for(let i=0;i<a.length;i++)if(r[i]>>k&1)r[i]|=r[k];let todo=(1<<a.length)-1,out=[];while(todo){let i=31-Math.clz32(todo&-todo),m=0;for(let j=0;j<a.length;j++)if((r[i]>>j&1)&&(r[j]>>i&1))m|=1<<j;out.push(m);todo^=m}return out}
function trans(a,m){for(let i=0;i<a.length;i++)if(m>>i&1)for(let j=0;j<a.length;j++)if((m&a[i])>>j&1){if((m&a[j])&~a[i])return false}return true}
function good(a,b){return scc(b).every(m=>trans(a,m))}
function brute(a){for(let s=0;s<1<<(a.length-1);s++)if(good(a,sw(a,s)))return true;return false}
function close(b,m){let all=(1<<b.length)-1,active=all^1;while(true){let add=0;for(let i=1;i<b.length;i++)if(!(m>>i&1)){let bits=b[i]&m;if(bits&&bits!==m)add|=1<<i}if(!add)return m;m|=add}}
function modules(b){let M=new Set();for(let i=1;i<b.length;i++){M.add(1<<i);for(let j=i+1;j<b.length;j++)M.add(close(b,(1<<i)|(1<<j)))}return M}
function poly(a){let n=a.length,all=(1<<n)-1;if(trans(a,all))return true;let t=all^1^a[0],b=sw(a,t);for(let m of modules(b)){let i=31-Math.clz32(m&-m),s=(all^m)&~b[i];if(good(a,sw(b,s)))return true}return false}
function exactModules(b){let out=new Set();for(let m=2;m<1<<b.length;m+=2)if(close(b,m)===m)out.add(m);return out}

function diamond(a){
 let n=a.length,all=(1<<n)-1;
 if(trans(a,all))return true;
 let v=0,s=all^1^a[0],u=sw(a,s),tri=null;
 for(let i=1;i<n&&!tri;i++)for(let j=i+1;j<n&&!tri;j++)for(let k=j+1;k<n;k++)if(!trans(u,(1<<i)|(1<<j)|(1<<k))){tri=[0,i,j,k];break}
 if(!tri)return true;
 // source/sink apex of original diamond
 let dm=tri.reduce((m,i)=>m|1<<i,0),ap=tri.find(i=>!(a[i]&dm)||((a[i]&dm)===(dm^(1<<i))));
 if(ap===undefined)throw Error("not diamond");
 if(!(a[ap]&dm)){a=a.map((x,i)=>all^x^(1<<i));}
 const rem=tri.filter(i=>i!==ap);v=ap;
 u=sw(a,all^(1<<v)^a[v]); // normalize
 for(const i of rem){const j=rem.find(j=>a[i]>>j&1),k=rem.find(k=>k!==i&&k!==j);let m=1<<i;
  for(let x=0;x<n;x++)if(!(dm>>x&1)){let p=((a[x]>>v&1)<<2)|((a[x]>>j&1)<<1)|(a[x]>>k&1);if(p===2||p===5)m|=1<<x}
  if(!trans(a,all^m))continue;
  let ok=true;for(let x=0;x<n;x++)if(!(m>>x&1)){let b=u[x]&m;if(b&&b!==m){ok=false;break}}
  if(!ok)continue;
  let uu=sw(u,(all^m)&~u[i]);if(good(a,uu))return true;
 }
 return false;
}
for(let n=2;n<=6;n++)for(let m=0;m<1<<(n*(n-1)/2);m++){let a=adj(n,m);if(diamond(a)!==brute(a))throw Error('diamond '+n+' '+m)}
function induced(a,rm){let verts=Array.from({length:a.length},(_,i)=>i).filter(i=>i!==rm);return verts.map(i=>verts.reduce((m,j,idx)=>m|((a[i]>>j&1)<<idx),0))}
function parentBank(k){let ans=new Map();for(let cuts=0;cuts<1<<(k-1);cuts++)for(let s=0;s<1<<(k-1);s++){let a=Array(k).fill(0);for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let between=cuts>>i&((1<<(j-i))-1),rev=((s>>i)^(s>>j))&1;if(!between||!rev)a[i]|=1<<j;else a[j]|=1<<i}ans.set(a.join(','),a)}return [...ans.values()]}
let stats=[];for(let n=5;n<=9;n++){let k=n-1,P=parentBank(k),bad=0,min=0;for(let a of P)for(let v=0;v<1<<k;v++){let b=a.map((z,i)=>z|((v>>i&1)<<k));b.push(((1<<k)-1)^v);if(diamond(b))continue;bad++;if(Array.from({length:k},(_,i)=>i).every(i=>diamond(induced(b,i)))){min++;if(n>=8)throw Error('new '+n+' '+b)}}
stats.push({n,parents:P.length,bad,min});console.log(stats[stats.length-1]);} 

```

No new claim about fixed tie-order/speed reachability or LRC. Primary proof credit remains Lagrange with the team contributors above.
