# S207 extension: classify the actual H=3 target isomorphisms and converse colours

Rotation 63/5413. [Historical exact degree-three incidence theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_degree_three_metagraph_20261106/PROOF.md) explicitly left its target converse classification open. This note closes that restricted family, not arbitrary metagraph degrees or the Chan–Pak spectrum.

Let n=a+b+3, source T_ab=Tr_a -> C3 -> Tr_b (the entire H=3 source family). Preserve its Hamilton path and complement all other arcs, producing U_ab. Its canonical indexed orientation is R_n with consecutive edges forward, longer edges backward, except extra forward chord a->a+2. The historical result gives H(U_ab)=g(a,b), rigidity, and the exact tribonacci seed matrix and transfer law.

## 1. Ordinary and converse target classification

For all n>=6, U_ab and U_cd of order n are isomorphic iff a=c (and thus b=d). They are converse-isomorphic iff a=d. In particular U_ab is self-converse precisely when a=b. At n=4,5 the two endpoint targets a=0 and a=n-3 are isomorphic and self-converse; at n=5 the interior a=b=1 is distinct and self-converse. At n=3 there is just the transitive self-converse target.

**Proof.** The baseline outdegrees of R_n are 1,1,2,...,n-2,n-2. Flip the chord: increase the score at a by 1, decrease that at a+2 by 1. For 1<=a<=n-4 this creates the unique three-vertex equal-score cell at score a+1 (the left/right end cells may lose one member). Its score is an isomorphism invariant and identifies a. For a=0 or a=n-3 the score multiset remains the baseline multiset and has no triple. The two endpoints have exactly one vertex of score2 when n>=6. At a=0 this is vertex0, which beats both score1 vertices (1 and 2). At a=n-3 vertex2 has score2; the score1 vertices are 0,1, and vertex2 beats 0 but loses to 1. This intrinsic count separates them. Therefore all ordinary targets are distinct for n>=6.

Reflection i->n-1-i reverses all R_n arcs and carries the exceptional chord of a to the reversed chord indexed n-3-a. Thus U_ab^op is isomorphic to U_ba and the already proved injectivity gives converse classification. For n=4,5 the maps from left endpoint to right endpoint, as lists of target indices in source order, are respectively [2,3,0,1] and [4,0,1,2,3]; check each orientation. At n=5 the interior has a score triple, so is distinct. This proves all exceptional cases. The self-converse maps are not extra automorphisms; each target remains rigid.

## 2. Exact merged degree-labelled incidence, no lost endpoint classes

For n>=6, there are n-2 distinct ordinary targets incident to the full set of H=3 sources; each target is joined to exactly one such source in the ordinary class line multigraph. After the converse quotient the target set has floor((n-3)/2)+1 members. For a<b, exactly two black lines from the merged H=3 source reach its distinct target, and target merged fibre degree is 2g(a,b) (not merely a choice between g and 2g). If a=b, the single blue line has target degree g(a,a). Exactly one target is self-converse at odd n, none at even n. Sum of target merged degrees over this now genuinely distinct merged target set equals the historical diagonal G(z,z) coefficient for n>=6: the original two g degrees combine to 2g and the fixed middle g is unchanged. Small n exceptions must be treated separately.

This is an exact classification of target classes, not just target Hamilton values. In fact counts can collide even after identifying a with b: at total padding m=4, a=1,2 both have g=41 (order7), although their target tournaments are not isomorphic or converse. Another example is m=22, a=8,11, g=2295169. This gives an explicit higher-order distinction between the marked incidence and count-only quotient.

## 3. Checks and structural dictionary

Canonical score-order comparison (breaking tied transitive score cells by their arc order) checked 2,016 targets, every a for n=3..65. Only the two asserted small endpoint collisions occurred. The g recurrence also checked all half-diagonals through total padding100, locating the arithmetic collisions above; the absence of more collisions beyond that range is not claimed.

- S207's [universal pointed tribonacci transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_universal_metagraph_transfer_20261106/PROOF.md) tells target degree growth without determining target class; this family has a sharp marked reconstruction.
- S191's excess-H local triangle/core count (https://github.com/eliottcassidy2000/each-problem/commit/dafe2da0ede4fbb84a8f23bc05ac7336965e2ea1) explains why positive Hamilton excess alone does not locate the core. Here score multiplicity is an intrinsic location decoder.
- S84's converse-distance shell (https://github.com/eliottcassidy2000/each-problem/commit/cb9006f9c50b8dfa441c69687a78e45af5c93a2d) isolates actual converse tape pairs from other equal-H words. Here the marked score decoder does the analogous operation on the actual metagraph line.
- Peer S5994's blue-line XOR rigidity (https://github.com/eliottcassidy2000/each-problem/commit/deec42f1b9e74598f0cb50c80c993b8f2b36d5e5) separates zero-drift gates from merged loops. Here blue versus black follows from genuine converse status; count coincidence alone does not mark a blue line.

Next use the score decoder for multiple disjoint chord modifications, starting with H=9 from two triangle components. Need check whether colliding score cells still contain a complete recoverable local marker. No claim about connectivity or general count-spectrum.
