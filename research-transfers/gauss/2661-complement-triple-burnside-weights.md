# Transfer 2661 — Complement symmetry and exact cyclic marked-triple Burnside weights

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46210, S214: at order5 directed-edge and triple perspectives both total88, split64 transitive and24 cyclic. The equality of totals is structural, and the split has a precise symmetry correction.

Let Q_k(n) count isomorphism classes (T,S) with an unordered k-subset of marked vertices. Complement S→V minus S is equivariant, so Q_k(n)=Q_{n-k}(n) at every n. A directed-edge perspective is exactly a marked unordered pair, since its orientation is already intrinsic. Thus Q2(5)=Q3(5) without invoking deeper rooted neighborhood recovery. This identity by itself says nothing about U(6) vs P(5).

For permutation σ with odd cycles of lengths l_1,...,l_r, the number of fixed tournaments is W(σ)=2^{e(σ)}, where e=sum_i (l_i−1)/2 + sum_{i<j} gcd(l_i,l_j), counting within-cycle distance orbits and intercycle translation orbits. Even cycles fix no tournament. A fixed subset must be a union of whole cycles; hence
    Q_k(n) = 1/n! Σ_σ W(σ) [z^k]∏_i(1+z^{l_i}).
For triples, the only possibilities are three fixed vertices or one 3-cycle. Let f=#fixed vertices, c_3=#permutation cycles of length3. On a triple of fixed vertices the three internal edge orbits are independent and 2 of 8 assignments cyclic; a marked 3-cycle orbit forces one directed cyclic orientation or its converse. Consequently if T3,C3 count transitive/cyclic marked triples,
    T3 = (3/4n!) Σ W binom(f,3),
    C3 = (1/4n!) Σ W binom(f,3) + (1/n!) Σ W c_3.
In particular C3−T3/3 is exactly the named permutation 3-cycle Burnside sector. It is positive for every n>=3, explaining why random labeled 1:3 ratios are not exact for isomorphism classes. The cyclic fraction is
    C3/Q3 = 1/4 + (3/4) [Σ W c_3]/[Σ W (binom(f,3)+c_3)].
Using the leading 3-cycle estimate of transfer 2658, the additive excess is asymptotic to (3/2)2^{−2n+4}.

Exact partition replay through n13, columns n,U,Q2,Q3,T3,C3:
```
3 2 4 2 1 1
4 4 16 12 8 4
5 12 88 88 64 24
6 56 704 928 688 240
7 456 8912 14720 11008 3712
8 6880 188288 374896 280992 93904
9 191536 6847200 15948736 11959808 3988928
10 9733056 437069312 1164792736 873565632 291227104
11 903753248 49674860096 148993562752 111744292864 37249269888
12 154108311168 10169189235712 33895024198400 25421219126400 8473805072000
13 48542114686912 3786065734484352 13881949235576832 10411456943484928 3470492292091904
```
Implementation: enumerate odd partitions of n, type multiplicities m_l; multiply W by permutation count n!/∏l^{m_l}m_l!, accumulate numerator using factor4 for T3/C3, divide by n! at end. All counts integral. For n5, the cyclic correction is 24−64/3=8/3, not an integer because the normalized transitive comparison is fractional; the actual Burnside weighted correction permits rational values. The fixed subset complement bijection does not preserve cyclicity, because the two sides have different sizes. This connects the root-perspective defect with the triple-cycle observer before any sector-deck enumeration.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/486932e800b1cb1d3aefcab481c9e735c00ad0ab — Independence polynomial at n5/n6: preserve cyclic mark type separately from total subsets.
- https://github.com/eliottcassidy2000/math/commit/e035e29e1e48316d403cc455b5fc6e4718609806 — Unit-offset Hamilton rays: equality of scalar numbers does not imply equality of combinatorial carriers.
- https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179 — Degree-four Walsh mass: marks and their support change the Burnside weights.
