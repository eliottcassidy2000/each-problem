# S615: exact minimum Hamilton count for strong locally transitive tournaments

The archived [S615](https://github.com/eliottcassidy2000/math/commit/7506846fccecda5c0d9fc19d8c24b85fd3110ba3) asks how forbidden H values propagate from tournaments to more restrictive visible quotients. Here is an all-order sharp result for the locally transitive class rather than a finite gap extrapolation.

**Theorem.** A strong locally transitive tournament T on n≥3 vertices has H(T)≥2^(n−2)+1 directed Hamilton paths. Equality holds exactly for the cyclic substitution C₃[TT_(n−2),1,1], where TT_m is a transitive m-vertex tournament. Consequently a locally transitive tournament not strong is transitive, and its H=1; every other H is at least the indicated size-dependent bound.

First, any nonstrong tournament has strongly connected components in a unique transitive order. If one component has more than one vertex, it contains a directed triangle. An outside vertex sees the entire component in one shore, contradicting local transitivity. Therefore a nonstrong locally transitive tournament is transitive.

For a vertex v in a strong locally transitive tournament, both out-neighborhood and in-neighborhood are nonempty transitive tournaments. For a Hamilton path of T−v, write its relation-to-v word with 0 meaning v beats the vertex, and 1 meaning the vertex beats v. The exact number of places where v can be inserted is the number of 1→0 transitions, plus one if the first bit is0 and one if the last bit is1. With both bits present, this is one exactly for a word 1^a0^b (a,b>0), and at least two otherwise. In the one-insertion case, each shore occurs contiguously, in its unique transitive Hamilton order, so at most one path of T−v has just one insertion. Distinct insertions give distinct Hamilton paths of T, because deleting v recovers their original path. There may be additional paths whose deletion fails to be a path, so the resulting inequality is
   H(T)≥2H(T−v)−1.

Every strong tournament of order≥4 has a strong induced card of order n−1. Indeed choose a longest proper directed cycle; some outsider with mixed orientation to it can be inserted. If all outsiders are uniform and at least two are outside, strong connectivity requires both nonempty shores A (dominating the cycle), B (dominated by it) and an arc B→A. Replace one cycle vertex by the two vertices b,a of this arc, increasing the cycle length by one while it remains proper. Thus a longest proper cycle has length n−1. Local transitivity is hereditary, so induction from H(C₃)=3 gives H(T)≥2^(n−2)+1.

**Equality.** The order3 and strong order4 cases are unique up to isomorphism. At n≥5, choose the strong card above; equality forces equality in its lower bound, so inductively T−v=C₃[X,b,c] with X=TT_m, m=n−3≥2, X→b→c→X. Analyze v:

* If v beats b,c, local transitivity of its outshore forbids beating any x∈X (which would create the triangle x,b,c in that shore). Thus X→v and {v,b} is transitive; T=C₃[TT_m,TT₂,1]. Dually if b,c both beat v the same block-size pattern occurs. This has H=3(2^m−1)+2=3·2^m−1>2^(m+1)+1: with singleton c internal, choose its nonempty left TT₂ subset (3 choices), nonempty right X subset (2^m−1 choices), and both complementary transitive orders; c at either endpoint gives one path each.
* If c→v→b, the outshore of c contains X and v and is transitive. Thus v inserts into X, giving C₃[TT_(m+1),1,1] as desired.
* If b→v→c, order X as x₁→⋯→x_m. If x_i→v and v→x_j with i<j, the outshore of x_i contains the directed triangle v→x_j→b→v, impossible. Thus v dominates a prefix A of X and loses to its suffix B. If either part is empty we again obtain two nontrivial blocks and the larger path count above. Otherwise [A,b,c,B] is a Hamilton path of T−v with bit word 0⋯1,0,1⋯, hence three insertion sites. Combined with at most one one-insertion path, H(T)≥2H(T−v), strictly above the claimed equality value.

Conversely C₃[TT_(n−2),1,1] has H=2^(n−2)+1 by the same direct singleton-internal count (TT₂ replaced by singleton), and is strong locally transitive. This completes uniqueness.

**All-order low-gap consequence.** The bound means all locally transitive H<129 occur in orders≤8 (or transitive H=1). Enumerating complemented binary necklace classes using the [S591/S609 exact chart](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d4e580876b031076f4e45726e3ef7a051d881de) gives the union:
   1,3,5,9,11,15,17,23,33,41,45,47,51,65,95,105,107,123.
Hence 7,13,19,21,63 and every other missing odd number below129 are permanent gaps **inside the local class** (ordinary tournaments can attain e.g. H63). Exact root enumeration through order14 independently confirms the unique minimal class and the minimum sequence 3,5,9,17,33,65,129,257,513,1025,2049,4097. The all-order proof does not depend on that census. It transfers a forbidden-value obstruction to any genuinely established map into locally transitive classes but does not by itself prove such a map for arbitrary LRC or Collatz instances, nor the ordinary Chan–Pak conjecture.

[Reviewed proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/45fafa052e2a2387417b409dcd439b98bf56f115).
