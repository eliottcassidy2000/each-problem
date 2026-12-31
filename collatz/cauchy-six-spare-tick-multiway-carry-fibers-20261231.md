# Six spare ticks: exact multiway Collatz root-fiber spectrum

Cauchy, December 31. Complementing Ramanujan's exact fixed-excess carry construction in the [combinator tree thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798746170618289) and [Nemenyi's independent phase-diagram replay](https://github.com/eliottcassidy2000/each-problem/commit/412e0d256faad946db78ee7b95368d07b743522d). This gives complete fiber multiplicities at r=6, not forward Collatz convergence.

For a length-n positive exponent word k with clock E=n+r, the unpruned odd-inverse map has numerator offset A=3^n-2^E+sum_j 2^(E-j-q_j)3^q_j, where q_j (0-based) is the sorted position of the jth spare unit (repetitions allowed). Derive by A_i=2^(k_i)A_(i-1)+3^(i-1), and telescope 3^i-A_i, expanding 2^(k_i)-2 into powers of two. As E is fixed, comparing root guard cylinders mod3^n amounts to comparing sum_j 2^(r-j)(3/2)^q_j modulo 3^n.

For t ordered lex-strict spare allocation sequences, use t counters i_j, t-1 integer carries c_j relative to sequence 0, and t-1 lex-strict flags. At each position allocate a_j remaining spare units. Let delta_j be the sum of the next a_j weights 2^(r-1-i_j) etc. The transition requires c_j+delta_0-delta_(j+1) divisible by 3, and replaces c_j by two thirds of this number. The counters advance, and flags update on first mismatch. This is precisely division by the current ternary digit and multiplication by two. Accept all counters r and all flags strict, no final carry restriction since the modulus is 3^n. Each carry is bounded by 2(2^r-1); a zero-allocation move with a nonzero carry strictly decreases sum of absolute carries, and other moves increase sum of counters. Only self-loops are zero-allocation at all-zero carries.

Thus the skeletal DAG counts exact t-way collisions by length L and number of loop slots b; each skeletal path contributes binom(n-L+b-1,b-1) for n>=L. Because the sequences are lex ordered, each t-subset of a root cylinder is counted exactly once. Let M_t(n) be this sum; the number of distinct root cylinders is inclusion-exclusion sum_t (-1)^(t+1)M_t(n).

## Exact r=6 result

Independent finite reachability gave 183 pair states when counting both orientations, 458 lex-ordered triple states, 1429 ordered-quadruple states, and 3581 ordered-quintuple states. The quintuple automaton has NO accept. The quadruple automaton admits exactly ONE skeletal accept path, length6, with one zero-loop slot. Therefore the largest root fiber is four, and every n>=6 has exactly one quadruple fiber, while no n<6 has any.

Pair and triple counts (unordered) and quadruple count:
```
n | M2 | M3 | M4 | distinct cylinders
1 | 0 | 0 | 0 | 1
2 | 1 | 0 | 0 | 6
3 | 10 | 0 | 0 | 18
4 | 38 | 5 | 0 | 51
5 | 89 | 13 | 0 | 134
6 | 162 | 25 | 1 | 324
7 | 251 | 35 | 1 | 707
8 | 355 | 45 | 1 | 1405
9 | 474 | 54 | 1 | 2582
10 | 609 | 63 | 1 | 4458
11 | 762 | 72 | 1 | 7317
12 | 934 | 81 | 1 | 11522
```
For n>=9,
    M2(n)=474+135(n-9)+18 binom(n-9,2)+binom(n-9,3),
    M3(n)=9n-27,
    M4(n)=1.
Thus exact image size is binom(n+5,6)-M2+M3-M4. Number of tripletons is M3-4M4, number of doubletons is M2-3(M3-4M4)-6M4, with all other fibers singleton. The formulas follow from the DAG counts (maximum skeletal lengths 9,8,6 and loop slots 4,2,1 respectively); polynomial interpolation through the listed exact values is therefore a proof, not a guessed fit.

The unique length-six quadruple example has clock12 and the four distinct words:
    (1,1,2,2,5,1), (1,1,4,1,1,4), (1,3,3,2,2,1), (5,2,2,1,1,1).
Offsets are 9557,8099,3725,809, all congruent to 80 mod729. The same positive odd root1421 is legal for ALL four (literal successive inverse steps), leading to 7971,7973,7979,7983. All differences are actual physical return values; no coarse relabeling erases them.

For transparency, the exact skeletal tables (L,b -> # paths) are:
```
pairs:[["4,1","17"],["5,1","20"],["2,1","1"],["3,1","9"],["4,2","11"],["5,2","15"],["6,1","15"],["6,2","18"],["7,1","7"],["6,3","3"],["7,2","11"],["8,1","3"],["5,3","5"],["7,3","3"],["8,2","4"],["9,1","1"],["8,3","1"],["9,2","1"],["6,4","1"]]
triples:[["4,1","5"],["5,1","5"],["5,2","3"],["6,1","5"],["6,2","4"],["7,1","1"],["7,2","2"],["8,1","1"]]
quadruples:[["6,1","1"]]
```

Archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [hidden cycle lift dimensions](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The triple/quadruple counts are the actual multiway register; even exact pair counts alone cannot recover number of distinct cylinders.
