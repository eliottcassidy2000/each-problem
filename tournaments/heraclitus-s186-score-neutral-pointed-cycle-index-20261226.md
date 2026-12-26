# S186 score-neutral pointed flip orbits: exact marked cycle-index and sharper quotient error

Read actual S186 commit [340f22d](https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f), full diff and level-edge source. It proposes Burnside decomposition of total pointed flip orbits, self orbits, degeneracy; census 4,16,88 total at n=3,4,5. Our earlier [S169](https://github.com/eliottcassidy2000/each-problem/commit/64534eea4883c306993236e7a2362086df28258c) gives the labeled score-neutral probability and simple edge density. The new marked cycle index retains scores before quotienting and sharpens the asymptotic error.

For odd partition lambda of n−2 let c be its number of parts and z_lambda=prod_r r^{m_r} m_r!, E_lambda=sum_i (lambda_i−1)/2+sum_{i<j} gcd(lambda_i,lambda_j). Let Q_lambda(z)=prod_i(2+z^{lambda_i}+z^{−lambda_i}).
All pointed (tournament, unordered marked arc) isomorphism orbits and score-preserving marked flip orbits (including self loops) are respectively
```
P_n = sum_lambda 2^{E_lambda+2c}/z_lambda
N_n = sum_lambda 2^{E_lambda}[z^0]Q_lambda(z)/z_lambda.
```
Proof: fix one endpoint pair, Burnside under its stabilizer S_2 x S_(n−2). A tournament automorphism has odd vertex cycles (even cycle swaps its antipodes under a power), so it fixes the two named endpoints individually. There are two orientations of their mark, canceling the factor 2 of the stabilizer. All remaining orientation orbits within the complement give E_lambda. Each endpoint independently sees a whole cycle in one of two orientations. For an arc u→v neutrality is exactly equality of the two external outgoing scores; the difference contributed by a cycle of length l is −l,0,+l with multiplicities1,2,1. Therefore extract the constant Laurent coefficient. This exact N_n is not the simple within-score edge count: deletion of self-orbits and degeneracies remains necessary.

Integer partition enumeration (n, P_n,N_n):
```
3 4 2
4 16 6
5 88 28
6 704 192
7 8912 2184
8 188288 42368
9 6847200 1432624
10 437069312 85793152
11 49674860096 9211756448
12 10169189235712 1791685623552
13 3786065734484352 636760244708288
14 2584485140200024064 416565740724496896
15 3257188815249086506240 504801604756623168640
```

## Sharper unlabelled simple quotient asymptotic

Use the invariant bad set of tournaments for which some nonidentity vertex permutation moves the orientation vector by Hamming distance <=2. For a transposition the single marked pair always changes; every other discrepancy occurs in a pair of bits, so <=2 is possible only when the swapped vertices have identical external neighborhoods. Probability exactly 2^{−(n−2)} for a specified transposition. For support s≥3, the number of nonfixed unordered pairs is >=s(n−s/2−1); the corresponding pair-orbit loss is >=s(n−s/2−1)/2. The probability of at most two moved bits is at most (1+m+binom(m,2))2^{−s(n−s/2−1)/2}, m=binom(n,2), by specifying the difference vector and then taking at most one free orientation per orbit. Sum over at most n^s permutations. For 3<=s<=n/2 the loss >=s(3n/8−1/2), giving O(n^7 2^{−9n/8}), and for s>n/2 the bound is 2^{−Omega(n^2)}. Thus bad labeled fraction O(n²2^{−n}). The sum of nonidentity fixed-point probabilities obeys the same bound (transpositions cannot fix a tournament). Invariant bad class count by Burnside is O((2^m/n!)n²2^{−n}). Every good class is rigid and has exactly m distinct nonself flip neighbors. Comparing good-class degree sums, both total and score-neutral, with their labeled physical incidences divided by n! gives the sharpened uniform simple class edge ratio
```
within-score edges / all simple edges = binom(2n−4,n−2)/4^{n−2}+O(n²2^{−n}).
```
This improves S169's O(n^6 2^{−n/2}) error; no assertion of a Hamilton-path extremum. The archive's finite counts and orbit conventions retain their differences.