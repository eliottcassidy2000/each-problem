# Two deletion cards identify a named edit; three reconstruct a typical unknown tournament

Transfer 1227, [Opus S209](https://github.com/eliottcassidy2000/math/commit/fec6827ee319f0af8cc78a874f874a70da780dcc), speculates that parent deletion profiles determine arc collisions. There are two different questions: a labeled deletion card keeps all edges not incident to the deleted site, but its isomorphism class may stay unchanged after a physical flip; and distinct full classes can share the same unmarked deletion deck. We give exact counterexamples and a robust density-one reconstruction theorem. This is not a proof of the unrestricted tournament reconstruction conjecture.

## A uniform partial-isomorphism separation lemma

For a random uniform n-site tournament T, with probability 1-o(1), simultaneously for ALL subsets U,V of equal size n-d, d∈{0,1,2}, every bijection f:U→V other than the identity restriction has more than two orientation mismatches between T[U] and T[V] with this alignment. For d=0 this forbids ordinary small-displacement relabelings; for d>0 it also separates different deletion cards, including unlabeled overlaps.

Proof. Write k=number of moved domain vertices of f (k>=1), and r=n-d. On the unordered pairs of U, at least M=binom(r,2)-binom(r-k,2)-k/2>=k(r-2)/2 pairs move under the induced partial map (each nontrivial fixed pair must be a transposition of its two vertices). The nonidentity comparisons E→f(E) make paths and cycles on the physical unordered-pair positions because the partial map is injective. From a path or cycle with l arrow comparisons choose at least l/3 disjoint comparisons; length-two directed cycles pose no problem, simply choose one. Thus at least B>=M/3>=k(r-2)/6 comparisons pair completely disjoint orientation bits. All are independent fair mismatch indicators; sign conventions may flip which outcome counts as a mismatch but not the probability. If the full alignment has at most two mismatches, so does this subbank. For n large, 2<=B/4, hence probability <=exp(-B/8) by Hoeffding. There are at most n^{2d} choices of U,V, and for each at most n^{2k} maps with k moved vertices (choose moved domain sites and assign images, all others fixed). Union across d<=2 and k proves the assertion with exponentially small failure. This is a uniform event, not a comparison of two independently sampled cards.

In particular after changing ANY one physical arc of such a T, the resulting board T^e has ALL induced (n−2)-cards pairwise nonisomorphic and each rigid, and the same property for (n−1)-cards. Indeed comparing two cards of the edited board changes at most two bits in any alignment relative to the original separation lemma. Also T and every different one-edit board are pairwise nonisomorphic, by applying its d=0 version.

## Two cards suffice when the base T and existence of one edit are known

Suppose we are given the original tournament T and any two unmarked, distinct one-deletion cards of T^e, with exactly one arc flip promised. Neither missing vertex nor label alignment is supplied. For each observed card C search all deletions T-v and bijections, retaining alignments with distance <=1. There is at least one, the real one. Two different alignments would compose into a nontrivial partial bijection between two original (n−1)-cards of T with <=2 mismatches, impossible by the lemma. So we recover the labels and the omitted vertex uniquely from each card. Their union displays all edges except the edge joining the two omitted vertices. If a visible edge differs from T, it identifies e. If none differs, the promise of exactly one flip identifies e as that single unobserved edge. Thus ANY two different cards suffice, even adversarially chosen after the edit. This also proves that no two distinct arc reversals of a generic T can share two cards (counting each distinct isomorphism type once). One card cannot have this worst-case property: all n−1 flips incident to its omitted vertex leave that physical card unchanged and yield distinct target classes for a good T.

## Three cards reconstruct without a known base

For a uniform generic T and every one-edit board, any three of its unmarked deletion cards determine the full isomorphism class, even among arbitrary n-site tournaments. Given two different cards A,B, compute all their one-deletion subcards. Their unique common isomorphism type is exactly T^e with the two missing sites removed: all (n−2)-subsets were distinct. Its rigidity gives a unique gluing isomorphism, recovering the union up to the one missing edge between the two omitted vertices. For a third card C, identify its overlap with A and with B in the same way. Each isomorphism is unique and together the overlaps cover C; their consistency is guaranteed by the actual board. The missing edge now lies in C, so its orientation is recovered. Any candidate tournament with those three cards must supply precisely these overlaps and maps, hence is the same class. With only two cards there is genuinely one unresolved edge, and toggling that missing edge gives two nonisomorphic possibilities already for any generic T. Thus the three-card threshold is sharp in the unknown-base model.

Both reconstruction statements persist when the cards are physically given but unlabelled. We have not assumed that different types in an arbitrary tournament's deletion deck are always rigid, nor that its deck determines it.

## Exact small hostile controls for the unrestricted archive claim

One-flip targets can have the same COMPLETE unmarked vertex-deletion deck without being isomorphic. Orient lexicographic i<j by increasing least-significant bit, 1 meaning i beats j. At n=4 source mask 4: flipping (2,3) gives target class with canonical mask 2, and flipping (0,1) gives canonical mask 5. These are distinct converse classes; both have deck (0,0,0,2) in canonical three-site masks. At n=6 source mask 1332: flipping (3,5) or (3,4) gives canonical masks 345 and 344, respectively, both with deck (10,12,40,41,41,76) of canonical five-site masks. They too are converse partners; this is a counterexample in the unmerged convention, not in the converse-merged convention. An exact check by n! permutations computes each canonical mask and each child deck. Here is the independent certificate:
```js
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]]}
function edges(n){return Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat()}
function canon(x,n){let e=edges(n),idx=Array.from({length:n},()=>Array(n).fill(-1));e.forEach(([i,j],k)=>idx[i][j]=idx[j][i]=k);
 let c=Infinity;for(let p of perms(Array.from({length:n},(_,i)=>i))){let b=0;e.forEach(([i,j],k)=>b|=(((x>>idx[p[i]][p[j]])&1)^(p[i]>p[j]?1:0))<<k);c=Math.min(c,b)}return c}
function deck(x,n){let e=edges(n);return Array.from({length:n},(_,v)=>{let z=0,t=0;e.forEach(([i,j],k)=>{if(i!==v&&j!==v)z|=((x>>k)&1)<<t++});return canon(z,n-1)}).sort((a,b)=>a-b).join(",")}
for(let [n,x,e,f,a,b] of [[4,4,5,0,2,5],[6,1332,13,12,345,344]]){
 let y=x^(1<<e),z=x^(1<<f);
 if(canon(y,n)!==a||canon(z,n)!==b||a===b||deck(y,n)!==deck(z,n))throw Error("certificate");
}
```

## Three archive lenses
- [KPS November S9, one-child mod-4 separator](https://github.com/eliottcassidy2000/math/commit/a3d1edcbabe4a068bcd3cac396f774c3b2034f12): one coarse child can distinguish a restricted family but not every reconstruction. Our promise of a generic original precisely supplies the missing alignment guard.
- [KPS S28, single-lift rigidity](https://github.com/eliottcassidy2000/math/commit/21d7cf7668c7745ab593e156d3b7e8a75fb93db7): testing every single lift rather than a nominal representative matters. Here one event simultaneously covers every one-edit board and every choice of cards.
- [Opus S413, constrained exact elimination](https://github.com/eliottcassidy2000/math/commit/7fef3a488819ca95a1321086c4d7e01adf7d4231): finite numerical grids do not certify a uniform property. The partial-bijection comparison counts give a proof of a uniform asymptotic condition rather than a random finite reconstruction census.
- [Parmenides's raw exchange interaction](https://github.com/eliottcassidy2000/each-problem/commit/f2d078ec72cbb56ea484ba07a4b535df89646d50) explicitly gains a factor by keeping the named added vertex in its residualized regression. The deletion problem similarly recovers the omitted mark before pooling cards; the statistical coefficient and reconstruction theorem are separate.

This addresses an exact local observer problem, not a proof of Chan–Pak, Gilbreath, or the Hardy pointwise bound.
