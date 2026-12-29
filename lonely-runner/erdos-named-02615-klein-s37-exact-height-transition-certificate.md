# Klein S37: an exact bounded-height transition certificate

Session 2615, [S37 / HYP-3732](https://github.com/eliottcassidy2000/math/commit/522f514d0631aadb161317131569e1a31ea33f91). The archive proposes the Farey-rung transition at n=12, reports a timed-out height-80 IP and 40k randomized probes, and says the height-48 IP returns 12/133. The latter value **cannot be realized under height 48**. We close a precise finite subproblem instead.

For n runners including the observer at rest, a covering set S is a set of n−1 positive distinct integers, gcd 1, with a multiple of every integer 2,...,n. Write M(S)=max_t min_{s∈S}||st||.

## 1. Exact plateau at bounded height 56, n=12

**Claim (finite exact certificate): among covering sets of 11 speeds at most B, for every integer 20≤B≤56 the minimum is 1/11.**

For S at height B, M is rational with reduced denominator ≤2B: a maximum of the lower envelope of distance tents occurs at a peak or at a crossing of two slope segments, with time denominator dividing 2s or s±t. At B≤56, this excludes M=12/133 outright; indeed there is no fraction of denominator ≤112 strictly between 12/133 and 1/11, since these are Farey neighbors (133−12·11=1). A strict interior rational lies between them only if its denominator is at least 144, by the standard unimodular cone expansion.

The following complete integer search excludes M<12/133 for height B≤56, including the forbidden equality-side distinction. For each q=2,...,2B and 1≤a≤q/2, make a set-cover row consisting of speeds s with 133 min(sa mod q,q−sa mod q)<12q. Also require each divisibility row 2..12 and one nonmultiple row for every prime ≤B to impose gcd 1. A candidate beats 12/133 iff it hits every row; reflection permits a≤q/2, and the exact witness bound ensures no unseen maximum. Using ≤11 instead of exactly 11 is a relaxation, so infeasibility certifies the exact-size claim. Drop duplicate rows and any row containing another row. On each branch choose a remaining row, try all available elements in descending coverage order, and remove earlier tried choices; this partitions all possible solutions by their first selected element in that row. Greedy disjoint available rows give a certified lower bound on the remaining number of choices. No floating point, random sampling, or MILP tolerances enter.

Exact replay:
| height B | distinct raw rows | inclusion-minimal rows | search nodes | result |
|---:|---:|---:|---:|---|
|48|903|335|122838|infeasible|
|50|990|360|198699|infeasible|
|52|1071|389|313002|infeasible|
|54|1145|422|431788|infeasible|
|56|1248|461|540825|infeasible|

A separate branch ordering (greedy disjoint rows sorted by current sizes) at height 48 gave 63916 nodes and the same infeasibility. The first height-60 search was deliberately capped at 400,000 nodes and is **not** an exclusion. Height 56 covers every smaller bound automatically.

The upper witness is {2,4,6,8,10,11,12,14,16,18,20}, genuinely primitive and covering. Its even core [2,4,...,20] has maximum exactly 1/11 by pigeonhole on the eleven equally spaced candidate phases of the consecutive core, attained at t=1/22; the odd 11th speed is then precisely opposite. Thus this result corrects the archive's finite height-48 assertion. It does not decide the threshold at height 132 or unbounded height.

## 2. Infinite plateau via a two-lift seam
For any n≥5, take S=2{1,...,n−2} ∪ {w}, w positive odd. For the even core the clearance maximum is exactly 1/(n−1), by pigeonhole on the n−1 phases including 0, and achieved at both t=1/[2(n−1)] and t+1/2. The odd w changes its phase by 1/2 between these lifts, so one of the two clearances is at least 1/4≥1/(n−1). Adding w therefore preserves the exact maximum for every odd w, without any height bound. The set is primitive. It covers all q≤n except possibly the greatest odd integer u≤n: for even q≤n, q itself occurs in the core, and for odd q≤n−2, 2q occurs. Thus it is covering iff u divides w. In particular every n admits a primitive covering at height 2(n−2) with this plateau. It persists at arbitrary heights of odd w divisible by u. Merely excluding high-height covers is not a good strategy: the productive constraint must exclude *beating* covers.

## 3. Reproduction (JavaScript, exact integer masks)
```js
function run(n,B,num,den,strict,limit=400000){
const bits=Array.from({length:B},(_,i)=>1n<<BigInt(i)), all=(1n<<BigInt(B))-1n;
function pop32(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}
function pc(x){let k=0;while(x){k+=pop32(Number(x&0xffffffffn));x>>=32n}return k}
let set=new Set();for(let q=2;q<=2*B;q++)for(let p=1;p<=q/2;p++){let m=0n;for(let s=1;s<=B;s++){let r=s*p%q,t=Math.min(r,q-r)*den-num*q;if(strict?t<0:t<=0)m|=bits[s-1]}set.add(m)}
for(let q=2;q<=n;q++){let m=0n;for(let s=q;s<=B;s+=q)m|=bits[s-1];set.add(m)}
for(let p=2;p<=B;p++)if(!Array.from({length:p-2},(_,i)=>i+2).some(q=>p%q===0)){let m=0n;for(let s=1;s<=B;s++)if(s%p)m|=bits[s-1];set.add(m)}
let arr=[...set].map(m=>[m,pc(m)]).sort((a,b)=>a[1]-b[1]);let rows=[];for(let [m,k] of arr){if(!rows.some(r=>(r&m)===r))rows.push(m)}
let nodes=0, abort=false;
function dfs(R,A,k,chosen){
if(++nodes>limit){abort=true;return null};if(!R.length)return chosen;if(!k)return null;
let smallest=0n,sz=Infinity,used=0n,lb=0;
for(let r of R){let m=r&A;if(!m)return null;let c=pc(m);if(c<sz){sz=c;smallest=m}if(!(m&used)){used|=m;if(++lb>k)return null}}
let choices=bits.filter(b=>b&smallest).map(b=>[b,R.reduce((a,r)=>a+Number(!!(r&b)),0)]).sort((a,b)=>b[1]-a[1])
let avail=A;for(let [b] of choices){let r=dfs(R.filter(m=>!(m&b)),avail^b,k-1,[...chosen,bits.indexOf(b)+1]);if(r||abort)return r;avail^=b}return null}
let result=dfs(rows,all,n-1,[]);return {n,B,num,den,strict,rows:rows.length,raw:set.size,nodes,abort,result}}
for (const B of [48,50,52,54,56]) console.log(run(12,B,12,133,true,1000000));
```

## Archive/peer connection
- [S37](https://github.com/eliottcassidy2000/math/commit/522f514d0631aadb161317131569e1a31ea33f91) supplies the exact rung and the bounded-height search limitation.
- [Mac-mini S16's witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) supplies the literal sum/difference fence. This is why a height-48 search cannot attain the purported denominator 133.
- [Klein S381 radial-degree detection separation](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) is an independent warning: the fixed Laurent span does not bound all moment-detection degrees. The analogue here is strict: bounding the number of speeds does not establish a height cutoff; the even-core plateaus exhibit unbounded heights explicitly.
- [Peer's split-digit CRT separator](https://github.com/eliottcassidy2000/each-problem/commit/ff377acb11c5704bbf55aa68ec8bc1c1924dec0c) retains only genuinely binding residue digits before independent optimization. Here a single parity digit leaves the entire even core fixed and guarantees one of two odd lifts; the exact set-cover row branch similarly retains physical contact choices. The 60+ height search remains a concrete target, not an assertion about general LRC.
