# S453: SC twin blowup has an integral inverse and canonical matching

**PROVED for the exact SC blowup in the source.** Source codex:2026-05-31:S453: [first-doubling seam reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-tournament-first-doubling-seam-s453.md), [THM-371 unit/parity seam](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-371-first-doubling-unit-pair-seam.md) and [the literal sc_blowup function](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_tournament_first_doubling_seam_s453.py). The source notes that scores become n and n−1 while the original tournament survives in hidden lanes. Both the arithmetic and isomorphism recovery are exact, not merely count agreement.

For an n-vertex tournament T let S be its skew adjacency (entry +1 for a forward arc, −1 for reverse, zero diagonal). Its SC blowup has high lane 0, low lane 1; both lanes carry T, cross-lane arcs reverse T except the mutual pair arc 0_i→1_i. Its skew adjacency in lane order is therefore

    B = [[S, I−S], [−I−S, S]].

## Unimodular inverse, spectral fold, and integral seam

The commuting block identity gives

    B^(-1) = [[S, S−I], [I+S, S]],
    det B=1,
    B+B^(-1)=diag(2S,2S).

Indeed all blocks are polynomials in S; multiplication gives diagonal S²−(I−S)(−I−S)=I and vanishing off-diagonals. For the determinant, the commuting block determinant formula can be proved by replacing S with a formal parameter and working in the polynomial ring, or directly by block Gaussian operations with formal λ: det(λI−B)=det(λ²I−2λS+I). Set λ=0 for det B=1. Thus the alternating integral lattice on 2n vertices is unimodular, with every Smith factor 1, for every base tournament. No order-dependent torsion or scalar score loss follows from this skew form.

Over characteristic zero the exact characteristic polynomial relation is

    χ_B(λ)=(2λ)^n χ_S((λ²+1)/(2λ)),

with the right side interpreted as a polynomial (valid after clearing apparent denominator). For s=iμ an eigenvalue of S, the two children are λ=i(μ±sqrt(μ²+1)), with product 1. The entire base spectrum can be read from B: the map λ↦(λ+λ^(-1))/2 turns each child back into the base eigenvalue. Thus a quadratic reciprocal spectral extension preserves all base spectral information although every ordinary score becomes independent of it.

At 2 the normalized half-sum cannot simply be read as division by two in the reduced field. Rather the **integer** identity precedes reduction: one must keep the integral lift or an extra bit of B and its inverse to recover S mod2. This is the precise algebraic seam, not an analogy with the loss of one unit sheet.

## Canonical matching and full isomorphism recovery

Each vertex in high lane 0 beats its own low twin and exactly one of the two vertices in every other pair, giving score n. Each low vertex has score n−1. These two score classes are therefore intrinsically identifiable, not an arbitrary marking.

In the high shore with adjacency A, the column of cross-arcs from high vertices to low vertex j is the jth column of A^T+I. It is the characteristic vector of the closed out-neighborhood of high vertex j. These closed out-neighborhoods are pairwise distinct: equality for j,k would imply each beats the other, impossible. Hence the low twin is uniquely determined by the high-induced tournament and the named cross-neighborhood; no other matching is possible.

Consequently SC blowup is an injection on unlabelled tournament classes, and restriction to its canonical high shore induces an isomorphism

    Aut(SC(T)) ≅ Aut(T).

Each base automorphism extends uniquely by the same permutation of both lanes. Conversely every blowup automorphism preserves the two score classes and must preserve the canonical matching just proved. The converse operation swaps the roles of the score shores, giving SC(T)^op≅SC(T^op) via the simultaneous twin swap. Thus converse-merged classification is also faithfully retained. SC doubling hides scores but not isomorphism type; unlike replacing both shores by a scalar trace, it loses no named base object.

## Replay

33,867 labeled tournaments at orders 1..6, using literal skew blocks; exact integer inverse product checked on every matrix entry.

```js
let boards=0;
for(let n=1;n<=6;n++){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 for(let mask=0;mask<2**edges.length;mask++){
  let S=Array.from({length:n},()=>Array(n).fill(0));
  for(let z=0;z<edges.length;z++){
   let[i,j]=edges[z],s=mask>>z&1?1:-1;S[i][j]=s;S[j][i]=-s;
  }
  let B=Array.from({length:2*n},(_,i)=>Array.from({length:2*n},(_,j)=>{
   let x=i%n,y=j%n,s=S[x][y];
   return (i<n)===(j<n)?s:(i<n?+(x===y):-+(x===y))-s;
  }));
  let I=Array.from({length:2*n},(_,i)=>Array.from({length:2*n},(_,j)=>
   (i<n)===(j<n)?S[i%n][j%n]:-B[i][j]));
  for(let i=0;i<2*n;i++)for(let j=0;j<2*n;j++){
   let z=0;for(let k=0;k<2*n;k++)z+=B[i][k]*I[k][j];
   if(z!==+(i===j))throw Error("inverse");
  }
  boards++;
 }
}
console.log(boards);
```

Three archive mechanisms: [THM-371 first-unit parity seam](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-371-first-doubling-unit-pair-seam.md) marks the inverse versus mere doubling count, [S452 sparse sign register](https://github.com/eliottcassidy2000/each-problem/commit/48ae70140c284bcb54a27d2b256c20cb81447158) explains why a named half-sum repairs a lost sign, and [S440 exact fan dual](https://github.com/eliottcassidy2000/each-problem/commit/0267e81c2b3934d765e6dec79e52dfa3aab17b6a) is the disjoint-column counterpart. Nemenyi's [isometry rigidity via signed wedge supports](https://github.com/eliottcassidy2000/each-problem/commit/d7d7e7f728d9bb0084aa4d6e697c3a4ecafec6de) is the peer analogue of recovering a named matching rather than trusting one scalar. This proof does **not** recover a general Hamilton-count formula for the SC blowup, prove automorphism tower stabilization, or resolve any global LRC or Chan–Pak conjecture.
