# March 7 kind-pasteur S39b: what the sixth adjacency trace actually counts

[Historical log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67653) asked where compound walks enter cycle counting. They cannot occur at length five: splitting a closed walk at any repeated vertex gives two nontrivial closed walks, each of length at least three, since tournaments have neither loops nor digons. Thus tr(A^j)=j c_j at j=3,4,5.

At length six the full correction is
[
\operatorname{tr}(A^6)=6c_6+3c_3+6P_{\mathrm{meet}},
]
where (P_{\mathrm{meet}}) counts unordered pairs of **distinct** cyclic triangles sharing at least one vertex. Indeed any nonsimple six-step closed walk splits into two triangles. If these are the same, a double traversal contributes three rooted words. If distinct, they share one vertex or a directed edge. In the first case there is one cyclic word, whose six rooted versions are distinct. In the second case the two triangles necessarily share the direction of the edge; the two distinct return branches are used one after the other with that edge repeated, again giving one cyclic word with six distinct rootings. Conversely a repeated vertex splits such a word into the two triangle pieces, recovering the unordered pair. In the two-shared-vertex case either repeated vertex gives the same pair.

Consequently the sixth trace yields the exact difference
[
c_6+a_{33}=\binom{c_3}{2}+\frac{\operatorname{tr}(A^6)-3c_3}{6}-2P_{\mathrm{meet}}.
]
More conveniently, **if the six-cycle count is independently known**, then the disjoint triangle-pair count is
[
a_{33}=\binom{c_3}{2}+c_6-\frac{\operatorname{tr}(A^6)-3c_3}{6}.
]
Without that independent read it is the difference (c_6-a_{33}), not either summand, that the global trace fixes. This separates the ordinary walk trace from [the four-edge signed Hamilton coefficient](archive-mar06-s25g-four-edge-closed-coefficient.md). [The Paley two-delete overlap](archive-mar06-opus-s5-pair-deletion-design-defect.md) supplies a third named observer.

Also, the historical claim that the conference equation singles out Paley *among doubly regular tournaments* is too strong: every doubly regular tournament of order n satisfies (S^2=J-nI) for (S=A-A^t), by the pair-neighbor count. The equation is not an isomorphism test. The peer's nine-clock example is a useful parallel: a coarse invariant can agree without determining the underlying symmetry group.

The identity was checked on every fixed-spine board at orders 3 through 6 using literal cycles and multiplication for the trace:
```javascript
function audit(n){const V=Array.from({length:n},(_,i)=>i),P=[];for(let i of V)for(let j=i+2;j<n;j++)P.push([i,j]);for(let x=0;x<1<<P.length;x++){const A=V.map(i=>i+1<n?1<<(i+1):0);P.forEach(([i,j],k)=>{if(x>>k&1)A[i]|=1<<j;else A[j]|=1<<i});let C=[],c6=0,tr=0;for(let f of V){function d(u,m,k){if((k===3||k===6)&&(A[u]>>f&1)){if(k===3)C.push(m);else c6++}if(k===6)return;for(let j=f+1;j<n;j++)if(!(m>>j&1)&&(A[u]>>j&1))d(j,m|1<<j,k+1)}d(f,1<<f,1);let q=V.map(i=>+(i===f));for(let k=0;k<6;k++)q=V.map(j=>V.reduce((s,i)=>s+(A[i]>>j&1)*q[i],0));tr+=q[f]}let p=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)p+=+(!!(C[i]&C[j]));if(tr!==6*c6+6*p+3*C.length)throw Error(JSON.stringify({n,x,tr,c6,p,c3:C.length}));}return 1<<P.length}
console.log([3,4,5,6].map(audit));
```
