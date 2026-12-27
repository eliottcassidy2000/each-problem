# S51d: at most two bad vertices per shore

Source: [S51d obstruction space](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). Goal HYP-282: if H1(T)=0, at most three single deletions produce nonzero H1. The following proves an unconditional all-order upper bound FOUR, and reduces the remaining case to a very specific balanced strong four-set. The proof uses the rooted graph and integral H1 comparison.

## Exact rooted criterion (and H1 rank at most one)
Fix root r and shores O={y:r→y}, I={x:x→r}. Live slots are y→x, y∈O,x∈I. The nonground edges of the rooted graph are exactly cliques of slots sharing a row or column: two such slots form a TT with their third edge inside a shore. A slot (y,x) is grounded from its row if there is x'∉N(y) with x'→x, and from its column if there is y'∉N^-(x) with y→y'. Here N(y)={x:y→x}; N^-(x)={y:y→x}. These are all possibilities for a TT with one live slot.

Call a row GOOD if N(y) is nonempty and dominates I\N(y) in the tournament on I. Any two such neighbor sets are nested: if x∈N(y)\N(z) and x'∈N(z)\N(y), goodness requires opposite orientations between x,x'. Thus all nonempty good rows share a common live column, and their union U is the largest neighborhood. Every ungrounded component must consist of good rows, and all good rows necessarily belong to it because their neighborhoods intersect. Consequently H1 is either 0 or Z. Exact criterion for H1=Z:
1. The set G of good rows is nonempty.
2. No row outside G meets U.
3. For x∈U, every y∈G with x∈N(y) loses to every z∈O with x∉N(z).
Indeed G's slots form one component joined by the common column, condition 2 excludes outside slots, and conditions 1,3 eliminate every ground edge. Conversely an ungrounded component forces all three. This works with arbitrary shore tournaments including SCCs, ties, and empty shores. Converse exchanges the roles.

## Theorem: if H1(T)=0, at most two vertices in O can be bad.
Delete a row v. The remaining good-row membership is unchanged, because it depends only on I and the row's existing cross incidences. If G empty, no row deletion works. Union U can change only by deleting a unique strictly largest good row u; at most one such exception.

Consider deletions leaving U unchanged and G nonempty. If originally some nongood row meets U, every successful deletion must remove ALL such rows, so there is at most one candidate. Together with u at most two.

Otherwise condition 2 already holds, and since H1(T)=0 some column comparison in 3 fails. Each such failure is a pair of distinct rows {y,z} with y∈G, y→z and a witness x∈N(y)\N(z). A successful deletion leaving U unchanged must hit EVERY such pair. There are at most two candidates. If there are two v,w, every failing pair equals {v,w}. The exceptional u, if distinct from both, cannot work either: the witness x for a failing pair still belongs to N(y) and hence to the union after deleting u, and the same failing pair survives. Thus the exceptional candidate never raises the total above two. This proves the claim. Converse proves it for I as well.

## Corollary: universal bound four
For any root r, #bad outside r is at most 4. If #bad≥5, every root must be bad (choose any nonbad root otherwise), and the total is at most 5. Hence n=5 in that case. The exhaustive 1024 order-five census has max 3, so no such board exists. For n≤4 the bound is automatic. Therefore at most four bad vertices in every zero-H1 tournament over Z or every field.
If four bad vertices B exist, for every root r∈B exactly 1 or 2 of the other three are outneighbors (two maximum per shore). The induced tournament on B has score multiset (1,1,2,2), the unique strong four-tournament. Every exterior r has exactly 2 bad vertices in each shore. Thus a hypothetical B is balanced against EACH exterior vertex, not just in total. A transitive/cyclic-three-plus-one bad four-set is impossible. This is strictly narrower than the original HYP-282, but does NOT exclude a balanced strong four-set. The known five-site example with three bad shows the desired bound would be sharp.

## Replay 
Exact GF2 independently compared full TT elimination with the criterion on every parent of H1=0: 3600 rooted n=5 checks, 167808 rooted n=6 checks, 66507 rooted n=7 checks from 10000 deterministic samples. All their marked cards agreed and two-per-shore passed. Proof above is independent of the finite replay, except finite n=5 final step. 
```js
function census(n,lim){let ed=[],E=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E[i][j]=E[j][i]=1<<ed.length;ed.push([i,j])}
let tri=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)tri.push({v:[i,j,k],mask:(1<<i)|(1<<j)|(1<<k),z:E[i][j]|E[j][k]|E[i][k]});
function rank(a){let piv=[];let r=0;for(let z of a){while(z){let i=31-Math.clz32(z);if(piv[i])z^=piv[i];else{piv[i]=z;r++;break}}}return r}
let seed=123456789,stats={},bad=[];for(let t=0;t<lim;t++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let b=lim===2**ed.length?t:seed%2**ed.length;
let arc=(i,j)=>i<j?!!(b&E[i][j]):!(b&E[i][j]);let tt=[],cy=[];for(let x of tri){let [i,j,k]=x.v;(arc(i,j)===arc(j,k)&&arc(j,k)===arc(k,i)?cy:tt).push(x)}
let r=rank(tt.map(x=>x.z));if(r!==ed.length-n+1)continue;
let B=[];for(let i=0;i<n;i++)if(rank(tt.filter(x=>!(x.mask&(1<<i))).map(x=>x.z))===(n-2)*(n-3)/2-1)B.push(i);
for(let root=0;root<n;root++){let O=Array.from({length:n},(_,i)=>i).filter(i=>i!==root&&arc(root,i)),I=Array.from({length:n},(_,i)=>i).filter(i=>i!==root&&arc(i,root));function good(A,D){let G=A.filter(y=>D.some(x=>arc(y,x))&&D.every(x=>!arc(y,x)||D.every(z=>arc(y,z)||arc(x,z))));if(!G.length)return false;let U=D.filter(x=>G.some(y=>arc(y,x)));if(A.some(y=>!G.includes(y)&&U.some(x=>arc(y,x))))return false;return U.every(x=>G.every(y=>!arc(y,x)||A.every(z=>arc(z,x)||arc(z,y))))}if(good(O,I))throw Error('parent');for(let v of [...O,...I])if(good(O.filter(x=>x!==v),I.filter(x=>x!==v))!==B.includes(v))throw Error('card');if(O.filter(v=>B.includes(v)).length>2||I.filter(v=>B.includes(v)).length>2)throw Error('more than 2 in shore');stats.roots=(stats.roots||0)+1;}continue;let bm=B.reduce((a,b)=>a|(1<<b),0),q=tt.find(x=>x.mask===bm);let k=q?'TT':'cyclic';stats[k]=(stats[k]||0)+1;
if(!q){if(bad.length<5)bad.push({b,B,reason:'cyclic'});continue}
let rc=rank(tt.filter(x=>x!==q).map(x=>x.z))===r-1;stats['RC'+rc]=(stats['RC'+rc]||0)+1;
let a=B.find(i=>B.filter(j=>j!==i).every(j=>arc(i,j))),c=B.find(i=>B.filter(j=>j!==i).every(j=>arc(j,i)));let uniform=Array.from({length:n},(_,i)=>i).filter(i=>!B.includes(i)).every(x=>arc(a,x)===arc(c,x));stats['surgical'+uniform]=(stats['surgical'+uniform]||0)+1;
if(!rc||!uniform)if(bad.length<5)bad.push({b,B,reason:[rc,uniform]});
}
return {n,lim,stats,bad}}
for(let [n,l] of [[5,1024],[6,32768],[7,10000]])console.log(census(n,l));
```
