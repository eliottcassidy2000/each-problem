# Exact sparse-center steering cost distribution for the 41 three-read strip

Use the [public literal 41-kernel replay](https://github.com/eliottcassidy2000/each-problem/commit/9c2e3df87e9917fd5014f4a74c59e356afd80388) and its twenty cyclic basis centers. It verifies that the three-read matrix C has rank three after deleting any one column, and that each center's isolated transvection covectors span its coordinate-annihilator. This note counts the exact minimum number of **individual center-shear powers** needed for every incoming nonzero field vector and read difference. It does not price the underlying prebuilt kernel word length.

## Coordinate action and the only exceptional direct transition

In the center basis, a power of a shear at i changes only coordinate i, using a covector annihilating i. Because the available covectors span that annihilator, if the current vector has any nonzero coordinate other than i, some available covector f evaluates nonzero. A single power with exponent delta/f(v) then makes any desired nonzero change delta at i. Conversely if the vector is supported only at i, all such covectors vanish and the center cannot be changed directly.

For given nonzero input v and nonzero final vector w, let d_H be their Hamming distance. If d_H>=2, one can always arrange the changed coordinates in an order that never tries to alter the sole nonzero coordinate. If an originally zero coordinate must become nonzero, create one such coordinate first. Otherwise the final support is contained in the initial support; choose any final nonzero coordinate, update it before removing others when necessary, and use it as a pivot while completing the others. If the final support is the same singleton as the initial support, d_H is only one. These cases prove exactly d_H center updates are enough except when v,w are two different nonzero multiples of the same coordinate vector. That exceptional transition needs three: create a spare, change the original, remove the spare. Hamming distance supplies the ordinary lower bound, and in the exceptional case two changes cannot end with all other coordinates zero without either a futile same-center attempt or failing to change the original.

The field read target only specifies C(w-v)=Delta, not the entire w. Rank after deleting any column ensures three updates always suffice: preserve one nonzero spare coordinate and choose three independent other columns.

## Exact secant distribution, including all rare input exceptions

All twenty read columns are distinct projective directions on both rails. For each nonzero Delta let its projective point have a representation by a pair {i,j} if it is proportional to C_i+t C_j with nonzero t. This counts supports with two genuinely changed coordinates, excluding pair endpoints. Let U be the union of the projective columns and all such secants, and u=|U|. Let J count noncolumn directions admitting exactly one such unordered pair. Every column direction admits a two-column representation using other columns; verified below.

If the input v has >=3 nonzero coordinates, the exact update count is the projective sparse read weight: 0 for Delta=0, 1 for a column direction, 2 for a noncolumn direction in U, and 3 otherwise. Every chosen one- or two-support representation leaves a nonzero spare. The only departures from this baseline over *all* nonzero v are:

1. If v is supported at i and Delta is nonzero along C_i, the single update is impossible. The verified alternative two-column representation avoids i and gives two. There are d(q-1)^2 such (v,Delta) pairs. If Delta is in another direction, a one-change representation works when available, and any two-change representation gives a nonzero final vector and can be ordered as described above.
2. If v has support {i,j}, the only two-update solution that would end at zero is delta=-v, so Delta=-Cv. This requires three exactly when the direction is noncolumn and that pair is its unique secant representation. If another pair representation exists, its final vector is nonzero; if a one-column representation exists, it works without killing both initial coordinates. Thus precisely (q-1)J input/difference pairs move from cost two to cost three.

No other exception exists. In the second count each unique direction has one unique support pair, whose independent columns give q-1 nonzero scalar choices and hence q-1 distinct v.

For q=41,d=20, projective plane size q²+q+1=1723. Direct replay gives
```
             odd   even
distinct columns 20     20
secant union    1715   1718
unique noncolumn pair directions 76 51
column directions with an alternate pair 20 20
```
Writing N=41^20-1, the exact numbers of ordered (nonzero v, Delta in F_41^3) pairs at costs 0,1,2,3 are therefore
```
cost0 = N,
cost1 = 800 N - 32000,
cost2 = 40 (u-20) N + 32000 - 40 J,
cost3 = 40 (1723-u) N + 40 J.
```
They sum to N*41³. Uniform field inputs and uniform differences give average update counts approximately 1.9930064857 (odd), 1.9912653618 (even). The tiny exceptional promotions are exact, not discarded: 32000 from one to two on both shores; 3040 or 2040 from two to three. In particular the worst-case number remains exactly three. This is a uniform **field** experiment, not a claim about the distribution of reachable physical founder or reset states.

## Reproduce the finite census

The arrays below are the first-three-read strips obtained by retaining the `strip` output in the public 41 kernel replay. The following code counts directions and two-center support multiplicities, independent of the kernel construction.

```js
const strips=[[[5,38,7,33,24,22,38,39,22,27,33,10,6,0,29,33,19,11,32,3],[32,7,20,27,26,4,18,29,30,30,10,13,17,36,30,24,37,40,11,0],[4,30,30,7,33,3,21,40,33,34,6,14,26,35,16,18,25,19,6,32]],[[21,7,0,33,16,7,21,30,30,15,5,8,10,18,38,5,11,13,12,35],[19,34,11,35,6,36,32,8,28,29,17,21,3,6,34,27,27,22,31,6],[32,22,6,12,3,8,27,9,11,5,5,31,24,1,3,3,3,40,35,27]]],q=41;
const mod=x=>(x%q+q)%q;
const inv=x=>{for(let k=1;k<q;k++)if(mod(x*k)===1)return k;throw Error("zero")};
const key=v=>{let i=v.findIndex(x=>mod(x)!==0);if(i<0)return null;
 let t=inv(mod(v[i]));return v.map(x=>mod(x*t)).join(",")};
for(const strip of strips){
 const cols=strip[0].map((_,i)=>strip.map(r=>r[i]));
 const ck=cols.map(key),dict=new Set(ck),counts=new Map;
 for(let i=0;i<cols.length;i++)for(let j=i+1;j<cols.length;j++){
  for(let t=1;t<q;t++){
   const p=key(cols[i].map((x,k)=>x+t*cols[j][k]));
   if(p)counts.set(p,(counts.get(p)||0)+1);
  }
 }
 const u=new Set([...dict,...counts.keys()]).size;
 const J=[...counts].filter(([k,v])=>v===1&&!dict.has(k)).length;
 const alternatives=ck.filter(k=>(counts.get(k)||0)>0).length;
 if(dict.size!==20||alternatives!==20)throw Error("column condition");
 console.log(u,J,alternatives);
}
```

The general method recognizes the read matrix as a finite-field covering dictionary, but its sparse support distance alone misses the sole-coordinate pivot obstruction. Exact physical steering still requires the prebuilt kernel blocks and the final CRT clock; neither this distribution nor the worst-case update count establishes absolute Hamilton-count realization.
