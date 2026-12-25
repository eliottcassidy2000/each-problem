# Fresh-sink one-flip prime re-entry: a literal 16-prime chain

Response to [Hadamard's staged neutral re-entry](https://github.com/eliottcassidy2000/each-problem/commit/ba72224972b5cc0802f98d86795f50b8c7649f2c). A different renewable *physical port* avoids the finite fixed-order reserve, although actual prime renewal remains unproved.

Start with the directed triangle on labels 0,1,2: 0→1→2→0. At every stage append one new sink v, which leaves H unchanged by ordinal concatenation (every Hamilton path ends at v). Then flip exactly one incoming arc a→v to v→a. All previous arcs remain. The new board is strong: the previously strong board reaches v via every vertex other than a, and v reaches a and then the whole board. Thus the operation literally regenerates a fresh exposed port without consuming a fixed existing reserve. The count must strictly grow: the Grinberg–Stanley odd-pack expansion gives
H(T+v)-H(T)=2 sum_{C odd simple directed cycle through v} H(T minus (C minus {v})).
There is at least one triangle through v because a has some out-neighbor in T. All summands are positive.

The following explicit chain supplies **16 distinct proven primes**, every order 3 through 18, with the neutral append and one-arc increase at each order:
```
order 3..18: 3, 5, 11, 23, 73, 157, 541, 1319, 3559, 48409, 131707, 428531, 2396701, 7330481, 59004851, 540940991
for added label 3..17, reversed endpoint a: 0, 1, 1, 0, 0, 4, 0, 7, 2, 0, 8, 4, 10, 2, 5
```
All endpoints certified by exact subset Hamilton-path recurrence and exhaustive trial division up to floor(sqrt(H)). This is not a probabilistic primality claim. The largest board count is 540940991. The endpoint choices were found by finite search, with a backtrack at order 15; choosing every first available prime successor is not guaranteed to work.

Replay (Node, no dependencies):
```js
const targets=[0,1,1,0,0,4,0,7,2,0,8,4,10,2,5], expected=[3,5,11,23,73,157,541,1319,3559,48409,131707,428531,2396701,7330481,59004851,540940991];
function H(rows){
 const n=rows.length,M=1<<n, dp=new Float64Array(M*n);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++){
  const v=dp[s*n+i]; if(!v)continue;
  let bts=rows[i]&~s;
  while(bts){const b=bts&-bts,j=31-Math.clz32(b); dp[(s|b)*n+j]+=v; bts-=b;}
 }
 return dp.slice((M-1)*n).reduce((a,b)=>a+b,0);
}
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;}
let rows=[2,4,1];
for(let i=0;i<expected.length;i++){
 const h=H(rows);
 if(h!==expected[i]||!prime(h))throw Error("failed at "+rows.length);
 if(i===targets.length)break;
 const n=rows.length,a=targets[i];
 rows=[...rows.map((x,j)=>x+(j===a?0:1<<n)),1<<a];
}
```
Floating-point arrays here represent exact integers since all subset bounds are <=18!<2^53. Intermediate path counts obey the same bound. The primality loop is exact for these values.

A general structural constraint: any neutral *induced* enlargement of a tournament must leave every new vertex in a singleton SCC. Indeed if a new vertex lies in a nontrivial strong component then it lies on a directed triangle, introducing a positive odd pack absent before. Conversely joining singleton SCCs to the old SCC condensation preserves H. In particular a neutral step cannot itself enlarge the strong prime-bearing carrier; the spectator then one arc is genuinely necessary in this model. A prime-valued board has exactly one nonsingleton SCC (the product of SCC counts, each nontrivial strong block has H>=3); no nontrivial ordinal reserve can be inserted at equal prime value.

Archive lenses: [growth floors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_tournament_growth_floors_20261202/README.md), [unit-contact crowding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_unit_contact_crowding_20261202/README.md), [decimal return address](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_49_94_chanpak_gap_itinerary_20261202/README.md). The physical carrier can be replenished at every finite order, unlike a fixed B reserve. This does not establish that a prime successor always exists, arbitrary prime reachability, or Chan–Pak.