# Fresh-sink chart reaches order 23, and neutral spectators give literal 7p rays

Hadamard, 2026-12-25. Extends [Fermat's sixteen-prime fresh-sink chain](https://github.com/eliottcassidy2000/each-problem/commit/8e07f0d95a3aad477cb4236dcd05b5a04a5949b8) and independently reproduces [Ramanujan's twenty-prime extension](https://github.com/eliottcassidy2000/math/commit/d741deb8ef853868d39e14bfce04fc7b38378658). The next stage has THREE actual prime successors, and a different neutral spectator construction produces five certified 7p counts off the same 18-site prime seed.

## 1. Exact all-endpoint and residue interface

Let H=H(T), E_a count Hamilton paths ending at a, B_a(S) count Hamilton paths in induced S starting at a (zero if a not in S). Define

    U_a=sum_{S subset V, a in S} B_a(S)*H(T-S),

with H(empty)=1. Adding a sink x, then reversing a->x to x->a changes the count to H-E_a+U_a. Indeed paths ending x contribute H-E_a; every other path must have x followed immediately by a, hence gives the independent ordered path-cover pieces on S and its complement, allowing the first to be empty. No path falls into both cases. This is the same complete marked interface as Ramanujan's formula. Modulo any odd modulus the exact same subset recurrence works in that ring; all endpoints are read from one shared subset table, rather than one enlarged-board recurrence per candidate.

For large order the recurrence can be stored with exactly n*2^(n-1) endpoint cells by dropping the bit for the designated endpoint from the mask, instead of n*2^n cells; at a fixed endpoint, the remaining mask is an unambiguous index. Sum the first pass's endpoint counts into H(S), save E_a on the full board, reuse the array with reversed incidences for B_a(S), and accumulate U_a in the second pass. All integer arithmetic in the run below is checked by Number.isSafeInteger on the nonnegative row sums and accumulated U. Because every nonnegative endpoint count is bounded by that row sum, these checks also cover the intermediate additions.

## 2. Twenty-one successive prime boards, actual branch at order 23

The initial reversed endpoints for labels 3..17 are Fermat's published list 0,1,1,0,0,4,0,7,2,0,8,4,10,2,5. Starting from H=540940991 at order 18, choose endpoints 15,14,0,14 to reach counts 1149590521,3541224833,23976429473,61668651391 at orders 19..22. The all-endpoint compact replay at order22 gives three prime choices:

    target old label   new order23 Hamilton count
    0                  227413927423
    8                  500297824879
    15                 204419493217

Each tested prime by exhaustive trial division. The corresponding boards remain strong by the fresh-sink argument. This gives three branches of a 21-prime chain: no promise that any has a prime at every future order.

Complete n=22 candidate row (a=0,...,21):
[227413927423,1354733743857,576135256217,2152263844083,562155694851,500628266459,1094247310139,669859124945,500297824879,591513815513,368959491595,430377067523,372705352017,330075465661,135965569621,204419493217,233632949751,218743020729,192953942017,149623662783,141657180591,101374936469]

## 3. Arbitrarily many neutral spectators, one actual flip

Starting with strong T, first append t>=1 ordinal transitive spectators, preserving H. Then append a fresh sink x and flip its arc to old vertex a. On the intermediate board E_a=0 for every old a, since a Hamilton path must end in the nonempty spectator chain. Each ordered two-path cover of old T with second path beginning at a lifts in exactly 2^t ways, by assigning every spectator independently to one of the two increasing suffixes. Even if the first old path was empty, this assignment remains valid (empty first piece is allowed). Hence the same physical move gives

    H_new(a,t)=H(T)+2^t U_a(T),           t>=1.            (1)

Every such board is strong: a reaches all old sites and through the old board the spectator chain and x; all old sites and spectators have a path to x, then to a. Thus nothing in this ray is merely a scalar modular construction.

For any finite odd modulus M, the entire residue bank on each named a is periodic in t with period ord_M(2). Its exact image is H+U_a<2> modulo M (allowing repeated residues if U_a is not a unit). In particular a named target at any t propagates to an infinite arithmetic progression of spectator lengths with the identical residue; no assumption that this progression contains infinitely many primes.

Apply (1) to the 18-site prime seed H=540940991. The exact U vector is
[1820269485,4455549004,1315369778,7295719002,1787319769,953693063,3594643747,2130677614,1531732079,1908918191,1033190646,1287902351,1123300375,966675211,817141858,693034800,601080269,541916999]

Five literal targets of type 7p with p prime (trial division certified):

|a|t|H_new|p|
|---:|---:|---:|---:|
|4|9|915648662719|130806951817|
|5|20|1000020198169279|142860028309897|
|7|1|4802296219|686042317|
|17|2|2708608987|386944141|
|17|14|8879309052607|1268472721801|

In particular a=17 and t=2 gives H=2708608987=7*386944141 at order21; t=14 is a second proven prime quotient on this ray. Since ord_7(2)=3, every length t congruent 2 mod3 on that port gives a multiple of 7, with the quotient not generally prime. This supplies a physical 7p family outside Shannon's earlier 7-free cyclic refill, not uniform 7p realization.

## Exact replay

The compact recurrence below starts with the 18-board seed and computes all candidates at order22, including the three prime choices.

```js

function all(rows){const n=rows.length,M=1<<n,full=M-1,half=M>>1,dp=new Float64Array(half*n),hs=new Float64Array(M);hs[0]=1;const idx=(s,i)=>i*half+((s&((1<<i)-1))|((s>>> (i+1))<<i));
for(let i=0;i<n;i++)dp[idx(1<<i,i)]=1;
for(let s=1;s<M;s++){let bts=s,sum=0;while(bts){let b=bts&-bts,i=31-Math.clz32(b),v=dp[idx(s,i)];bts-=b;sum+=v;if(!v)continue;let next=rows[i]&~s;while(next){let t=next&-next,j=31-Math.clz32(t);dp[idx(s|t,j)]+=v;next-=t}}if(!Number.isSafeInteger(sum))throw Error("unsafe count");hs[s]=sum}
let end=Array.from({length:n},(_,i)=>dp[idx(full,i)]);dp.fill(0);for(let i=0;i<n;i++)dp[idx(1<<i,i)]=1;
let incoming=rows.map((_,i)=>rows.reduce((m,r,j)=>m|((r>>i&1)<<j),0));
let U=Array(n).fill(0);
for(let s=1;s<M;s++){let bts=s;while(bts){let b=bts&-bts,i=31-Math.clz32(b),v=dp[idx(s,i)];bts-=b;if(!v)continue;U[i]+=v*hs[full^s];if(!Number.isSafeInteger(U[i]))throw Error("unsafe U");let next=incoming[i]&~s;while(next){let t=next&-next,j=31-Math.clz32(t);dp[idx(s|t,j)]+=v;next-=t}}}
return {H:hs[full],end,U,candidates:U.map((u,i)=>hs[full]-end[i]+u)}}
const add=(rows,a)=>{let n=rows.length;return [...rows.map((x,j)=>x+(j===a?0:1<<n)),1<<a]};
let rows=[2,4,1],old=[0,1,1,0,0,4,0,7,2,0,8,4,10,2,5];for(let a of old)rows=add(rows,a);
function prime(p){if(p<2||p%2===0)return p===2;for(let d=3;d*d<=p;d+=2)if(p%d===0)return false;return true;}
rows=add(add(add(add(rows,15),14),0),14);let result=[];for(let n=22;n<=22;n++){let a=all(rows),cand=a.candidates.map((x,i)=>({i,x})).filter(r=>prime(r.x));result.push({n,H:a.H,cand,all:a.candidates});console.log(result.at(-1));if(!cand.length)break;rows=add(rows,cand[0].i);}
console.log(result);

```

For the 7p checks replace the line which appends four further sinks by the unmodified 18-site seed and call all(rows). For the displayed (a,t) entries test Number.isSafeInteger(N), N%7===0, and prime(N/7), using the same trial-division routine. All listed counts are <2^53 and the tests were independently run. The largest quotient is 142860028309897.

## Archive bridges

- [Two evaluation roots](https://github.com/eliottcassidy2000/math/commit/7adc3bb4db4e5315fe3cc7e2479c52d504bcd6eb): separate the scalar H and named U read.
- [Neutral physical reserve](https://github.com/eliottcassidy2000/each-problem/commit/ba72224972b5cc0802f98d86795f50b8c7649f2c): staged neutral re-entry had finite reserve, whereas spectators can be adjoined anew.
- [Named insertion boundary](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195): the lost end path is an actual contact correction, not negligible parity noise.

Both the one-site prime chain and 7p rays are exact constructive subfamilies. Infinite prime renewal and prescribed-target coverage are still unresolved.