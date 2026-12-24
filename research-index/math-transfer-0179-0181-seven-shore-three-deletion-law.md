# Transfer 0179–0181: exact three-vertex image law on the prime seven-shore board

- [S56](https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c): bibliographic and pin-grid scope repair, keeping real-root evidence distinct from a combinatorial witness.
- [S57](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2): small-order outdegree correlations do not decide an inclusion map; the two shores in the new example must be retained by name.
- [S58](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9): ghost-cycle reformulation and the gap between exact ranks and actual inclusions. The computation below tracks actual kernel vectors over the integers.

## The 14-vertex prime construction

Let each shore be cyclic of odd order n, with forward steps 1,…,(n−1)/2. Reverse the matched pairs b_{−i}→a_i and no others. The [general primeness argument](https://github.com/eliottcassidy2000/each-problem/commit/476a7a4db2f5d977ffb04e242017cb8871e97d5a) and [perfect matching connectivity](https://github.com/eliottcassidy2000/each-problem/commit/04386795918ca5ef00d1591250b3a34e8f09ef10) apply: at n=7 the board is prime and both connectivities are four.

The full integral H₃ at n=7 is Z: the allowed/raw/forbidden ranks give 2751−1616−11739+10605=1, with only unit pivots. The [21-term opposite matched-triple cycle](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513) lifts on each of the fourteen directed triples. All fourteen have the **same +1 parent residual**. Consequently any deletion leaving a common matched directed triple retains the primitive generator. In particular every deletion of at most two vertices retains it: at least five matched labels remain, and a transitive subset of the cyclic seven-shore has size at most four (its first vertex has only three outneighbors). The n=9 full board also has integral H₃=Z by unit pivots, with 7416−3671−35208+31464=1; no deletion statement for n=9 is inferred.

## Exactly fourteen failures among 364 three-vertex cards

Of the 364 size-three deletions at n=7, 308 leave a matched directed triple. The other 56 delete three different matched labels with the complementary four forming a transitive tournament. These four must be consecutive: their first vertex's three outneighbors have to be exactly its next three cyclic labels. Hence, up to rotation, the missing labels are 0,1,2. Swapping shores while reversing paths within the identification by matched labels complements the three choices of shore. This reduces the 56 cases to four representatives (B vertices in the code carry ordinary forward labels 7+j).

| Fine vertices deleted | Card integral H₃ | Integral image in parent |
|---|---|---|
| 0,1,2 | 0 | 0 |
| 0,1,12 | Z | Z |
| 0,2,13 | Z | Z |
| 0,12,13 | Z | Z |

The three mixed representatives have unit residuals on actual signed cycles, so the surviving 42 exceptional cards still contain the generator even though there is no available matched triple. Thus exactly the fourteen deletions of three consecutive vertices on one shore kill the generator, and all other size-three cards retain it integrally. No claim about their other homology groups.

## Replay

Compute signed raw D₃,D₄ on allowed path columns, and keep forbidden rows until after elimination. Unit pivots show the raw image is saturated; the actual boundary lattice is its intersection with allowed cycles. To check inclusions track dependent columns of raw D₃ of the induced card as signed cycle vectors, then reduce those vectors against the full parent raw D₄ image. The first nonzero residual on each of the three mixed cards is +1. The card rank data (allowed₃,rank D₃,rank D₄,rank forbidden D₄) are (938,630,3257,2949), (881,610,3057,2787), (900,613,3102,2816), and (881,611,3064,2795), respectively. Same-shore matched-triple lifts use precisely the cited 21-term cycle. The mixed-card image replay is below.

```js
function scout(n,del=[]){const V=Array.from({length:2*n},(_,i)=>i).filter(v=>!del.includes(v));const E=(i,j)=>i!==j&&((i<n)===(j<n)?(j-i+n)%n<=(n-1)/2:(i<j)!==((i+j-n)%n===0));const enc=w=>w.reduce((a,v)=>32*a+v,1);let ps=V.map(v=>[v]),stats=[],res=[];
function basis(){const B=[];return {B,count:0,add(x,write=true){while(x.size){let k=Infinity;for(let a of x.keys())if(a<k)k=a;const a=x.get(k),b=B[k];if(!b){if(!write)return a;if(a!==1&&a!==-1)throw Error("nonunit "+a);this.count++;B[k]=a===1?x:new Map([...x].map(([k,v])=>[k,-v]));return 0;}for(let [j,v] of b){v=(x.get(j)||0)-a*v;if(!Number.isSafeInteger(v))throw Error("overflow");if(v)x.set(j,v);else x.delete(j);}}return 0;}}}
for(let d=1;d<=4;d++){ps=ps.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));if(d<3)continue;const D=basis(), F=basis();for(const w of ps){const x=new Map(),y=new Map();for(let i=0;i<w.length;i++){const q=w.filter((_,j)=>j!==i);if(q.some((v,j)=>j&&v===q[j-1]))continue;const k=enc(q),a=(x.get(k)||0)+(i%2?-1:1);if(a)x.set(k,a);else x.delete(k);if(d===4&&q.some((v,j)=>j&&!E(q[j-1],v))){if(a)y.set(k,a);else y.delete(k);}}D.add(x);if(d===4)F.add(y);}
stats.push([ps.length,D.count,F.count]);if(d===4){for(const gone of [[0,1,12],[0,2,13],[0,12,13]]){const V0=V.filter(i=>!gone.includes(i));let ws=V0.map(i=>[i]);for(let j=0;j<3;j++)ws=ws.flatMap(w=>V0.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));const K=new Map();let im=[];function add(x,k,a){const t=(x.get(k)||0)+a;if(!Number.isSafeInteger(t))throw Error("overflow");if(t)x.set(k,t);else x.delete(k);}
for(const w of ws){const x=new Map(),z=new Map([[enc(w),1]]);for(let i=0;i<4;i++){const q=w.filter((_,j)=>i!==j);if(!q.some((a,j)=>j&&a===q[j-1]))add(x,enc(q),i%2?-1:1);}let pivot=false;while(x.size){let k=Infinity;for(const l of x.keys())if(l<k)k=l;const a=x.get(k),b=K.get(k);if(!b){if(Math.abs(a)!==1)throw Error("nonunit");K.set(k,[new Map([...x].map(([j,v])=>[j,a*v])),new Map([...z].map(([j,v])=>[j,a*v]))]);pivot=true;break;}for(const [j,v] of b[0])add(x,j,-a*v);for(const [j,v] of b[1])add(z,j,-a*v);}if(!pivot){const a=D.add(z,false);if(a)im.push(a);}}
res.push([gone,im]);}}}
return {n,del,stats,h:stats[0][0]-stats[0][1]-stats[1][1]+stats[1][2],res};}
console.log(scout(7));
```
