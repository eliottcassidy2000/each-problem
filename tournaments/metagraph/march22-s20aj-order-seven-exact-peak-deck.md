# S20aj: exact order-seven strict sinks

The [archive](https://github.com/eliottcassidy2000/math/commit/e8d60926dd755fe8e607970074676896f64002d6) sampled order seven to avoid canonicalizing 2^21 labeled boards individually. Instead sweep masks in ascending order and stamp every relabeling of the first unassigned mask. This allocates the canonical classes using at most 456·7! literal relabelings. Scan each representative’s 21 flips to get its actual class neighbors; any arc from any representative can be conjugated to a flip at the chosen representative.

At order seven there are 456 classes and **eight** strict-gradient sinks (classes with no strictly improving one-arc neighbor), not two. Their canonical masks and H are (4640,123),(5680,159),(8992,135),(9520,159),(9521,159),(17976,175),(22066,171),(85298,189). Only the last is globally maximal. There is one source (no strictly decreasing neighbor), the transitive class. Ties are ignored by strict gradient; this does not assert that each listed sink is isolated from all equal-H escape chains. At six the replay gives three sinks (144,37),(408,45),(1332,45), agreeing with the archive's secondary peak. At five it gives two, both optimal. The maximum is not a property of the completed H-order graph.

This is an exact finite check, not a growth prediction or a substitute for the bridge packing lower bound. In the Gilbreath analogy, sharing one comparison height does not certify access to the same lower basin.

```js
function run(n){const V=Array.from({length:n},(_,i)=>i),E=V.flatMap(i=>V.filter(j=>j>i).map(j=>[i,j])),M=E.length;function perms(A){return A.length?A.flatMap(i=>perms(A.filter(j=>j!==i)).map(P=>[i,...P])):[[]]}const P=perms(V),W=V.map(()=>Array(n));E.forEach(([a,b],i)=>{W[a][b]=i;W[b][a]=~i});const arc=(m,a,b)=>W[a][b]>=0?m>>W[a][b]&1:1-(m>>~W[a][b]&1);
const map=new Int16Array(1<<M).fill(-1),C=[];for(let z=0;z<map.length;z++)if(map[z]<0){const h=P.filter(p=>p.slice(1).every((a,i)=>arc(z,p[i],a))).length;const i=C.length;C.push([z,h]);for(const p of P){let w=0;E.forEach(([a,b],k)=>{w|=arc(z,p[a],p[b])<<k});map[w]=i}}
const A=C.map(([z])=>new Set(E.map((_,i)=>map[z^1<<i])));return {n,classes:C.length,hi:Math.max(...C.map(x=>x[1])),sinks:C.filter(([_,h],i)=>[...A[i]].every(j=>C[j][1]<=h)),sources:C.filter(([_,h],i)=>[...A[i]].every(j=>C[j][1]>=h))}}
for(let n=3;n<=7;n++)text(run(n));
```
