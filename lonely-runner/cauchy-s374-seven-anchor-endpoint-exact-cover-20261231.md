# S374: exact endpoint-feedback exclusion at the seven-anchor boundary

Source: [S374 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59869-L59878), [full feedback run](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lonely_runner_feedback_cycle_s374.out), [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-feedback-cycle-s374.md). The old endpoint-pressure loop adds protectors and then creates new endpoints. Our [S373 invariant](https://github.com/eliottcassidy2000/each-problem/commit/dae256114444b4c1fa9a35a042f8a17daa6f0a68) handled one coprime anchor. Here the full first saturation boundary closes for a restricted infinite family.

**Theorem.** Put A={1,...,13} minus {6}. Any 13-speed set formed from a subset of 7A and at most seven positive distinct nonmultiples of 7 has a lonely time at threshold 1/14. There must be at least six speeds from 7A. The anchors are unbounded; no assumption of primitivity. This is not general LRC14.

## 1. Fewer than seven anchors

Let u be any phase safe for A. Consider t_j=(u+j)/7, j=0,...,6. All scaled core speeds are safe at every lift. Each anchor a (7 does not divide a) forbids exactly one of the seven lifts unless au is half-integral, in which case it strictly forbids none. Hence at most six anchors cannot block all lifts. Seven anchors are the first possible saturation, and they must each name a different forbidden lift at every u safe for A.

## 2. The unit register is a 21-site exact cover, not independent labels

At the six isolated phases k/14 for k coprime to 14, the 42 lifts are the unit fractions n/98. Reflection reduces them to the 21 classes of units modulo 49, up to sign. An odd anchor a forbids the three pair-classes with an*a mod49 equal, up to sign, to 1,3,5 (equivalently, a*n mod98 is ±1,±3,±5). An even anchor a=2b forbids the classes with bn mod49 equal up to sign to 1,2,3. Thus seven anchors that block all 42 points must tile the multiplicative group (Z/49)^*/±1 by these two translated triples. The primitive generator 3 gives log sets {0,1,8} and {0,5,1} modulo 21.

The exact-cover bank has **27 tilings**: three using only odd tiles, 21 with exactly three even tiles, and three using only even tiles. This counts marked tile-pattern sets modulo 49 up to sign separately for each parity, not actual unrestricted speeds. Exact cover is a necessary condition, not a lonely-runner disproof.

## 3. Continuous components reduce all unbounded speeds to 133

From S373, two independent closed safe core intervals are [29/182,9/56] and [29/168,27/154], plus their reflections. The longest has width 5/1848. If an anchor has au half-integral anywhere in one of them, it forbids no lift there, and the other six cannot block all seven. Thus a>=370 is impossible for a counterexample: its image of the longest interval has length >1. For any remaining a<=369, reject if a is a multiple of seven or either closed interval contains such a half-integral phase. Otherwise the unique forbidden lift is constant throughout each interval and is read by
`a*j + floor(a*u+1/2) == 0 mod 7`.
The reflected intervals add no further constraints because the entire safe condition is reflection invariant.

Exactly 133 anchors survive. Each now covers three distinguished marks in the 21-site unit register and one mark in each seven-site interval register. A saturating bank of seven anchors therefore exactly covers 35 named positions. Exact-cover replay gives only these five actual speed banks:
- 1, 15, 74, 139, 142, 144, 149
- 9, 19, 33, 37, 145, 173, 201
- 9, 19, 37, 75, 131, 145, 201
- 3, 25, 31, 81, 137, 151, 207
- 3, 25, 31, 39, 151, 179, 207

## 4. Closing every surviving bank using the endpoint budget

For each bank B above and each a in B, take a*u=z+1/2, 0<=z<a, and scan the seven lifts. At any such u the anchor a is inactive; at least one lift is safe for all B. For that physical lift retain the twelve-bit core mark, the set of i in A safe at u. This mark certifies *every* six-core subset contained in it. Exact integer arithmetic uses r=v*N mod D and 14 min(r,D-r)>=D for t=N/D.

The five banks each certify all binom(12,6)=924 core choices. A compressed witness bank needs just 10, 8, 8, 8, 8 phases respectively (the greedy first-new-subset receipts below). Thus none of the actual surviving anchor banks is a counterexample. Across five banks, 4,620 full subset certificates are checked by named containment rather than individual trajectory searches.

- 1,15,74,139,142,144,149: 1/14 (mask 2741); 61/210 (mask 4092); 33/210 (mask 3839); 95/210 (mask 3071); 97/210 (mask 2039); 41/210 (mask 3519); 43/210 (mask 4063); 155/1036 (mask 4094); 159/1036 (mask 2047); 461/1036 (mask 3967)
- 9,19,33,37,145,173,201: 1/126 (mask 4094); 3/126 (mask 3071); 77/126 (mask 3551); 25/126 (mask 2031); 5/266 (mask 4031); 159/266 (mask 3583); 9/266 (mask 4087); 125/266 (mask 4063)
- 9,19,37,75,131,145,201: 19/126 (mask 4094); 3/126 (mask 3071); 23/126 (mask 3551); 43/126 (mask 2031); 5/266 (mask 4031); 83/266 (mask 3583); 9/266 (mask 4087); 125/266 (mask 4063)
- 3,25,31,81,137,151,207: 1/42 (mask 3071); 201/350 (mask 4088); 53/350 (mask 4094); 55/350 (mask 3839); 107/350 (mask 4063); 9/350 (mask 3583); 61/350 (mask 3967); 63/350 (mask 4087)
- 3,25,31,39,151,179,207: 1/42 (mask 3071); 151/350 (mask 4088); 53/350 (mask 4094); 55/350 (mask 3839); 107/350 (mask 4063); 59/350 (mask 3583); 61/350 (mask 3967); 13/350 (mask 4087)

## Reproducibility

The following exact integer JS enumerates all marked tiles by choosing an uncovered bit with fewest disjoint options, then verifies all six-core subsets. All products in these fixed banks are well within exact-integer double precision; masks outside 32-bit use BigInt.
```javascript
const norm=x=>{x=(x%49+49)%49;return Math.min(x,49-x)};
const V=Array.from({length:24},(_,i)=>i+1).filter(x=>x%7);
const I=[[29,182,9,56],[29,168,27,154]];
const T=[];
for(let typ=0;typ<2;typ++)for(let a of V){
 const S=V.filter(x=>(typ?[1,2,3]:[1,3,5]).includes(norm(a*x)));
 T.push({typ,a,mask:S.reduce((m,x)=>m|(1<<V.indexOf(x)),0)});
}
function covers(masks,bits){
 const full=(1n<<BigInt(bits))-1n,by=Array.from({length:bits},(_,i)=>masks.filter(x=>x.m&(1n<<BigInt(i))));
 const sol=[];function go(mask,ch){
  if(mask===full){sol.push(ch);return}
  let best=null;
  for(let i=0;i<bits;i++)if(!(mask&(1n<<BigInt(i)))){
   let cur=by[i].filter(x=>!(x.m&mask));if(!cur.length)return;
   if(best===null||cur.length<best.length)best=cur;
  }
  for(let x of best)go(mask|x.m,[...ch,x]);
 }go(0n,[]);return sol;
}
let base=covers(T.map(t=>({...t,m:BigInt(t.mask)})),21),hist={};
for(let b of base){let k=b.reduce((s,t)=>s+t.typ,0);hist[k]=(hist[k]||0)+1}
if(base.length!==27||hist[0]!==3||hist[3]!==21||hist[7]!==3)throw Error("unit tiling");
let tiles=[];
for(let a=1;a<=369;a++){
 if(a%7===0)continue;
 let labels=[];
 for(let [p,q,r,s] of I){
  // All integer inputs below are <2^53; floor/ceil of these exact rational expressions is safe.
  if(Math.ceil((2*a*p-q)/(2*q))<=Math.floor((2*a*r-s)/(2*s))){labels=[];break}
  let nearest=Math.floor((2*a*p+q)/(2*q)),j=0;
  while((a*j+nearest)%7!==0)j++;
  labels.push(j);
 }
 if(labels.length!==2)continue;
 let typ=a%2?0:1,b=norm(typ?a/2:a),tile=T.find(t=>t.typ===typ&&t.a===b);
 tiles.push({a,m:BigInt(tile.mask)|(1n<<BigInt(21+labels[0]))|(1n<<BigInt(28+labels[1]))});
}
const banks=covers(tiles,35).map(b=>b.map(x=>x.a).sort((a,b)=>a-b));
if(tiles.length!==133||banks.length!==5)throw Error("continuous endpoint tiling");
const A=[1,2,3,4,5,7,8,9,10,11,12,13];
const pop=x=>x.toString(2).replace(/0/g,"").length;
const subsets=Array.from({length:4096},(_,i)=>i).filter(x=>pop(x)===6);
const safe=(v,n,d)=>{let r=(v*n)%d;return 14*Math.min(r,d-r)>=d};
for(let B of banks){
 let found=new Set;
 for(let a of B)for(let z=0;z<a;z++){
  let n=2*z+1,d=2*a;
  for(let j=0;j<7;j++){
   let N=n+j*d,D=7*d;
   if(!B.every(b=>safe(b,N,D)))continue;
   let M=0;for(let i=0;i<A.length;i++)if(safe(A[i],n,d))M|=1<<i;
   for(let s of subsets)if((s&M)===s)found.add(s);
  }
 }
 if(found.size!==924)throw Error("six-core escape");
 console.log(B.join(","),found.size);
}
console.log("PASS",base.length,tiles.length,banks.length,subsets.length);
```

## Structural transfer

The [joint switching legality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md) motivates retaining each endpoint slot instead of independent cover counts. The named unit-register cover is the same finite obstruction type as the peer's [rank-three Paley receiver](https://github.com/eliottcassidy2000/each-problem/commit/68043ecfeda49023f254a972c770e0a4196df39a), though geometric incidence there and multiplicative residue tiles here are different objects. The three additional archive lenses are the [marked CRT denominator families](https://github.com/eliottcassidy2000/math/commit/fd5a9aabebbc96bdbe9b54e65dfe64bc793ac3d2), [paired endpoint tile classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), and [independent modes versus literal no-revisit](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). The explicit endpoint switch is why the finite scalar tile cannot settle the physical problem alone. The theorem is restricted to the indicated 7-scaled core; the next problem is whether an eighth nonmultiple can close all named fibers or whether its extra redundancy creates another interval budget.
