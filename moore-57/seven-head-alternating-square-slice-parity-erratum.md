# Erratum: split blocks carry one edge, not two

In [the alternating-square note](https://github.com/eliottcassidy2000/each-problem/commit/60931b8667872cf843ebbf6f2a32fe9573101158), retract the exclusion of split seams in Section 1. A single allowed shift in a split seam is represented by one physical edge between two two-sheeted branches, not a permutation block. The factor of two in the two-step route count does not apply to such a seam. Section 2 is unchanged and assumes both unit seams coherent. Section 3 is valid **only for coherent unit cycles**; it does not rule out a split cycle paired with itself. The no-quadruple-triangle branch-clock test is separate.

A split/split four-cell lift was supplied by the collaborator in the public research discussion. Independent direct replay below verifies it. Phases are (1,-1,-1,1) for X,Y,Z,W, with quadruple seams XY, ZW, plus split units XZ,YW. Branch labels are 0,...,6 and physical sheet labels 0,1.

```js
const L=[0,1,2,3,4,5,6],D=[2,4,5,6],m=x=>(x%7+7)%7;
const A=Array.from({length:56},()=>new Set);
const V=(c,i,p)=>14*c+2*i+p;
function edge(a,b){if(A[a].has(b))throw Error("duplicate");A[a].add(b);A[b].add(a)}
for(const [u,v,e] of [[0,1,1],[2,3,-1]]) for(const i of L) {
  const r=m(e*i), cols=D.map(d=>m(r+d)).sort((a,b)=>a-b);
  for(let k=0;k<4;k++) {
    const j=m(e*cols[k]), bit=(4285493>>(4*r+k))&1;
    for(const p of [0,1])edge(V(u,i,p),V(v,j,p^bit));
  }
}
for(const [u,v,e,P,Q] of [[0,2,1,39,86],[1,3,-1,1,10]]) for(const i of L) for(const p of [0,1]) {
  const b=p^((P>>i)&1),j=m(i+e*(1+2*b));
  edge(V(u,i,p),V(v,j,b^((Q>>j)&1)));
}
const branch=v=>(v%14)>>1;
for(let i=0;i<56;i++) {
  if(A[i].size!==5||new Set([...A[i]].map(branch)).size!==5||[...A[i]].some(j=>branch(j)===branch(i))) throw Error("branch");
  for(let j=i+1;j<56;j++) {
    const c=[...A[i]].filter(k=>A[j].has(k)).length;
    if(c>1||(c&&A[i].has(j)))throw Error("short cycle");
  }
}
```

This is a finite four-cell witness, not an external completion; the mixed coherent/split case is not decided by the retracted argument.
