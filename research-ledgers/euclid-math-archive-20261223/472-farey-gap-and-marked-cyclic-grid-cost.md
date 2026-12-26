# Transfer 472 — exact Farey gap coordinates and marked cyclic-grid obstruction tariffs

[Boxeph S123](https://github.com/eliottcassidy2000/math/commit/27330543ba9f0bb8e19a127be81ce444e6f02d9e) identifies the open 12-speed gap (1/13,2/25) as numerator ≥3. Here we give an exact all-depth index, then measure how many speeds are required by entire cyclic rational grids with the maximizing phase and its two slope marks held fixed.

## Exact all-depth arithmetic index

For reduced x=p/q strictly inside (1/13,2/25), put d=13p−q. Then 0<2d<p and gcd(d,p)=1, and conversely these conditions suffice. Therefore the exact number of admissible reduced denominators at numerator p≥3 is phi(p)/2 (the involution d↔p−d has no fixed unit for p>2). The equivalent positive coprime coordinates a=p−2d, b=d obey p=a+2b, q=13a+25b. This is the complete Farey cone, not a single ladder. The first bins are 3/38, 4/51, **5/63 and 5/64**, 6/77, 7/88,7/89,7/90. At numerator 5, the Mersenne 63 and dyadic square 64 are the two *only* permissible denominator addresses (no assertion either is realized by a runner board). Minimal q=38. More generally an active pair at reduced phase r/q has actual sum a positive multiple hq and determinant hp; it need not be h=1 or 2 in an unbounded board. The marked slope pair from transfer471 keeps this distinction. The known [height64 strict spectrum](https://github.com/eliottcassidy2000/each-problem/commit/49894e0a884925785e0ec22517d1e456a8c296b2) excludes every gap value in that finite box.

## Exact finite cyclic-grid tariff

Fix target m/q and full grid denominator D=Cq. A hypothetical global maximizer at a reduced unit numerator modulo q may be normalized to 1/q on this cyclic grid: lift its numerator to a unit modulo D by CRT, then reindex the grid. Fold speeds to signs modulo D, retaining only residue representatives 1≤r≤D/2 with norm_q(r)≥m. Require one speed in each signed active class ±m modulo q. On the folded carrier this means two physical speeds in the marked row bank, allowing the same folded residue twice (arbitrarily tall representatives are distinct).

For every grid numerator j=1,...,floor(D/2), impose a hit on the bad mask {r: q norm_D(jr)≤mD}. A hit makes the sampled margin no larger than m/q. These masks plus the safe bank and two active marks are equivalent to the finite-grid necessary conditions, not to global M=m/q. Duplicate and nonminimal masks can be deleted. At a terminal hit set require a second marked physical site if only one was selected. Orient marked classes oppositely. Exhaustive branch on smallest residual mask, with greedy disjoint-mask packing bound, proves the following minimum numbers of physical speeds.

|m/q|C|D|candidate signed rows|minimal masks|min physical sites|nodes (all smaller budgets included)|
|---|---:|---:|---:|---:|---:|---:|
|3/38|1|38|17|17|7|105|
|3/38|2|76|33|35|9|2992|
|3/38|3|114|50|53|7|2507|
|3/38|4|152|66|71|10|1837818|
|4/51|1|51|22|22|8|426|
|4/51|2|102|44|46|8|6646|
|4/51|3|153|66|70|10|1769539|
|4/51|4|204|88|94|8|191480|
|5/64|1|64|28|25|7|239|
|5/64|2|128|55|57|10|257990|
|5/64|3|192|83|86|7|11510|

The q64,C4 run was canceled before completion, no claim about it. Marked witnesses (folded supports; add one opposite marked site where indicated):
* 38: 3,18,13,19,7,5 + mark; 76: 3,18,17,24,13,33,19,30,35; 114: 3,18,57,51,33,45 + mark; 152: 3,18,21,25,64,65,41,62,66,23.
* 51: 4,24,17,13,10,7,9 + mark; 102: 4,24,34,38,20,18,14 + mark; 153: 4,24,9,38,75,17,15,21,33 + mark; 204: 4,24,36,68,64,40,28 + mark.
* 64: 5,32,27,21,12,11 + mark; 128: 5,30,27,6,44,16,54,26,14,59; 192: 5,12,96,27,21,75,69.

**Exact coprime multiplier removal.** If C=C_parallel C_perp, where C_parallel has only primes dividing q and gcd(C_perp,q)=1, the unconditioned cyclic-grid minimum equals that at C_parallel. Projection gives ≥. To lift an optimal configuration, multiply every speed by C_perp and use the invertible multiplication of the normalized q-phase to adjust the marked residue; then every phase on the larger grid is one on the smaller grid. Thus equality. This explains why multipliers 3 for q38 or q64, and 2 or 4 for q51, add no cost, while q-supported doubling/tripling can increase it. Primitivity is not automatic after scaling. If the smaller residue configuration admits a primitive lift, one additional spectator can be chosen by CRT with a safe q-residue and coprime to C_perp, restoring primitive modular feasibility while leaving the hit conditions untouched. This is about a prescribed grid, not a global bounded height reduction.

The small-grid certificate therefore does not by itself exclude the first gap numerator: the dyadic grid at 152 only charges ten of twelve sites. The coupled phase bank is the next step; treating 3 and 4 as independent increases is unsound.

## Exact replay

```js
function solve(q,m,C){const D=q*C,good=[];for(let r=1;2*r<=D;r++){let v=r%q;if(Math.min(v,q-v)>=m)good.push(r)}
const n=good.length;let dict=new Map();for(let a=1;2*a<=D;a++){let b=0n;good.forEach((v,i)=>{let r=a*v%D;if(q*Math.min(r,D-r)<=m*D)b|=1n<<BigInt(i)});dict.set(String(b),b)}
let masks=[...dict.values()];const pop=x=>{let n=0;while(x){x&=x-1n;n++}return n};
masks.sort((a,b)=>pop(a)-pop(b));masks=masks.filter((x,i)=>!masks.slice(0,i).some(y=>(x&y)===y));
let mark=good.reduce((a,v,i)=>{let r=v%q;return Math.min(r,q-r)===m?a|1n<<BigInt(i):a},0n);let nodes=0,solution=null;
function dfs(av,ms,budget,sel,marked){nodes++;if(!ms.length){if(marked>=2||budget>=2-marked){solution={sel:sel.map(i=>good[i]),extraMarks:2-marked};return true}return false}if(!budget)return false;
let mm=0n,best=Infinity,rs=[];for(let x of ms){let y=x&av;if(!y)return false;let k=pop(y);rs.push([y,k]);if(k<best){best=k;mm=y}}
rs.sort((a,b)=>a[1]-b[1]);let union=0n,lb=0;for(let [y] of rs)if(!(union&y)){union|=y;if(++lb>budget)return false}
while(mm){let x=mm&-mm;mm^=x;av^=x;let i=x.toString(2).length-1;if(dfs(av,ms.filter(y=>!(y&x)),budget-1,[...sel,i],Math.min(2,marked+Number(Boolean(x&mark)))))return true}return false}
for(let k=1;k<=12;k++){if(dfs((1n<<BigInt(n))-1n,masks,k,[],0))return {q,m,C,D,n,masks:masks.length,k,nodes,solution}}
return {q,m,C,D,n,masks:masks.length,k:">12",nodes};}
for(let [q,m] of [[38,3],[51,4],[64,5]])for(let C of [1,2,3,4]){if(q===64&&C===4)continue;console.log(solve(q,m,C))}
```

No global n=12 gap theorem, and no new LRC bound.
