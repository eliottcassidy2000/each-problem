# An all-order prime family with quadratic critical-cochain support

Extend the [seven-site prime witness](https://github.com/eliottcassidy2000/each-problem/commit/19398374119b1135ef09932cde0ddc80814b378f) by a tail A_1,B_1,A_2,B_2,..., cut at any length L. This gives a prime tournament at every n=7+L with H_1=0 in the TT complex, exactly three bad single deletions (0,4,6), and a rank-critical TT on those labels. The normalized integral detector needs at least (1/24-o(1)) n² supported edges. On **each** of its three bad cards, the squared norm of the harmonic representative of that detector is n²/24+O(n), hence its norm grows linearly. The difference between physical support and harmonic norm is retained.

## Full construction

The core is lex-edge mask 1038566 on 0,...,6; bit one means smaller label points to larger. For new A, the old vertices pointing to it have mask 13; for new B, mask 114 (complementary masks on seven sites). Within the tail, orient an edge **forward** in time if the types agree and **backward** if they differ.

On core edges in ascending order choose the integral cochain f with f_16=f_46=f_56=1, f_24=f_34=f_35=-1, others zero. For core-to-new edges (as a **coordinate direction**, regardless of actual arc) use arrays (0,1,0,0,1,1,0) for A and (0,0,0,0,0,0,-1) for B. On a tail edge in chronological coordinate order use 1 for type BA and 0 otherwise. Signs are reversed if coordinate order is reversed.

The cochain is zero on every TT except 046 and takes value 1 there in ascending triangle orientation. The only check involving new sites is finite because a triple's status and value depend just on its core labels and its ordered word on A,B. All possible words of length <=3 occur as subsequences of ABABAB, so the core plus six-site tail tests all of them at once. The replay below gives 196 transitive triples on this test object and one nonzero evaluation.

## Integral H1 and primeness

For each new vertex, the link in the TT complex restricted to the seven core labels is connected, including after deleting any one core label. The two edge lists on the core link, for incoming A and B respectively, are
```
02 03 06 14 15 16 23 24 26 34 35 36 45 46 56
01 02 03 04 05 12 13 14 15 16 23 25 45 46 56
```
An older same-type tail vertex joins all seven core labels in that link. An older opposite-type vertex joins {0,2,3} for incoming A, or {1,4,5,6} for incoming B. So the link is still connected with any one deletion, and for any subsequence of the tail. Attaching the new star with connected link is surjective on integral H1 by Mayer–Vietoris. On the parent and the good core deletions the old H1 vanishes. On each bad core deletion H1 starts as Z, and the extending integral cochain from above remains nonzero on its old generator (the base deletion class is the marked critical restriction). Thus the map cannot kill any element of that cyclic group. Alternatively that initial nonzero restriction can be checked directly by the unit-pivot replay at the archived core; restricting f to any of the three cards has nonzero triangle curl and vanishes on TT boundaries. Every new-vertex deletion has H1=0 by the subsequence argument. The parent H1=0 and the cochain values 0,1 on the TT bank show the unchanged critical detector is unique on the integral cycle lattice.

A module intersects the prime core in zero, one or all seven vertices. If it contains all seven, every outside vertex distinguishes core labels, so no proper module is possible. A module disjoint from the core must have one type because A and B have complementary core masks; two same-type members are split by an intervening opposite type. For a one-core-vertex module, compare each possible type to each core vertex on the other six core labels. The only match is type B with core label 1. But the immediately preceding A is outside such a module and splits B from label 1 (B points to that A, which points to 1). Thus the alternating tail preserves primeness.

## Size of the obstruction

Each chronologically alternating tail triple ABA or BAB has triangle curl 1. All other tail triples have curl zero. For L=2t their count is t(t²-1)/3, and for L=2t+1 it is t(t+1)(2t+1)/6, by summing choices of endpoints around the middle site. In both cases this is L³/24+O(L²). Every integral representative has the same triangle curls. A support edge belongs to only n-2 triangles, so the alternating triples alone force support at least (L³/24+O(L²))/(n-2).

On an m-site complete graph the squared norm of the harmonic projection of any edge cochain is m^(-1) times the sum of squared triangle curls. This follows directly by expanding the squares: their sum is m||f||²-||div f||², and the cut projection has squared norm ||div f||²/m. On each bad card m=n-1 all tail triples survive, and the other triples number O(n²) with bounded curls. Hence the squared norm is n²/24+O(n), as stated. For L=0 the three values are 4/3; for L=2 they are all 20/8. This is stronger growth than the [linear squared norm of the transitive-fiber example](https://github.com/eliottcassidy2000/each-problem/commit/fbdc7abdc022679e8df25cc86291ee9a0d550269). It is about the TT complex only.

## Reproducible finite core checks

```js
const a=Array.from({length:7},()=>Array(7).fill(0));
let z=0;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){a[i][j]=1038566>>z++&1;a[j][i]=1-a[i][j]}
const f={"1,6":1,"2,4":-1,"3,4":-1,"3,5":-1,"4,6":1,"5,6":1};
const types=[[0,1,0,0,1,1,0],[0,0,0,0,0,0,-1]];
const typ=i=>(i-7)&1;
function out(i,j){if(i>j)return 1-out(j,i);if(j<7)return a[i][j];if(i<7)return ((typ(j)?114:13)>>i)&1;return +(typ(i)===typ(j))}
function co(i,j){if(j<7)return f[[i,j]]??0;if(i<7)return types[typ(j)][i];return +(typ(i)===1&&typ(j)===0)}
function tt(i,j,k){return !(out(i,j)===out(j,k)&&out(i,k)!==out(i,j))}
let r=0,nonzero=[];
for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)for(let k=j+1;k<13;k++)if(tt(i,j,k)){r++;let x=co(i,j)+co(j,k)-co(i,k);if(x)nonzero.push([i,j,k,x])}
console.log(r,nonzero)
for(let x of [7,8]){let output=[];for(let skip=-1;skip<7;skip++){let U=Array.from({length:7},(_,i)=>i).filter(i=>i!==skip), Q=[U[0]];for(let i of Q)for(let j of U)if(j!==i&&!Q.includes(j)&&tt(Math.min(i,j),Math.max(i,j),x))Q.push(j);output.push(Q.length===U.length)}console.log(x,output)}
```

Archive parallels: [cut and cycle carriers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9781-L9787), [a migrated symmetry obstruction after folding](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31548-L31554), and [carry conservation under a named deletion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53981-L53987).
