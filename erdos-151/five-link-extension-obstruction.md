# Five-vertex link extension: two minimal obstructions

**Correction.** The [initial bowtie-only claim](https://github.com/eliottcassidy2000/each-problem/blob/4c32b7dca299bcafe2333dcfeccca56370aa5403/erdos-151/five-link-extension-obstruction.md) was too strong. For a K4-free five-vertex graph with each present edge colored red or blue and no monochromatic triangle, adjoining a universal marked vertex fails to extend the coloring exactly when the colored graph contains one of these two patterns, allowing relabeling and global color interchange:

| Pattern | Red | Blue |
| --- | --- | --- |
| Bowtie | 04,14,23 | 01,24,34 |
| Fan | 01,02,14,23 | 03,04,12 |

In the bowtie, either color of the new spoke to 4 forces a conflicting base. In the fan, a red spoke to 0 forces blue 1 and 2 immediately. A blue spoke to 0 forces red 3 and 4, then blue 1 and 2 via old red 14 and 23. Either way the old blue edge 12 obstructs extension.

The exact finite replay below yields 26,215 admissible colored graphs, 630 nonextendible colorings, and 120 nonextendible ones without a bowtie. Every nonextendible coloring contains at least one of the two displayed patterns. The labeled deletion-minimal obstructions number 30 bowties and 120 fans. These counts concern precolored links, not isomorphism classes of ambient counterexamples.

```js
const E=[]; for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const idx=(i,j)=>E.findIndex(([a,b])=>(a===i&&b===j)||(a===j&&b===i));
const tri=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)tri.push([idx(i,j),idx(i,k),idx(j,k)]);
const quad=Array.from({length:5},(_,v)=>E.flatMap(([i,j],t)=>i!==v&&j!==v?[t]:[]));
const perm=a=>a.length?a.flatMap(v=>perm(a.filter(x=>x!==v)).map(p=>[v,...p])):[[]];
const P=perm([0,1,2,3,4]), bad=new Set();
let valid=0,noBow=0;
const motifs=[
  [[0,4],[1,4],[2,3],[0,1],[2,4],[3,4],3],
  [[0,1],[0,2],[1,4],[2,3],[0,3],[0,4],[1,2],4]
];
function has(l,m){const n=m.at(-1);return P.some(p=>[1,2].some(c=>m.slice(0,-1).every(([i,j],k)=>l[idx(p[i],p[j])] === (k<n?c:3-c))));}
for(let z=0;z<3**10;z++){
 let p=z;const l=E.map(()=>{const c=p%3;p=(p-c)/3;return c;});
 if(quad.some(q=>q.every(i=>l[i]))||tri.some(t=>l[t[0]]&&t.every(i=>l[i]===l[t[0]])))continue;
 valid++;
 const good=Array.from({length:32},(_,m)=>m).some(m=>E.every(([i,j],k)=>!l[k]||((m>>i)&1)!==l[k]-1||((m>>j)&1)!==l[k]-1));
 if(good)continue;
 bad.add(l.join(""));const b=has(l,motifs[0]),f=has(l,motifs[1]);if(!b)noBow++;
 if(!b&&!f)throw Error("missing obstruction");
}
let minima=[0,0];for(const s of bad){const l=Array.from(s,Number);if(l.some((v,k)=>v&&bad.has(s.slice(0,k)+"0"+s.slice(k+1))))continue;minima[has(l,motifs[0])?0:1]++;}
if(valid!==26215||bad.size!==630||noBow!==120||minima.join(",")!=="30,120")throw Error("wrong census");
```

For the actual order-36 application we do not need to avoid both patterns by a conflicting global recoloring. [The isolated-link argument](https://github.com/eliottcassidy2000/math/commit/8930631b830c11e0d39fe1dd2cabcb5ebae22372) excludes both structurally: any triangle in such a marked link is isolated. The unrestricted Erdős conjecture remains open.
