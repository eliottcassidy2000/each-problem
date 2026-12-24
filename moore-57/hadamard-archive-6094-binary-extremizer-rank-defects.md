# Binary extremizer rank defects of the eight-symbol triple reader

2026-12-24, chronological transfer 6094. Source: [generalized real weights](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/eight_symbol_triple_reader_generalized_weights_20261210/README.md). The source's rational weights are 30,44,48,52,54,55,56. Here the binary optimum is classified by its actual characteristic-zero rank, and all odd characteristics are checked on these *binary extremal* zero boards.

## Result
For a d-dimensional binary centered reader, the following table gives the maximum zero count, number of maximizing subspaces, and distribution of rational rank on the whole zero set:
| d | binary weight | maximizing spaces | rank: multiplicity |
|---|---:|---:|---|
|1|26|28|7:28|
|2|40|210|6:210|
|3|48|3570|4:420, 5:1890, 6:1260|
|4|52|6020|3:2100, 4:3920|
|5|54|1540|2:1540|
|6|55|56|1:56|
|7|56|1|0:1|

Every displayed rational rank holds in **every odd characteristic**. Thus only 420 of the 3570 binary extremal three-reader spaces lift as complete zero sets of rank four; only 2100 of the 6020 four-reader spaces lift as rank three. Even equality of the numerical generalized weights does not license lifting the maximizing supports.

## Structural first two rows
A one-reader binary word has even weight w in eight sites; its zero triples number C(8-w,3)+C(w,2)(8-w). Excluding the zero word, the maximum is 30 at w=6. Real zero equations force the six labels to share a value a and the other two to share b, with 2a+b=0. Centering gives 6a+2b=0, hence a=b=0 in odd characteristic.

For two independent binary readers label sites by 0,a,b,c in F2², with multiplicities x,y,z,w. The nonzero colors generate F2², and y,z,w have equal parity. The zero count is C(x,3)+x(C(y,2)+C(z,2)+C(w,2))+yzw. Enumerating nonnegative compositions of eight with those restrictions gives unique maximal pattern (0,2,2,4), up to permuting nonzero colors. The 16 zero triples are all transversals. Over an odd field, their equations make each color constant, with A+B+C=0; centering 2A+2B+4C=0 forces C=0 and A=-B. This leaves just one dimension, not two. The number of extremal subspaces is C(8,4)*C(4,2)/2=210.

## Exact replay
The row entries are 0 or +/-1 and squared norm at most 5. Every nonzero minor has absolute value <280. Hence rank mod 1009 equals rational rank, and any exceptional characteristic must be among primes <280. The following exhaustive replay tests all 29,211 nonzero subspaces, with 59 prime tests per maximal support. It reproduces the table without floating point.

```js
let rows=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++){
 let a=Array(7).fill(k===7?-1:0);
 for(let q of [i,j,k])if(q<7)a[q]++;
 rows.push({a,v:a.reduce((s,x,i)=>s|((x&1)<<i),0)})
}
let primes=Array.from({length:278},(_,i)=>i+2).filter(p=>{
 for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true
});
function rank(A,p){
 let b=A.map(x=>x.map(v=>(v+p)%p)),r=0;
 for(let c=0;c<7;c++){
  let k=b.findIndex((row,i)=>i>=r&&row[c]);if(k<0)continue;
  [b[r],b[k]]=[b[k],b[r]];
  for(let i=r+1;i<b.length;i++){
   let x=b[i][c],y=b[r][c];
   if(x)b[i]=b[i].map((v,j)=>((y*v-x*b[r][j])%p+p)%p)
  }r++
 }return r
}
function par(z){z^=z>>4;z^=z>>2;z^=z>>1;return z&1}
let bases=[[0]];
for(let d=1;d<=7;d++){
 let next=new Map;
 for(let b of bases){
  let s=new Set(b);
  for(let u=1;u<128;u++)if(!s.has(u)){
   let a=b.concat(b.map(v=>v^u)).sort((a,b)=>a-b);
   next.set(a.join(","),a)
  }
 }
 bases=[...next.values()];
 let boards=bases.map(b=>rows.filter(({v})=>b.every(x=>!par(x&v))).map(x=>x.a));
 let max=Math.max(...boards.map(B=>B.length)),h={},exceptions={};
 for(let R of boards)if(R.length===max){
  let r=rank(R,1009);h[r]=(h[r]||0)+1;
  for(let p of primes)if(rank(R,p)!==r)exceptions[p]=(exceptions[p]||0)+1
 }
 console.log(d,bases.length,56-max,h,exceptions)
}
```

The exceptional-prime counts are solely at 2: 28,210,3150,3920,0,0,0 across the seven dimensions. The enumeration uses the unique sorted additive span as key; extensions by all vectors not in the span enumerate every binary subspace. This is a characteristic comparison on maximal binary supports, not an odd-characteristic generalized weight classification or a degree-57 Moore existence claim.

## Connections
The [cyclic norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) distinguishes quotient rank from integral survival; here the entire extremal zero set exposes the obstruction at 2. [Varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [complement-support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), and [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) suggest classifying the actual zero-pattern geometry before compressing it. Next: obtain an orbit proof for the 420 and 2100 lifts without binary enumeration.

## Orbit explanation of the 420 and 2100 lifts

The 420 rank-four, eight-zero boards are exactly three disjoint pairs with two unused labels: choose the unused pair (28 ways), then pair the other six (15 ways). The eight transversal triples have binary row rank four: three independent pair swaps plus one transversal. The omitted labels ensure passage to the centered seven-dimensional chart preserves that rank. Over R, the pair equalities and one transversal equation likewise give dimension three after centering. The supports recover the pairs by non-cooccurrence among their six active sites, and each gives a distinct binary annihilator. Since the census contains exactly 420 lifts, this construction exhausts them.

The 2100 rank-three, four-zero boards are given by two complementary partitions of the same union, possibly with a common singleton in all four triples. For a five-site union, choose the common singleton and four other sites, then split the four into two pairs of noncooccurring sites: 8*C(7,4)*3=840. For a six-site union, choose the union and two distinct partitions into two triples: C(8,6)*C(10,2)=1260. In each case the incidence rows satisfy r1+r2=r3+r4, and three of the rows are independent over both Q and F2. To see this in F2, the sum of two distinct weight-three indicator rows has even weight, hence cannot equal a third weight-three row. Since every row omits the same unused sites, quotienting by the all-ones vector cannot reduce rank. Over Q, distinct 0/1 rows of fixed weight three are affinely independent in triples (a third distinct vertex of the cube cannot lie on the line through two others); centering preserves rank because some site is unused. Each resulting binary annihilator has dimension four. The four triples identify their union, singleton if any, and partitions, so the supports are distinct. The exact census shows there are no other rational lifts. This gives a direct structural description of all equality cases, conditional only on the independently replayable census for exhaustion.
