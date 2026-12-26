# Transfer 473 — the medium-needle certificate needs the 42nd denominator

[Boxeph S124](https://github.com/eliottcassidy2000/math/commit/4309ee692ce8d196f8974f6c2c05a82f039ab464) sampled 1,066 covering 12-sets in [3,35] with both endpoints present. All were beaten by a rational witness of denominator 14,...,37. The sampled assertion is exactly true for that fixed phase; however it changes if the same safe band is seen at a different unit numerator while the physical height remains below 38.

## Complete exact finite theorem

Let V be any twelve distinct positive speeds less than 38. If M(V)=3/38 and a/38 is a reduced maximizing phase, reflection reduces a to one of 1,3,5,7,9,11,13,15,17. All twelve residues av mod38 lie in [3,35], and both endpoint residues 3 and 35 must occur (opposite slopes). Each a gives two pinned physical speeds and 31 allowable additional speed labels. Require divisibility coverage q=2,...,12 and all reduced phase masks at denominators 14,...,37 to be hit. For each mask its pinned hits can be discarded; otherwise branch on the smallest residual mask and prune using disjoint-mask count. The 10 unpinned choices are completely enumerated.

|a|pinned pair|distinct masks|minimal masks|nodes|survivors|
|---:|---|---:|---:|---:|---:|
|1|3,35|148|108|761|0|
|3|1,37|124|84|540|1|
|5|7,31|131|89|538|0|
|7|5,33|142|94|587|0|
|9|13,25|132|89|1373|3|
|11|17,21|138|91|991|0|
|13|9,29|138|93|1656|1|
|15|15,23|136|88|1400|0|
|17|11,27|140|90|947|0|

The fixed-phase a=1 source result is now exhaustive, not sampled. Its 24-denominator bank can be greedily reduced to {17,21,25,29,31,32,33,34,36,37}, 1,239 search nodes. This is a sufficient bank, not proven cardinality-minimal.

Across all nine physical phases there are exactly five surviving marked boards. None has M=3/38. All first violating reduced denominators exceed 37; in particular the medium bank is not sufficient for arbitrary phase. The full exact maxima (all denominators≤74 by opposite-slope/peak criterion) and first violating phases are:

|a|V|first beating phase|M|
|---:|---|---|---|
|3|1,4,17,19,20,22,23,28,32,34,36,37|13/42|3/17|
|9|13,18,19,20,22,23,24,25,28,31,32,37|1/41|13/50|
|9|7,13,18,19,22,23,24,25,30,31,32,37|1/41|9/55|
|9|13,14,18,19,22,23,24,25,30,31,32,37|1/41|13/50|
|13|9,19,20,22,23,24,25,28,29,31,34,37|3/40|9/46|

**The single denominator 42 eliminates all five survivors:** the first board has margin 4/42 at 13/42, the last four 5/42 at 1/42. Denominator 40 catches only the last; 41 catches the last four; 38 and 39 catch none. Thus 42 is the smallest single added denominator that discharges the full residual, and the smallest upper cutoff in the complete consecutive medium-denominator bank (even if 13,38,39,40,41 are included). The first board has its first beating reduced denominator at 42. The universal sufficient bank after a greedy deletion pass is
17, 19, 21, 23, 25, 28, 29, 31, 32, 33, 34, 35, 36, 37, 42.
It has 15 entries and closes all nine phases with nodes 869,647,615,325,1253,789,1972,905,840 respectively. No claim of optimal cardinality.

This corrects the overextension of the source's fixed-phase statement: the unit multiplication changes the physical speeds inside [37] and the other rational directions. In the pure cyclic 38-grid one can normalize a, but in a bank containing 42 the physical representatives matter. The finite bound does not exclude lifts by 38 or unbounded heights. This is distinct from the [previous marked cyclic-grid torque](https://github.com/eliottcassidy2000/each-problem/commit/fafe716d021dc33c7015d5cdd7c8b025459706ca), which intentionally forgets cross-modulus physical height.

**Numerical echo.** The exact 42 cutoff is not a numerical assumption; it is the first common extension of the medium grid. Its factorization 42=2·3·7 allows the two beating phases 1/42 and 13/42, where 13 is a unit. It matches the independent 42/40 Boolean root count from [transfer471](https://github.com/eliottcassidy2000/each-problem/commit/50673a87206538dc8f61c806b45ee79c865e065c), though the mechanisms are distinct, and the root count does not imply the witness cutoff.

## Replay

```js
function scan(a,qs,all=false){let pin=[],pool=[];for(let v=1;v<38;v++){let r=a*v%38,dist=Math.min(r,38-r);if(dist===3)pin.push(v);else if(dist>3)pool.push(v)}let n=pool.length;const gcd=(a,b)=>b?gcd(b,a%b):a;const pop=x=>{x>>>=0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};let D=new Map();function add(f,label){if(pin.some(f))return;let x=0;pool.forEach((v,i)=>{if(f(v))x|=1<<i});let k=x>>>0;if(!D.has(k))D.set(k,{x,labels:[]});D.get(k).labels.push(label)}
for(let q=2;q<=12;q++)add(v=>v%q===0,`cover${q}`);
for(let q of qs)for(let p=1;2*p<=q;p++)if(gcd(p,q)===1)add(v=>{let r=p*v%q;return 38*Math.min(r,q-r)<=3*q},`${p}/${q}`);
let masks=[...D.values()].sort((a,b)=>pop(a.x)-pop(b.x));let cs=[];for(let x of masks)if(!cs.some(y=>(x.x&y.x)===y.x))cs.push(x);let nodes=0,find=[];let select=[];
function pad(av,b){if(b===0){find.push([...pin,...select].sort((a,b)=>a-b));return !all}while(pop(av)>=b){let x=av&-av;av^=x;select.push(pool[31-Math.clz32(x)]);if(pad(av,b-1))return true;select.pop()}return false}
function dfs(av,ms,b){nodes++;if(!ms.length)return pad(av,b);if(!b)return false;let mm=0,best=99,rs=[];for(let x of ms){let y=x&av;if(!y)return false;let k=pop(y);rs.push([y,k]);if(k<best){best=k;mm=y}}rs.sort((a,b)=>a[1]-b[1]);let u=0,lb=0;for(let [y] of rs)if(!(u&y)){u|=y;if(++lb>b)return false}while(mm){let x=mm&-mm;mm^=x;av^=x;select.push(pool[31-Math.clz32(x)]);if(dfs(av,ms.filter(y=>!(y&x)),b-1))return true;select.pop()}return false}
dfs((2**n-1)|0,cs.map(v=>v.x),10);return {a,pin,n,distinct:D.size,minimal:cs.length,nodes,found:find,qs}}
const A=[1,3,5,7,9,11,13,15,17],Q=Array.from({length:24},(_,i)=>i+14);
for(let a of A)console.log(scan(a,Q,true));
let bank=Q.concat(42);for(let q of bank.slice()){let T=bank.filter(x=>x!==q);if(A.every(a=>!scan(a,T).found.length))bank=T}
console.log(bank,A.map(a=>scan(a,bank).nodes));
```

No unrestricted 3/38 exclusion, LRC, or global uniqueness proof.
