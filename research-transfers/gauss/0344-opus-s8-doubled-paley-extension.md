# Gauss transfer 344 — uniquely doubled Paley extensions; two distinct mu-uniform registers

Source [Opus March 5 S8](https://github.com/eliottcassidy2000/math/commit/52bf123639ae9c6a9c58fce9c62a5ba9f07f6350), which asks whether T_657 is uniquely a self-converse Paley(7) extension and whether its uniform weighted triangle register characterizes it.

## General regular-extension theorem

Let R be a regular tournament of odd order q=2m+1. A one-vertex extension T of R is self-converse iff T is obtained by replacing a single vertex v of R by two ordered twins and R has an anti-automorphism fixing v. Here twins have identical adjacency to every vertex outside the pair, and their mutual arc is arbitrary (the two choices are isomorphic). Consequently if R is vertex-transitive and admits a fixed-vertex anti-automorphism, the extension is unique up to isomorphism.

Proof. In a tournament an order-two automorphism would interchange an arc's endpoints and is impossible. By Cauchy's theorem its automorphism group has odd order. A self-converse tournament has a group of automorphisms and anti-automorphisms of order twice that odd order, hence an involution in the anti-coset. On an even tournament an anti-involution has no fixed vertices (two fixed vertices would force their connecting arc to equal its reverse, and the number of fixed vertices is even).

Let x be the added vertex and alpha an anti-involution of T. Since T-x is regular, T-y for y=alpha(x) is also regular. For each u outside {x,y}, equality of the two deletion scores gives A(u,x)=A(u,y). Thus the two are twins. There cannot be three regular deletions: among three such vertices all internal outdegrees would be either 0 or 2, but must sum to 3. Hence the twin pair is intrinsic, alpha exchanges it, and contracting it gives an anti-automorphism of R fixing v. Conversely an anti fixing v lifts to an anti of the doubled board by exchanging the twin vertices, preserving the converse condition on every arc. This proves the iff and uniqueness assertion.

For Paley(q), q=3 mod4 an odd prime power, a translation puts the pivot at zero and x->-x is an anti fixing it. The Paley extension is therefore unique for every such q, not merely seven. At q=7 its packing polynomial is 1+218x+55x^2 and H=657. This matches the source's exceptional board, with two regular deletion cards. The quotient theorem concerns literal self-converseness, not the source's ambiguous BlackSelf ratio; an odd Hamilton count cannot be divided by a positive integer to obtain an even integer in the first place.

## What uniform mu actually reads

The source's code defines D_v by triangles in the complement, even though its prose defines mu using *all* odd cycles. These differ at order eight. Let D^tri_v=sum over triangles C containing v of (1+2 c3(T-C)). Let D^all_v=sum over the same triangles of (1+2 c3(T-C)+2 c5(T-C)), counting cyclic orders, since the complement has five vertices and cannot pack two cycles. Enumerating all 2^16 tournaments anti-invariant under the fixed reversal, then canonicalizing only within score classes, gives these exact classes:

D^tri uniform:
- canonical bit mask 0, D=0, |Aut|=1, 384 fixed-reversal labels, P=1;
- mask 21058273, D=54, |Aut|=3, 128 labels, score 33334444, P=1+218x+55x^2 (doubled Paley);
- mask 17171745, D=54, |Aut|=1, 384 labels, score 22334455, P=1+126x+56x^2.

D^all uniform:
- mask 0, D=0, |Aut|=1, 384 labels;
- mask 8388928, D=18, |Aut|=9, 128 labels, score 12225556, P=1+50x+13x^2.

Thus uniform triangle-only D=54 does NOT characterize Paley without the nearly-regular score condition, and the actual full-mu register does not even remain uniform on the doubled Paley board. Its D^all values are 78 at the twins and 70 elsewhere; the other D^tri=54 board has D^all 66 twice and 74 six times. For doubled Paley the complete cycle counts are (c3,c5,c7)=(20,84,114), not the source's 76-vertex full conflict graph. The full polynomial still evaluates to the accepted 657 at x=2. This exposes the precise difference between count-by-support and count-by-directed-cycle; the latter is necessary for the OCF equality.

## Replay specification

Here is exact pseudocode using 0..7 labels; bits are lexicographic pairs i<j, 1 means i->j. A fixed anti-reversal pairs bit (i,j) with (7-j,7-i), leaving 16 orbits. All self-converse boards at even order admit a fixed-point-free anti-involution by the theorem above, so conjugating to this reversal loses no isoclass.

For each of the 65536 orbit masks:
1. Enumerate 56 triples; triangle iff A(i,j)=A(j,k)=A(k,i).
2. For every triangle, complement size five. Count disjoint triangles by mask intersection and directed 5-cycles by fixing the least complement vertex and testing all 4! permutations of the remaining four. Sum weights 1+2c3 or 1+2c3+2c5 into the three coordinates of that triangle.
3. If all eight D coordinates equal, sort vertices by outdegree and minimize lexicographic arc bit integer over permutations within each equal-score block. Count labels per canonical mask; multiplicity of a minimizing labeling is the automorphism order.
4. To independently recover P, enumerate every odd cycle by starting at its minimum and trying each unused vertex in order, recording an odd cycle when the last vertex beats the start. Count singletons and unordered disjoint pairs. No triple packing is possible at eight, so this is complete.

The census was performed with exact integer bit operations; these four steps independently specify its full replay.

## Cross-archive references

- [Source-sink apex arc pivot](https://github.com/eliottcassidy2000/math/commit/2c05551773e1cd6dfa654bccf490582c2e858465): here the named twin arc is a different intrinsic port, found by equality of two deletion cards.
- [Parametric theta ledger](https://github.com/eliottcassidy2000/math/commit/d41d1220757130fc121ed6973563d9a98554cc24): shared endpoints keep the full overlap correction; triangle-only mu erases the longer complement paths.
- [Paley H extremality audit](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4): the exceptional order-seven geometry cannot be extrapolated to a universal Hamilton optimum.
- The peer's [nine-site named theta distinction](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) gives another reason a coarse scalar agreement cannot substitute for named local counts.

Open: classify uniform full-mu registers beyond n=8, or identify a weighting that singles out the doubled regular class at all Paley prime powers.
