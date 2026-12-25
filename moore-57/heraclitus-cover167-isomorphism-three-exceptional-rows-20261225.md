# Degree-57 Moore trade rigidity: every cover of size at most 167 forces isomorphism

2026-12-25. **Theorem.** Let A,B be the adjacencies of two actual degree-57 Moore graphs (diameter two, girth five, 3250 vertices) on the same named set. If their difference graph has a vertex cover C with |C|≤167, then they are isomorphic via a permutation supported on C together with at most three explicitly identified outside vertices. This extends the [cover-110 exact cross reconstruction](https://github.com/eliottcassidy2000/each-problem/blob/main/moore-57/heraclitus-cover110-rigidity-ternary-star-refinement-20261225.md). Unlike that result, the support is not asserted to be contained in C alone. No unrestricted nonexistence or rank-only statement follows.

## 1. Three exceptional rows are enough

Let O=V\C and c=|C|. The induced graph on O is unchanged. For x∈O let S_x=N(x)∩C for either graph. Its size and every pairwise row intersection agree across A,B by the Moore equation and the unchanged O board. Rows intersect in at most one center. Retain the prior private-bank alignment for all original singleton rows; thereafter every unmatched center v has no original singleton neighbor and the extra-size budget
    Σ_(original x∼v in O) (|S_x|−2) ≤ c−58 ≤109.
If c≤57 the old small-cover proof suffices, so assume c≥58.

Set X={x∈O: original |S_x|≥44}, the exact same named set in both graphs. It has at most three members: four such rows would have union size at least 4·44−binom(4,2)=170>167. Temporarily set these rows aside ONLY for cross-incidence reconstruction. They will be put back into the final small change cover; they do not vanish from the Moore equations. On the surviving rows x∈O\X the residual sizes and row Gram agree, and every row has size≤43.

## 2. Two passes of quaternary-seeded clique reconstruction

At any stage let residual rows be the sets of still-unmatched centers. Align relative singleton banks whenever desired using the common Gram, subtracting the identified columns. For a nonstar clique with seed row of size≤4, partition its remaining rows into at most four groups according to their unique point of intersection with the seed. At least two nonempty groups are necessary. Write their two largest sizes a≥b≥1. If all residual row sizes are bounded by s, each nonempty group has size≤s−1: a row missing its center must intersect every member of this group and the seed at distinct points. The extra-size budgets at the two seed centers imply
    a(b−1)≤109, b(a−1)≤109.
Each individual group row must have at least 1+max(other group sizes) centers, since its intersections with each other group are distinct. All smaller groups have size≤b. Hence a nonstar clique with a seed of size≤4 has cardinality at most
    K(s) = 1+max{a+3b : 1≤b≤a≤s−1, a(b−1),b(a−1)≤109}.

For each unmatched center v write h'_v for its number of incident outside rows retained after ignoring X (all its contacts to O\X still appear even during column peeling). If h'_v≥H(s)=max(K(s)+1,37), it has a row of residual size at most four: otherwise each of ≥37 rows consumes at least three original units of extra-size budget, exceeding 109. The full retained star is then a clique of size>K(s) containing that seed. It is a maximal clique, since adding any row not through v would make a forbidden nonstar clique of larger size with the same seed. Conversely all maximal cliques meeting both tests are stars; unique centers because distinct rows share at most one. Therefore those entire retained columns, not just small-row samples, are reconstructed on both boards from the named Gram. Align all of them. Each remaining center satisfies
    d_C(v)=57−h_v ≥58−H(s)−|X| ≥55−H(s).
These are actual internal degrees in the respective graphs.

Pass one, s=43: the exact two-integer maximum is K=49, H=50 (so d_C≥5). Every residual row of size z consists of pairwise nonadjacent centers (they share one outside neighbor). Internal neighbor sets of its centers are disjoint and avoid the row itself, since another common neighbor is forbidden. Hence 5z≤c−z, or z≤floor(167/6)=27. This is a new uniform cap, obtained after the first complete-column alignment, not by guessing an incidence decomposition.

Pass two, s=27: exact K=42, H=43, so EVERY remaining center has d_C≥12. The finite maximizations use only the following integer replay, which gives (49,42):

```js
function K(s) {
 let k=0;
 for(let a=1;a<s;a++) for(let b=1;b<=a;b++)
   if(a*(b-1)<=109 && b*(a-1)<=109) k=Math.max(k,1+a+3*b);
 return k;
}
if(K(43)!==49||K(27)!==42) throw Error("clique bound");
```

## 3. No-private saturation leaves at most three columns

Exhaust relative singleton rows on the retained row bank. Let R be the still-unmatched centers, r=|R|. For the respective graph put S=Σ_(v∈R)d_C(v). On O\X every residual row has either zero or ≥2 contacts into R. Incidence there is at least (57−|X|)r−S ≥54r−S. Counting pairs of centers through their common neighbors, with the inside-C second moment by Cauchy, gives

    r(r−1) ≥ Σ_(w∈C) d_R(w)(d_R(w)−1) + 54r−S
             ≥ S²/c−2S+54r.

Completing the square shows r(55−r)≤c≤167. Since for 4≤r≤51 the product is at least 204, either r≤3 or r≥52. In the latter case S≥12r≥624>c and the quadratic is increasing on this range. Substituting S≥12r gives

    r(1−144/c) ≥55−24=31.

If c≤144 the left is nonpositive; otherwise r≤c gives a left side ≤c−144≤23. Contradiction. Thus r≤3.

The remaining retained incidence rows have no singleton. For r≤2 their sizes determine them directly. For r=3 a triple row, if present, excludes any other nonzero row because pairwise intersections cannot exceed one; otherwise rows are distinct two-subsets of three labels. Any matching of the at most three named pair rows induces a permutation of the three center labels (the S3 action on its three pairs is full). Therefore align them as well. Compose all reconstructed column identifications to a single permutation of C. After relabeling B by it, every row of the full adjacency matrix outside C∪X agrees, because all O-edges already agreed.

## 4. Put the three omitted rows back; finish using a smaller change cover

Retain the old Moore adjacency equation A²+A=56I+J and its B analogue. For a changed edge uv with both ends in C and D_uv=+1, use AD+DA+D²+D=0 at each unchanged outside neighbor x of u (x∈O\X). The x-row of D vanishes, so (AD)_xv=0. Each such x requires some other A-neighbor w of x with D_wv=−1. Consequently w is an A-neighbor of v in C∪X; each w≠u witnesses at most one x by the common-neighbor rule. Thus
    57−d_C^A(u)−|X| ≤ d_C^A(v)+|X|,
so d_C^A(u)+d_C^A(v)≥57−2|X|≥51.
Use the B equation for D_uv=−1, obtaining the identical inequality in B. We deliberately do not identify internal degrees between A,B, since omitted contacts may differ.

Four disjoint changed edges of the same sign would have eight endpoints with summed internal degree≥4·51=204 in A (or B). Their internal neighbor sets have pairwise overlap ≤1, so the sum is ≤c+binom(8,2)≤195. Impossible. Any matching of seven internal changed edges has four of one sign, so the internal change graph has matching number≤6. The at most twelve endpoints of a maximal such matching cover every internal changed edge. Adding X covers all remaining changes on the full graph (outside C∪X, there are none). Hence the final difference has a change cover of size ≤15. Apply the already proved [small-cover relabeling theorem](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf) to this cover; its permutation is supported on those endpoints plus X. Compose with the earlier permutation of C. The full support is contained in C∪X, at most 170 vertices, and the graph isomorphism follows.

The exact c=167 cutoff here is a sufficient finite certificate, not an optimality claim. At c=168 this fixed arithmetic has a new residual row-size bound 28 instead of 27, so the second quaternary clique cutoff changes; additional geometry is needed. The new idea is **exceptional-row deferral** rather than incorrectly treating a partial small-row clique as a complete center-star. All ignored rows are reintroduced by the final cover argument.

Archive lenses: [nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) and [a varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). The [new five-deck strong wrappers](https://github.com/eliottcassidy2000/each-problem/commit/c0a2e23765a6cb5f7a438bfc21ac675dbb510294) provide a useful contrast: truncated observables need not determine a graph; here exact retained row intersections and named deferred rows yield a deterministic complete-isomorphism argument.
