# Transfer 1175 — reciprocal odd-cycle packing does not imply a complete conflict graph
Source: https://github.com/eliottcassidy2000/math/commit/74c0d058f65999610a9273197c50b7bfed6d5aed (S20e).
The source collapses all directed cycles on one support, and incorrectly claims reciprocal packing polynomials require independence number one. Use the occurrence convention needed by Rédei–Berge: a conflict-graph vertex is a particular directed odd cycle, modulo cyclic rotation, with conflict iff supports meet. Write P_T(z)=sum over vertex-disjoint collections z^{number of cycles}; P_T(2)=H(T).

For order six, a degree-two reciprocal P is exactly 1+a z+z²: the condition is one unordered pair of disjoint directed triangles. This need not be transitive or even have a disconnected tournament. A complete conflict graph has degree≤1, so cannot produce such a reciprocal polynomial.

## Exact order-six census
For lexicographic pairs i<j with bit1 oriented i→j, mask83 is strongly connected and has four directed triangles, two named directed 5-cycles, and exactly one unordered disjoint triangle pair. Hence P=1+6z+z², H=17, and the roots −3±2sqrt(2) are reciprocal, with Mahler measure 3+2sqrt(2). Its independence number is two. This is an explicit minimal-order nontrivial reciprocal example (two odd cycles require at least six vertices).

Exhaust all 2^15 labeled boards, count triangles and all directed 5-cycles by fixing the first vertex of each 5-subset, and count disjoint triangle pairs. For the boards with exactly one such pair, the histogram of a1=c3+c5 is {"2":80,"6":720,"9":1440,"11":480,"12":2160,"13":1440,"14":1440,"16":1440,"19":1440,"20":240}; example masks and strongness are [{"b":80,"a1":11,"t":5,"c5":6,"strong":true},{"b":81,"a1":9,"t":5,"c5":4,"strong":true},{"b":83,"a1":6,"t":4,"c5":2,"strong":true},{"b":87,"a1":2,"t":2,"c5":0,"strong":false},{"b":146,"a1":13,"t":6,"c5":7,"strong":true},{"b":148,"a1":16,"t":7,"c5":9,"strong":true},{"b":154,"a1":12,"t":6,"c5":6,"strong":true},{"b":156,"a1":14,"t":7,"c5":7,"strong":true},{"b":344,"a1":19,"t":8,"c5":11,"strong":true},{"b":1332,"a1":20,"t":8,"c5":12,"strong":true}]. These are exact independent JS counts. Observe that both 9 and 11 occur at degree two, even though the leading coefficient is always 1. This is much more than the archive's degree-one root plot.

## Infinite reciprocal family
An ordinal join of tournaments has every directed cycle inside one strongly connected component; consequently P multiplies. Join the mask83 witness with r disjoint C3 components in any fixed ordinal order. Then
    P=(1+6z+z²)(1+z)^r,
    P(z)=z^{r+2}P(1/z), H=17·3^r,
    Mahler(P)=3+2sqrt(2).
The maximum disjoint pack is unique and degree r+2 is unbounded; its conflict graph is disconnected, not complete. The Mahler measure remains constant while H grows exponentially, proving no fixed invertible read from Mahler measure alone to H even on palindromic examples. This family is deliberately not asserted to be strongly connected after the join.

For n=6 strong reciprocal boards already exist, so the phenomenon is not just a formal polynomial product on disconnected inputs. The histogram counts labeled boards, not iso classes.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c1a39f05c414c945ef768e02c4f1a0f6ac0f0233 — opus-2026-03-21-S137: Vitali atom = CD doubling map, σ-algebra IS the tower, λ determines H at n≤6, two-channel has CD coefficients 2^k
- https://github.com/eliottcassidy2000/math/commit/c7e364cb79a1fcebbc81d13380ce8ac696a11ad4 — kind-pasteur-2026-03-21-S18v: Why Four Is Not Arbitrary — W_Q W_K W_V W_O = quaternion, gl(4) from attention
- https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3 — opus-2026-03-23-S205: COMPLETE SYNTHESIS — 6 perspectives unified, 50+ invariants, 95% done
Parmenides's prior exact small H/packing distinctions and the archive's actual two-channel coefficients motivate keeping cycle occurrence multiplicity; the source's support-polynomial metric cannot universally recover H.
