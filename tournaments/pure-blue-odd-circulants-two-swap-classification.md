# Only the directed triangle and regular five-tournament are strongly connected pure-blue odd tournaments

A Hamilton path is **blue** if reversal of its ordered vertex list is an anti-automorphism. Pure-blue means every Hamilton path is blue. This is the literal staircase reflection of [the chart parity theorem](https://github.com/eliottcassidy2000/each-problem/commit/51bdab57ae5dbec1cbd21b3edd209702de263109), not the metagraph use of a blue edge. We take “nontrivial” to mean order at least two; the singleton is also vacuously pure-blue.

## Two-swap obstruction

In a strongly connected tournament choose a directed Hamilton cycle and label it by cyclic order. On any directed Hamilton cycle in a pure-blue tournament, cutting at consecutive sites gives two reversal anti-automorphisms whose product is rotation by two. If n=2k+1 is odd, its powers include rotation by one. Thus the tournament is circulant in the original labeling, with an outstep set S⊂{1,…,2k} containing 1 and exactly one of each pair x,n−x.

Suppose 2≤d≤n−2, d+1∈S, and 1−d∈S (residues mod n). Swapping vertices 0,d in the standard Hamilton cycle still gives a directed Hamilton cycle: the four replaced arcs have steps d+1 and 1−d. Let τ=(0 d), R the original one-step rotation. Rotation in the new cycle is τRτ. If it too were an automorphism, then R⁻¹τRτ would be one. But this is the product of the two disjoint transpositions (−1 d−1)(0 d), impossible in a tournament, since an automorphism cannot exchange the endpoints of an arc. Consequently S is downward closed by two: x∈S and 3≤x≤n−1 imply x−2∈S.

## Classification

Write S as its first a odd steps and first b even steps, a+b=k and a≥1. When b>0, relabel by multiplying by 2⁻¹ modulo n. The step set becomes [1,b]∪[k+1,k+a]. Its same downward closure forces k−1≤b for k≥3, so a=1. If k≥4 the new chart contains 1,2,3, and applying the same argument in that chart forces it to have only one odd step: contradiction.

If b=0, the all-odd step chart is isomorphic to [1,k] (multiply [1,k] by −2). For k≥3 this new chart has both the even step 2 and the two odd steps 1,3, so it fails as well. The only remaining order above five is k=3 with S={1,2,4}. Its Hamilton cycle 0,1,2,4,5,6,3,0 does not rotate by an automorphism: rotation maps the arc 0→2 to the non-arc 1→4.

At order three the claim is immediate. At order five all pure-blue candidates reduce to S={1,2} up to multiplying by a unit (the other S containing 1 is {1,3}). Its Hamilton paths starting at zero are exactly (0,1,2,3,4), (0,2,3,4,1), and (0,2,4,1,3). Each is reflected by the anti-automorphism x↦v_last−x mod 5. Translation gives all other starts.

## Scope

This settles the odd strongly connected sector, not even order 2 mod 4. Independent literal cyclic search through order 13 found counts 1,2,0,0,0,0 for step masks containing 1 at n=3,5,7,9,11,13 (both size-five masks are the same isomorphism class). Related lenses: [corrected chart fibers](https://github.com/eliottcassidy2000/math/commit/fbe574e7e0ed6246efcf1ee5b30a5dcb0702d4fb), [projection versus a literal flip witness](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e), [complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4).
