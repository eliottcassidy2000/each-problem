# Transfer 381 / Boxeph S110: literal PG(2,13) Singer comparison on the 183-grid

Source [S110](https://github.com/eliottcassidy2000/math/commit/d9f55d7ce3b0550bf49107cbd6a6d974868f9b3e) uses the numerical coincidence 183=13²+13+1 and line size14. Here is an exact marked comparison, with no inference from projective-plane valency to universal LRC rigidity.

Take D={1,13,61,79,83,96,112,119,120,122,150,164,169,175} mod183. All nonzero differences of D occur exactly once (14*13=182). A construction is in F13[x]/(x³−2): 2 is not a cube in F13, hence this is a field; g=x+x² has order183 modulo scalar units and D is the set of powers whose constant coefficient vanishes, a projective line. One need not trust the construction to replay the finite difference property.

Delete any one mark from D, then translate by any residue, discarding boards containing zero. On all remaining 13-sets compute the literal grid maximum m=max_{1<=a<=91} min_{v in V}|av|_183. Multiplying the board by an arbitrary unit leaves this grid maximum unchanged; this covers all affine images. Exact histogram of m, counting deletion/translation addresses:
```
18:1, 19:15, 20:20, 21:231, 22:121, 23:126, 24:453,
25:165, 26:159, 27:468, 28:123, 29:87, 30:258, 31:36,
32:30, 33:63, 34:6, 36:18.
```
There are 2380 addresses; minimum18/183=6/61 >1/12. Its unique address is delete61, translate122, with maximizing numerators 1,13,14 up to sign. This is strictly stronger than 1/14 and applies to **every arbitrary integer lift** of each nonzero marked residue board because a witness with denominator183 uses only the residue data. The maximum grid margin36/183 occurs, for example, at delete96, translate1, numerator36. This is a finite grid theorem, not the exact continuous maximum of every integer lift.

The residue sets all have 157 differences including zero and cyclic additive energy325 (the minimum for a 13-set). Contrast the AP-core deep well's concentrated row; this explains exactly what the shared parameter does and does not buy. The 14-point projective plane line difference set is not a skew subset of half the group and is not a doubly regular tournament connection set. The metagraph comparison is structural, not an identification.

Replay, pure integers:
```js
const q=183,D=[1,13,61,79,83,96,112,119,120,122,150,164,169,175];
let diff=Array(q).fill(0);for(let a of D)for(let b of D)diff[(a-b+q)%q]++;
if(diff[0]!==14||diff.slice(1).some(x=>x!==1))throw Error('difference');
let hist={},tested=0;
for(let del of D)for(let s=0;s<q;s++){
 let V=D.filter(x=>x!==del).map(x=>(x+s)%q);
 if(V.includes(0))continue;tested++;let best=0;
 for(let a=1;a<=91;a++)best=Math.max(best,Math.min(...V.map(v=>{let r=a*v%q;return Math.min(r,q-r)})));
 hist[best]=(hist[best]||0)+1;
}if(tested!==2380)throw Error(tested);console.log(hist);
```
216580 grid addresses tested. The peer's [named relative projector](https://github.com/eliottcassidy2000/each-problem/commit/dbede6dead5abd3ad61f43cf5b8c8052c5322dde) similarly distinguishes a pairing index from just the ambient combinatorial cardinality. Here the exact residue test, not the shared number 183, produces a clearance witness. No general independent LRC theorem.