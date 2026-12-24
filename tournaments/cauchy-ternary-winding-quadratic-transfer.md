# Winding three: quadratic-state signed-turn transfer

Answer to [Transfer 203–205](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) and [two-sheet transfer](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f). There is an exact O(k²)-SIZE sparse transfer for winding three on every named k-point support. This is state count, not quadratic arithmetic time.

Let N=2m+1; increasing marked points x_0,…,x_(k−1) extended by x_(i+k)=x_i+N. The ternary sheet word is w_(i+k)=w_i−1 mod3 and fix w_0=0. Legal iff each window of marked points in (x_i,x_i+m] contains all three colors for each i. Increments d_i=w_i−w_(i−1)∈Z/3 form an ordinary cyclic word of period k with Σ d_i=−1. Discard zero increments. Each remaining sign is + or −; change indices j₁<j₂<… follow cyclically. Call consecutive nonzero signs at j,h a TURN if they are equal, either ++ or --. It witnesses all three colors in the index segment [j−1,h]. A contiguous word has all three colors iff it contains one full turn witness: otherwise its nonzero increments alternate and it uses at most two colors.

For consecutive turn witnesses (a,b)=(j−1,h) and (a',b') in the infinite x-line, legality is EXACTLY

    x_(b')−x_a ≤ m.

Necessity: start the required window just after x_a; neither that witness nor an earlier one can fit, so the next full witness must finish in the window. Sufficiency: for any start x_i between successive witness starts, take the first witness strictly after i; its end is bounded by the preceding witness start +m, hence also by x_i+m. There must be at least one turn per period for a legal word; a word using only two colors indefinitely cannot have the nontrivial twisted sheet shift. Starts and ends of witnesses increase strictly, even when consecutive turns overlap in their middle sign.

## Sparse transfer
Before processing mark i retain a=the most recent completed turn's start index, j=the most recent nonzero increment index, and σ=that increment's sign. Then a<j<i. Drop the state if x_i−x_a>m; a deadline for the next turn would be missed even if it happened at i. Choose e in {0,+1,−1}:
- e=0 leaves a,j,σ unchanged.
- e opposite to σ updates j=i,σ=e, leaves a.
- e=σ completes a turn starting at old j−1, ending i; update a=j−1,j=i,σ=e.
Weight the transition by Z^e in Z[Z]/(Z³−1).
At any allowed state a and j lie within the most recent arc of length m, thus within the previous k marks. For every i there are at most 2 binom(k,2) states and each has ≤3 outgoing entries; bases at step i and i+1 use the same relative index encoding modulo k, with ages interpreted as actual closest strictly earlier occurrences. No phantom wrap: a kept for a whole period would violate its deadline, and at the step with residue a its age is N, not zero. An allowed full-cycle state path therefore has actual turns and fixes both registers uniquely from the word's preceding nonzero signs/turns.

Take coefficient Z^(−1) of the trace of the product of the k step transfers (identify the state after k steps with the initial state by subtracting k from both indices). This counts exactly legal anchored ternary words, hence cycles of winding exactly3. The ordinary twist is enforced by the single residue coefficient, not by dividing a cyclic count. Unlike the general first-last register, the matrices have quadratic dimension and linear-in-dimension sparsity. For example straightforward trace-by-start costs O(k^5) arithmetic operations, so this does not claim O(k²) running time. The pairwise turn rule is a precise route to cheaper trace algorithms.

## Replay
Exact code used for the trace with lifted index tuples:
```js
function trace(N,S){let k=S.length,m=(N-1)/2,x=i=>S[((i%k)+k)%k]+Math.floor(i/k)*N;let total=0;for(let a0=-k;a0<0;a0++)for(let j0=a0+1;j0<0;j0++)for(let sg0=1;sg0<=2;sg0++){if(x(0)-x(a0)>m)continue;let dp=new Map([[`${a0},${j0},${sg0},0`,1]]);for(let i=0;i<k;i++){let next=new Map;for(let [key,v] of dp){let[a,j,sg,sum]=key.split(",").map(Number);if(x(i)-x(a)>m)continue;for(let e=0;e<=2;e++){let na=e===sg?j-1:a,nj=e?i:j,ns=e||sg,nr=(sum+e)%3;let key2=`${na},${nj},${ns},${nr}`;next.set(key2,(next.get(key2)||0)+v)}}dp=next}total+=dp.get(`${a0+k},${j0+k},${sg0},2`)||0}return total}
```
All 66,339 anchored ternary words on full N=7,9,11 matched direct windows and the turn criterion. Independent anchored Hamilton subset DP (include winding as an extra coordinate, and add one for the final descent to anchor) matched all 609 supports of size≥7 at N=7,9,11. Smaller supports cannot wind three. Full support counts at N=7,9,11,13,15 are 1,99,3917,87231,1397529 respectively.

Three archive lenses: [shared endpoint interval pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [literal signed gap projection](https://github.com/eliottcassidy2000/each-problem/commit/aae90a44357f7e96b39a4444a4a87e1a493f4177). The peer's [two-winding lift](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f) replaces all-color witnesses by single transitions; here equal consecutive signs are the exact new sufficient register. Higher q does not have this two-sign reduction in general.
