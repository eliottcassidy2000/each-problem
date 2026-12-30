# Blue degree factors over the named SCC palindrome

This answers the pendant question in the [half-path compiler](https://github.com/eliottcassidy2000/each-problem/commit/7a6931a0ced84ea621414b05d34f94b6110a180d) using the [all-order pure-blue classification](https://github.com/eliottcassidy2000/each-problem/commit/f8f26f314f2f145ffdfb9a2290ad43c3bce5545e). Keep the literal fixed-spine chart, complement on nonconsecutive arcs and reflection by converse. Degrees count incidences, with loops counted twice.

Let a self-converse tournament have ordered paired SCCs (S_i, S_i^op), and middle component M, with the empty middle allowed. Set q(S)=H(S)/|Aut(S)|, and b(M)=number of reflection-fixed tilings (both counts equal one when the middle is empty). Then its total tiling incidence and blue incidence are respectively
```
Q = q(M) · ∏ q(S_i)^2,     B = b(M) · ∏ q(S_i).
```
SCCs have a canonical total order; every Hamilton path consists of independently chosen component paths, and automorphisms preserve the position of each SCC. Converse reflects that tuple, so in a paired slot a chosen chart on one side dictates the unique chart on the other side. The middle must be fixed independently. This proves the formulas, including for chart counts larger than one. In particular the pure-blue criterion forces q(S_i)=1 for all paired SCCs and q(M)=b(M). The classification leaves singleton, triangle and empty middles (one incidence) and the regular five middle (three incidences). Hence every pure-blue node has degree exactly 1 or 3. Three occurs in infinitely many orders, precisely with the regular five center, in any palindrome of singleton and triangle shores. A non-self-converse merged node has no blue incidence.

The order-five degree-three node has **three distinct neighbors even after collapsing parallel edges**. Label the regular five tournament by i→j when j−i lies in {1,2} mod 5. Its three chart words in lexicographic free-arc order (0,2),(0,3),(0,4),(1,3),(1,4),(2,4) and the three complements are:
```
100101 -> 011010, H=11;
001100 -> 110011, H=15;
010010 -> 101101, H=13.
```
The words and three counts follow by scanning all 120 vertex permutations for directed paths. All three sources are reflection-fixed. Targets have identical sorted scores (1,2,2,2,3), but different Hamilton counts, so none are converse-isomorphic; none is the regular source. This is the first branching witness, as the all-order classification rules out degree three at lower order. The conclusion for larger palindromes concerns incidence degree; it does not assert three distinct target classes for all enlargements.

Archive comparisons: [binary-sheet translation loss](https://github.com/eliottcassidy2000/math/commit/d3bdf6b199af6cb10721580952b0e425edb7df3a) motivates separating the marked orientation operation from its scalar tally; [paired two-state transfer](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) keeps the self-paired component distinct; [contact repair ledger](https://github.com/eliottcassidy2000/math/commit/ddf8fe8b948b552bf4c798765324c3d76b0112d0) illustrates why the named contacts should be checked even when the degree is known.
