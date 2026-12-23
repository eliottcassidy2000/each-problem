# Complete induced Hamiltonian gain-six classification

Archive S134 [bounded additive induced gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session134_constructive_spectrum_frontier_20261101/descent/THEORY.md) classifies gains2 and4, leaving gain6 open. Here is a complete finite reduction and exact census for gain6, with a sharper presentation restriction making order8 inexpensive.

**Theorem.** For arbitrary induced tournament pairs A⊂T with positive gain6, the possible (H(A),H(T)) are exactly

    (3,9), (5,11), (9,15).

In particular no actual witnesses of any other pair h,h+6 can nest as induced subtournaments. This is not a bare attainment theorem.

## Reduction

For a single-vertex deletion T−x with gain2K=6, the archived affected-SCC factorization gives K=a K_C, with a an odd positive integer equal to the product of H over all other SCCs. Thus a=1 or3.

If a=3 then K_C=1, and the archived complete gain2 classification gives the pairs (3,9),(9,15) after multiplication by3. Both are realized by an ordered join with an external C3. If a=1, the affected strong SCC C has order m≤2K_C+2=8. All other SCCs are singleton, so we need only its marked deletion pair.

Orders m≤6 are small enough for a complete orientation census with the deleted vertex named 0. For m=7 or8, Moon's vertex-pancyclicity gives a distinct odd directed cycle containing x at each of lengths3,5,7. Each contributes at least one to K_C by the positive odd-cycle deletion formula. Equality K_C=3 forces **exactly one directed triangle through x**. Let S be the out-neighbors of x and U its in-neighbors. Such triangles are in bijection with arcs S→U. There is therefore exactly one crossing arc from S to U, every other cross arc points U→S. Up to labels we may take x=0, S={1,...,s}, U={s+1,...,m−1} and the sole forward crossing from 1 to s+1. Enumerating arbitrary orientations within S and U covers every possible affected marked SCC at m7/8, not just a sample. We retain and check strong connectivity.

This reduces the larger cases from a 2^28 full orientation space to at most 2^15 orientations per split (for a 1|6 split). No endpoint reverse-path heuristic is used.

## Exact finite result

The following straightforward subset DP enumerates 106,888 marked presentations, of which 79,606 are strong. The complete positive gain6 pairs in this affected-SCC universe are exactly 3→9 (48 presentations), 5→11 (96), 9→15 (720). Counts of presentations deliberately retain the redundancy of the marked label gauge and are not counts of isomorphism classes.

Explicit adjacency row-mask witnesses (delete vertex0):

    3→9:  (22,8,2,5,14)
    5→11: (12,17,2,6,13)
    9→15: (4,33,2,7,15,29)

For arbitrary multi-vertex induced inclusion, add vertices in any order. Positive increments are even, and a sum of6 can only consist of one6, a2 and4, or three2. The archived pairsets are +2={1→3,3→5}, +4={1→5,5→9}. Concatenating a2 and4 can only yield3→9; three2 cannot concatenate. Neutral steps do not change endpoint counts. The single-step classifications already attain all three pairs, proving the theorem.

## Replay (JavaScript, no outside data)

```js
let counts={},processed=0,strong=0;
function H(rows){
 let n=rows.length,N=1<<n,D=new Int32Array(N*n);
 for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
 for(let s=1;s<N;s++)for(let a=s;a;a&=a-1){
  let i=31-Math.clz32(a&-a),v=D[s*n+i];if(!v)continue;
  for(let b=rows[i]&~s;b;b&=b-1){
   let j=31-Math.clz32(b&-b);D[(s|(1<<j))*n+j]+=v;
  }
 }
 let t=0;for(let j=0;j<n;j++)t+=D[(N-1)*n+j];return t;
}
function sc(r){
 let n=r.length,seen=1;
 for(let i=0;i<n;i++){let s=seen;for(let j=0;j<n;j++)if(seen>>j&1)s|=r[j];seen=s}
 if(seen!==(1<<n)-1)return false;
 seen=1;
 for(let i=0;i<n;i++){let s=seen;for(let j=0;j<n;j++)if(r[j]&seen)s|=1<<j;seen=s}
 return seen===(1<<n)-1;
}
function check(r){
 processed++;if(!sc(r))return;strong++;
 let f=H(r),h=H(r.slice(1).map(x=>x>>1));
 if(f-h===6){let k=h+"->"+f;counts[k]=(counts[k]||0)+1}
}
for(let n=3;n<=6;n++){
 let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);
 for(let m=0;m<2**es.length;m++){
  let r=Array(n).fill(0);
  es.forEach(([i,j],b)=>{if(m>>b&1)r[i]|=1<<j;else r[j]|=1<<i});
  check(r);
 }
}
for(let n=7;n<=8;n++)for(let s=1;s<n-1;s++){
 let S=Array.from({length:s},(_,i)=>i+1);
 let U=Array.from({length:n-1-s},(_,i)=>i+s+1);
 let base=Array(n).fill(0);
 for(let x of S)base[0]|=1<<x;
 for(let y of U){base[y]|=1;
  for(let x of S){if(x===S[0]&&y===U[0])base[x]|=1<<y;else base[y]|=1<<x}
 }
 let es=[];for(let A of [S,U])for(let i=0;i<A.length;i++)
  for(let j=i+1;j<A.length;j++)es.push([A[i],A[j]]);
 for(let m=0;m<2**es.length;m++){
  let r=base.slice();
  es.forEach(([i,j],b)=>{if(m>>b&1)r[i]|=1<<j;else r[j]|=1<<i});
  check(r);
 }
}
console.log({processed,strong,counts});
if(processed!==106888||strong!==79606||counts["3->9"]!==48||
 counts["5->11"]!==96||counts["9->15"]!==720||Object.keys(counts).length!==3)
 throw Error("changed census");
```

The integer DP has no overflow here (n≤8, H≤8!); the finite reduction, not observed stability, certifies completeness. Three archive joins: S124 canonical weighted-cut formula, S133 second core floor restricting actual SCC size, and S131 named parity/carry interfaces. The one literal crossing arc required for high-order near-tightness is a concrete example of a physical boundary replacing a formal scalar. Unrestricted tournament spectrum completeness remains open.
