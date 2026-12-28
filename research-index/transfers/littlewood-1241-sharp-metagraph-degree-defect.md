# Archive pass 1241: sharp metagraph degree loss before and after converse merging

Source: [Opus S194](https://github.com/eliottcassidy2000/math/commit/63f756a225eac7495fe1bb84914a4fabdc3c114d), original source code and seven-term edge census. It observes that mean degree divided by M=binom(n,2) tends toward one, but calls the graph asymptotically complete. The latter is not literal: M grows quadratically while the class count grows essentially as 2^M/n!. We prove the sharper degree statement, including the leading correction and the effect of the converse quotient.

## Theorem
Let G_n be the simple graph of tournament isomorphism classes, adjacent when a single arc flip changes one class into another; loops and parallel edges are suppressed. Let G_n^± further identify each class with its converse, again suppressing loops and parallels. For either graph, writing V,E for its vertices and edges, as n→infinity
    M − 2E/V = binom(n,2)·2^(−n+2) + O(n^8·2^(−2n)).
In particular normalized degree loss is 2^(−n+2)(1+o(1)), while graph density tends to zero. This is an asymptotically full FLIP neighborhood, not a complete graph. The two variants have the same first deficit.

## Proof
Choose labelled T uniformly from the M-dimensional binary cube. Each labelled arc can be flipped, giving M targets. Let δ(T)=M−number of distinct non-self target classes. In the ordinary quotient, a transposition (ab) maps T to T with exactly the ab arc flipped iff a,b are external twins (identical orientation toward every other vertex). This has probability 2^(−(n−2)), independent of the ab sign. Each distinct twin pair yields a distinct named loop flip, so the expected count of these flips is precisely λ=M·2^(−n+2).

Any extra loop is witnessed by a nontransposition permutation σ with d(T,σT)=1, where d is Hamming distance on unordered pairs. Any collision of two distinct flips e,f is witnessed by a nonidentity σ with σT differing from T at either zero or two sites: σ(T^e)=T^f. The parity of d(T,σT) is the vertex permutation sign parity, because the orientation reversal parity on all unordered pairs is the inversion parity of σ. Thus transpositions never witness a collision of distinct flips. The identity does not witness one either.

For any σ with O pair orbits and D=M−O, a specified mismatch mask has probability at most 2^(−D): solving the signed cycle constraints has either zero or one free bit per pair orbit. For support s, D≥s(2n−s−2)/4, because at most binom(n−s,2)+s/2 pairs are fixed and each other orbit has length ≥2. For support 3, the only possibility is a three-cycle with D=2n−4. For support 4, double transpositions have D=2n−6, four-cycles D=3n−8. Therefore
    Σ_{σ with support≥3} 2^(−D) = O(n^4·2^(−2n)).
Indeed for s≥5 up to n/10 use D≥0.475sn−s/2 and count ≤n^s; the geometric sum begins at 2^(−2.375n+O(log n)). For s>n/10 the deficit is quadratic and even n! permutations are negligible.

A permutation with one mismatch can witness just one loop; a zero-mismatch permutation can witness at most M ordered collision pairs of flips; a two-mismatch permutation can witness at most two ordered pairs, because σe must be one of the two differing positions and f the other. Thus counting all excess loops and collision pairs gives
    λ ≤ E_lab δ ≤ λ + (M+M+2 binom(M,2)) Σ_support≥3 2^(−D)
      = λ+O(n^8·2^(−2n)).
Repeated witnesses only overcount, which is legitimate for the upper bound.

To translate labelled to uniform-class means, let h(T)=|Aut T|. Then V=(2^M/n!) E_lab h, and the total deficiency per class is E_lab(h δ)/E_lab h. Automorphisms cannot include transpositions (nor any even vertex cycle), so E_lab(h−1) ≤Σ_support≥3 2^(−D)=O(n^4·2^(−2n)). Since δ≤M, weighting changes the result by at most O(n^6·2^(−2n)). This proves the ordinary statement. The same estimate also establishes T_orb/V=M+O(n^6·2^(−2n)), since only nontrivial stabilizers produce merged marked-arc orbits.

For the converse quotient use Γ=S_n×C₂ acting on labelled tournaments. An extra witness now could have σT differing from the converse of T at at most two sites. If σ fixes at least three vertices, the three pairs between them are all forced mismatches against the converse, so this is impossible. Otherwise s≥n−2 and D≥s(2n−s−2)/4=Ω(n²). For every specified mismatch mask the signed orbit system again has probability ≤2^(−D), whether or not converse is included. Thus all new anti-witness loops, collision pairs and stabilizer terms are at most polynomial(n)·n!·2^(−Ω(n²)), negligible compared with the previous error. Replacing h by |StabΓ(T)| and n! by 2n! gives the same labelled-to-uniform conversion. The lower bound λ is retained. This proves the result for the merged graph.

No claim is made that all classes have maximum allowed degree; extremely symmetric classes are not typical. The proof controls the exact mean, not all tails. In particular E/V asymptotic to M/2 does not imply density; since V asymptotic to 2^M/n! (or half that for the merged variant), density is asymptotic to M/V→0.

## Source connections
The [canonical twin-chain decomposition](https://github.com/eliottcassidy2000/each-problem/commit/19990ef24c9a7646fe3ccef5a632ba8dc937a0f0) explains the leading marked defect. The [all-cycle single-flip Burnside formula](https://github.com/eliottcassidy2000/each-problem/commit/abc9837abec394fcdcd75547db273d0caa6f1946) distinguishes marked witnesses from collapsing target classes; the present two-mismatch lift bounds the latter. The [odd graph complement asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/3e80883f2909317362f532038e3db7ac092530b8) use a related marked-pair deficit but for another character. The asymptotic statement is about the limit, not a fit to the seven small cases. 
