# Regular path H3 rank one on both a strong tournament and its card, with zero inclusion

2026-12-29. Answer to [Shannon's regular-convention question](https://app.slack.com/archives/C0CR5PHT4LR/p1798554040371629), complementing the earlier [distinct-vertex zero-inclusion witness](https://github.com/eliottcassidy2000/each-problem/commit/603611c6d11fcfa92b76521cf492195d2662b86b).

**Theorem.** The strong eight-vertex tournament with lexicographic edge mask 251509201 (bit 1 means lower label points to higher), deleting vertex 7, has regular GLMY integral H3=Z on both parent and strong card, but the inclusion is zero. In both places H2=H4=0. Consequently the regular relative groups H3(T,T−7)=H4(T,T−7)=Z. This holds over every field too. Thus earlier regular H3 induction cannot infer a nonzero inclusion from the two Betti numbers; no counterexample to the bound beta3≤1 is asserted.

Arcs: 01 20 30 40 05 60 07 12 13 41 51 16 17 23 42 25 26 72 34 35 36 37 45 46 74 56 57 67. Both tournaments are strong by direct reachability.

## Exact integral calculation
Let A_p be the free allowed regular p-path group, D_p its full raw regularized boundary (consecutive repeats zero), F_p the submatrix of forbidden-face rows. For p=2,3,4,5 the triples (#columns,rank D_p,rank F_p) are:

Parent: (88,48,27); (278,225,185); (890,838,786); (2839,2800,2748).
Card: (51,31,16); (123,107,87); (301,292,277); (735,732,723).

Every elimination above finds only unit pivots and no residual. Thus all raw image lattices are saturated. In particular B_p=im D_(p+1) intersect A_p inside the full regular path lattice is saturated, since this intersection is exactly the boundary image of Omega_(p+1). The rank identity beta_p = #A_p − rank D_p − rank D_(p+1) + rank F_(p+1) gives 0,1,0 in degrees 2,3,4 respectively. For the inclusion, the 16 unit-pivot kernel columns of the card's raw D3 all reduce *literally to zero* against the parent raw D4 column basis. Every such vector is allowed, hence the preimage is an admissible Omega4 chain by definition. This checks the integral inclusion map, not just the equality of its rational ranks. The relative conclusion follows from the exact sequence.

## Complete replay (JS)
```js

function signedRows(n,b,deg,skip=-1,reg=true){
 let e=0,idx=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=idx[j][i]=e++;
 const arc=(i,j)=>i!==j&&(i<j?!!(b&(1<<idx[i][j])):!(b&(1<<idx[i][j])));
 let A=[],v=[];function go(){if(v.length===deg+1){A.push(v.slice());return}for(let i=0;i<n;i++)if(i!==skip&&(reg||!v.includes(i))&&(!v.length||arc(v.at(-1),i))){v.push(i);go();v.pop()}}go();let rows=new Map,forbid=new Map,raw=[],F=[];
 function add(M,k,x){let y=(M.get(k)||0)+x;if(y)M.set(k,y);else M.delete(k)}
 for(let p of A){let x=new Map,f=new Map;for(let j=0;j<p.length;j++){let t=p.filter((_,i)=>i!==j);if(t.some((v,i)=>i&&v===t[i-1]))continue;let s=t.join(","),c=j%2?-1:1;if(!rows.has(s))rows.set(s,rows.size);add(x,rows.get(s),c);if(t.some((v,i)=>i&&!arc(t[i-1],v))){if(!forbid.has(s))forbid.set(s,forbid.size);add(f,forbid.get(s),c)}}raw.push(x);F.push(f)}return{A,rows,raw,F}
}
function axpy(x,y,a){for(let [k,v] of y){let w=(x.get(k)||0)+a*v;if(w)x.set(k,w);else x.delete(k)}}
function reduce(cols,track=false){let R=new Map,K=[],pending=cols.map((v,i)=>[new Map(v),track?new Map([[i,1]]):null]);let rounds=0,total=0;while(pending.length){let next=[],old=R.size;for(let [x,v]of pending){while(x.size){let k=Math.max(...x.keys()),a=x.get(k);if(R.has(k)){let [y,w]=R.get(k);axpy(x,y,-a);if(track)axpy(v,w,-a)}else{if(Math.abs(a)!==1){next.push([x,v]);break;}if(a<0){for(let [j,c]of x)x.set(j,-c);if(track)for(let [j,c]of v)v.set(j,-c)}R.set(k,[x,v]);break}}if(!x.size&&track)K.push(v)}if(next.length&&R.size===old)return{R,K,remainder:next.length,rounds};pending=next;rounds++}return{R,K,remainder:0,rounds}}
function profile(n,b,skip,reg=true){let a=signedRows(n,b,3,skip,reg),d=signedRows(n,b,4,skip,reg),r3=reduce(a.raw,true),r4=reduce(d.raw),rF=reduce(d.F);return{a,d,r3,r4,rF,h:a.A.length-r3.R.size-r4.R.size+rF.R.size}}
function compare(P,C){let nr=0,max=0;for(let q of C.r3.K){let y=new Map;for(let [i,c]of q){let s=C.a.A[i].join(",");if(!P.d.rows.has(s))P.d.rows.set(s,P.d.rows.size);y.set(P.d.rows.get(s),c)}while(y.size){let k=Math.max(...y.keys()),a=y.get(k);if(!P.r4.R.has(k))break;axpy(y,P.r4.R.get(k)[0],-a)}if(y.size)nr++;max=Math.max(max,y.size)}return{nr,max,checks:C.r3.K.length}}

let P=profile(8,251509201,-1),C=profile(8,251509201,7);
for(let X of [P,C])if(X.h!==1||X.r3.remainder||X.r4.remainder||X.rF.remainder)throw Error("H3");
let M=compare(P,C);if(M.nr||M.checks!==16)throw Error("inclusion");
for(let skip of [-1,7]){
 let R=[];for(let p=2;p<=5;p++){let a=signedRows(8,251509201,p,skip,true),r=reduce(a.raw),f=reduce(a.F);if(r.remainder||f.remainder)throw Error("unit");R.push([a.A.length,r.R.size,f.R.size]);}
 let H=R.slice(0,-1).map((a,i)=>a[0]-a[1]-R[i+1][1]+R[i+1][2]);
 if(H.join()!=="0,1,0")throw Error("adjacent ranks");
}
```

## Arbitrarily high connectivity, still one marked deletion
Replace each vertex other than 7 by a transitive module of size t, leave vertex 7 a singleton. Projection to the original tournament is a regular GLMY digraph map. Select the last vertex in each module as a section; the identity is pointwise directed toward this collapse-section map, giving a regular path homotopy. The same construction on the card is compatible with inclusion under projection. Therefore the blown-up parent and marked card still have H3=Z, and the single-deletion inclusion is zero integrally. Both are at least t-vertex-connected: after removing fewer than t vertices all seven other fibers remain nonempty, and their coarse graph is strong regardless of whether the singleton has been removed. Any tournament substitution into a strong coarse tournament is strong. Edge connectivity is at least vertex connectivity. This family has 7t+1 vertices, and the marked deletion is just one vertex even as connectivity grows without bound.

Alternatively ordinal joining with k copies of C3 shifts this zero-map rank-one example by 2k degrees under the regular augmented tensor identity, but those shifted boards are no longer strong. These are exact inclusion counterexamples, not a refutation of the regular strong beta3 bound.
