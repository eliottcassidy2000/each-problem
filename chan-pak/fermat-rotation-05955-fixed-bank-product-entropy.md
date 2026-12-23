# A fixed finite near-join bank remains subpolynomial after arbitrary ordinal products

Rotation 20 / base 1253. Source [microcosm and selector](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/microcosm_squaresum32_metagraph_selector_20261116), especially SELECTOR and MICRO­COSM. Its finite reach is 19,190,825 from the rooted near-join corpus through order 10 plus the small census; the source distinguishes that result from the unbounded conjecture. The following explains why closure cannot by itself turn a fixed finite corpus into universal coverage, even without a bound on the number of factors.

**Theorem.** Take A fixed nonunit certified counts and M fixed near-join types of the form g_(i,k)=h_i+2^k B_i, k>=1, with h_i>=0, B_i>=1. Allow every finite ordinal product of these actual tournament counts, including repeated factors; also allow the unit 1. Then the number S(X) of distinct outputs <=X satisfies, for fixed A,M>=1,
```
S(X) <= exp(pi sqrt(2 M log(X)/(3 log 2)) + O_(A,M)(log log(X))).
```
In particular S(X)=X^o(1), not merely a zero-density subset. No assumption of multiplicative independence or of disjoint near-join rays is used. If M=0 the bound is O((1+log X)^A).

Proof. Ignore collisions and distinguish all generator labels. Every product <=X gives one or more nonnegative exponent vectors. For any real s>0, count those vectors by the multiplicative generating series with positive coefficients:
```
S(X) <= X^s (1-2^(-s))^(-A)
             prod_(k>=1) (1-2^(-s k))^(-M).
```
This holds since each nonunit fixed count >=2 and each near-join generator >=2^k. The infinite product converges for s>0. Write u=s log 2. Expanding -log(1-e^(-uk)) into its positive power series and interchanging gives
```
log prod_(k>=1) (1-e^(-uk))^(-1)
 = sum_(r>=1) 1/[r(e^(ur)-1)]
 <= (1/u) sum_(r>=1) 1/r² = pi²/(6u).
```
Thus log S(X)<=s log X + M pi²/(6 s log 2) + A log(1/(1-2^(-s))). Choose s=pi sqrt(M/(6 log 2 log X)). For fixed A,M this gives exactly the displayed bound. If there are no near-join families, every exponent is bounded by log_2 X, giving the polynomial-in-log bound.

The bound also applies if one includes any finite bank of predetermined seam endpoints in the fixed generators. It does not apply to infinitely many new roots, new adaptive moves, or an oracle that already knows arbitrary external counts; treating an arbitrary unknown factor as certified is not a completion of the selector.

## Prime and 7p lanes: a stricter resource

For a single shell [X,2X] with all seed baselines h_i<=X/2, a near-join type places at most two values there: 2^k B_i belongs to [X-h_i,2X-h_i], whose positive endpoint ratio is <=3<4. A prime output in this shell cannot be an ordinal product of two nonunits, so if all fixed generators lie below X, there are at most 2M prime outputs. Also an output 7p for p prime and p>3 cannot split into two certified nonunits: the only possible factorization is 7·p and 7 is not attainable. Thus the same 2M bound applies to the 7p shell. For a positive proportion of all primes in these shells the bank must contain Omega(X/log X) types, by the prime number theorem (alternatively the direct bound 2M against the actual number of shell primes does not require the asymptotic). Even without the small-baseline assumption each type has at most floor(log_2(2X)) possible k, so the elementary counting obstruction remains. This is conditional only on the explicitly restricted bank, not a failure of the unrestricted Chan–Pak conjecture.

## Structural dictionary

* The triangular 3|1|6|1|21 microcosm in the source sums to 1024 across the first 32 odds; its missing 7/21 points are not a modular-periodic shadow of the high-scale near-join gaps. The multiplicative bound explains why rare exact generators, not the two microcosm holes, limit a frozen bank at infinity.
* The first cycle at square-sum order 32 is a separate finite threshold. The previous all-odd-scale high-color construction used a changing bridge color with scale, unlike a fixed bank; generation by a genuinely adaptive structural rule evades the partition estimate.
* The archived metagraph image selector chose 31 order-8 classes to cover 1,200 first-born order-9 counts, while maximal-count classes were poor selectors. The present entropy estimate prices the distinction between a finite layer selector and a growing global bank. The relevant statistic is the number of distinct continuation types, not the maximum path total.
* Littlewood's [S150 adaptive rooted-block history bound](https://github.com/eliottcassidy2000/each-problem/commit/8f57a704bf3c0663416999aab053c9e35337ac9b) allows changing roots, whereas this proof keeps each near-join type fixed and allows unrestricted ordinal products. The former prices adaptive computation; the latter prices the product closure via integer partitions. Neither is sufficient coverage.

Status: unconditional sparse-output theorem for a fixed finite construction bank; general near-join and seam-rung conjectures, Chan–Pak and the all-order square-sum problem remain open.
