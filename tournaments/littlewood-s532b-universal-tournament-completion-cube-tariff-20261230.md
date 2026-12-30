# Universal tournament completion subcubes: exact coupling tariffs through order seven

Transfer 1820, reconciled index1556, [Oracle S532b](https://github.com/eliottcassidy2000/math/commit/e6a178cdb60188b58936567a58af8afaf5219657). Define U(n) as the minimum number of unfrozen labeled arcs in a fixed partial tournament whose completions meet EVERY unlabeled n-vertex tournament class. The archived information lower bound is not always attainable.

## 1. Exact reduction and bounds

A universal frame has a transitive completion. Relabel its vertices in that transitive order. Every frozen arc is now forward. Thus without loss we need only select a subset M of the binom(n,2) unordered arcs, leaving precisely those free, and examine all reversal masks s⊆M starting with the ascending transitive tournament. This is an exact reduction of arbitrary frozen frames to the 2^binom(n,2) possible free subsets; no isomorphism type is lost. The normalized frames counted below are free subsets in this fixed order, not counts modulo an extra symmetry.

Let a(n) be the unlabeled tournament count. Then ceil(log2 a(n))≤U(n). Also U(n)≤binom(n,2)-(n-1): freeze a directed Hamilton path, because every tournament has one (elementary insertion proof of Redei). This is a sufficient frame, not necessarily optimal.

For n≥5 no matching alone is universal. n=5 has a(5)=12>4. For n≥6, a(n)≥2^binom(n,2)/n!; the ratio to 2^floor(n/2) at n=6 exceeds1, and its multiplicative increase at each n is at least 2^(n-1)/(n+1)>1. Together with the explicit n=3,4 matching frames from S532, this proves the source's boundary for n≥3 rather than merely verifying up to n=8. At n 1,2 the one isomorphism class requires no free arcs.

## 2. Exact small-order optimum

Exhaustive orbit and free-mask computation gives:

| n | a(n) | ceil(log2 a(n)) | U(n) | normalized optimal universal masks |
|---|---:|---:|---:|---:|
| 3 | 2 | 1 | 1 | 1 |
| 4 | 4 | 2 | 2 | 1 |
| 5 | 12 | 4 | 4 | 1 |
| 6 | 56 | 6 | 7 | 1 |
| 7 | 456 | 9 | 12 | 387 |

At n6 all 5005 size-6 free subsets reach at most47/56 classes; two attain47. At n7 the 293930 size-9 subsets reach at most355/456 classes; the 352716 size-10 subsets reach at most431; the 352716 size-11 subsets reach at most454. At size12, 387 of the 293930 subsets are universal. Monotonicity of coverage under adding free arcs excludes every smaller size if the largest excluded size fails. Thus the actual coupled-bit budget exceeds the information lower bound by one at n6, three at n7. Measuring beyond the matching capacity floor(n/2), the minimal additional free arcs are respectively 0,0,2,4,9 at n=3,4,5,6,7; this is a lower-bound accounting relative to the capacity, not a claim all the optimal masks contain a maximum matching.

One optimal normalized universal mask per order (ij denotes unordered edge, labels0-based):
- n3: 02
- n4: 02,13
- n5: 02,04,13,24
- n6: 02,04,05,13,15,24,35
- n7: 01,02,03,04,05,13,15,16,25,26,34,36.

The n7 size11 near-best witness is 01,02,03,06,14,15,16,24,25,35,46. Neither masking fewer arcs nor relabeling a different transitive completion can evade the exhaustive obstruction.

## 3. Reproducible exact integer computation

The following JavaScript enumerates all tournament orbits by acting with every permutation on each unassigned labeled mask. It then enumerates free subsets and every completion submask. The permutation accounts for sign reversal when an unordered edge's endpoint order reverses. All arithmetic is integer (n<=7, at most21 bits). The tally counts distinct orbits, not distinct score lists.

```js
function solve(n) {
  const edges=[], idx=Array.from({length:n},()=>Array(n).fill(-1));
  for(let i=0;i<n;i++) for(let j=i+1;j<n;j++){
    idx[i][j]=idx[j][i]=edges.length; edges.push([i,j]);
  }
  const N=edges.length, total=1<<N, classes=new Int32Array(total);
  classes.fill(-1);
  const ps=[];
  function perm(p,r){
    if(!r.length){
      ps.push(edges.map(([i,j])=>[idx[p[i]][p[j]],p[i]>p[j]]));
      return;
    }
    for(let j=0;j<r.length;j++) perm(p.concat(r[j]),r.slice(0,j).concat(r.slice(j+1)));
  }
  perm([],Array.from({length:n},(_,i)=>i));
  let K=0;
  for(let mask=0;mask<total;mask++) if(classes[mask]<0){
    for(const p of ps){
      let x=0;
      for(let e=0;e<N;e++){
        const [j,flip]=p[e]; if(((mask>>e)&1)^flip) x|=1<<j;
      }
      classes[x]=K;
    }
    K++;
  }
  const rows=[], stamp=new Int32Array(K); let tick=0;
  for(let f=Math.ceil(Math.log2(K));f<=N;f++){
    let best=0,bmask=0,num=0,full=0;
    function dfs(i,k,mask){
      if(!k){
        tick++; let cnt=0;
        for(let s=mask;;s=(s-1)&mask){
          const j=classes[s];
          if(stamp[j]!==tick){stamp[j]=tick;cnt++;}
          if(!s)break;
        }
        if(cnt>best){best=cnt;bmask=mask;}
        num++; if(cnt===K)full++; return;
      }
      for(let j=i;j<=N-k;j++) dfs(j+1,k-1,mask|(1<<j));
    }
    dfs(0,f,0);
    rows.push({f,best,K,num,full,free:edges.filter((e,i)=>(bmask>>i)&1)});
    if(full)break;
  }
  return {n,K,rows};
}
for(let n=3;n<=7;n++) console.log(JSON.stringify(solve(n)));
```

## Connections and distinction

[S532 forest observer](https://github.com/eliottcassidy2000/proven-conjectures/commit/49fb5487fdbd58dad45fc0e63d4d3d00b47bb25a) shows every matching bit can be used injectively in a suitable frame. Universal coverage is a different condition: an injective cube can miss most of the classes. [Circular switch quotient](https://github.com/eliottcassidy2000/proven-conjectures/commit/48014cd514a40ff8f2289da2cee307c4aa0f49b1) similarly separates reachable sector size from the complete universe; [four-runner wall-only classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/33b2cfa1ea551f348747f3a92e2783a77a103c98) shows why geometric channel count does not encode arithmetic safe-set complexity. The score-level graph is a named read; here orbit saturation is essential, because class coverage ignores the original labels. The information gap is not the LRC resonance order and is not uniformly achievable.

Independent arithmetic_bridges replay reproduced all n<=6 counts and the n7 size9/10 maxima. The full n7 size11/12 enumeration is the direct bitmask calculation above. Exact finite claims only, plus the all-order nonuniversality proof and general bounds. No closed formula for U(n) or A000568 is asserted.
