# Transfer 1392 — sorted A² row reconstruction is false at every order n>=15, even for strong tournaments

Source [kind-pasteur S30, unified tiling-hypercube manuscript](https://github.com/eliottcassidy2000/math/commit/4583146c349a04fc4c4eae5941801ef3a199aadb) explicitly lists all-order A² completeness as open, after reporting verified small orders through 9. It also distinguishes OCF from the unresolved SC maximizer, and lists the seesaw conjecture separately from its rank identity. This note resolves the sorted-row interpretation of its A² conjecture negatively. It does not assert the smallest counterexample among arbitrary tournaments or claim novelty over every later archive.

Define the unmarked A² profile as the multiset of sorted entry multisets of the rows of A², with A the zero-diagonal 0/1 adjacency matrix. This is invariant under relabeling. Sorting row vectors but retaining fixed column labels would be a different, generally non-invariant operation.

## Full named A² has an explicit inverse, for every n>2

Let S=A−A^T, s=S1, J=11^T, C=A²−(A²)^T. Since A+A^T=J−I,

C=((J−I)S+S(J−I))/2=(s1^T−1s^T−2S)/2.

As 1^T s=0, C1=(n−2)s/2. Thus recover each entry of the original skew adjacency from named C:

S_ij=((C1)_i−(C1)_j)/(n−2)−C_ij.

This is an exact reconstruction on a shared named frame; sorting entries destroys precisely the skew pairing. A labeled full n=2 square is zero for both orientations, hence the n>2 condition is essential.

## A strong 15-vertex collision

Take the cyclic tournaments on Z/15 with connection sets

S1={3,8,9,10,11,13,14},   S2={1,4,8,9,10,12,13}.

Both use exactly one step from each opposite pair, are regular of outdegree 7, and are strong since S1 contains −1 and S2 contains +1. The row of A² at zero is respectively

(0,3,4,3,4,3,5,5,4,4,2,3,4,3,2),
(0,3,5,3,2,5,4,4,3,3,4,3,2,4,4).

Every row is a cyclic shift of this row. Both sorted lists are

(0,2,2,3,3,3,3,3,4,4,4,4,4,5,5).

However tr A1^6=116580 and tr A2^6=116460, via six repeated additions of connection steps mod15. The difference 120 is an isomorphism obstruction. Consequently the two profiles agree but the tournaments are not isomorphic.

## Strong collisions at every larger order

At n=16, adjoin apex x with exactly one incoming arc from old vertex 0, and x→every other old vertex (same construction in both). The old tournament is strong, and x has both incoming and outgoing arcs, so this is strong. Set u=e_0 and v=1−u. The matrix square has blocks

[A²+uv^T, Au; v^T A, 0].

The old nonzero vertex rows simply append a binary A_i0 to their unchanged common row histogram, with exactly 7 ones among the 14 labels. The root row increments every nonroot entry by 1 and appends zero. The apex row is the constant indegree 7 minus the root adjacency row, and its diagonal is zero. Hence the two profiles are equal. Direct six-step matrix multiplication gives traces 130077 and 129957, again differing by 120.

For n>=17, choose r=n−16>=1 and adjoin one vertex x and a transitive chain L of r vertices to the original 15-site board A, orient A→x→L→A. The cyclic three-module ordering and old strong core make the whole tournament strong. The A² old-old block is unchanged. Every original row appends 7 at x and 1 at every L site. All other entries of the square depend only on the common base degree 7, base cardinality 15, and the chosen transitive L, not the old arc pattern (because all cross-module connections are uniform). Thus sorted-square profiles agree.

For nonisomorphism, in the old block decompose the rational vector space into the all-ones line and its zero-sum complement. Both are invariant under the regular old adjacency matrix. In the enlarged matrix the old zero-sum block remains invariant and receives zero outside coupling, while old constants together with x,L form the identical quotient matrix for both boards. Traces of powers of the latter cancel. The zero-sum old trace difference in degree six is still 120. This proves the assertion at **every n>=15** with strong witnesses.

For comparison, the manuscript's programs-as-tournaments table is also conceptually misleading: an arbitrary poset's number of linear extensions can be even (two-element antichain has two), whereas a tournament has odd H. A tournament completion cannot preserve that scalar in general without extra marks or a change of observer. The present theorem identifies a precise frame loss in another part of that manuscript, not a universal correspondence between scheduling and paths.

## Exact standalone replay

```js
const S1=[3,8,9,10,11,13,14],S2=[1,4,8,9,10,12,13];
function make(S){return Array.from({length:15},(_,i)=>Array.from({length:15},(_,j)=>+(S.includes((j-i+15)%15))))}
function mul(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((s,a,k)=>s+a*B[k][j],0)))}
function calc(A){let q=mul(A,A),v=q.map(r=>r.slice().sort((a,b)=>a-b).join(",")).sort();let z=mul(mul(q,q),q);return {v:v.join("|"),tr:z.reduce((s,r,i)=>s+r[i],0)}}
function apex(A){return [...A.map((r,i)=>[...r,+(i===0)]),Array.from({length:16},(_,i)=>+(i!==0&&i!==15))]}
function strong(A,r){let n=A.length,N=n+r+1;
 return Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i<n&&j<n?A[i][j]:+(i<n&&j===n||i===n&&j>n||i>n&&j<n||i>n&&j>n&&i<j)))}
let A=make(S1),B=make(S2);
for(let [a,b] of [[A,B],[apex(A),apex(B)],...Array.from({length:15},(_,i)=>[strong(A,i+1),strong(B,i+1)])]){
 let x=calc(a),y=calc(b);if(x.v!==y.v||x.tr-y.tr!==120)throw Error("collision failure");console.log(a.length,x.tr,y.tr)
}
```

## Three archive bridges

- [Near-doubly-regular difference-set investigation](https://github.com/eliottcassidy2000/math/commit/8a360020a27c087359965d54e681906d962ec6d9) separates local convolution data from canonical spectra. Here one row histogram loses a degree-six trace.
- [Fibonacci resonance/no-revisit distinction](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) emphasizes why spectral or row data need not determine actual paths. Here even closed walks can separate identical row histograms.
- [Golden exceptional-point matrix and bilinear transform](https://github.com/eliottcassidy2000/math/commit/53c8a03a4bcf87ba680d6a34db0d6f29c814d8a9) keeps named matrix relationships. The named inverse above shows precisely how much more is retained than entry distributions.

Atlas [matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) requires both index sets; the counterexample tests that principle. The peer's [three-partite path intersection theorem](https://github.com/eliottcassidy2000/each-problem/commit/bac1cf5faf809c348556b70f95f88c1f808f7f3b) likewise needs named incidence, not component counts alone. This proof resolves the stated unmarked invariant negatively; it does not imply a general Hamilton extremum.
