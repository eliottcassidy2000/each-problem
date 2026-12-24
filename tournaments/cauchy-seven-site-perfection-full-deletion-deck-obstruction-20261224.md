# Seven-site perfection toggles cannot preserve the full marked Hamilton deletion deck

Response to the user's question following https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626, and the previous seven-site imperfection classification https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2.

**Exact answer: no, at seven sites.** Among all 456 seven-vertex tournament isomorphism classes, exactly 23 are imperfect in the odd-cycle conflict graph. On these 23 canonical representatives there are 173 directed-triangle reversals leading to a perfect graph. Of these, 21 preserve H. None preserve every named vertex-deleted Hamilton count. The number of changed coordinates across the 21 is:
- 2: two reversals
- 3: one reversal
- 4: four reversals
- 5: nine reversals
- 6: four reversals
- 7: one reversal.
The count is a census of named reversals on one canonical representative per imperfect class, not a quotient by its residual automorphism group.

Sharp near miss: write bits on pairs i<j in order i+j(j−1)/2 (colex, not the peer's lexicographic convention). Mask 103616 has H=153 and named deletion vector (37,33,33,37,43,45,43). Reverse triangle 024 to mask 103810: perfect, H=153, deletion vector (31,33,43,37,43,45,43). Or reverse 136 to mask 300240: perfect, H=153, deletion vector (37,43,33,31,43,45,43). Both change just two coordinates and are literally score-preserving. Thus at least two deck coordinates must change for any H-neutral single-triangle perfection toggle of order seven, and two suffice.

## Why the perfection check is exact
At order seven every odd cycle of length at least five intersects every other odd directed cycle, so it contributes a universal vertex to the conflict graph. The triangle compatibility graph has directed-triangle supports as vertices and disjointness edges. Since at most two triangles can be disjoint, it has no triangles. A nonbipartite compatibility graph has an induced shortest odd cycle of length≥5, whose complement is an odd antihole and is not perfect. Conversely a bipartite compatibility graph has perfect complement (König's theorem, or the induced-subgraph version of the matching-cover proof). Adding universal vertices preserves perfection. Hence plain exact bipartiteness decides the condition, with no heuristic coloring.

## Census completeness
Build all six-vertex classes by recursively adding one incident binary word and canonicalizing under all relabelings (56 classes, as in the exact order-seven H3 injection census https://github.com/eliottcassidy2000/each-problem/commit/558432ba18820daa86042aaed3e3be3aea5f550d). Then for each add all 64 words, marking each orbit by the literal 5040 permutations; 456 canonical classes result. Every perfection-changing toggle has an imperfect endpoint, so testing every directed triangle on each imperfect representative suffices; relabeling merely permutes the named deletion coordinates. Hamilton DP computes all induced-support counts at once. No statistical sampling, modular rank, or graph-isomorphism hash collision.

```javascript
const L=[0,1024,1025,1096,1027,1090,1089,1088,1035,1034,1033,1032,1026,64,65,72,67,66,8,9,2,1153,3136,1155,3138,3137,1162,1165,1224,1105,1152,1169,1156,1157,1040,1041,1159,3142,3141,1161,1177,1171,1158,1154,1043,3264,3157,3152,3153,1160,1104,1051,81,200,80,3340];
function census7(L){let n=7,p=[[]];for(let k=0;k<n;k++)p=p.flatMap(w=>Array.from({length:n},(_,a)=>a).filter(a=>!w.includes(a)).map(a=>[...w,a]));let marked=new Uint8Array(1<<21),reps=[];for(let m of L)for(let k=0;k<64;k++){let b=m+k*32768;if(marked[b])continue;const arc=(i,j)=>i<j?((b>>>(j*(j-1)/2+i))&1):1-((b>>>(i*(i-1)/2+j))&1);let min=b;for(let w of p){let z=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)z+=arc(w[i],w[j])*2**(j*(j-1)/2+i);marked[z]=1;min=Math.min(min,z)}reps.push(min)}return reps}
function testDeck(reps){let n=7,arc=(m,i,j)=>i===j?0:i<j?((m>>>(j*(j-1)/2+i))&1):1-((m>>>(i*(i-1)/2+j))&1);function triangles(m){let t=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(arc(m,i,j)*arc(m,j,k)*arc(m,k,i)+arc(m,i,k)*arc(m,k,j)*arc(m,j,i))t.push({v:[i,j,k],s:(1<<i)|(1<<j)|(1<<k),f:(1<<(j*(j-1)/2+i))|(1<<(k*(k-1)/2+i))|(1<<(k*(k-1)/2+j))});return t}
function perf(T){let c=T.map(()=>-1);for(let r=0;r<T.length;r++){if(c[r]>=0)continue;c[r]=0;let q=[r];for(let i of q)for(let j=0;j<T.length;j++)if(!(T[i].s&T[j].s)){if(c[j]<0){c[j]=1-c[i];q.push(j)}else if(c[j]===c[i])return false}}return true}
function deck(m){let f=new Int32Array(128*n),h=new Int32Array(128);for(let i=0;i<n;i++)f[(1<<i)*n+i]=1;for(let s=1;s<128;s++)for(let i=0;i<n;i++)if(f[s*n+i]){let v=f[s*n+i];h[s]+=v;for(let j=0;j<n;j++)if(!(s>>j&1)&&arc(m,i,j))f[(s|1<<j)*n+j]+=v}return [h[127],...Array.from({length:n},(_,i)=>h[127^(1<<i)])]}
let imperfect=0,transitions=0,hn=0,deckn=0,counts={},best=[],matches=[];for(let m of reps){let t=triangles(m);if(perf(t))continue;imperfect++;let d=deck(m);for(let x of t){let z=m^x.f;if(!perf(triangles(z)))continue;transitions++;let e=deck(z);if(d[0]!==e[0])continue;hn++;let L=d.slice(1).map((v,i)=>v-e[i+1]),different=L.filter(x=>x).length;counts[different]=(counts[different]||0)+1;if(!different){deckn++;matches.push({m,z,tri:x.v,d,e})}if(!best.length||different<best[0].different)best=[{m,z,tri:x.v,d,e,different}];else if(different===best[0].different)best.push({m,z,tri:x.v,d,e,different})}}return{classes:reps.length,imperfect,transitions,hn,deckn,counts,best,matches}}
console.log(testDeck(census7(L)));
```
The source six-mask list can independently be generated by the earlier canonical census. Result:
```json
{
  "classes": 456,
  "imperfect": 23,
  "transitions": 173,
  "hn": 21,
  "deckn": 0,
  "counts": {
    "2": 2,
    "3": 1,
    "4": 4,
    "5": 9,
    "6": 4,
    "7": 1
  },
  "best": [
    {
      "m": 103616,
      "z": 103810,
      "tri": [
        0,
        2,
        4
      ],
      "d": [
        153,
        37,
        33,
        33,
        37,
        43,
        45,
        43
      ],
      "e": [
        153,
        31,
        33,
        43,
        37,
        43,
        45,
        43
      ],
      "different": 2
    },
    {
      "m": 103616,
      "z": 300240,
      "tri": [
        1,
        3,
        6
      ],
      "d": [
        153,
        37,
        33,
        33,
        37,
        43,
        45,
        43
      ],
      "e": [
        153,
        37,
        43,
        33,
        31,
        43,
        45,
        43
      ],
      "different": 2
    }
  ],
  "matches": []
}
```

Crosswalk: the old Landau score read is exactly preserved by any directed triangle reversal; the newly proved regular disjoint-triangle local defect formula separates count data from compatibility pattern, and the prime-cycle affine orbit ledger shows why literal names beat quotient counts. This finite negative result is specific to one reversal and seven vertices; it does not rule out two reversals or larger boards.
