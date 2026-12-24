# PRIMEGAME: complete positive multiplicative relation monoid and ordinary cyclic orbits on the one-state domain
Transfer Opus S71 from [four-block audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_blocks_register_decomposition_metagraphs_20261031.md). The source counts products of up to four fractions and finds only insertions of the reciprocal toggle. We extend the multiplicative kernel to arbitrary length and separate formal identities from actual prioritized cycles.

Use A through N in order:
17/91,78/85,19/51,23/38,29/33,77/29,95/23,77/19,1/17,11/13,13/11,15/2,1/7,55/1.
Capital letters now also denote nonnegative integer multiplicities.

**Theorem.** Every nonnegative relation with product 1 is uniquely a nonnegative linear combination of these four primitive multiplicity vectors:
* length 2: JK;
* length 6: ABDEFG;
* length 8: ABE²F²LM;
* length 9: A²BCEFHKL.

In particular the commutative monoid of positive relations is free of rank four; its length Hilbert series is 1/((1-t²)(1-t⁶)(1-t⁸)(1-t⁹)). The length-six identity is exactly the three Conway macro pairs AB, EF, DG combined. The block-level identity has no automatic physical counterpart.

**Proof.** Prime valuation equations are
```
2: B-D-L=0                    3: B-C-E+L=0
5: -B+G+L+N=0                 7: -A+F+H-M=0
11: -E+F+H+J-K+N=0            13: -A+B-J+K=0
17: A-B-C-I=0                 19: C-D+G-H=0
23: D-G=0                     29: E-F=0
```
Immediately F=E, G=D, H=C and N=0 from the 2,5 equations. The 17 and 13 equations give A=B+C+I, K=J+C+I; the 11 equation then gives I=N=0. The 7 equation gives E=B+M; the 3 equation gives L=C+M. The 2 equation gives B=D+C+M. Thus E=F=D+C+2M, A=D+2C+M, B=D+C+M, G=D, H=C, K=J+C, L=C+M. Every choice of J,D,M,C nonnegative yields a relation, all other coordinates uniquely determined. Setting one parameter to one gives exactly the four words above. This also proves the stated Hilbert series for unordered multisets (NOT ordered instruction strings).

**Physical cycle corollary.** On the invariant domain with no state prime or exactly one state prime to exponent one, the only periodic orbits of the prioritized FRACTRAN map are the two-state reciprocal toggles between 11 and 13, with data exponents of 3 and 7 equal to zero. Arbitrary prime factors outside the ten-prime register set are spectators.

Indeed any periodic orbit multiplies to 1 and has I=N=0, forbidding all transport between the state-free and flagged components. State-free instructions L or M, if used, must then constitute the entire orbit. But every relation containing L or M also contains flagged instructions, contradiction. Thus C=M=0. If D>0, the same relation must use A,B,E,F as well as D,G. With C=M=0 the flags 19,23 of D,G form a separate connected component of the used edges, since the only bridges C and H are absent. A single closed walk cannot traverse both, contradiction. Hence D=0 and only J,K occur. At flag 11, the earlier guard 29/33 is applicable precisely when 3 is present; at flag 13, 17/91 is applicable precisely when 7 is present. The reciprocal cycle is therefore selected precisely when neither prime is present. The other data coordinates are unchanged.

This classifies all cycles on the stated one-state domain, not all integer configurations with multiple flags, nor all unbounded nonperiodic orbits. In particular no equivalence with Collatz or global halting follows. The official prime-generating trajectory's control structure is a separate known result, and we do not infer a new prime theorem.

Three archive lenses: [six-cell Rule-150 controller](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session126_primegame_symmetry_20261031), [height grading and flag intersection](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session129_primegame_tournament_partition_20261031), [black detour three-move law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4732-black-detours-of-closed-blue-lines-order-9-census-order-10-detours-pure-blue-layers-and-the-klein-dictionary.md). [Hadamard’s scalar cycle fence](https://github.com/eliottcassidy2000/each-problem/commit/7b33c9990a1726c66fd51026cbaaf8a69aaaf270) likewise distinguishes a formal balanced word from a physically recurring state. Here the connectivity obstruction excludes every non-toggle relation at once, rather than pricing the smallest possible cycle length.

Future targets: classify cycles with multiple flag exponents, where the support need not be a single connected control walk; and count ordered words of each primitive relation respecting flag legality and first-applicable priority.
