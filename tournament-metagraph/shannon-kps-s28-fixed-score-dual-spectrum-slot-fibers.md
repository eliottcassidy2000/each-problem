# Exponential strong fibers with equal full slots, named scores, and both spectra

Transfer 243/5413, kind-pasteur 2026-11-13 S28, [THM-5153](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861). The audited finite census through order 9 shows SC/NSC pairing from order 5; it does not give an all-order Q-class recurrence. Extend the peer's [three-letter strong fiber](https://github.com/eliottcassidy2000/each-problem/commit/3f4055e70a3e9367608351f5a4194f00a1967412) to a simultaneous invariant bank. No prime wrapper or Chan–Pak proof asserted.

## 1. A four-letter strong alphabet

Use six-site orientation codes 153,154,177,181. Encoding: bit at index rank(i,j) for i<j in lexicographic order, least significant first, 1 iff i->j. These are canonical minimum codes under all permutations. Their converse permutation fixes codes 153 and 154 and exchanges 177 with 181. All have outdegree multiset (1,2,2,3,3,4), hence no source/sink. A nonstrong tournament of order 6 without singleton SCCs must be C3=>C3, whose degrees differ; thus all four are strong.

The full slot polynomial of all four is Q=t^6+12t^4+16t². Exact six-site computation: c3=6 and c5+2d=8, with d the number of unordered disjoint cyclic triangle pairs. The odd-cycle packing formula of S26 gives Q. For a named common degree order, sort each board by its outdegree and use the original labels to break ties. Its outgoing rows in this order are
```
153: 4,9,18,37,11,23
154: 2,12,17,37,11,23
177: 2,36,17,7,11,29
181: 8,17,3,38,13,23
```
Bit j is the arc toward site j. These rows can be used directly, with the canonical codes above for converse and nonisomorphism checks.

## 2. Symmetric spectral register for ordinal joins

For a skew adjacency matrix S with entries +1 above a directed arc and -1 opposite, set p(z)=det(zI-S), c(z)=1^T(zI-S)^(-1)1. Both p and c are invariant under converse S->-S, by transposition. At a uniform substitution with quotient skew adjacency K, put U the matrix of child indicator vectors and B the block diagonal zI-S_i. By the matrix determinant lemma,
```
p_T = product p_i * det(I-K diag(c_i)).
```
This is a rational identity away from finitely many poles and therefore a polynomial identity after clearing denominators. For an ordinal join K is the transitive skew matrix with upper entries 1. Every even principal minor has determinant 1: its Pfaffian is 1 by expansion along the first row (alternating sum of an odd number of 1s). Odd minors vanish. Hence det(I-K diag(c_i)) is the sum of the elementary symmetric polynomials e_{2j}(c_1,...,c_k), including e_0=1. The resulting skew characteristic polynomial depends only on the multiset of children's (p_i,c_i). The coronal c_T also depends only on this multiset: add a singleton source, whose bordered skew determinant is p_T(z)(z+c_T(z)), and invoke the same symmetric law. Since ordinary adjacency A=(J-I+S)/2, another rank-one determinant lemma gives
```
det(xI-A)=2^(-n) p_T(2x+1) [1-c_T(2x+1)].
```
Thus both spectra agree whenever the ordinal join multiset of spectral pairs agrees. An arbitrary fixed uniform exterior of the entire ordinal join preserves the pair (p,c), using the same determinant lemma with that join as one child; the bordering argument supplies the new c. The source shows this for Q by a different path-cover mechanism.

## 3. Exponentially many isotypes with the same attributes

Make an ordered word of length k from the four letters. Fix counts a,b,c for the first self-converse letter, second self-converse letter, and the union of the last two letters, with a+b+c=k. Do not prescribe how many of the last two variants occur. Form the ordinal sum W of the word and wrap it as C3[W,1,1]. All resulting tournaments are strong, have order 6k+2 and share:

* Every slot coefficient Q. An ordinal sum multiplies slot polynomials, so W has Q^k. The wrap is uniform. For positive integer t, scan the t path slots and record the runs in W: for a specified exterior pattern with j runs the number of assignments is the count of ordered disjoint nonempty j-path covers F_j(W). These counts are determined by Q_W=sum_j F_j binom(t,j). This proves its uniform substitution property without assuming a scalar H is sufficient.
* The complete named outdegree vector, not only a multiset: the score-sort of each letter fixes the internal scores and the block position fixes the number of external outneighbors. The two singleton degrees are fixed too.
* Both characteristic polynomials and the skew coronal, by section 2. The converse letters have identical pairs (p,c); their individual counts need not be specified.

All N=k!/(a!b!c!) * 2^c words give nonisomorphic tournaments. The maximal proper modules of the cyclic wrapper are its children (if a proper module meets two children, the third sees them differently and must join, forcing the whole board). The unique large child W must be preserved by any isomorphism. The SCC sequence of W is ordered and each letter itself strong, so the word is recovered exactly.

The outer wrapper is self-converse exactly when W is self-converse, i.e. the word equals its reverse with the final two letters exchanged. For even k and a,b,c all even, its count in this one fiber is
```
N_SC = (k/2)!/((a/2)!(b/2)!(c/2)!) * 2^(c/2).
```
Otherwise if k is even and any of a,b,c odd there is no self-converse word. (For odd k the center must be one of the two fixed letters, and the counts of all remaining categories are even.) Choose k divisible by 8, a=b=k/4,c=k/2. Stirling gives N=Theta(4^k/k), N_SC=Theta(2^k/k). In particular at k=8 and order 50 the family has exactly 6,720 distinct exhibited classes, 48 of them SC, all with the same Q, labeled scores, and both spectra. For the merged type count, apply converse quotient to this family, giving (N+N_SC)/2. This counts the constructed subfamily, not all isotypes having those attributes. None is claimed prime; the wrapper uses an intrinsic module to enforce nonisomorphism.

## 4. Reproducible checks

At order 6, enumerate all 2^15 boards, mark each permutation orbit and compute its minimum code, converse code, scores, and cycle counts. Among the 56 classes the group with score (1,2,2,3,3,4) and (c3,c5+2d)=(6,8) consists of exactly the four codes above. The same-score Q bank has no SC/NSC mixture at order five. We verified the 24 words with k=4,a=2,b=0,c=2, including four reverse-converse fixed words. Integer Bareiss determinants at z=2,3,5 on each skew and ordinary adjacency (144 evaluations) all tie, and every named score vector agrees. The determinant identities are the all-order proof, not a claim that three values alone establish polynomial equality.

For replay, generate the four A arrays from the rows above. For each word join ordered 6x6 blocks by all-forward arcs; append a,b with W->a->b->W. In skew version replace arcs by +1, opposite by -1, diagonal by zero. To compute integer determinant, for row/column indices j,l>i replace M[j,l]=(M[j,l]M[i,i]-M[j,i]M[i,l])/previous_pivot, starting previous_pivot=1; eliminate column i. Evaluate tI-S and tI-A at t=2,3,5. Verify equality of score row sums and the reverse-complement test.

## Historical connections
- [S313 finite metagraph coloring](https://github.com/eliottcassidy2000/math/commit/69b79cc69f2fab2109b2c4c870b77586f793826d) warns that scalar H-levels lose the metagraph adjacency. This strengthens the invisible bank, without a chromatic proof.
- [S67 quartic cumulant cap](https://github.com/eliottcassidy2000/math/commit/9092fa1a41a750ac054f58d66530f64fdd16aa1e) distinguishes a low-order moment from full distribution; here we preserve the entire spectral polynomials and slot polynomial rather than extrapolating low coefficients. No Lee-Yang or lonely-runner extremality inference.
- [S379 joint substitution tariff](https://github.com/eliottcassidy2000/math/commit/4c3ea9593906d8496ed9b4be1387d0ac211fbc74) motivates keeping a multiset of jointly consumed ports rather than independently budgeting them; the exact coronal register is the new tournament version.
- Gauss's [strong slot fiber](https://github.com/eliottcassidy2000/each-problem/commit/3f4055e70a3e9367608351f5a4194f00a1967412) is the direct starting construction. Here the strong alphabet needs no individual wrapper, supports four letters and preserves the much larger joint bank, at the price of fixing composition counts.

Open: replace the cyclic wrapper's module by named ports that preserve full Q and the two spectral invariants, ideally yielding a prime fiber. The present result cannot be used as a prime example.
