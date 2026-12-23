# Native complement moves admit no nonconstant linear or quadratic invariant

Replay opus:2026-10-27:S63, [archive native complement grammar and score lower bounds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/h_spectrum_atlas_complement_budgets_paley_clocks_20261027.md). Its conjecture is that the labelled move graph has just the predicted parity components. This note removes an entire class of possible extra obstructions, without treating the relaxed Cayley graph as the physical guarded move graph.

## Theorem

For n>=4, over Q (or R), every invariant of the actual Hamilton-path-complement move graph which is a polynomial of degree <=2 in the independent signed arc coordinates is constant. This means every such polynomial f satisfying f(T)=f(K_P(T)) for EVERY labelled tournament T and every actual directed Hamilton path P of T. It does not assert that no higher-degree invariant exists or that the graph is connected.

### Physical path-face equations

Index unordered pairs e of [n], with sign x_e=+1 for increasing arc and -1 for decreasing arc. On the face of the tournament cube on which a specified directed Hamilton word P is legal, the signs of its n-1 path pairs are fixed s_f(P); all other signs vary independently. The native move K_P preserves those fixed signs and negates every free sign.

Write an arbitrary multilinear quadratic polynomial as

    f=c+sum_e b_e x_e+sum_{e<f} c_(e,f) x_e x_f,

with symmetric c_(e,f), e!=f. Reduce any ordinary square term using x_e²=1. The identity f=f after simultaneously negating free coordinates implies that for every e absent from P,

    b_e + sum_{f in P} c_(e,f) s_f(P) = 0.

This is the coefficient of the free monomial x_e; terms with two free signs are even and impose no condition. The reversed Hamilton word is also a physically realizable path face (on different source tournaments), and has every s_f negated. Adding and subtracting its equation gives b_e=0 and

    sum_{f in P} c_(e,f) s_f(P)=0

for every directed Hamilton word whose underlying path avoids e. Such a word exists for every e at n>=4. It suffices to prove the signed-path span statement below, because the c_(e,f) then vanish for each fixed e.

### Lemma: signed Hamilton paths avoiding one edge span the entire remaining edge space

Equivalently, assign antisymmetric weights w(u,v)=-w(v,u) on every pair except e={a,b}. If every Hamilton path of K_n-e has total directed weight zero, then every weight is zero, for n>=4.

First n>=5. Fix a vertex v distinct from a,b. For any Hamilton path on K_n-e with v deleted, from s to t, append v at its end; also append v to its reversed word. Both full paths are allowed because v is adjacent to every other vertex. Their sums being zero implies

    w(t,v)+w(s,v)=0.

The endpoint graph of Hamilton paths in K_(n-1)-e contains every pair involving a or b: for endpoints a,b simply order the other vertices between them; for endpoints a,c with c different from b, put a further vertex first after a, so b is not its neighbor, and order the rest to end at c. This is possible since n-1>=4. The same for b. Thus this endpoint graph is connected and contains the triangle of a,b and any third vertex. The equations above force all w(s,v)=0: values at triangle vertices equal their own negatives and vanish, then propagate through connectivity. Since every remaining edge has at least one endpoint outside {a,b}, repeating for v proves the lemma.

At n=4, relabel e={0,1} and order the five remaining pairs 02,03,12,13,23. Five allowed Hamilton words and their signed incidence rows are

    0213 :  1  0 -1  1  0
    0231 :  1  0  0 -1  1
    0312 :  0  1  1 -1  0
    0321 :  0  1 -1  0 -1
    1203 : -1  1  1  0  0.

Their determinant is 3, so they span over Q and R. The finite basis handles the only small endpoint-graph degeneracy. This completes the lemma and theorem.

## What the theorem does and does not say

For n congruent to 1 or 2 mod4 the known labelled forward-parity invariant is a high-degree product of all arc signs, not a degree-one real polynomial. It is completely consistent with the result. Likewise score-based lower bounds concern variation along edges, not invariance.

The proof uses actual paths on actual face sources: the relaxed set of all complement masks was NOT substituted for physical legality. Each face equation is valid because its entire legal-source subcube exists. This gives a concrete low-degree guard-rank boundary for the old conjecture. The S72 separated named-guard test-return principle and S65 signed-pair transport are closely related but different operations; the S54 endpoint mark budget is another instance where the selected path bank controls a rank statement. Higher-degree invariants or actual multiple components could remain invisible to this quadratic test. No solution of the native all-order connectivity or Chan-Pak conjectures is asserted.
