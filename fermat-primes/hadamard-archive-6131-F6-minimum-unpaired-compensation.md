# Transfer 6131: the unique minimum unpaired-root compensation at index 320

The adjacent pinned source [S6131: second missing coefficient at index320](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment) already established the degree 318(q−1)/320 witness using one compensating root plus a 5-coset and 29 antipodal pairs. Our [immediate preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/66607f2b5183dbfd693314a511c387e9420e75c8) independently reproduced the SAME explicit witness and degree bound; its additional contribution is exactly counting the family of this six-unpaired-root shape, 32·320·60·binom(153,29). No priority is claimed for the degree itself.

Here we find the strictly smaller unpaired support and classify it exhaustively.

Let q=67280421310721, ζ=18961425296881 of order 320, and keep exceptional root 1. A zero set Z has 64 roots disjoint from 1, must sum to −256, and is uniquely decomposed into full antipodal pairs plus unpaired roots. In particular its number of unpaired roots is even. No zero unpaired set can have the required nonzero sum. Exact two-sum scan shows no pair of distinct roots sums to −256. A four-sum scan, requiring distinct antipodal pairs and excluding 1, gives precisely ONE possible quartet:
    ζ^124, ζ^188, ζ^252, ζ^316.
Conceptually these are the four other members of the five-coset of ζ^60=256; their sum is −256. Thus the minimum unpaired size is **four**, not the six used in the prior explicit witness, and the minimum shape is unique relative to exceptional root 1.

Complete the quartet by any 30 full antipodal pairs. The quartet occupies four different pairs, and ±1 is forbidden, so exactly 155 pairs remain. Therefore the exact number of zero sets at this minimal unpaired size is binom(155,30). Allow 320 rotations of the exceptional root and the 32 distinct physical b values (from S6130's pinned source): exactly 32·320·binom(155,30) anchored functions with this shape, all of degree at most 318(q−1)/320. This family is disjoint from the previous six-unpaired family. No claim that any arbitrary minimum degree phase must have this shape.

## Exact replay
Meet-in-the-middle exhausts all four unpaired roots, with no probabilistic search. The mod-q pairs are literally stored by exact integer residue; dedup by sorted exponent list so distinct pair partitions are counted once.
```js
const q=67280421310721n,z=18961425296881n;let roots=[1n];
for(let i=1;i<320;i++)roots.push(roots.at(-1)*z%q);
let target=q-256n,R=new Map(roots.map((x,i)=>[String(x),i])),pairs=new Map(),hits=new Set();
for(let i=1;i<320;i++){
 let j=R.get(String((target-roots[i]+q)%q));
 if(j>i)throw Error("two-sum");
 for(let j=i+1;j<320;j++){if(j-i===160)continue;let v=String((roots[i]+roots[j])%q);let a=pairs.get(v)||[];a.push([i,j]);pairs.set(v,a)}
}
for(let [v,a] of pairs){
 let b=pairs.get(String((target-BigInt(v)+q)%q));if(!b)continue;
 for(let x of a)for(let y of b){let t=[...x,...y].sort((a,b)=>a-b);if(new Set(t.map(j=>j%160)).size===4)hits.add(t.join())}
}
if(hits.size!==1||!hits.has("124,188,252,316"))throw Error("four-sum");
let Z=new Set([124,188,252,316]);
for(let j=1;j<160&&Z.size<64;j++)if(!Z.has(j)&&!Z.has(j+160)){Z.add(j);Z.add(j+160)}
let s1=0n,s2=0n;for(let j of Z){s1=(s1+roots[j])%q;s2=(s2+roots[j]**2n)%q}
if(Z.size!==64||s1!==q-256n||s2===q-256n)throw Error("moments");
console.log([...hits],String(s2));
```
The explicit output second square sum 62238417210113≠−256 confirms degree exactly318(q−1)/320 for that choice. A finer question is whether a 30-pair selection can also realize the next square sum −256, which would lower degree further.

Three archive lenses: [cyclic named multiplicities](https://github.com/eliottcassidy2000/math/commit/140346d46fc20f1eff8a1c2ea869cc228ae016e2), [paired reversal](https://github.com/eliottcassidy2000/math/commit/947930db77aadb8035c8ad925eabdd829c880526), [small degree gap](https://github.com/eliottcassidy2000/math/commit/176e365eeabd47fd3e08ddbec75e6072f29ab8d6). This is a finite-field palette result, not a Fermat-prime count theorem.
