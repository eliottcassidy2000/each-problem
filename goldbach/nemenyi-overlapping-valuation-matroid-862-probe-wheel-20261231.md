# Overlapping valuation circuits: an exact 862-probe seven-prime wheel

Extend the [common-block criterion and isolated matching construction](https://github.com/eliottcassidy2000/each-problem/commit/bcdd820fb1b578b26985d92487b3400078ebe1a4) to a physical bank with more than one relation. Let V have columns the prime valuations of r_p=(p-1)/(p-2). Take L=2K indexed probes divided into K named pairs. For each prime p with K+1<=p<=L+1, prescribe d_p=L-p+1 pairs in which it uses the same residue label for both rows; at every other pair use two singleton labels. Labels never repeat between different pairs. There are L-d_p=p-1 classes, with one omitted residue. CRT realizes the rows.

If for every pair its paired-prime set B and singleton-prime complement both have independent columns of V over Q, every transcript determines n mod W. Indeed equal transcripts give vectors u,v in ker V on the two rows. They agree on B, so u-v, supported on the complement, vanishes by independence. Outside B a nonzero signed hit cannot repeat on two separate residue classes of the same prime, so u=v forces zero there. Independence on B then forces u=v=0. All named residues are detected by their incidence masks, including the unique omitted label. This is a sufficient multi-relation compiler (not a general necessary rank criterion).

## Explicit optimum with overlapping circuits

Take P=[433,541,607,617,709,827,863]. Its largest prime is 863, so any fixed schedule needs at least 862 rows. Exact equal products include r433*r863=r541*r617 and r541*r827=r607*r709 (both follow by cross multiplication). These relations share p=541. The full matrix has rank 5 over F_1009, hence rank exactly 5 over Q, using the two rational relations for the upper bound.

The valuation matrix, with row primes [2,3,5,7,11,41,59,101,431], is
```
[[4,2,1,3,2,1,1],[3,3,1,-1,1,-1,-1],[0,1,-1,-1,0,-2,0],[0,-2,0,1,-1,1,-1],[0,-1,-2,1,0,-1,0],[0,0,0,-1,0,0,-1],[0,0,0,0,1,1,0],[0,0,1,0,-1,0,0],[-1,0,0,0,0,0,1]]
```
Use K=431, d=[430,322,256,246,154,36,0], cyclic pair interval starts [149,304,134,153,188,152,22]. On pair e in [0,430], the column p_i is paired iff (e-start_i mod 431)<d_i. Nine different masks occur, with counts (prime order as above):
```
1100000 166
1110000 17
0110000 1
1110010 1
1111010 35
1111100 45
1011100 109
1111000 48
1101000 9
```
Each mask and its complement has independent V columns already modulo 1009. Thus the schedule reconstructs P at exactly 862 rows, attaining the single-prime lower bound despite overlapping multiplicative relations. This is an isolated seven-prime wheel, not the full primorial through 863.

Exact replay (rank over a prime field certifies rational independence):
```js
const P=[433,541,607,617,709,827,863],V=[[4,2,1,3,2,1,1],[3,3,1,-1,1,-1,-1],[0,1,-1,-1,0,-2,0],[0,-2,0,1,-1,1,-1],[0,-1,-2,1,0,-1,0],[0,0,0,-1,0,0,-1],[0,0,0,0,1,1,0],[0,0,1,0,-1,0,0],[-1,0,0,0,0,0,1]],d=[430,322,256,246,154,36,0],starts=[149,304,134,153,188,152,22],K=431,M=1009;
function rank(a){
 a=a.map(x=>x.slice());let r=0;
 for(let j=0;j<(a[0]?.length??0);j++){
  let k=r;while(k<a.length&&a[k][j]===0)k++;
  if(k===a.length)continue;
  [a[r],a[k]]=[a[k],a[r]];
  let x=a[r][j];
  for(let i=r+1;i<a.length;i++){let y=a[i][j];for(let t=j;t<a[i].length;t++)a[i][t]=((x*a[i][t]-y*a[r][t])%M+M)%M}
  r++;
 }return r
}
const counts={};
for(let e=0;e<K;e++){
 const a=P.map((p,i)=>i).filter(i=>(e-starts[i]+K)%K<d[i]);
 const b=P.map((p,i)=>i).filter(i=>!a.includes(i));
 if(rank(V.map(row=>a.map(i=>row[i])))!==a.length)throw Error("paired");
 if(rank(V.map(row=>b.map(i=>row[i])))!==b.length)throw Error("singleton");
 const s=P.map((p,i)=>Number(a.includes(i))).join("");counts[s]=(counts[s]||0)+1;
}
console.log(counts);
```

The defining columns of V can independently be computed by integer factor division. The two displayed relations must be checked directly rather than inferred from finite-field rank. All labels can be enumerated as in the previous disjoint matching construction for actual CRT shifts. The next optimization is to characterize feasible quota vectors for a partition of all valuation circuits, rather than merely one or two individual dependencies. No Goldbach assertion.
