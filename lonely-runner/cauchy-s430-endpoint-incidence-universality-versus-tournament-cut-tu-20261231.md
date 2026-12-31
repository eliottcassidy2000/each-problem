# S430: endpoint incidence universality versus interval-unimodular tournament cuts

**PROVED structural separation.** This makes a precise transfer and obstruction for [HYP-1900](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1900-lrc-tournament-incidence-core.md), the [S430 LRC lens atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-lens-atlas-s430.md), and [actual source classifier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_lens_atlas_s430.py). Source codex:2026-05-31:S430. Neither the full Lonely Runner nor Chan–Pak theorem follows.

## Tournament prefix-cut bank

Fix a named Hamilton path v_1→...→v_n. Prefix cut i separates the first i sites from the rest. A backwards arc v_j→v_h with h<j covers exactly the interval of cut indices h,h+1,...,j−1. If every prefix cut is covered, the tournament is strong: its strong components in the condensation are transitively ordered, and every Hamilton path visits each component in one contiguous block and in that order, so a nontrivial condensation would give an uncovered cut. Conversely strong connectivity supplies a backward crossing of every proper prefix cut.

Thus the named prefix-cut/arc incidence matrix has the consecutive-ones property in its columns. It is totally unimodular: for any subset of rows, assign alternating + and − signs down the ordered subset. Every column has signed sum 0 or ±1, which is the row-sign criterion. In particular the minimum integral cover by permitted backward arcs equals its fractional LP optimum, for arbitrary nonnegative integral arc costs. With unit costs this is also the familiar greedy furthest-right reach.

This is a statement about **one named Hamilton path's prefix cuts**, not arbitrary directed cuts or every tournament conflict bank.

## Arbitrary LRC submatrix at a single owner, all protectors lower

Fix integer threshold denominator N≥3 and any R×M zero-one matrix B. Choose R distinct primes q_i>N, let Q=∏q_i, and put u=[N(M+1)+1]Q. For each row choose a_i as the unique unit in [1,N−1] with

    a_i (Q/q_i) ≡ 1 (mod N).

Then t_i=a_i/(Nq_i) is an actual positive endpoint of the **same** owner speed u: a_i u/q_i≡1 mod N, so t_i=(Nm_i+1)/(Nu) with integer 0≤m_i<u. The rows are distinct because the reduced denominators Nq_i are different.

For each column j=1,...,M, choose x_j∈[0,Q−1] via CRT so that

    a_i x_j ≡ 0 (mod q_i) if B_ij=1,
    a_i x_j ≡ floor(q_i/2) (mod q_i) if B_ij=0.

All a_i are q_i-units. Set p_j=N(x_j+jQ); these are positive distinct integers below u. Now p_j t_i ≡ a_i x_j/q_i mod1. A zero residue is strictly forbidden; the alternative has distance floor(q_i/2)/q_i≥1/N because q_i>N and N≥3. Hence ||p_j t_i||<1/N **iff B_ij=1**. Every finite binary matrix is exactly the lower-protector incidence submatrix on some named subset of endpoints of a single owner, even at fixed N. There is no need to assign a different owner to each row.

The owner and chosen lower speeds can be embedded in a primitive speed list by adjoining speed 1; this may contribute other rows/columns. We do **not** claim that arbitrary whole incidence instances with a prescribed count of speeds are realizable. In particular the complexity in the CRT modulus, the other endpoints of u, the other speed owners and actual cardinality bound remain charged.

## Explicit obstruction to transporting the LP

The three-row matrix with columns (1,1,0), (0,1,1), (1,0,1) is realizable by the construction above, but its covering LP optimum is 3/2 and its integral optimum is 2. More generally take rows to be all k-subsets of [2k] and columns the elements, incidence by membership. Weights 1/k on every column give fractional cost 2 and summing the row constraints proves this optimal. An integral hitting set needs k+1 columns (otherwise its complement contains a row), so the gap ratio (k+1)/2 is unbounded. All these matrices are realizable as **endpoint submatrices**, not full LRC instances; the number of candidate speeds is not tied to N−1 in this universality statement. Thus neither a generic row/column relabeling nor a TU argument can identify the two named incidence lenses at full generality.

A useful consequence for the IP program is that special arithmetic structure, such as pure dyadic owners and forced radial bands, is mathematically essential. One cannot prove a uniform integral packing inequality for arbitrary leafless submatrices merely from their incidence grammar. The [S410 shifted unit capacity](https://github.com/eliottcassidy2000/each-problem/commit/68144492c409c2d6f4f125c6e8ecf7bfa85f8413) and [S399 valuation gap](https://github.com/eliottcassidy2000/each-problem/commit/5370b2943011daa021e85b933cbdd76a75b162fd) identify precisely the types removed by the CRT construction. The [S420 two-extra reduction](https://github.com/eliottcassidy2000/each-problem/commit/d41f125f41bda27715428c0fa058c38e4c200a2f) uses named interval and phase structure rather than arbitrary cover integrality. Erdős's [exact 17-clock theorem](https://github.com/eliottcassidy2000/each-problem/commit/fd6fed3cc1c22f71873555128370bdbebfbe2057) similarly requires the actual transversal hypergraph, not merely totals.

## Complete finite replay

All 512 binary 3×3 matrices at N=4, q=(5,7,11), common owner u=6545, actual numerator units (1,3,3), all 4608 literal endpoint/protector entries:

```js
let checks=0,N=4,qs=[5,7,11],Q=385,M=3,u=(N*(M+1)+1)*Q;
let ai=qs.map(q=>{let a=1;while(a*(u/q)%N!==1)a++;return a});
for(let mask=0;mask<512;mask++){
 let ps=[];
 for(let j=0;j<M;j++){
  let x=0;
  while(x<Q&&!qs.every((q,i)=>x*ai[i]%q===((mask>>(i*M+j)&1)?0:Math.floor(q/2))))x++;
  if(x===Q)throw Error("CRT");
  let p=N*(x+(j+1)*Q);if(p>=u)throw Error("owner");
  ps.push(p);
 }
 for(let i=0;i<qs.length;i++){
  let a=ai[i],q=qs[i],D=N*q,m=(a*u/q-1)/N;
  if(!Number.isInteger(m)||m<0||m>=u)throw Error("endpoint");
  for(let j=0;j<M;j++){
   let z=ps[j]*a%D,ok=N*Math.min(z,D-z)<D;
   if(ok!==Boolean(mask>>(i*M+j)&1))throw Error("mask");
   checks++;
  }
 }
}
console.log({checks,N,u,ai});
```
