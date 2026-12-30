# Fano divisor-board marginals versus the physical five-tournament Hamilton count

2026-12-30. Exact finite selector test for the seven nonzero binary trits plus three extension bits of the ten-coordinate divisor board. Set the seven site flags b_v∈{0,1}, v∈F2³\{0}, and three independent extension flags. Use the seven Fano-complement marginals M_u=Σ_{v:u·v=1} b_v. The Fano matrix B has BB^T=2I+2J and B^{-1}=B^T/2−J/4. The full board is ten bits, hence can be identified bijectively with the ten named arcs of K5. We ask whether a fixed subset of joint marginals plus the three known extension bits determines H, not whether it recovers the whole board.

## One missing row: the exact pair test

If all but row u are known, the difference of any two compatible binary flag vectors lies in ker of those six rows, the span of B^{-1}e_u. Multiplying by 4 makes this vector ±1 at EVERY site, so the only nontrivial collision is the pair b=B_u^T and 1−B_u^T. Thus row u is redundant for H iff their Hamilton counts agree for all eight extension choices. This criterion requires an actual assignment of sites to named arcs, not just the ten-bit dimension.

Use K5 as two circulant rails; bit i on rail k gives arc i→i+k (k=1,2), with zero reversing orientation. Let E be any three marked extension arcs, R the complementary seven, U any four of R (the positive sites of a row). The exact comparison is H(U∪e) versus H((R\U)∪e) for each e⊆E. Across all 120·35=4200 patterns, 33,600 comparisons:
  number of unequal H comparisons out of eight: 0,4,6,8
  number of patterns: 75,515,1540,2070.
All 75 redundant patterns have extension graph a triangle (55 patterns) or a 3-star (20 patterns). None with another extension degree pattern is redundant. Thus a missing row need not always lose H, even though it always loses popcount/debt (4 versus3), or complete word recovery.

## Sharp fixed-row budget over every placement of the Fano design

Modulo permuting the seven rows, there are 7!/168=30 distinct Fano-complement designs on seven labeled sites. For all 120 extension sets and 30 designs (3600 placements), compute the subset of individually redundant rows using the above pair test. The exact numbers with 0,1,2,3,4 individually redundant rows are 3310,170,90,20,10. Yet **not a single placement permits omitting TWO rows jointly** while always determining H from the other five and all three extension bits! Every valid omission bank is contained in the set of individually redundant rows, so only those subsets need checking. For each such proposed omission, group all 128 site masks by preserved integer marginals, and compare H for every mask in that group at each of eight extension values.

Exactly 290 of 3600 placements allow six joint rows; the other 3310 need all seven. A placement allowing six: E mask35, remaining seven arcs ordered by ascending bit, Fano-complement row masks [30,45,51,75,85,102,120] in that local order. Row120 may be omitted. Row102 individually redundant as well, but the pair cannot be omitted together. This exposes why one-row redundancy does not automatically compose: omitting two opens a two-dimensional kernel and new noncomplementary collisions.

This is the GLOBAL fixed-bank budget when the extension bits are supplied. It does not assert an analogous adaptive raw-site budget; Euclid's raw-site three-bit theorem for popcount is a different observation model, and unrestricted norm queries are different again.

## Exact replay in JS

```js
const ps=a=>a.length?a.flatMap((v,i)=>ps(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]];
const P=ps([0,1,2,3,4]),pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
let H=Array.from({length:1024},(_,z)=>{let A=Array.from({length:5},()=>Array(5).fill(0));for(let k=1;k<=2;k++)for(let i=0;i<5;i++){let j=(i+k)%5;A[i][j]=z>>(5*(k-1)+i)&1;A[j][i]=1-A[i][j]}return P.filter(p=>p.slice(0,4).every((v,i)=>A[v][p[i+1]])).length;});
let hist={},red=new Set(),checks=0,degtype={};
for(let E=0;E<1024;E++){if(pop(E)!==3)continue;let R=1023^E;
 for(let U=R;U;U=(U-1)&R){if(pop(U)!==4)continue;let d=0;
  for(let e=E;;e=(e-1)&E){d+=Number(H[U|e]!==H[(R^U)|e]);checks++;if(!e)break;}
  hist[d]=(hist[d]??0)+1;
  if(!d){red.add(E+","+U);let D=Array(5).fill(0);for(let b=0;b<10;b++)if(E>>b&1){let i=b%5,j=(i+1+Math.floor(b/5))%5;D[i]++;D[j]++;}let s=D.sort((a,b)=>b-a).join("");degtype[s]=(degtype[s]??0)+1;}
 }
}
if(checks!==33600||JSON.stringify(hist)!==JSON.stringify({0:75,4:515,6:1540,8:2070})||degtype["22200"]!==55||degtype["31110"]!==20)throw Error("single");
let base=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>pop((i+1)&(j+1))%2<<j).reduce((s,x)=>s|x,0)), DMap=new Map();
for(let p of ps([0,1,2,3,4,5,6])){let rows=base.map(x=>p.map((y,i)=>x>>i&1?1<<y:0).reduce((a,b)=>a|b,0)).sort((a,b)=>a-b);DMap.set(rows.join(","),rows);}
if(DMap.size!==30)throw Error("design");
let histRed={},histMin={};
for(let E=0;E<1024;E++){if(pop(E)!==3)continue;let rem=1023^E,rs=Array.from({length:10},(_,i)=>1<<i).filter(x=>rem&x),embed=Array.from({length:128},(_,b)=>rs.reduce((v,x,i)=>v|(b>>i&1?x:0),0));
 for(let D of DMap.values()){let redidx=0;for(let i=0;i<7;i++)if(red.has(E+","+embed[D[i]]))redidx|=1<<i;
  let c=pop(redidx);histRed[c]=(histRed[c]??0)+1;let best=0;
  function works(omit){let map=new Map();for(let b=0;b<128;b++){let key=0;for(let j=0;j<7;j++)if(!(omit>>j&1))key=key*5+pop(b&D[j]);let a=map.get(key);
    if(a===undefined){map.set(key,b);continue;}
    for(let e=E;;e=(e-1)&E){if(H[embed[b]|e]!==H[embed[a]|e])return false;if(!e)break;}
   }return true;}
  for(let omit=redidx;omit;omit=(omit-1)&redidx)if(pop(omit)>best&&works(omit))best=pop(omit);
  histMin[7-best]=(histMin[7-best]??0)+1;
 }
}
if(JSON.stringify(histRed)!==JSON.stringify({0:3310,1:170,2:90,3:20,4:10})||JSON.stringify(histMin)!==JSON.stringify({6:290,7:3310}))throw Error("joint");
```

This is an exhaustive count of all placements; labels of the seven marginal rows do not matter for the optimal fixed subset. Three archive lenses: [difference-set coverage vs homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [quadratic cut-fiber count](https://github.com/eliottcassidy2000/math/commit/b40634e74b9c18a829f5b801183511965bee3a8b), [joint simplex read frontier](https://github.com/eliottcassidy2000/math/commit/caa3856f422d1c063b9049723a839bf7b742a0fd). Peer [raw-bit repair of prime marginals](https://github.com/eliottcassidy2000/each-problem/commit/73c8ea812c24f8a41629395f5d0d4e0ceda8a747) is a different exact observation model. No universal Chan–Pak selector or Collatz proof asserted.
