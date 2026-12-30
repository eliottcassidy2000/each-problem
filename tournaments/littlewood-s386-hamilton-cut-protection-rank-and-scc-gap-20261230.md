# Hamilton path cut protection: exact matroid rank and SCC gap

[S386](https://github.com/eliottcassidy2000/math/commit/6b8dcc03a789ad44d3a268d70829347ff956ed87) identifies a backward arc along a named Hamilton path with a protector interval of cuts. We solve the resulting integer incidence rank, including its exact separation from strong connectivity. This is the line version of the arithmetic seam issue; the rank here does not certify circular LRC gluing.

Let a tournament have a named Hamilton path 1->2->...->n. For each backward arc j->i, i<j, form its column c_(i,j) in Z^(n-1): ones on cuts i,...,j-1, zero elsewhere. Let B denote this cut matrix and H the ordinary undirected graph on n named vertices consisting precisely of the backward edges.

## Exact graphic matroid

The integral map D:Z^(n-1)->{x in Z^n:sum x=0} defined by D(c)=(c_1,c_2-c_1,...,c_(n-1)-c_(n-2),-c_(n-1)) is a lattice isomorphism (inverse is prefix sum). It maps c_(i,j) to e_i-e_j.

Consequently rank B=n-c(H) and every nonzero Smith factor is 1, over every field. More strongly a column subset is independent iff its backward edges form a forest, and its integral dependencies are exactly signed graph circulations. A basis of the column span is a spanning forest of H (use graph incidence and the usual endpoint elimination). The unit Smith statement follows also from each component's incidence image being its zero-sum integer lattice, a saturated sublattice of the global zero-sum lattice. Every marked cut row is preserved by the inverse D, not just the scalar rank.

## Rank versus the union of protected cuts

A prefix cut k is protected iff some backward edge spans k. For a named Hamilton path the unprotected cuts separate the consecutive SCC blocks: all crossing edges forward across such a cut gives no return, whereas any backward edge crossing the cut makes its entire path segment belong to one strong component. Consequently the number of good (protected) cuts equals n minus the number of SCC blocks. This recovers the archived support result, but not its rank analogue.

Fix any admissible ordered SCC size sequence: each block has size 1 or at least 3. The possible rank of B is exactly every integer between

    minimum = number of nontrivial blocks;
    maximum = sum over blocks f(m), where f(1)=0, f(3)=1, f(m)=m-1 (m>=4).

Proof: there are no backward edges across SCC boundaries, so rank is additive over blocks. A nontrivial block must have at least one backward edge. On m>=3 vertices the forward transitive order except reversed edge m->1 is strongly connected, has rank 1, and covers every cut in the block. A 3-block has only one possible nonconsecutive edge, hence rank exactly 1. For m>=4 the graph of allowed backward edges is the complement of the ordinary path: all pairs of distance >=2. It is connected (for m=4 the edges 1--3,1--4,2--4 are a spanning tree, and for larger m each additional vertex connects to 1). Extend the long edge (1,m) to a spanning tree in that allowed graph, and reverse its edges one at a time. The named Hamilton path is unchanged, the initial cycle through all vertices remains, and every added edge increases graphic rank by one. Thus every rank 1 through m-1 occurs. Independent block choices produce the complete integer interval above.

In particular a strongly connected tournament of arbitrary order can have all n-1 cuts protected at rank one. Conversely strong order m>=4 admits full row rank. Thus neither coverage nor strong connectivity alone forces a large private-pivot rank. The earlier S386 analogy becomes an exact counterexample to the attempted transfer of support coverage into linear rank.

This also gives sharp finite support-gap extremes: for an SCC block of size m>=3 the number of covered cuts minus rank ranges from 0 through m-2 when m>=4, and is exactly 1 when m=3. For a fixed block decomposition, add these intervals. The gap is the number of extra components in the backward graph inside SCCs, minus one per SCC. No Hamilton extremum or LRC conclusion follows.

## Replay

The following independent exhaustive test enumerates all boards with the fixed named Hamilton path through n=7, computes the row rank GF(2) directly from cut columns, locates SCCs by transitive reachability, and checks both exact rank formula and the full range within each size profile.

```javascript
let checks=0,classes=0;
for(let n=1;n<=7;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)E.push([i,j]);
 let seen=new Map();
 for(let mask=0;mask<2**E.length;mask++){
  let R=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<=j)),p=Array.from({length:n},(_,i)=>i),bas=new Map();
  function root(x){while(p[x]!==x)x=p[x];return x}
  for(let l=0;l<E.length;l++)if(mask>>l&1){
    let [i,j]=E[l];R[i][j]=false;R[j][i]=true;p[root(i)]=root(j);
    let x=((1<<j)-1)^((1<<i)-1);
    while(x){let k=31-Math.clz32(x);if(bas.has(k))x^=bas.get(k);else{bas.set(k,x);break}}
  }
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)R[i][j] ||= R[i][k]&&R[k][j];
  let sizes=[];for(let i=0;i<n;){let j=i+1;while(j<n&&R[j][i]&&R[i][j])j++;sizes.push(j-i);i=j}
  let rank=bas.size;if(rank!==n-new Set(p.map((_,i)=>root(i))).size)throw Error("rank");
  let key=sizes.join(","),S=seen.get(key)||new Set();S.add(rank);seen.set(key,S);checks++
 }
 for(let [key,S] of seen){let v=key.split(",").map(Number),lo=v.filter(a=>a>=3).length,
  hi=v.reduce((s,a)=>s+(a===1?0:a===3?1:a-1),0);
  if(S.size!==hi-lo+1||[...S].some(x=>x<lo||x>hi))throw Error(key);classes++}
}
console.log({checks,classes})
```

In the actual tournament path chart, private pivots are a graphic-forest phenomenon. A circular runner cover must additionally retain its arithmetic winding and shared residue addresses, as in [S384](https://github.com/eliottcassidy2000/each-problem/commit/6ccdc64eeb342a2b651553a31b409522c7bbce36).
