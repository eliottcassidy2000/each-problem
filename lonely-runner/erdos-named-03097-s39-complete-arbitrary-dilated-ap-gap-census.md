# Named transfer 815: complete first-gap census on all eight-term AP cores at height 64

Source KPS July 6 S39 [receipt](https://github.com/eliottcassidy2000/math/commit/afe1cb34d59be59c6af9131a871674849c02f541), [reflection](https://github.com/eliottcassidy2000/math/blob/afe1cb34d59be59c6af9131a871674849c02f541/07-reflections/order-3-members-are-dilated-aps-kps-S39.md), both scripts and outputs read. The S39 dilated-AP search was not exhaustive: its source subsamples the lexicographic combinations when there are more than 4000, and restricts starts and spacing. Replace this by a complete hitting-set classification over arbitrary AP starts, lengths 8..11 and spacings (including 1), with all remaining distinct positive speeds <=64. This proves the claimed scope without sampling, and extends it.

## Result

Every twelve-element subset S of [1,64] containing an eight-term AP and having M(S)<=2/25 is a dilation of {1,...,12} (d=1,...,5), or a dilation of {1,...,11,24} (d=1,2). The former have M=1/13 and latter 2/25. Thus the entire strict first gap (1/13,2/25), including 4/51 and 5/63, is excluded in this physical family. If gcd(S)=1 only the two undilated sets survive. Any set containing a >=8-term AP contains one of the cores enumerated below; longer APs need not be tested separately but are retained as independent checks.

This extends [S38](https://github.com/eliottcassidy2000/each-problem/commit/dfd9ae60c6e64b150eac5c6c682c9141a99e4fe4) to a different structured family. The peer exact inverse Goddyn–Wong ladder [conductor](https://github.com/eliottcassidy2000/each-problem/commit/84b2a7af4d3a6b234a1c201be5c74508cd001d44) rules out both target values at arbitrary height in that other family; this result permits arbitrary translations and spacings of the AP core, at a finite height.

## Proof of finite reduction

Set h=2/25 and W=64. For a nonempty speed set, the minimum distance is a continuous piecewise-linear function on the circle. Its positive maximum is at a kink or an intersection of opposite signed slopes. Every such time has reduced denominator <=2W: single-runner kinks have denominator dividing 2v, and opposite-slope crossings solve (u+v)t=integer. So the bank of all reduced rational times a/d, 0<a<=d/2, d<=2W suffices for an exact maximum. Reflection supplies the other half.

For each core AP A, let U=[1,W] minus A. At each trial time with every core runner STRICTLY above h, define a mask B_t={u in U: ||ut||<=h}. The completion S with r=12-|A| distinct extra speeds has M(S)<=h if and only if its extras hit every B_t. This is exact, not a statistical heuristic. Drop superset masks; from the first as-yet-unhit minimal mask branch on all its members. Each recursive step spends a new speed, and when all masks are hit add every remaining choice to reach exactly r. Memoize selected masks. All hitting sets are reached because any successful completion must choose a member of the first unmet mask. Empty masks would force elimination (none in this replay). Deduplicate completed whole speed sets. Re-evaluate each using the full rational bank.

## Replay

The complete enumeration returned 855 AP cores, 91,751 minimal mask total, 376,973 distinct DFS states summed across cores, exactly seven sets. All speed and time arithmetic is integer; bitsets are BigInt. The 7 sets are the stated dilations. Independent target-specific peak filter using denominators multiple 51 or 63 on spacing 2..7 gave 3899 and 4914 core/peak cases at height 64 (no survivors at either target). The more general full gap census below is stronger.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const W=64,p=2,q=25;
let times=[];
for(let d=2;d<=2*W;d++)for(let a=1;a<=d/2;a++)
 if(gcd(a,d)===1)times.push([a,d]);
const lo=(x,a,d)=>{let r=x*a%d;return Math.min(r,d-r)};
const pop=b=>b.toString(2).replace(/0/g,"").length;
let cores=0,zero=0,nodes=0,masks=0,candidates=new Set();
for(let L=8;L<=11;L++)
 for(let step=1;1+(L-1)*step<=W;step++)
 for(let a0=1;a0+(L-1)*step<=W;a0++){
 const A=Array.from({length:L},(_,i)=>a0+i*step);
 const pool=Array.from({length:W},(_,i)=>i+1).filter(x=>!A.includes(x));
 const r=12-L;cores++;let bank=[];
 for(const [a,d] of times){
  if(A.every(x=>lo(x,a,d)*q>p*d)){
   let b=0n;
   pool.forEach((x,i)=>{if(lo(x,a,d)*q<=p*d)b|=1n<<BigInt(i)});
   bank.push(b);
  }
 }
 let set=[...new Set(bank)];
 if(set.includes(0n)){zero++;continue;}
 set.sort((b,c)=>pop(b)-pop(c));
 let minimal=[];
 for(let b of set)if(!minimal.some(c=>(b&c)===c))minimal.push(b);
 masks+=minimal.length;let seen=new Set();
 function complete(mask,budget,idx){
  if(!budget){
   candidates.add(A.concat(pool.filter((_,i)=>Boolean(mask&(1n<<BigInt(i))))).sort((x,y)=>x-y).join(","));
   return;
  }
  for(let i=idx;i<pool.length;i++)
   if(!(mask&(1n<<BigInt(i))))complete(mask|(1n<<BigInt(i)),budget-1,i+1);
 }
 function dfs(mask,budget){
  if(seen.has(mask))return;seen.add(mask);nodes++;
  let b=minimal.find(c=>(mask&c)===0n);
  if(b===undefined){complete(mask,budget,0);return;}
  if(!budget)return;
  for(let bits=b;bits;bits&=bits-1n)dfs(mask|(bits&-bits),budget-1);
 }
 dfs(0n,r);
}
let vals=[];
for(const s of candidates){
 const A=s.split(",").map(Number);let bn=0,bd=1;
 for(const [a,d] of times){
  let m=Math.min(...A.map(x=>lo(x,a,d)));
  if(m*bd>bn*d){bn=m;bd=d;}
 }
 vals.push({A,s:[bn/gcd(bn,bd),bd/gcd(bn,bd)]});
}
console.log({cores,zero,masks,nodes,count:candidates.size,vals});
if(cores!==855||masks!==91751||nodes!==376973||candidates.size!==7)throw Error("counts");
```

## Archive lenses

- [Relative prime-phase observer margin](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c): exact separation is obtained by retaining the marks rather than a single noisy statistic. Here we omit no candidate times.
- [Dodecahedral cuff cover](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd): a quotient loses an orientation unless the port is marked. Here the AP start, spacing, and full extra-speed masks are kept before taking the global union.
- [Exact two-scale tripartite book stability](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1): a scalar aggregate can have a different behavior on a boundary. Here the two endpoint levels are verified separately and not counted as gap members.

No conclusion about arbitrary 12-speed sets or unbounded translated APs. The next natural reduction is to use the peer longest-strip/retained-union bound to remove the extra-runner height constraint for a fixed translated AP core. The archived N=6 witness {1,5,6,11,16,17} still illustrates the necessity of checking deeper orders, but its proposed universal dilated-AP characterization does not follow from one witness.
