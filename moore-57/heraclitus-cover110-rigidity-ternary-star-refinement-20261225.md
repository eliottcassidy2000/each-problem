# Degree-57 Moore trade: cover rigidity reaches 110 by ternary-row refinement

25 Dec 2026. **Theorem.** For two actual degree-57 diameter-two girth-five Moore graphs on the same named 3250 vertices, a vertex cover C of their adjacency difference of size c≤110 forces relabeling by a permutation supported in C. This strengthens [98-site cover reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/5056c3fee5eecf98403a0e2126beb6e15450b83e) and [100-site incidence refinement](https://github.com/eliottcassidy2000/each-problem/commit/4ac390511147794158f44b937f7f384a7a681a2e). No rank20 rigidity or actual Moore-57 existence conclusion is asserted.

Retain the 98-cover proof through the first alignment: if c≤57 private banks align all cross contacts. Otherwise δ=c−58. Align all original private banks and then every residual maximal center-star of outside degree ≥δ+4 with a small (size≤2) row. The pair-seeded nonstar bound δ+3 proves this. Each remaining center has internal degree at least d0=112−c. As in the previous paper each original unprivate center has total outside-row excess Σ_{x∼v}(|S_x|−2)≤δ, and actual outside-row Gram entries and sizes remain unchanged after every aligned column is subtracted.

## 1. A final no-private subbank cannot have intermediate cardinality

After any alignment step, exhaust relative private banks (residual singleton rows), and let R be the unaligned center set of size r. Now every outside row meets R in either zero or at least two labels. Let S=Σ_(v∈R)d_C(v)=Σ_(w∈C)d_R(w). Outside neighbor incidence from R is 57r−S. By the Moore common-neighbor pair identity on R (discarding its internal adjacency term) and Cauchy's inequality,
    r(r−1) ≥ Σ_(w∈C) d_R(w)(d_R(w)−1) + 57r−S
            ≥ S²/c−2S+57r
            ≥57r−c.
The first inequality uses d_R(x)(d_R(x)−1)≥d_R(x) for all x∈O by absence of relative singleton rows. Thus r(58−r)≤c. For c≤110, every 2≤r≤56 has r(58−r)≥112>c. So either r≤1, or r≥57.

If the remaining centers have internal degree ≥8 and c≤104, the second option is impossible: S≥8r>c and the previous quadratic yields r(1−64/c)≥42, but its left side ≤c−64≤40. If c≤110 and remaining center internal degree≥9, analogously r(1−81/c)≥40 while the left side is ≤c−81≤29 (if the coefficient is negative, impossibility is immediate). In both cases all cross columns align.

This directly gives c≤104 from d0=112−c, without the earlier low-bank size estimate. For 105≤c≤110 we next raise d0 using one more star refinement.

## 2. Small rows after high-center peeling

Let R now denote the still-unmatched centers immediately after the first large-star alignment, before exhausting further private columns. An outside residual row S_x⊂R of size s is independent in the internal graph on C: every pair in that row shares x, hence cannot be adjacent. Every other center in C can neighbor at most one of its members, since otherwise that pair would have two common neighbors. Therefore
    s d0 ≤ Σ_(v∈S_x)d_C(v) ≤ c−s,
so every residual outside row has size ≤s_max=floor(c/(d0+1)). This upper bound is far smaller than the original maximum row size δ+2 in this range.

Consider a clique in the residual row intersection graph which contains a seed row of size at most three and has no common center. Every other row intersects the seed in exactly one center. At least two seed-center groups are nonempty; call their cardinalities a≥b≥e≥0 (pad by zero for a pair seed). Each group contains at most s_max−1 rows: choose a clique row missing that group's center; all rows in the group together with the seed must intersect it in distinct labels, since they already share their own center. Moreover each row in group i must meet every row of any other group j in mutually distinct labels, so its size is ≥1+max_{j≠i} a_j. The extra-size budget at each seed center gives
    a(b−1)≤δ, b(a−1)≤δ, e(a−1)≤δ.
This is a finite three-integer budget with 1≤b≤a≤s_max−1 and 0≤e≤b. Hence the nonstar clique size is at most K=1+max(a+b+e) over these integers.

A center of outside degree at least H=max(floor(δ/2)+1,K+1) has some incident residual row of size≤3: if every incident row had size≥4, the extra-size budget would be at least twice that degree, exceeding δ. Its full star is a clique of size>K containing a small row, therefore is a uniquely recoverable maximal star by the same Gram logic. Conversely every maximal clique of size≥H containing a small row is a center-star. Align these columns on both boards.

The complete exact six-row arithmetic is:
|c|s_max|K|H|new minimum internal degree 58−H|
|---:|---:|---:|---:|---:|
|105|13|22|24|34|
|106|15|22|25|33|
|107|17|23|25|33|
|108|21|25|26|32|
|109|27|31|32|26|
|110|36|38|39|19|

All new minima are ≥9. The exact no-relative-private bound in §1 therefore finishes the cross reconstruction for the whole new range: after exhausting the remaining singleton banks, at most one column is unaligned, determined by the residual row sizes.

```js
let out=[];for(let c=105;c<=110;c++){
 let delta=c-58,d=112-c,s=Math.floor(c/(d+1)),K=0;
 for(let a=1;a<s;a++)for(let b=1;b<=a;b++)for(let e=0;e<=b;e++){
  if(a*(b-1)>delta||b*(a-1)>delta||e*(a-1)>delta)continue;
  K=Math.max(K,1+a+b+e)
 }
 let H=Math.max(Math.floor(delta/2)+1,K+1);
 out.push([c,s,K,H,58-H]);
}
if(JSON.stringify(out)!==JSON.stringify([[105,13,22,24,34],[106,15,22,25,33],[107,17,23,25,33],[108,21,25,26,32],[109,27,31,32,26],[110,36,38,39,19]]))throw Error("census");
```

## 3. Finish for c beyond the previous internal-edge-zero threshold

After aligning all outside×C contacts, any remaining changed edge uv inside C satisfies d_C(u)+d_C(v)≥57. This is exactly the previous proof using (AD)_xv=0 or (BD)_xv=0 at each globally unchanged outside neighbor x of u, and uniqueness of the common-neighbor witness. The internal degrees agree in A and B since the cross contacts are aligned.

If the remaining signed difference has three vertex-disjoint edges, their six endpoints have summed internal degree≥171; pairwise neighbor intersections at most one bound it by c+binom(6,2)≤125. Contradiction. Thus the changed graph has matching number≤2; the endpoints of a maximal matching give a change cover of size≤4. Apply the established [small-cover relabeling theorem](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf) to this tiny remaining cover, and compose its permutation with the original cross-board alignment. Both permutations are supported inside C. This avoids incorrectly demanding that the remaining internal difference itself be zero at c≥108.

The proof does not establish relabeling at c=111 (the first pass gives s_max=55 and this three-group bound no longer raises the internal-degree floor). Nor does it identify the smallest possible support of the final permutation.

Three archive roots: [triangular rectangle rank tariff](https://github.com/eliottcassidy2000/math/commit/839a4e2599ffd282d65add98be2bc03fd026f90e), [prescribed three-coset omissions](https://github.com/eliottcassidy2000/each-problem/commit/db127e959458e167b8e1ca120e9785020b76ce1f), and [singleton support cardinality](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). Keep the common-neighbor witnesses named before compressing a support. This is conditional trade rigidity, not a proof of Moore-57 nonexistence.
