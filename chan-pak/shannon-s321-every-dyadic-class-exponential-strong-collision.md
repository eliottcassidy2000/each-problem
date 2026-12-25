# S321: exponential strong equal-count families in every odd dyadic class

**Theorem.** Given K>=1, any odd residue c mod2^K, and d>=2, there is one absolute odd Hamilton-path count H≡c mod2^K attained by at least 2·binom(d,floor(d/2)) pairwise nonconverse, nonisomorphic strong tournaments on O(K+d) vertices, with H<=exp(O(K+d)). The two halves each have the same **entire** ordered-cover polynomial, while their two polynomials differ. This gives exponential ambiguity of strong realizers in each residue class, not surjectivity onto the integers.

## 1. Source inputs and selective strong interface

The [S321 selective ray](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/SELECTIVE_RAYS.md) uses the quotient R=(108,97,2,6,79,92,12), with U substituted at 0 and V substituted at 6. The two nine-/ten-site prime-return source alternatives have H(U)=1915 and L(U)=9189287, and are inequivalent by their cover profiles. Its exact bivariate run table gives, for any nonempty tournament V,
```
H(R[U,V]) = 4595601 Q_V(2) − 1915 H(V)
```
on either source. Every output is strong because R is strong. The two-slot coefficient differences, indexed by the number of V-runs j=0,1,2,3, are (−2053440,−6143040,−6134400,−2044800), with all later entries zero. For nonempty V the j=0 term is absent, but F_1(V)>0. Thus the two alternatives have genuinely distinct Q(2) for every V.

The [S316 neutral mirror bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/NEUTRAL_BANK.md) supplies binom(d,k) pairwise nonisomorphic strong rigid tournaments N_i on 10d+1 sites, for fixed k=floor(d/2). Their entire Q polynomial is identical, as is their odd Hamilton count h0. They are obtained by choosing k mirror switches in d named pairs of regular cyclic five-modules around a common apex, with common incoming/outgoing response and a uniform additive mixed response. The archive proves the apex and ordered module positions are intrinsic, so this is a class count, not a count of labelled choices.

From the [linear-size dyadic selector](https://github.com/eliottcassidy2000/each-problem/commit/4760e3d8e0608eb9f00b6a422958e5375f9bcd69) choose T on O(K) sites with
```
H(T) ≡ −c · (1915 h0)^(-1) mod2^K.
```
The right-hand side is odd. It is enough to use the ordinary (not strong or self-converse) selector here.

Set V_i=N_i→T→TT_K as an ordinal sum. Then Q_V is the same for every i by ordinal multiplicativity; Q_V(2) is a multiple of 2^K and H(V_i)=h0 H(T). Consequently the common outer strong count is congruent to c and is identical across all i and both choices of U. Literal run expansion for any number of ordered slots depends only on the module Q polynomials: fill each module's prescribed nonempty slots using its F_j, recovered by the binomial expansion of Q. Hence each half has exactly the same complete Q polynomial, while the two halves differ in Q(2) by the strict coefficient argument.

The order bound is O(K+d). The absolute count is exp(O(K+d)): in the neutral bank, one apex splits one of the two marked paths into at most two runs; each fixed five-module has at most three ordered covering runs in a two-slot layout. Ignoring compatibility gives Q_N(2)<=2 Q_R5(3)^(2d). The S315 selector has Q_T(2)<=exp(O(K)), TT contributes 2^K, and the outer coefficient A is fixed. All constants independent of c,K,d.

## 2. Intrinsic class count, including converse

The only nontrivial proper module of R is {2,3}, a transitive pair; collapsing it gives the six-vertex quotient R' with outgoing masks (52,49,2,39,44,4). Exhaustively checking all nontrivial proper subsets of these six/seven vertices gives no nontrivial proper module of R' and exactly the stated pair of R. R' is strong.

For a substitution of nonempty fibers into a prime strong quotient, the maximal proper modules are exactly the fibers: a proper module meeting more than one fiber induces a module on the set of fiber indices it meets, so must meet all of them. If any fiber is then not fully contained, an outside vertex in that fiber sees both directions among the other met fibers (strong quotient), a contradiction. This also proves converse isomorphisms preserve the fiber decomposition.

In our R' inflation, V_i is the unique largest fiber (10d+1+|T|+K>10); U the unique next nonsingleton-sized source above the fixed transitive pair. Any isomorphism must preserve both. The ordinal SCC decomposition of V_i begins with the strong N_i and ends with a singleton because K>=1. Thus V_i cannot be isomorphic to the converse of any V_j, which begins with a singleton; V_i≅V_j requires N_i≅N_j. The two U choices cannot be identified either. Therefore the 2·binom(d,k) count is genuine even up to converse.

## 3. Two exact prime anchors

The second literal ray with V=TT_m has H=4595601·2^m−1915. At m=11 and 13 the exact counts are respectively 9,411,788,933 and 37,647,161,477, both prime (trial division by every odd integer through 97,013 and 194,027 respectively). Each has two nonisomorphic strong realizers from the same two named source alternatives; their signed Q(2) gaps are −362,230,194,240 and −3,260,071,679,040 by the above layout coefficient row and F_j(TT_m)=j! S(m,j). This is a finite prime collision, not a claim of prime infinitude on the ray.

## 4. Archive bridges and limits

* [Walsh/H1 constraint rank](https://github.com/eliottcassidy2000/math/commit/46d2d79a28fac879932927cd780f97c83ed832c2): an exact small response can be shared by exponentially many carriers; rank does not classify the full object.
* [Tight-locus rigidity](https://github.com/eliottcassidy2000/math/commit/27b4570a7485baf83b1a45d694f7840052dfd4e3): distinguish rigidity of the underlying marked interface from rigidity of all realizers. Here prime module decomposition gives the actual intrinsic identification.
* [GMC second rung](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2657-from-death-star-2026-07-20-death-star-s73-gmc2-span-6.md): equality on a primitive relation need not survive the higher read. Our matched H and L are enough for the selective outer count, while Q(2) separates the two halves. This is not a Gaussian moments proof.
* The [peer's optimal leading wedge-bank constant](https://github.com/eliottcassidy2000/math/commit/27e1ec24b04a87de35a604cbfe0242d7a93715c5) shows what can reconstruct the whole carrier even when aggregate readouts coincide. [Protected off-apex gain](https://github.com/eliottcassidy2000/each-problem/commit/b92384b109d6c146614a015e8876eb14c72b19cf) likewise preserves a physical marked channel. The present selective interface spends only residue precision and creates many realizers at the same count; the unresolved question is whether the absolute count can be selected rather than the residue.

Pinned S321 7aa86d85a019c1b5744e217af7c38e608234b470. Chan–Pak and Collatz remain open.
