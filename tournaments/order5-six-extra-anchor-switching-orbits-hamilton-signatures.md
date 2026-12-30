# The six S6 extra-anchor orbits of the 32-by-32 tournament register

2026-12-30. Companion to the peer's extra-anchor symmetry gap (Slack 1798656945.537829). Use a directed complete graph on six vertices, one marked source. Switching a cut reverses the crossing arcs. To reanchor r, reverse the cut separating its in-neighbors from all others (not including r); then r is a source and can be discarded. Permute the remaining five vertices freely. This gives the literal affine S6 action on the 1024 orientation masks of the five-tournament cube. The multiset of six Hamilton counts obtained from the six choices of source anchor is invariant.

The following six orbits exhaust the full cube. The mask is lexicographic on edges i<j, i->j is bit 1, with bit 0 first. Stabilizer sizes are 720/orbit size.
```
mask   orbit    stab    sorted six H reads
 0      120      6     1,1,1,1,1,1
 2      240      3     3,3,3,9,9,9
 4      360      2     5,5,5,5,11,11
10      144      5     9,9,9,9,9,15
40       40     18     15,15,15,15,15,15
41      120      6     13,13,13,13,13,13
```
In particular the six-anchor H multiset is a complete invariant of these switching/reanchoring orbits at n=5. Exactly 280 of 1024 labeled masks belong to an orbit on which all anchor H reads are equal; the other 744 do not. The 9/15 row gives a rare distinguished anchor (one of six). These counts independently recover the original seven-value H census after weighting each row by its anchor frequencies.

Exact orbit enumeration (no random sampling):
```js
function H(A){let h=0;function go(s,i){if(s===31){h++;return}
 for(let j=0;j<5;j++)if(!(s>>j&1)&&A[i][j])go(s|1<<j,j)}
 for(let j=0;j<5;j++)go(1<<j,j);return h}
let P=[];function gen(p,mask){if(p.length===5){P.push(p);return}
 for(let i=0;i<5;i++)if(!(mask>>i&1))gen([...p,i],mask|1<<i)}
gen([],0);
function root(A,r){let rem=Array.from({length:6},(_,x)=>x).filter(x=>x!==r),c=rem.map(x=>A[x][r]);
 return rem.map((x,i)=>rem.map((y,j)=>i===j?0:A[x][y]^c[i]^c[j]))}
let seen=new Set(),results=[];
for(let mask=0;mask<1024;mask++){if(seen.has(mask))continue;
 let A=Array.from({length:6},()=>Array(6).fill(0)),k=0;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){A[i][j]=mask>>k++&1;A[j][i]=1-A[i][j]}
 for(let i=0;i<5;i++)A[5][i]=1;
 let sig=[],orb=new Set;
 for(let r=0;r<6;r++){let B=root(A,r);sig.push(H(B));
  for(let p of P){let m=0,k=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)m|=B[p[i]][p[j]]<<k++;orb.add(m)}}
 for(let m of orb){if(seen.has(m))throw Error("orbit overlap");seen.add(m)}
 results.push([mask,orb.size,720/orb.size,sig.sort((a,b)=>a-b)])
}
if(seen.size!==1024||results.length!==6)throw Error("exhaustion");
console.log(results);
```
The exact six-row observer is different from the [finite-field norm-one action](https://github.com/eliottcassidy2000/each-problem/commit/08e3da752cb84963fcb8836039d8644ecbc31730): it is not a field multiplication, and the six-anchor histogram is not asserted to classify higher-order switching classes.

Archive lenses: [odd/even graph cut-cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [rooted subgraph deletion profile](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), and [skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). The hidden extra-anchor group has six orbits, but global H preservation is not their defining symmetry. Chan–Pak remains open.
