# Transfer 760: the 257-coset relation and exact second entrance census for F6

Source: [frozen F6 base-sixteen session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md). The source proves first degree-lowering subgroup index 256, with 8192 distinct anchored three-valued phases. Extend the relation bank to all indices below 512.

Let p=274177, q=67280421310721. The physical palettes are binary base-16 cube vertices grouped by residue mod p, with anchored differences divided by p and reduced mod q. A phase polynomial constant on multiplicative cosets of index N|q−1, anchored at f(0)=0, has degree <q−1 iff the sum of its N coset values vanishes mod q. Indeed, put L=(q−1)/N and write its canonical polynomial as ∑_{k=1}^N c_k X^{kL}. Averaging over the N values of X^L annihilates all powers except the last one. Hence c_N=0 exactly when the sum vanishes.

## Exact extended theorem

Every nonzero anchored palette relation of length ≤511 has precisely one singleton value a and either 255 or 256 repetitions of a majority value b, with a=−255b or a=−256b respectively. There are exactly 32 distinct physical majority values in EACH family. The length-256 relation occurs 64 times across oriented physical triples; the length-257 relation occurs **512 times**, sixteen per majority value. This is an exact second entrance, not a global minimum degree result.

Consequently for every divisor N of q−1 with 256≤N<512 the number of distinct nonconstant anchored coset phase polynomials of degree <q−1 is

    32 N [binom(N−1,255)+binom(N−1,256)]

with the usual zero out-of-range convention. For N=256 this is 8192. Factor q−1=2^8·5·47·373·2998279; the next indices in this range are 320,373,376,470 (the length-257 zero relation appears at N=320, not 257 itself). At 320 the count is the exact 73-digit integer

    1990787440458886823557075500504135404498767910361586035210113918196582400.

Proof of count: choose actual majority b (32), its singleton coset (N), and the 255 or 256 other cosets for b; remaining cosets carry zero. The two support multiplicities are distinct, and since each nonzero count identifies the majority value, no polynomial is counted twice even when multiple physical lifts supply the same palette. The canonical interpolation on all q points gives exactly one polynomial per phase word. The second family increases abundance but the degree bound (N−1)(q−1)/N for N>256 does not improve the earlier 255(q−1)/256 witness.

## Exhaustive relation proof

Independent physical cube census groups the 65,536 vertices. Normalize each anchored set of two or three nonzero coordinates by dividing by each of its coordinates in turn, sorting, and selecting the lexicographically smallest string. This produces 23 anchored normalized types. For arity two scan x≤511 and recover the other coefficient from the modular equation. For arity three scan x,y≥0, x+y≤511 and recover the third as its least nonnegative residue. Since 511<q, every relation is found exactly. Among the 23 types the only nonzero possibilities are below (the coordinate ordering is the sorted normalized list, and each vector gives the coefficients on those coordinates):
- (1,262814145745) : (1,256)
- (1,262814145745,54927129842949) : (0,1,256), (1,256,0)
- (1,257,67280421245186) : (0,255,1)
- (1,67280421310466) : (255,1)
- (1,262814145745,67280152875265) : (1,256,0).

Single nonzero values have no relation below q. Every listed vector has the announced singleton/majority form. For physical counts, scan oriented triples with distinct masks (anchor, singleton, majority), check a+255b=0 and a+256b=0. Deduplicate b by exact residue, not by the number of triples. Verification code:

```js
const p=274177n,q=67280421310721n,G=new Map(),V=[],mod=x=>(x%q+q)%q;
function pow(a,d){let v=1n;while(d){if(d&1n)v=mod(v*a);a=mod(a*a);d>>=1n}return v}
const inv=x=>pow(mod(x),q-2n);
for(let m=0;m<65536;m++){let z=0n;for(let i=0;i<16;i++)if(m>>i&1)z+=16n**BigInt(i);V.push(z);let a=String(z%p);if(!G.has(a))G.set(a,[]);G.get(a).push(m)}
let T=new Map(),R=[new Map(),new Map()];
for(let A of G.values())if(A.length>=3){
 for(let j of A){
  let d=A.filter(x=>x!==j).map(x=>mod((V[x]-V[j])/p));
  let k=d.map(x=>d.map(y=>mod(y*inv(x))).sort((a,b)=>a<b?-1:a>b?1:0).map(String).join(",")).sort()[0];
  T.set(k,k.split(",").map(BigInt));
  for(let u of A)for(let v of A)if(j!==u&&j!==v&&u!==v){let a=mod((V[u]-V[j])/p),b=mod((V[v]-V[j])/p);for(let i=0;i<2;i++)if(mod(a+BigInt(255+i)*b)===0n)R[i].set(String(b),(R[i].get(String(b))||0)+1)}
 }
}
for(let [k,d] of T){let r=[],c=inv(d.at(-1));for(let i=0;i<=511;i++)for(let j=0;j<=(d.length===3?511-i:0);j++){let z=mod(-(BigInt(i)*d[0]+(d.length===3?BigInt(j)*d[1]:0n))*c);if(z<=BigInt(511-i-j)&&i+j+Number(z)>0)r.push(d.length===3?[i,j,Number(z)]:[i,Number(z)])}if(r.length)console.log(k,r)}
console.log(T.size,R.map(r=>[r.size,[...r.values()].reduce((a,b)=>a+b,0)]));
// 23, [[32,64],[32,512]]
```

Three archive roots: [p13 order-three coset representations](https://github.com/eliottcassidy2000/math/commit/ff706731f0c6c303552473b227acca648e5757df), [bilinear Weyl geometric sums](https://github.com/eliottcassidy2000/math/commit/8acbc16ebc283a5863f8d5455cec0353ea394a83), [Fermat 81 mod256 depth tree](https://github.com/eliottcassidy2000/math/commit/a015a5a6d4761d705d80e65af4d016982a1aac1b). Peer [fixed-depth Collatz ternary price](https://github.com/eliottcassidy2000/each-problem/commit/f574771fdf5e8870e0640fa0fec129fbbc231d64) also distinguishes physical occurrences from abstract labels. The question now is whether a higher index delivers extra leading coefficient cancellation that actually lowers the earlier degree bound. No assertion about unknown Fermat primes.
