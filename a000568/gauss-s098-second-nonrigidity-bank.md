# S98: second exponential bank of the actual nonrigidity probability

**Proved for uniformly random labelled tournaments as n→∞.** [S98 core poles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/limits/ALL_POLES_CORE_EXPANSION.md) give expected automorphism-group size, not the probability of nonrigidity. [Shannon's S98 cyclic-three module result](https://github.com/eliottcassidy2000/each-problem/commit/6c104eb4f8503c9bce96bd42b59a4f86079a6bca) supplies its first rare-event bank. The second bank has two physically different three-plus-three possibilities.

For random labelled T_n,
[
\Pr(\operatorname{Aut}(T_n)\ne1)
=16\binom n3 4^{-n}
+\left(24576\binom n5+204800\binom n6\right)16^{-n}
+O(n^{15}64^{-n}).
]
No independence of the different possible automorphisms is assumed.

## 1. On the good event only four nontrivial group types occur

Exclude any automorphism of cycle-deficit m−c≥6 (core support m, nontrivial cycles c). Its probability is at most the expected number of such automorphisms. By S98's positive core bank and analytic pole expansion, this is O(n^9 64^{-n}): subtract banks 0,1,2, extract the finite third bank, and bound the rest on any fixed circle of radius between 64 and 256.

On the remaining event every nonidentity element is a single 3-cycle, a single 5-cycle, or two 3-cycles. Each moves at most six points. An orbit of the odd-order automorphism group is odd-sized; a transitive orbit of size ≥7 would have mean moved points ≥6 by Burnside, impossible since the identity moves zero and every element moves ≤6. Thus all orbits have size 1,3,5. On a three-orbit the image is C3. On a five-orbit the odd transitive image has order 5 or 15 by Lagrange. The latter is impossible: its Sylow-5 subgroup is normal and a Sylow-3 centralizes it (Aut(C5) has order four), giving an element of order fifteen with no such permutation of five letters. Hence the full group embeds in a product of C3 and C5, so is abelian. Both prime types cannot occur simultaneously, since an element of order fifteen is prohibited. If there are three active C3-orbit coordinates, their three proper kernel hyperplanes cannot cover an F3-vector space (each has fraction 1/3 and all share zero), so some element would rotate at least nine points. This is prohibited. Two active five-orbits similarly give a forbidden double 5-cycle. The exact good nontrivial groups are therefore C3 acting on one triple, C3 diagonally acting on two triples, C3² independently acting on two triples, or C5 acting on one five-set.

## 2. Count named witnesses before quotienting

Write X_3,X_5,X_33 for numbers of automorphism permutations of these three cycle types, and Y for unordered pairs of disjoint cyclic-three modules. A support triple whose rotation is an automorphism is exactly a cyclic-three module. For every good T,
[
1[\operatorname{Aut}(T)\ne1]= X_3/2+X_5/4+X_{33}/2-3Y.
]
Indeed the C3² case has X_3=X_33=4,Y=1; all other nontrivial cases have just their one appropriate term equal to one. Taking expectations introduces error O(n^{15}64^{-n}), since all these counts are uniformly O(n^6) and the bad event is exponentially bounded above.

S98 supplies the three exact expectations:
[
 E X_3=32\binom n3 4^{-n},\quad
 E X_5=98304\binom n5 16^{-n},\quad
 E X_{33}=655360\binom n6 16^{-n}.
]
For a fixed pair of triples supporting a fixed simultaneous rotation, the internal cross matrix is circulant with three independent bits. Precisely two of its eight possibilities are constant, in which case both triples separately are modules. Therefore the expected number of simultaneously rotating permutations that are products of two independent module rotations is E X_33/4. Each unordered pair Y gives four such permutations (two directions on each triple). Consequently E Y=E X_33/16 exactly. Inserting this into the indicator identity gives the claimed coefficients, and distinguishes coupled versus independent rotations.

This is an actual probability expansion rather than the expected-size expansion of the source. It refines the peer rare-module classification to the next exponentially small scale. In the good support-six bank an independent module pair has four possible double rotations; a genuinely coupled diagonal has two. This is a literal instance of our [S90 invariant-forest orbit distinction](https://github.com/eliottcassidy2000/each-problem/commit/7b1588507d999700ea4c2cf15a7bd7e9b14b217b) and [S96 partial matching coupling](https://github.com/eliottcassidy2000/each-problem/commit/06d7197736662acabe1ac0cedbbcb0122896584e), not a universal classification at finite n or a Chan–Pak solution. Next: classify the deficit-three group bank (7, 5+3, 3+3+3 core shapes) and control membership intersections without discarding phase labels.
