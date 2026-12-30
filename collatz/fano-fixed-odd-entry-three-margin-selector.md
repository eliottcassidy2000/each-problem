# Fixed odd entry repairs the Fano balance selector: exactly three margins

2026-12-30. The [adaptive seven-row lower bound](https://github.com/eliottcassidy2000/each-problem/commit/045b9307a42c58d37ec92d5bb1c10d6caa77ede6) assumed unrestricted initial parity. For an actual odd source the first parity bit w_1=1 is known. This drops the exact worst-case deterministic adaptive budget for testing |w|=4 versus |w|<=3 to THREE, with a unique nonadaptive three-row set.

Identify columns and rows of the binary projective dot-product matrix B with nonzero vectors in F2³, labeled 1,...,7 by their ordinary binary masks. If one bit w_v is given, use the three nonzero rows in v's orthogonal plane, u·v=0. Their summed row is zero at v and two at every other column: the restriction of a nonzero independent linear form to v-perp takes value 1 twice among the three nonzero vectors, while the form for v vanishes there. Hence
   |w| = w_v + (sum_(u·v=0,u!=0) (Bw)_u)/2.
For v=1 the exact three rows are 2,4,6. The formula holds for every seven-bit word, including high-debt words (no promise necessary for the upper bound). This is an actual repair on odd first-return starts, not an extra independent digit.

The lower bound follows from a finite adversary checked below, even with the input restricted to |w|=3 or 4. After the first queried row i, always answer 1. For every possible second row j≠i, there is a pair of odd-start words of weights 3 and 4 with first margin 1 and the same j-th margin. Therefore the algorithm cannot stop within two queries. The same exhaustive certificate finds that among the 35 choices of three rows on odd words of weight <=4 only {2,4,6} separates balance. Since all these parity words occur on one precise dyadic residue cylinder mod128, the lower bound is valid for positive physical odd starts, not only symbolic masks. A stricter whole first-return promise can remove more words, of course.

Exact replay:
```js
const B=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>{
 let a=(i+1)&(j+1),s=0;while(a){s^=a&1;a>>=1}return s}));
let A=[];
for(let m=1;m<128;m+=2){
 let b=Array.from({length:7},(_,j)=>m>>j&1),h=b.reduce((a,c)=>a+c,0);
 if(h<=4)A.push({m,h,R:B.map(r=>r.reduce((a,x,j)=>a+x*b[j],0))});
}
for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(i!==j){
 let x=A.filter(v=>v.h===3&&v.R[i]===1);
 let y=A.filter(v=>v.h===4&&v.R[i]===1);
 if(!x.some(a=>y.some(b=>a.R[j]===b.R[j])))throw Error("adaptive lower");
}
let good=[];
for(let r=1;r<128;r++){
 let rows=Array.from({length:7},(_,j)=>j).filter(j=>r>>j&1);
 if(rows.length!==3)continue;
 let seen=new Map,ok=true;
 for(let a of A){
  let key=rows.map(j=>a.R[j]).join(","),v=a.h===4;
  if(seen.has(key)&&seen.get(key)!==v){ok=false;break}
  seen.set(key,v);
 }
 if(ok)good.push(rows.map(i=>i+1));
}
if(JSON.stringify(good)!=="[[2,4,6]]")throw Error("unique repair");
```

General binary-projective dimension d: for given bit w_v, the 2^(d-1)-1 nonzero rows in v-perp have column sum 0 at v, 2^(d-2) everywhere else, yielding the analogous direct cardinality formula for d>=2. No optimality beyond d=3 is asserted.

Archive connections: [exact ternary midpoint seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md), [rooted labeled path deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [fixed-cell quotient Smith read](https://github.com/eliottcassidy2000/math/commit/c94fa6562df6573c5cc4f1c70cedc44f7b1f6ccb). These are named-coordinate repairs: one known mark changes the information budget, as in the heptagon inverse terminal-unit potential. This does not locate which odds occur, nor force the 7/4 balance/return to occur.
