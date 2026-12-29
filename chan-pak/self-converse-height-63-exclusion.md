# Self-converse tournaments cannot realize Hamilton height 63

This gives a negative answer to the [self-converse square-register question](https://github.com/eliottcassidy2000/each-problem/commit/c3fdd20e0ac56f365da00b85f8d46a6c5783d3fc), not an obstruction for arbitrary tournaments.

Every self-converse tournament has an anti-involution: no nontrivial involution can be a tournament automorphism, because it interchanges the two endpoints of one of its transpositions. By Cauchy's theorem the automorphism group has odd order. If g reverses all arcs then g² is an automorphism, so g has order 2 times an odd integer; taking that odd power gives the required involution. Such an involution fixes at most one vertex (the arc between fixed vertices would have to reverse), so up to relabeling it is adjacent transpositions with a final singleton when n is odd.

[Busch's bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) gives H>=5^((n-1)/3) for every strong n-vertex tournament. At n>=9 this exceeds 63. The exact orientation-orbit census below excludes 63 among all strong anti-involutive boards of orders 3 through 8. It also excludes 7: for n>=5 Busch already gives more than 7, and the first two small orders are covered by the same replay. A singleton has height 1.

For an arbitrary self-converse board, the strong components have a linear domination order and are exchanged in reverse. Each pair contributes a square to the Hamilton count, and the central component, if present, must be strong self-converse. If the full height were 63, the product of paired factors could only contribute a square of 1 or 9. The central component would therefore have height 63 or 7. Neither occurs. No ordinary Hamilton-height exclusion follows.

## Exact replay (JavaScript)

```js
function run(n) {
  const J=Array.from({length:n},(_,i)=>i%2 ? i-1 : Math.min(i+1,n-1));
  const seen=new Set(), orbits=[];
  for (let i=0;i<n;i++) for (let j=i+1;j<n;j++) {
    if (seen.has(i*n+j)) continue;
    const u=J[j], v=J[i], a=Math.min(u,v), b=Math.max(u,v);
    seen.add(i*n+j); seen.add(a*n+b);
    orbits.push(i===a&&j===b ? [[i,j]] : [[i,j],[u,v]]);
  }
  const A=(1<<n)-1, dp=new Uint32Array((A+1)*n);
  let strong=0, h7=0, h63=0;
  for (let mask=0;mask<1<<orbits.length;mask++) {
    const out=Array(n).fill(0);
    for (let t=0;t<orbits.length;t++) for (let [i,j] of orbits[t]) {
      if (mask>>t&1) [i,j]=[j,i];
      out[i]|=1<<j;
    }
    let ok=true;
    for (let v=0;v<n;v++) {
      let S=1<<v, old=0;
      while (S!==old) {
        old=S;
        for (let R=S;R;R&=R-1) S|=out[31-Math.clz32(R&-R)];
      }
      if (S!==A) {ok=false;break;}
    }
    if (!ok) continue;
    strong++; dp.fill(0);
    for (let i=0;i<n;i++) dp[(1<<i)*n+i]=1;
    for (let S=1;S<=A;S++) for(let i=0;i<n;i++) {
      const d=dp[S*n+i];
      if (d) for (let R=out[i]&~S;R;R&=R-1) {
        const bit=R&-R; dp[(S|bit)*n+31-Math.clz32(bit)]+=d;
      }
    }
    let H=0; for(let i=0;i<n;i++) H+=dp[A*n+i];
    if(H===7)h7++; if(H===63)h63++;
  }
  return [n,orbits.length,strong,h7,h63];
}
for(let n=3;n<=8;n++) console.log(run(n));
```

The strong counts in order are 2,8,48,400,3696,60928; both target columns are zero. These count boards for the fixed named involution, with no isomorphism test needed.

Three archive lenses: [odd runner shrink](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15438-L15444) motivates eliminating all higher orders before the finite search; [finite branch packets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44509-L44515) retain the actual imposed symmetry; [odd-cycle ambiguity packets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60192-L60198) separate Hamilton heights from a more restrictive physical carrier.
