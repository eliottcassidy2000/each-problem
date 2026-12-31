# A whole-grid branching optimizer for the spectator minimum

Continue the [first-uncovered-class divisor optimizer](https://app.slack.com/archives/C0CR5PHT4LR/p1798710166911709) and [spectator asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/c62b4b9e7c89bc223f0874e0a7c51f6020758160). Let d(q) be the least number of nonzero reduced rational phases needed to kill all k with gcd(k,q)=1 at threshold 1/q. These phases are realized by a common dilation of the scaled AP.

**Whole-grid branching.** At a node reduce the currently uncovered ticks to U mod L, where L contains q and all selected denominators, and r spectators remain. A successful completion must contain some spectator a/Q whose average coverage over U and all periodic refinements is at least 1/r. For each class mod L the Q-observer runs through a translated N-grid, N=Q/gcd(L,Q), with fewer than 2N/q+1 bad positions (open arc). Consequently N(q−2r)<rq when q>2r. Enumerate these N, the divisors Q of LN satisfying Q/gcd(Q,L)=N, and retain only candidates covering at least a 1/r fraction of the WHOLE current uncovered set after lift. This is stronger than testing just one named class. At the root one may take a=1 only: simultaneous multiplication of k by a unit of the eventual common modulus preserves the initial units and all global proportions, and any unit mod Q lifts to such a unit by CRT. At later nodes fold a↔Q−a. Memoize identical (L,U,r); selected spectators cannot help again on U. This is exhaustive, not greedy: the coverage test only prunes candidates that cannot be the globally large branch at that node.

Exact outcomes (q=11 through 30 in order):

    4, 3, 5, 4, 4, 4, 5, 4, 6, 5,
    5, 5, 6, 5, 6, 6, 6, 6, 7, 6.

Witness banks:

```json
[11,4,[[1,2],[1,3],[1,12],[5,12]]]
[12,3,[[1,18],[5,18],[7,18]]]
[13,5,[[1,2],[1,3],[1,18],[5,18],[7,18]]]
[14,4,[[1,3],[1,18],[5,18],[7,18]]]
[15,4,[[1,2],[1,18],[5,18],[7,18]]]
[16,4,[[1,3],[1,18],[5,18],[7,18]]]
[17,5,[[1,2],[1,3],[1,18],[5,18],[7,18]]]
[18,4,[[1,24],[5,24],[7,24],[11,24]]]
[19,6,[[1,2],[1,3],[1,24],[5,24],[7,24],[11,24]]]
[20,5,[[1,3],[1,30],[7,30],[11,30],[13,30]]]
[21,5,[[1,2],[1,24],[5,24],[7,24],[11,24]]]
[22,5,[[1,3],[1,24],[5,24],[7,24],[11,24]]]
[23,6,[[1,2],[1,3],[1,24],[5,24],[7,24],[11,24]]]
[24,5,[[1,30],[7,30],[11,30],[13,30],[1,5]]]
[25,6,[[1,2],[1,3],[1,30],[7,30],[11,30],[13,30]]]
[26,6,[[1,3],[1,5],[1,30],[7,30],[11,30],[13,30]]]
[27,6,[[1,2],[1,5],[1,30],[7,30],[11,30],[13,30]]]
[28,6,[[1,3],[1,5],[1,30],[7,30],[11,30],[13,30]]]
[29,7,[[1,2],[1,3],[1,5],[1,30],[7,30],[11,30],[13,30]]]
[30,6,[[1,36],[5,36],[7,36],[11,36],[13,36],[17,36]]]
```

Each row is [q,d(q),list of [numerator,denominator]]. Direct cover verification uses gcd(k,q)=1 on the lcm grid. The lower checks below require only the search at budget d(q)−1. Examples: no four-cover at q=13 or 17 (eight nodes each); no five-cover at q=19 or 23 (nineteen nodes each); no six-cover at q=29 (39 nodes). The code uses ordinary integer arithmetic within exact JavaScript safe-integer range for these small rows; this does not claim the same implementation suffices for arbitrary q.

```js
const g=(x,y)=>y?g(y,x%y):x;
function solve(q,D){
let nodes=0,cache=new Set(),bank=null;const bad=(k,Q,a)=>q*Math.min(k*a%Q,Q-k*a%Q)<Q;
function rec(L,U,r,P){nodes++;if(!U.length){bank=P;return true;}if(!r)return false;
let key=r+":"+L+":"+U.join(",");if(cache.has(key))return false;let opts=[];let seen=new Set();
for(let N=1;N*(q-2*r)<r*q;N++){if(r*Math.ceil(2*N/q)<N)continue;const M=L*N,Ds=[];for(let d=1;d*d<=M;d++)if(M%d===0){Ds.push(d);if(d*d!==M)Ds.push(M/d);}
for(const Q of Ds){if(Q<2||Q/g(Q,L)!==N)continue;
for(let a=1;a<=(r===D?1:Math.floor(Q/2));a++){if(g(a,Q)!==1)continue;
let V=[];for(let j=0;j<N;j++)for(const t of U)if(!bad(t+L*j,Q,a))V.push(t+L*j);if(r*(N*U.length-V.length)<N*U.length)continue;
if(!V.length){bank=P.concat([[a,Q]]);return true;}if(r===1)continue;let K=M+":"+V.join(",");if(seen.has(K))continue;seen.add(K);opts.push([M,V,[a,Q],V.length/N]);
}}}
opts.sort((a,b)=>a[3]-b[3]);for(const [M,V,S] of opts)if(rec(M,V,r-1,P.concat([S])))return true;cache.add(key);return false;}
return {q,D,yes:rec(q,Array.from({length:q},(_,k)=>k).filter(k=>g(k,q)===1),D,[]),nodes,bank};}
const expected=[4,3,5,4,4,4,5,4,6,5,5,5,6,5,6,6,6,6,7,6];
expected.forEach((d,i)=>{if(solve(11+i,d-1).yes)throw Error("lower check");});
```

This computes the exact marked-peak destruction number for the listed conductors, not a bound for arbitrary speed banks or the lower off-grid peak.
