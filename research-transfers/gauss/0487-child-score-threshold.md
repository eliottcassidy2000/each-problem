# Transfer 487 — the order-eight H3 deletion failure sits on a score threshold

Source [Opus S57: outdegree correlation](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2). In its census, root outdegree alone had a weak nonmonotone correlation. We keep the entire score list of the actual child and the literal port subset.

## Exact finite result (distinct-vertex convention, F2)

Start with one representative of each 7-vertex tournament with dim H3=1 over F2. There are 32. Add a marked vertex v, beating a nonempty proper subset W of the seven old vertices. Keep exactly the extensions with dim H3(parent)=1. There are 2,704 labelled port choices across the 32 fixed child representatives (not rooted-isomorphism classes). Let
```
gap(W)= min_{w in W} d_child(w) - max_{u not in W} d_child(u).
```
The complete census is:

| gap | injective | zero |
|---:|---:|---:|
|-4|402|0|
|-3|550|0|
|-2|1214|0|
|-1|444|0|
|0|80|10|
|1|0|4|

Thus all 14 zero maps lie among 94 score-upper-set ports; all four strictly separated ports kill. A tied threshold is not sufficient. The full parent score multiset AND the child isomorphism class determine the outcome on this finite scope; merely the child class and root outdegree do not (12 mixed child-degree bins). This is narrower than an all-order or all-characteristic claim, and counts a different sample from the archive.

Proof of the computation: the [four-stack inclusion formula](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) gives the kernel rank from raw columns, forbidden rows, and rows through v. We enumerated all 456 child classes by adding one new vertex at a time then minimizing the adjacency integer over permutations within each score group; sorting the score groups fixes their order. The bit order is i<j row-major, 1 means i→j, and port bit i means v→i. The 32 child masks are:
```
139266,559106,131074,140290,592130,524292,524564,524548,559681,16936,557604,413834,116961,151698,133666,566401,415818,581825,624770,22097,155786,82212,413772,83345,9520,84072,559713,1378570,1116434,559618,22034,559650
```
All zero ports (child,port,root outdegree):
```
139266 80 2
524548 122 5
413834 96 2
413834 124 5
581825 48 2
581825 80 2
624770 96 2
624770 124 5
413772 96 2
413772 100 3
413772 108 4
413772 124 5
1378570 121 5
1378570 122 5
```
All 14 zero examples and the explicit injective example (139266,3) also admit complete integral unit-pivot replay of all four raw stacks and both outgoing boundaries. Thus both H3 groups are ℤ in each zero example, the inclusion is integrally zero in all 14, and the named injective example is an integral isomorphism: the quotient of image lattices is torsion-free because the boundary lattices and outside-row projection are primitive. The raw ranks of the examples are below, using the order (A3,D3),(A4,D4,F4,F4+outside),(child A3,D3),(child A4,D4,F4,F4+outside).
```
{"m":139266,"w":3,"R":[4,1,162,199,143,155,183,3],"t":[[140,109,0,0],[214,197,167,186],[83,71,0,0],[105,101,90,90]]}
{"m":139266,"w":80,"R":[132,129,162,199,15,155,55,80],"t":[[210,169,0,0],[424,401,361,389],[83,71,0,0],[105,101,90,90]]}
{"m":524548,"w":122,"R":[136,17,131,6,77,31,47,122],"t":[[210,169,0,0],[424,401,361,389],[83,71,0,0],[105,101,90,90]]}
{"m":413834,"w":96,"R":[148,137,210,197,170,15,51,96],"t":[[260,188,0,0],[582,509,438,481],[131,103,0,0],[219,200,173,173]]}
{"m":413834,"w":124,"R":[148,137,82,69,42,15,51,124],"t":[[260,188,0,0],[582,509,438,481],[131,103,0,0],[219,200,173,173]]}
{"m":581825,"w":48,"R":[130,140,225,149,71,27,171,48],"t":[[240,182,0,0],[518,471,414,449],[115,93,0,0],[179,165,144,144]]}
{"m":581825,"w":80,"R":[130,140,225,149,71,155,43,80],"t":[[240,182,0,0],[518,471,414,449],[115,93,0,0],[179,165,144,144]]}
{"m":624770,"w":96,"R":[132,137,138,177,199,23,47,96],"t":[[230,181,0,0],[486,452,404,437],[99,84,0,0],[141,135,121,121]]}
{"m":624770,"w":124,"R":[132,137,10,49,71,23,47,124],"t":[[230,181,0,0],[486,452,404,437],[99,84,0,0],[141,135,121,121]]}
{"m":413772,"w":96,"R":[152,133,209,198,170,15,51,96],"t":[[260,188,0,0],[582,512,441,484],[131,103,0,0],[219,201,174,174]]}
{"m":413772,"w":100,"R":[152,133,81,198,170,15,51,100],"t":[[270,188,0,0],[618,532,451,504],[131,103,0,0],[219,201,174,174]]}
{"m":413772,"w":108,"R":[152,133,81,70,170,15,51,108],"t":[[270,188,0,0],[618,532,451,504],[131,103,0,0],[219,201,174,174]]}
{"m":413772,"w":124,"R":[152,133,81,70,42,15,51,124],"t":[[260,188,0,0],[582,512,441,484],[131,103,0,0],[219,201,174,174]]}
{"m":1378570,"w":121,"R":[20,145,138,35,44,71,31,121],"t":[[240,182,0,0],[518,471,414,449],[115,93,0,0],[179,165,144,144]]}
{"m":1378570,"w":122,"R":[148,17,138,35,44,71,31,122],"t":[[240,182,0,0],[518,471,414,449],[115,93,0,0],[179,165,144,144]]}
```
In particular one and the same child 139266 and root outdegree 2 gives an isomorphism at W=3 and zero at W=80. The first port's root defeat-set is not a score upper set. More generally child score list and parent score multiset recover how many neighbors in each score stratum are selected, via subtracting the counts recursively from lowest score upward. The all-order status of a score-upper-set necessity is open.

## Reproducible F2 census

```js
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}
function key(A){let n=A.length,score=A.map(r=>r.reduce((s,x)=>s+x,0)),groups=[...new Set(score)].sort((a,b)=>a-b).map(s=>perms(score.map((x,i)=>x===s?i:-1).filter(i=>i>=0)));let ps=[[]];for(let group of groups)ps=ps.flatMap(p=>group.map(q=>p.concat(q)));let min=Infinity;for(let p of ps){let x=0,b=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){x+=b*A[p[i]][p[j]];b*=2}min=Math.min(min,x)}return min}
function decode(n,m){let A=Array.from({length:n},()=>new Uint8Array(n)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=m>>b++&1;A[j][i]=1-A[i][j]}return A}
function stacks(A,p,drop=-1,omit=-1){let n=A.length,rows=new Map(),B=[new Map(),new Map(),new Map()],count=0;function ins(M,x){while(x){let j=x.toString(2).length-1;if(M.has(j))x^=M.get(j);else {M.set(j,x);return}}}function go(a,mask){if(a.length===p+1){count++;let x=0n,y=0n,z=0n;for(let j=0;j<a.length;j++){let b=a.filter((_,i)=>i!==j),key=b.join("");if(!rows.has(key))rows.set(key,rows.size);let bit=1n<<BigInt(rows.get(key)),bad=b.some((v,i)=>i&&!A[b[i-1]][v]);x^=bit;if(bad)y^=bit;if(bad||b.includes(drop))z^=bit}ins(B[0],x);ins(B[1],y);ins(B[2],z);return}for(let v=0;v<n;v++)if(v!==omit&&!(mask>>v&1)&&(!a.length||A[a.at(-1)][v]))go([...a,v],mask|1<<v)}go([],0);return [count,...B.map(m=>m.size)]}
let cls=[0];
for(let n=2;n<=7;n++){
 const next=new Set();
 for(let m of cls){
  const B=decode(n-1,m);
  for(let w=0;w<1<<(n-1);w++){
   let A=[...B.map((r,i)=>[...r,1-(w>>i&1)]),[...Array.from({length:n-1},(_,i)=>w>>i&1),0]];
   next.add(key(A));
  }
 }
 cls=[...next];
}
let tally={},fail=[],kept=0,scoreMap=new Map();
for(let m of cls){
 let B=decode(7,m),a=stacks(B,3),b=stacks(B,4);
 if(a[0]-a[1]-b[1]+b[2]!==1)continue;
 let scores=B.map(r=>r.reduce((s,x)=>s+x,0));
 for(let w=1;w<127;w++){
  let A=[...B.map((r,i)=>[...r,1-(w>>i&1)]),[...Array.from({length:7},(_,i)=>w>>i&1),0]];
  let x=stacks(A,3),y=stacks(A,4,7);
  if(x[0]-x[1]-y[1]+y[2]!==1)continue;
  let k=y[1]-y[3]-b[1]+b[2],gap=Math.min(...scores.filter((_,i)=>w>>i&1))-Math.max(...scores.filter((_,i)=>!(w>>i&1)));
  (tally[gap]??=[0,0])[k]++;kept++;
  if(k)fail.push([m,w]);
  let f=m+";"+A.map(r=>r.reduce((s,x)=>s+x,0)).sort().join()+";"+A[7].reduce((s,x)=>s+x,0);
  if(scoreMap.has(f)&&scoreMap.get(f)!==k)throw Error("score collision");
  scoreMap.set(f,k);
 }
}
console.log({kept,tally,fail});
```

## Cross-archive roots

- [Blocking trade-off refuted, tight family](https://github.com/eliottcassidy2000/math/commit/b831d325f6315c77e4765cffcee6385cea25b484): a scalar cut can have no gap even where a literal marked constraint does.
- [Bucket balance and n7 good cut](https://github.com/eliottcassidy2000/math/commit/018c1caa9394e6a68bcda58fb8a07b976fc48627): the actual child, not just a parent score, is retained.
- [A000568 partition sum](https://github.com/eliottcassidy2000/math/commit/c815f63b390aa5cbcf3a17f91d082c9e7640d3c0): degree strata reduce quotient enumeration, but they do not alone encode the inclusion matrix.
- [Hardy's simultaneous score-neutral inclusion toggle](https://github.com/eliottcassidy2000/each-problem/commit/0b37323e2515d101d9d818548dcd81f5d5a3fafb) preserves named scores but changes the child board; the present result fixes the child itself. [Ramanujan's row-distance read](https://github.com/eliottcassidy2000/math/commit/f8736b2916988f4332d663c7139191e53e52e69e) distinguishes the flip directly.

No general H2 or H3 inductive proof follows.
