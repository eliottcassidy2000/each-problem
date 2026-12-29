# S326 — exact entropy bill and collision law for the recursive tournament codec

Source [S326](https://github.com/eliottcassidy2000/math/commit/e5a4bedd151df8791964c688327641680d8e4fc9). The reported 2.73:1 and 2.32:1 are conditional residual entropies, not a complete compression ratio. The archived output stops just before the actual lossless test. The following gives all-order accounting, the exact missing-base collision rate, a progressive class-information obstruction, and the first rare-symmetry correction to class entropy.

## 1. Fixed peeling: the entropy book balances exactly

Sample a labeled tournament uniformly. Fix a deterministic order of its labels before looking at any orientations; row R_k consists of the arcs from the next removed vertex to the k remaining vertices, k=n−1,...,1. These edge sets are disjoint, so all row bits are independent fair bits, and R_k is independent of every other row, of the smaller induced tournament, and of every function of that smaller tournament (including its isomorphism class). In particular the source observation H(R_k | child class)=k is correct in that sampling model. It does not say conditioning on the parent class provides no information.

For W_k=|R_k|, a Bin(k,1/2) variable, conditional row rank within the weight class has binom(k,W_k) equiprobable choices. Exactly
 H(R_k|W_k)=E log₂ binom(k,W_k)=k−H(W_k).
Since the row weights themselves are independent (and each is a deterministic function of its row), the complete recursive code has total ideal entropy
 sum_{k=1}^{n−1} [H(W_k)+H(R_k|W_k)] = binom(n,2)=M.
The row rank can be transmitted using binary enumerative coding once the weight is known; if it is not supplied independently, transmitting that weight costs exactly the apparent saving at optimum. No past residual predicts the next independent row when the peeling order is fixed. The base k=1 has one fair bit, not zero for labeled reconstruction.

At order five, the printed residual 3.66 bits corresponds to k=2,3,4 conditioned on their weights. The missing weights cost 9−3.66=5.34 bits, and the omitted base bit costs another one: total 10. At order six, 6.46+7.54+1=15. These are ideal entropy bills, not claims about rounding of an implemented prefix code. Even with the entire weight sequence supplied side-information free, the asymptotic benefit is only O(n log n) bits: H(Bin(k,1/2))=(1/2)log₂ k+O(1), by the central-binomial maximum mass lower entropy bound and the variance upper bound (add uniform jitter and compare with a Gaussian). Summing gives (1/2)log₂((n−1)!)+O(n), an o(M) saving. Smaller rows do have larger proportional conditional savings; they do not dominate the quadratic row total at large n.

Adaptive peeling does not exempt labeling from the accounting. If the permutation P(T) of deleted labels is chosen deterministically from the input and Y is the resulting reordered tournament, then T↦(Y,P(T)) is injective, so
 H(Y)+H(P(T)|Y)=M.
The decoder cannot in general recover P(T) from Y for free. A canonicalization may instead deliberately represent only the unlabelled class. This is a different reconstruction target, and a nonrigid tournament has no equivariant deterministic ordered selector as in [S320](https://github.com/eliottcassidy2000/each-problem/commit/e32f16f16195ace251a4872b2342c5b854856637).

## 2. Exact missing-base collision law for the archive's nominal encoding

Consider its fixed-label tuple of all rows except the final bit between vertices n−2 and n−1, together with proper suffix classes C_{n−1},...,C_3 (row weights add no information once rows are recorded). Given the rows, there are at most two possible tournaments, differing solely in that last arc.

They have identical proper suffix classes iff the final two vertices have identical contact orientations to every vertex k=1,...,n−3. For sufficiency, swapping the final two vertices maps one tournament to the other in every proper suffix, since all their contacts inside the suffix are equal. For necessity, take the *largest* k≥1 on which the two contacts differ. In the suffix starting at k, flipping the final arc changes directed triangle count by exactly one in absolute value: the triple consisting of k and those two vertices changes cyclicity, while every later vertex has equal contacts and contributes zero change, and all other triangles are untouched. Hence the suffix classes differ.

The event consists of n−3 independent fair equalities, so the ambiguous labeled fraction is 2^(−(n−3)). Every ambiguous fiber has two elements, all other fibers are singletons; number of distinct tuples is exactly
 2^M (1−2^(−(n−2))).
At n=5 the count is 896 out of 1024, with 128 paired fibers. If the full class C_n is also supplied, add k=0 to the equality condition: the count becomes 2^M(1−2^(−(n−1))), at n=5 960. These exact formulas are verified independently by enumeration at order five. Thus an encoder that drops the last bit cannot call its tuple lossless for labeled tournaments even if it appends the class of every suffix. An unconditional one-bit base orientation fixes all collisions.

## 3. The class-chain progressive refinement claim fails: Markov sufficiency

Continue with the uniform labeled sample and a predetermined deletion order. Build upward from the smallest suffix by adding each next vertex with independent fair contacts. The distribution of the next isomorphism class given the entire labeled parent depends only on its isomorphism class, since a relabeling bijects the uniformly sampled extensions. Consequently the isomorphism-class process is a Markov chain. In particular
 I(C_n ; C_{n−1},...,C_2) = I(C_n ; C_{n−1}),
where I denotes mutual information. Earlier smaller classes supply exactly zero *additional* information about the full class after its nearest proper suffix class is known. They can progressively encode the suffix itself, but not the discarded extension. This sharply distinguishes a nested class chain from a nested chain of named edge rows.

Exact order-five replay under uniform labeled sampling: H(C_5)=3.395179985 bits; I(C_5;C_4)=I(C_5;C_4,C_3)=0.687346754 bits, about 20.24% of H(C_5), not the source's quoted 60% plus another 25%. These values come from the 1024 labeled tournaments and their exact isomorphism classes under canonical permutation minima. They are not claims for a sample uniform on classes or score-adaptive deletion.

## 4. First rare-symmetry correction to the true class entropy

Let C be the ordinary isomorphism class of a uniform labeled tournament T, G=Aut(T). Conditional on C all n!/|G| labeled representatives are uniform. Thus
 H(C)=M−log₂(n!)+E(log₂|G|).
It is not exactly log₂ A000568(n) (which is the entropy of a class-uniform sample), nor exactly M−log₂(n!) at finite n. We can identify the leading positive correction:
 E(log₂|G|) = (log₂ 3) binom(n,3) 2^(−2n+4) + O(n^9 2^(−4n)).
The derivation is a useful analogue of the [Royle rare transposition correction](https://github.com/eliottcassidy2000/each-problem/commit/24a8f452b2ca2926c860bb7628a398c00749f565), but tournament automorphisms have only odd vertex-cycle lengths.

For a single 3-cycle, the deficit in unordered pair orbit count is 2n−4; there are binom(n,3) possible cyclic subgroups with that support. The probability that a specified subgroup fixes T is 2^(−2n+4). Thus the expected number X of such subgroups is binom(n,3) times this probability.

Let E be the event that G contains some permutation of support≥5. Tournament automorphisms have odd order: any even vertex-cycle would swap an antipodal pair along a power and contradict antisymmetry. If E fails, every nonidentity element is one 3-cycle. Two distinct single-3-cycle subgroups cannot coexist without producing a higher-support element: disjoint supports give a product with support six, overlap of one gives a five-cycle, overlap of two generates an involution (choose the orientations of the 3-cycles so their product is a double transposition). Therefore outside E the group is either trivial or exactly one C3, and log₂|G|=log₂3 · X.

Bound P(E) by summing fixed-tournament probabilities over support≥5. Support five has only a 5-cycle and deficit 4n−12; support six only two 3-cycles with deficit 4n−14. Their contributions are O(n^6 2^-4n). For support s, all moved unordered-pair orbits have odd length at least 3, and fixed pairs consist only of two fixed vertices. The deficit is at least s(2n−s−1)/3. For 7≤s≤n/4 the exponent is ≥s(7n/12−1/3); multiply by n^s and sum a geometric series to obtain o(n^6 2^-4n), since the leading exponent 49n/12>4n. For larger s the quadratic deficit dominates even n!. Hence P(E)=O(n^6 2^-4n).

On E, |log₂|G|−log₂3·X|≤log₂ n!+log₂3·binom(n,3)=O(n³), proving the claimed correction. This is a quantitative information-theoretic statement: the true orbit entropy differs from the naive n!-quotient in an exponentially small amount, carried first by literal 3-cycle symmetry.

Connections: the [shifted square repetition code](https://github.com/eliottcassidy2000/each-problem/commit/f179ff18d618a4498f0c27331398f7d7e853068b) repeats information but cannot conjure new entropy; [all-arc sensitivity audit](https://github.com/eliottcassidy2000/each-problem/commit/0c34f4aa4b11dc08e4c7ed89cbfbc03d420c807e) measures the named reconstruction target; [exact one-vertex transfer](https://github.com/eliottcassidy2000/each-problem/commit/1618b196a26283abd18f336d9f16081e81d72a20) shows why a scalar score or class-only chain cannot reconstruct Hamilton counts.

Independent review: PASS, including all-order collision proof, automorphism-tail estimate and independent enumeration of 1024 order-five boards for both mutual information values.