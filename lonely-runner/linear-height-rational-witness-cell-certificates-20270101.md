# S87: linear-height rational certificates within every open witness cell

2027-01-01 archive transfer. Personally read the [actual S87 coordination checkpoint](https://github.com/eliottcassidy2000/math/commit/50d684474cadf6c2bb3110694d993e9419044ff1) and [its source](https://github.com/eliottcassidy2000/math/blob/50d684474cadf6c2bb3110694d993e9419044ff1/comms/POKE-COORDINATION.md#L1-L60), including the three concrete p0 wrappers and the still-conditional finite-ruler budget in [LRCWitnessPartA](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessPartA.lean). The checkpoint reports clean builds; no fresh Lean kernel replay is claimed. This extends the concrete witness carrier, not the unresolved finiteRho/Part-A semantic handoff.

## The shared denominator bank

Take E finite integer offsets anchored at zero, all nonzero retained speeds P, q>=2. Let W be those x for which the phases frac(ex) have a cyclic gap strictly >1/q and every retained distance to an integer is strictly >1/(2q). Replacing weak retained inequalities by strict ones changes Lebesgue measure by zero because P is finite and nonzero. Define the nonzero integer rate bank R={|a-b|:a,b in E,a!=b} union {2|p|:p in P}. Assume R nonempty. All changes in phase order, gap comparison, and retained safe flags occur among grid walls j/(qr), r in R, j=0,...,qr. Indeed phase collisions and gap threshold equations have (a-b)x congruent to 0 or ±1/q; retained walls have px congruent to ±1/(2q). Thus W is constant on every open wall cell, and positive measure implies at least one good open cell.

For consecutive wall endpoints a/b<c/d in reduced rational form, the strict mediant (a+c)/(b+d) lies inside. Since b divides some qr and d divides some qs, b+d<=q(r+s)<=2q max R. Therefore EVERY positive witness cell contains an interior, physically marked rational phase of denominator at most 2q max R. The bound is linear in span and retained speed, even when the cell width is quadratic-small. This is an alternative *existential clock* certificate; it does not guarantee the grid of an externally specified Vmax hits the cell.

The exact minimum denominator in a literal open cell is characterized by the first k with floor(ka/b)+1 <= ceil(kc/d)-1. No factoring or real approximation is needed. This search terminates by k<=b+d. If both endpoints are Farey neighbors (bc-ad=1), the mediant is the unique smallest-denominator fraction in the interval: writing an interior primitive vector as a positive integral combination of (a,b),(c,d) follows from determinant ±1. For arbitrary cells the bounded inequality is exact, while the mediant remains a sufficient certificate, not necessarily minimal.

## Fixed ruler distinction

Let L=max_{r,s in R} lcm(r,s). Any two distinct wall points are separated by at least 1/(qL), since their difference is a nonzero integer multiple of the reciprocal least common denominator. Thus any integer ruler M>qL hits every good open wall cell even for arbitrary translated grid origin (strict length>1/M). A chosen rational witness u/v yields unshifted grid witnesses for every M divisible by v, without this quadratic-size universal bound. The linear certificate and fixed-ruler cutoff answer different questions. In particular there is no license to substitute a convenient denominator for the prescribed physical Vmax in the archived assembly.

## Exact replay

For q=7, all 386 anchored subsets E of [0,10] of size at least 7, P={1,2,3}, had 53728 good open wall cells; all mediants directly satisfy every strict predicate, and exact minimal interior denominators were independently scanned. Largest smallest denominator of an individual cell was 79 (one example E={0,1,2,3,4,5,10}); all banks had at least one witness of denominator <=4. AP8/odd-six bank from S86g2: 126 good cells, minimum witness denominator 2, maximum per-cell minimum 87. AP12/P={1}: 130 good cells, minimum denominator 2, maximum per-cell minimum 83. The latter small denominators are for these exact banks and do not imply any all-shape result. In all scans computations stayed in safe integer range; the mathematical algorithm uses exact integers at arbitrary height.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function witnesses(E,P){
 const R=[...new Set([...E.flatMap(a=>E.map(b=>Math.abs(b-a))).filter(Boolean),...P.map(p=>2*p)])];let L=R.reduce((a,r)=>lcm(a,7*r),1);let cuts=new Set([0,L]);for(let r of R)for(let j=1;j<7*r;j++)cuts.add(L/(7*r)*j);cuts=[...cuts].sort((a,b)=>a-b);
 function good(x,d){const mod=y=>(y%d+d)%d;let ph=[...new Set(E.map(e=>mod(e*x)))].sort((a,b)=>a-b);return P.every(p=>14*mod(p*x)>d&&14*mod(p*x)<13*d)&&ph.some((a,i)=>7*((ph[i+1]??d)-a)>d)}
 let components=0,cells=0,minMed=Infinity,largestMed=0,largestFirst=0;
 for(let i=1;i<cuts.length;i++){let a=cuts[i-1],b=cuts[i];if(!good(a+b,2*L))continue;cells++;let g1=gcd(a,L),g2=gcd(b,L),num=a/g1+b/g2,den=L/g1+L/g2;if(!good(num,den))throw Error("med");let g=gcd(num,den);minMed=Math.min(minMed,den/g);largestMed=Math.max(largestMed,den/g);let first=0;for(let q=1;q<=den;q++){let lo=Math.floor(q*a/L)+1,hi=Math.ceil(q*b/L)-1;if(lo<=hi){first=q;break}}if(!first)throw Error("first");largestFirst=Math.max(largestFirst,first)}
 let min=0;for(let q=1;q<=14*Math.max(...R);q++){if(Array.from({length:q-1},(_,i)=>i+1).some(x=>good(x,q))){min=q;break}}
 if(Boolean(min)!==Boolean(cells))throw Error("existence");
 return {E,P,L,gridCells:cuts.length-1,cells,min,minMed:cells?minMed:0,largestMed,largestFirst}
}
let rows=0,cells=0,maxFirst=0,maxMin=0;
for(let mask=0;mask<1<<10;mask++){
 let E=[0,...Array.from({length:10},(_,i)=>i+1).filter((_,i)=>mask>>i&1)];
 if(E.length<7)continue;
 let r=witnesses(E,[1,2,3]); rows++; cells+=r.cells;
 maxFirst=Math.max(maxFirst,r.largestFirst);
 maxMin=Math.max(maxMin,r.min);
}
console.log({rows,cells,maxFirst,maxMin});
```

Source guardrail: a finite witness in this one-dimensional carrier is not a solution to the actual LRC14 statement unless the remaining shape/finite-Part-A hypotheses have been supplied.
