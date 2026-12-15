# The exact right-edge basin is a reflected-copy grammar

The [backward interval test](https://github.com/eliottcassidy2000/each-problem/blob/167936066e077a245f7d854d2d91215666a40f3e/gilbreath/right-edge-complete-gap-basin-single-prime-omission.md) detects completeness; the [frozen ceiling](https://github.com/eliottcassidy2000/each-problem/blob/fb2c97d89a49cb79567296e3825b6f35b44d973f/gilbreath/right-edge-hole-distance-and-frozen-ceiling.md) labels a hole by distance from the largest accepted gap. In that coordinate the **entire basin**, not just its highest missing site, has a persistent string description. This computes a rank, a membership bit, or the gap of specified ordinal without storing the full interval.

Work in half-gap units after undoing the final odd entry of height 1. Initially the accepted nonnegative half-gaps are 0 and 1. Let B be the current accepted maximum and W the length-(B+1) binary word indexed by deficits d=B−x. Undo the next fold x→|x−a| for integer a≥0. Put s=min(a,B). Then the new maximum is B+a, and the exact word is
```
W' = W · reverse(W[B−s : B]) · 0^(a−s).
```
The slice excludes the endpoint at index B. Indeed every old accepted x gives its plus preimage a+x, with the same deficit. The minus preimage a−x exists iff x≤a and has new deficit B+x=2B−d. At x=0 its deficit is the already-present endpoint B, not a second copy. The remaining minus deficits are exactly the reflected slice; any extra range consists of zeros. The indexing also explains why a bare proof that the actual next gap survives cannot substitute for the whole interval.

## Rank and select without decompression

Store B_j, the slice length s_j, and the two prefix-one counts T_j=rank_j(B_j+1) and P_j=rank_j(B_j) for each fold. The rank argument t is an exclusive endpoint.
- A point in the old word recurses with unchanged index. A point in the reflected slice recurses on its reflected old index 2B−d. A point in the appended zeros answers 0.
- For t in or past the new block, let ℓ=min(s,t−(B+1)). Then rank_new(t)=T_old+P_old−rank_old(B−ℓ). For earlier t use the old rank directly.
- To select the i-th 1 from the ceiling, recurse on i if i≤T_old. Otherwise select old ordinal P_old−(i−T_old)+1 and reflect its position at B.

Each query has one recursion per fold. Build the stored totals from the rank recurrence and the last bit, using O(k²) arithmetic operations and O(k) words for k folds; each query uses O(k) arithmetic operations. These costs have **no dependence on numerical basin width** apart from integer word size. Hole ranks follow by subtracting the ones count from prefix length, and hole select by the same recursion treating the padding as holes. This is a compressed exact observer, not an assertion that the stored word is all ones for prime gaps.

## Fixture and analogy

For the single-prime deletion 23 at surviving endpoint 31, [actual replay](https://github.com/eliottcassidy2000/each-problem/commit/abddd1ad1cf775d293831c5f9a84bd9698b6c01b) gives reversed half-edge inputs (2,3,3,4,1). Their maximum is 14, and deficit bits 3 and 9 are zero, corresponding to rejected *full* gaps 22 and 10. The same grammar handles a further artificial reverse fold of weight 2^40: the maximum is 2^40+14, with just 25 accepted sites, without touching the billion-plus zero positions.

The one-sided reflected block is the reusable operation here. Like a marked Rule 30 seam, reversing the marked slice matters; reversing the entire word or copying its histogram would change the positions of legal continuations. No Rule 30 equivalence or prime proof is claimed.

```js

function build(edges){
  const A=[{B:1,T:2,P:1,s:0}];
  function bit(j,x){
    for(;j;j--){const b=A[j-1].B;if(x<=b)continue;if(x>b+A[j].s)return 0;x=2*b-x;}
    return +(x>=0&&x<=1);
  }
  function rank(j,t){
    let a=0,e=1;
    for(;j;j--){const x=A[j-1],y=A[j];if(t<=x.B+1)continue;
      const u=Math.min(y.s,t-x.B-1);
      a+=e*(x.T+x.P);e=-e;t=x.B-u;
    }
    return a+e*Math.max(0,Math.min(2,t));
  }
  function select(j,k){
    if(k<1||k>A[j].T)return -1;
    let s=1,b=0;
    for(;j;j--){const x=A[j-1];if(k<=x.T)continue;
     k=x.P-(k-x.T)+1;b+=s*2*x.B;s=-s;
    }
    return b+s*(k-1);
  }
  for(const h of edges){
    const j=A.length-1,x=A[j],s=Math.min(x.B,h),T=x.T+x.P-rank(j,x.B-s),B=x.B+h;
    const last=h===0?x.T-x.P:h>x.B?0:bit(j,x.B-h);
    A.push({B,T,P:T-last,s});
  }
  const j=A.length-1;
  return {B:A[j].B,T:A[j].T,bit:x=>bit(j,x),rank:t=>rank(j,t),select:k=>select(j,k)};
}
const brute=edges=>{
 let a=new Set([0,1]),b=1;
 for(const h of edges){const n=new Set();for(const y of a){n.add(h+y);if(h>=y)n.add(h-y);}a=n;b+=h;}
 return Array.from({length:b+1},(_,i)=>Number(a.has(b-i)));
};
let x=133,cases=0;
for(let i=0;i<1600;i++){
 const a=Array.from({length:i%17},()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return (x>>>23)%14;});
 const g=build(a),w=brute(a),sites=w.flatMap((q,i)=>q?[i]:[]);
 let count=0;
 for(let i=0;i<w.length;i++){
   if(g.bit(i)!==w[i]||g.rank(i)!==count)throw Error(JSON.stringify({a,i}));
   count+=w[i];
 }
 if(g.rank(w.length)!==g.T||sites.length!==g.T||sites.some((x,i)=>g.select(i+1)!==x))throw Error("select");
 cases++;
}

const actual=build([2,3,3,4,1]),huge=build([2,3,3,4,1,2**40]);
if(actual.B!==14||actual.T!==13||actual.bit(3)!==0||actual.bit(9)!==0||
 huge.T!==25||huge.B!==2**40+14||huge.select(25)!==28)throw Error("examples");

```
