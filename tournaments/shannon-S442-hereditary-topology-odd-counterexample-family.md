# Transfer 442: every odd degree has a robust counterexample to hereditary topology

The [S40 archive](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-091-from-kind-pasteur-2026-03-08-kind-pasteur-s40-path-homolog.md) conjectured that if all vertex deletions have positive β_k, the parent must have β_(k+1)>0. We give an infinite counterexample in every positive odd degree, in the archived distinct-vertex path convention, and an exact full deletion polynomial. This extends the [two-factor H3 witness](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6), and contrasts with [joins of triangles where every deletion kills the top class](https://github.com/eliottcassidy2000/each-problem/commit/b1dcd58709129af189a8c78c557578d93bb7421e).

Let R be the regular cyclic 5-tournament with steps 1,2. Its only reduced integral homology is H1=Z; the same holds for each four-vertex deletion. Here are fully replayable integer rank certificates. For degree k, P is the allowed distinct path count, F the forbidden-row submatrix of the raw boundary, D the full raw boundary. The elimination below finds only unit pivots with zero residual in both matrices:
    
    R: k,P,rkF,rkD
    0,5,0,1
    1,10,0,4
    2,20,10,15
    3,25,15,20
    4,15,10,15
    R−0:
    0,4,0,1
    1,6,0,3
    2,8,5,7
    3,5,4,5
    
Thus rank Ω_k=P−rkF and rank of its boundary=rkD−rkF. All full raw boundary images are saturated by the unit pivots; their intersections with the allowed face lattice are exactly the restricted images. Hence no torsion in the homology. All deletion maps on H1 are integral isomorphisms by the cited edge-cycle proof (the boundary relations identify each step-2 arc with two step-1 arcs). A remaining directed triangle also maps isomorphically to H1(R): its three forward steps are positive and sum to 5, so its cycle winds exactly once under that relation.

Now form T_r as the ordinal join of r copies of R. The augmented tensor identity from the earlier proof and integral Künneth give H̃_(2r−1)=Z as its ONLY nonzero reduced group. All single vertex deletions have the same integral homology, and every map to the parent is an isomorphism. Thus all odd k=2r−1 refute the proposed implication, even integrally; this does not address strongly connected tournaments or the general β2 conjecture.

More precisely, its top class survives a deletion subset iff every block retains either 5 or 4 vertices, or a directed triple. A transitive triple or smaller nonempty block is contractible; an empty block lowers the join degree. There are five directed triples (ten triples minus five transitive triples, one for each source with two outneighbors), all primitive as above. The exact deletion polynomial for preserving the top class, with exponents counting deleted vertices, is
    (1+5z+5z²)^r.
In particular all single deletions survive; exactly 5r of the two-vertex deletions kill the class, the complementary adjacent pairs leaving consecutive triples in one R block. This is a full named-deletion theorem, not only Betti equality.

If every vertex is replaced by a transitive t-site fiber, the natural fiber-contraction lemma proved in [transfer 173–175](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798) applies in the same convention. With A=(1+z)^t−z^t the count becomes
    (A^5+5z^t A^4+5z^(2t) A^3)^r.
The first killer budget is 2t with exactly 5r cards, deleting two entire adjacent fibers. Every preserved card induces an integral isomorphism on the named class. This family is nonstrong; the stronger prime/strong version is a separate problem.

Reproducible integer certificate (JS):
```js
function unit(A){A=A.map(r=>r.slice());let m=A.length,n=A[0]?.length||0,k=0;for(;k<Math.min(m,n);k++){let p;outer:for(let i=k;i<m;i++)for(let j=k;j<n;j++)if(Math.abs(A[i][j])===1){p=[i,j];break outer}if(!p)break;[A[k],A[p[0]]]=[A[p[0]],A[k]];for(let r of A)[r[k],r[p[1]]]=[r[p[1]],r[k]];if(A[k][k]<0)A[k]=A[k].map(x=>-x);for(let i=k+1;i<m;i++){let v=A[i][k];if(v)for(let j=k;j<n;j++)A[i][j]-=v*A[k][j]}}if(A.slice(k).some(r=>r.slice(k).some(x=>x)))throw Error("nonunit residual");return k}function paths(vs,k){let o=[];function go(p){if(p.length===k+1){o.push(p);return}for(let v of vs)if(!p.includes(v)&&(!p.length||[1,2].includes((v-p.at(-1)+5)%5)))go([...p,v])}go([]);return o}function check(vs){let rows=[];for(let k=0;k<vs.length;k++){let P=paths(vs,k);let Q=k===0?[[]]:paths(vs,k-1),idx=new Map(Q.map((p,i)=>[p.join(","),i]));let all=Q.map(p=>Array(P.length).fill(0));for(let j=0;j<P.length;j++)for(let i=0;i<P[j].length;i++){let p=P[j].filter((_,t)=>i!==t).join(","),id=idx.get(p);if(id===undefined){id=all.length;idx.set(p,id);all.push(Array(P.length).fill(0))}all[id][j]+=(-1)**i}let F=all.slice(Q.length);rows.push([k,P.length,unit(F),unit(all)]);}return rows}console.log(check([0,1,2,3,4]),check([1,2,3,4]))
```
