# Odd-exponent Mersenne direct inverse certificates: sharper conditional phase ceiling

This extends the [odd-exponent prefix bank](https://github.com/eliottcassidy2000/each-problem/commit/89012064a3c8cb19529a7ecd9070bf75c6fd3a0) and [cooled-endpoint prefix-overlap calculation](https://github.com/eliottcassidy2000/each-problem/commit/8da0a452e3b165630eb9b6cf3a0e9aaea902dcf7). For positive odd exponent e, put M_e=2^e−1. In the limiting odd-exponent phase measure the direct first-passage contracting inverse bank has coverage
```
1407440554/3486784401 = .403650008757... ≤ μ < .410715128.
```
This improves the preceding .428824 upper bound. Including the peer's finite additional ascent-checkpoint bank adds at most 1523750/129140163 more phase mass (its measured contribution beyond depth18), so the union of that specific finite ascent bank with the infinite direct bank has μ<.422514324. It does not bound arbitrary ascent checkpoints, or the natural density of an actual infinite union of e-dependent words. It is not an assertion of counterexamples or Collatz convergence.

## Exact direct bank
At odd e the terminal M_e≡1 mod3. Consequently any valid reverse accelerated first exponent is even. Read an inverse word from terminal y, updating (E,C) to (E+a,2^a C+3^g) after g previous steps; x=(2^E y−C)/3^g. Stop at the first 2^E<3^g. Such words are prefix-free in the inverse-word alphabet. The class y≡2^(−E)C mod3^g guarantees the integer path, and its fixed contracting slope gives a positive smaller seed eventually on that class. Since 2 generates units mod3^g, as e ranges uniformly over odd classes, M_e mod3^g ranges uniformly over the 3^(g−1) residues congruent to 1 mod3. Thus each valid first-passage class has relative phase measure 1/3^(g−1).

Enumerate only first-passage prefixes with even first count, dropping branches unable to contract by g=21 (E≤33 is necessary at completion). Insert each residue into the depth-g set, unless an already stored shorter ancestor covers it. After the entire traversal, deduplicate every remaining residue against all shorter-depth sets. Pruning is sound even if a shorter ancestor is discovered after a longer child: that later ancestor blocks the child in the final read. Every discarded child is already covered by an ancestor which stays in the union. This computes the exact disjoint cylinder sum, without assuming residue independence.

All depths through 21, including 30,824,829 DFS nodes:
[
  {
    "g": 1,
    "F": 0,
    "fresh": 0,
    "covered": "0",
    "den": "1",
    "density": 0
  },
  {
    "g": 2,
    "F": 1,
    "fresh": 1,
    "covered": "1",
    "den": "3",
    "density": 0.3333333333333333
  },
  {
    "g": 3,
    "F": 0,
    "fresh": 0,
    "covered": "3",
    "den": "9",
    "density": 0.3333333333333333
  },
  {
    "g": 4,
    "F": 1,
    "fresh": 1,
    "covered": "10",
    "den": "27",
    "density": 0.37037037037037035
  },
  {
    "g": 5,
    "F": 0,
    "fresh": 0,
    "covered": "30",
    "den": "81",
    "density": 0.37037037037037035
  },
  {
    "g": 6,
    "F": 4,
    "fresh": 2,
    "covered": "92",
    "den": "243",
    "density": 0.3786008230452675
  },
  {
    "g": 7,
    "F": 17,
    "fresh": 8,
    "covered": "284",
    "den": "729",
    "density": 0.3895747599451303
  },
  {
    "g": 8,
    "F": 0,
    "fresh": 0,
    "covered": "852",
    "den": "2187",
    "density": 0.3895747599451303
  },
  {
    "g": 9,
    "F": 64,
    "fresh": 28,
    "covered": "2584",
    "den": "6561",
    "density": 0.39384240207285476
  },
  {
    "g": 10,
    "F": 0,
    "fresh": 0,
    "covered": "7752",
    "den": "19683",
    "density": 0.39384240207285476
  },
  {
    "g": 11,
    "F": 297,
    "fresh": 124,
    "covered": "23380",
    "den": "59049",
    "density": 0.3959423529611001
  },
  {
    "g": 12,
    "F": 1499,
    "fresh": 602,
    "covered": "70742",
    "den": "177147",
    "density": 0.3993406605813251
  },
  {
    "g": 13,
    "F": 0,
    "fresh": 0,
    "covered": "212226",
    "den": "531441",
    "density": 0.3993406605813251
  },
  {
    "g": 14,
    "F": 6457,
    "fresh": 2498,
    "covered": "639176",
    "den": "1594323",
    "density": 0.4009074698163421
  },
  {
    "g": 15,
    "F": 0,
    "fresh": 0,
    "covered": "1917528",
    "den": "4782969",
    "density": 0.4009074698163421
  },
  {
    "g": 16,
    "F": 32759,
    "fresh": 12319,
    "covered": "5764903",
    "den": "14348907",
    "density": 0.4017660021073382
  },
  {
    "g": 17,
    "F": 0,
    "fresh": 0,
    "covered": "17294709",
    "den": "43046721",
    "density": 0.4017660021073382
  },
  {
    "g": 18,
    "F": 176271,
    "fresh": 64759,
    "covered": "51948886",
    "den": "129140163",
    "density": 0.4022674650023479
  },
  {
    "g": 19,
    "F": 981997,
    "fresh": 353912,
    "covered": "156200570",
    "den": "387420489",
    "density": 0.40318097373523265
  },
  {
    "g": 20,
    "F": 0,
    "fresh": 0,
    "covered": "468601710",
    "den": "1162261467",
    "density": 0.40318097373523265
  },
  {
    "g": 21,
    "F": 4622360,
    "fresh": 1635424,
    "covered": "1407440554",
    "den": "3486784401",
    "density": 0.40365000875773965
  }
]
At g18 this independently reproduces Euler's 51,948,886/129,140,163. The new g19 and g21 classes number 353,912 and 1,635,424.

## Tail conditioned on the first count
Unlike unconditional first-passage estimates, start the count DP with A_0(0)=1 and constrain the first count to be even. For g>1 keep A_g(e)=1[2^e>=3^g]Σ_(d<e)A_(g−1)(d), F_g=Σ_(2^e<3^g)Σ_(d<e)A_(g−1)(d). At g=1 set odd e entries to zero. Through g=500, cumulative exponent cutoff 793 is safe, as in the cooled-endpoint proof. Sum the actual prefix union to g21 plus all F_g/3^(g−1) for g22..500. The exact rational result has ceiling 410715127493049/10^15. 

The geometric tail from the [earlier proof](https://github.com/eliottcassidy2000/each-problem/commit/8da0a452e3b165630eb9b6cf3a0e9aaea902dcf7) applies unchanged except for relative odd phase measure. An iid positive count has probability (5/8)(3/8)^(a−1); each first passage of length g weighs > (211/600)^g, and the first-passage event family remains prefix-free. Hence tail g≥501 costs at most 3(200/211)^501<6.725·10^−12. The exact upper rational comparison is <410715128/10^9. No estimate of conditional individual trajectory frequencies is used.

## Standalone replay
```javascript
const H=21,Ecap=33,p3=Array.from({length:501},(_,i)=>3n**BigInt(i));
const three=Array.from({length:H+1},(_,i)=>Number(p3[i]));
const two=Array.from({length:Ecap+1},(_,i)=>2**i);
const banks=Array.from({length:H+1},()=>new Set());
let nodes=0;
function dfs(g,e,C){
 nodes++;
 if(g&&two[e]<three[g]){
  let y=C%three[g];
  for(let j=0;j<e;j++) y=(y+(y%2)*three[g])/2;
  if(y%3!==1)throw Error("first count");
  for(let h=1;h<g;h++)if(banks[h].has(y%three[h]))return;
  banks[g].add(y);return;
 }
 if(g===H)return;
 const cap=Ecap-e-(H-g-1);
 for(let a=g===0?2:1;a<=cap;a+=g===0?2:1)dfs(g+1,e+a,two[a]*C+three[g]);
}
dfs(0,0,0);
let covered=0n;
for(let g=1;g<=H;g++){
 let fresh=0;
 for(let y of banks[g]){
  let old=false;
  for(let h=1;h<g;h++)if(banks[h].has(y%three[h])){old=true;break;}
  if(!old)fresh++;
 }
 covered=3n*covered+BigInt(fresh);
 if(g===18&&covered!==51948886n)throw Error("depth18");
}
if(covered!==1407440554n||nodes!==30824829)throw Error("depth21");
// Every arithmetic integer in the DFS is exact in Number: along
// an active prefix each earlier exponent sum has 2^E>=3^g,
// so the carry sum is bounded by 21*2^33+3^20<2^53.
// Modular half involves at most 2*3^21<2^53.
const P2=Array.from({length:794},(_,i)=>2n**BigInt(i)),F=[];
let A=[1n];
for(let g=1;g<=500;g++){
 let next=Array(794).fill(0n),s=0n,f=0n;
 for(let e=1;e<=793;e++){
  s+=A[e-1]??0n;
  let v=g===1&&e%2?0n:s;
  if(P2[e]<p3[g])f+=v;else next[e]=v;
 }
 F[g]=f;A=next;
}
let den=p3[499],num=covered*p3[500-H];
for(let g=H+1;g<=500;g++) num+=F[g]*p3[500-g];
const tn=3n*200n**501n,td=211n**501n;
if(!(3n**41n<2n**65n))throw Error("alpha");
if(!(5n**41n*3n**24n*600n**41n>211n**41n*8n**65n))throw Error("weight");
if(!((num*td+tn*den)*1000000000n<410715128n*den*td))throw Error("upper");
console.log("exact odd-phase bracket",Number(covered)/3486784401,.410715128);
```

Connections: [literal ascent gate](https://github.com/eliottcassidy2000/each-problem/commit/8749bfa9091635265f10686fe4ddf691bd428e3e), [quadratic physical checkpoint horizon](https://github.com/eliottcassidy2000/each-problem/commit/03f2ede6d979a566bad4112d52bb67d574d4387d), [shorter-even-rung compiler](https://github.com/eliottcassidy2000/each-problem/commit/8828e429d7115346ca29a7ecd9070bf75c6fd3a0). The direct bank has a fixed-word prefix obstruction even though different meeting points may require unbounded lengths or carry patterns.
