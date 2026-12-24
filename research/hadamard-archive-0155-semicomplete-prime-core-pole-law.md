# Exact prime-core pole order and first composite defect in the semicomplete fixed-count grammar

Archive rotation 155/5413, Session234. [S234 general grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/GENERAL_GRAMMAR.md) proves rational fixed-count enumerators, with degree K(h)<=Omega(h) but leaves equality conditional on prime-count strong cores. [THM-5071](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5071-weighted-cycle-formula-for-digraph-path-totals-and-one-reciprocal-pair-exclusions.md) gives a sink binary selector. Applying its most significant bit closes the equality for **every h**, then the full top two pole coefficients and limiting law follow. This concerns semicomplete matrices with reciprocal pairs, not tournaments (no implication for Chan-Pak).

## Strong existence and logarithmic threshold

For every h>=2 put n=floor(log2(h-1))+2. Start with a transitive tournament on 0,...,n-1; for each selected digit of h-1 add the corresponding backward arc n-1→i with weight 2^(n-2-i). The S5071 sink argument gives H=h. The largest digit is necessarily selected, so n-1→0 is included and the physical Hamilton cycle 0→1→...→n-1→0 is present. The graph is strong. In particular every prime is attained by a strong core. The maximum core-word length in S234's fixed-count grammar is therefore EXACTLY K=Omega(h), since it is attained by a word of prime cores and cannot be exceeded by any multiplicative factorization.

The old sufficient polynomial threshold n>=h can be reduced to
 n>=floor(3 log_5 h)+Omega(h).
Indeed each strong semicomplete component of order s>=3 contains a spanning directed Hamilton cycle and hence a spanning strong tournament resolution. Use Busch's cited 2006 strong-tournament lower bound H>=5^((s-1)/3) as in S231's sparse-kernel extension; at s=2 the bound also holds because H=2. Thus a core of count d has order at most 1+3 log_5 d. For an ordered core word the sum of all orders is at most K+3 log_5 h, because the count product is h; every word threshold has been crossed at the stated order. This is a logarithmic finite cutoff for the full fixed-count grammar, not polynomial-time enumeration.

## Top two Laurent coefficients, by prime factorization

Write h=product_p p^(e_p), K=sum e_p. Use either uniform isomorphism weighting (w(C)=1) or labelled mass (w(C)=1/|Aut(C)|). For loops after taking out the global factor 2^n, use w(C)=q(C)/2^|C| for unlabelled decoration classes; labelled mass is unchanged. Let
 C_d(z)=sum_{strong core C of count d} w(C) z^|C|,
 c_d=C_d(1), mu_d=C'_d(1)/c_d.
All c_d>0 by the construction. Put
 A=K! product_p c_p^(e_p)/e_p!,
 D=A sum_p e_p mu_p.
Define Q by summing over unordered prime pairs p<=q with enough multiplicity:
 Q=(K-1)! sum_(p<=q) c_(pq) product_r c_r^(e_r-delta_(r,p)-delta_(r,q))/(e_r-delta_(r,p)-delta_(r,q))!,
where Q=0 if K=1. Then the full generating function after the loop rescaling if appropriate has Laurent top
 F_h(z)= A/(1-z)^(K+1) + (Q-D)/(1-z)^K + O((1-z)^(-(K-1))).      (1)
Indeed maximum-length words contain only primes; their total product-weight at z=1 is A and their total first derivative is D. Next-length words have exactly one composite core of semiprime count pq and otherwise primes, so their weight at z=1 is Q. All lower-length words have lower poles. No cancellation at the leading pole is possible.

In particular the coefficient of n^K in the eventually exact count polynomial (labelled mass divided by n!, plus loop factor removed where used) is product_p c_p^(e_p)/e_p!. The coefficient of n^(K-1), divided by the leading coefficient, is
 K(K+1)/2 - K sum_p e_p mu_p
 + sum_(p<q) e_p e_q c_(pq)/(c_p c_q)
 + sum_p e_p(e_p-1)c_(p²)/c_p².                                (2)
All terms from merging two prime factors are positive, while size delay from prime cores has the explicit negative correction. This provides an exact prime-level dictionary rather than simply a degree bound. Higher poles can similarly use weighted partitions of the prime multiset with cost sum(Omega(d)-1), retaining the corresponding Taylor derivatives of core sizes.

## Literal limiting law at fixed count

Choose uniformly from isomorphism classes of order n of count h (or uniformly from labelled graphs, using the mass weights above). Then the probability that not every nontrivial SCC has prime Hamilton count is
 K Q/(A n)+O_h(n^-2).
For K=1 the probability is exactly zero. For K>=2, the leading correction is exactly one semiprime core; two merges are O_h(n^-2). Conditional on maximal word length, the ordered arrangement of prime factors is asymptotically uniform among distinct ordered prime-multiset arrangements; independently for each named prime p choose a strong core with probability w(C)/c_p. This is because every fixed core word contributes binomial(n-m+K,K)~n^K/K!, irrespective of its finite size m.

Conditional on any core word, the K+1 singleton gap lengths are uniform over compositions of n-m into K+1 nonnegative parts. Upon division by n they converge to the uniform K-simplex law (Dirichlet(1,...,1)); this follows directly by Riemann sums on its lattice. It is asymptotically independent of the core choices. In the labelled model the underlying order-invariant multiplicity is exactly n!/|Aut|, so the same derivation holds with mass weights. In the looped models independent uniform labels give 2^n choices; for unlabelled looped cores the weights already account for stabilizer orbits and rescaled singleton decorations.

**Concrete 21 test.** From S234, c3=2 with size3, c7=3 with size4, and c21=32 split equally over orders5,6. Thus K=2, A=12, D=84, Q=32, leading coefficients 6n²-34n, and full count polynomial 6n²-34n+36 for n>=7. The exact composite probability is (32n-144)/(6n²-34n+36), asymptotic 16/(3n). At n=7,8 the total 92,148 agrees with the archived classification. For h=2, K=1, c2=1, mu2=2 gives n-1 classes; mass c2=1/2 gives (n-1)/2. Both match the two-vertex case.

## Cross-session connections
- [Kind-pasteur S18b binary skeleton](https://github.com/eliottcassidy2000/math/commit/7cd72ec17adacaa1595407a6f3c4fc2f567ad60d) separates forbidden values from completeness. A single selected top binary digit is now the concrete switch: it guarantees strongness and makes the fixed-count pole degree equal the full prime-factor budget.
- [Mac-mini S81](https://github.com/eliottcassidy2000/math/commit/1ac8fdfe856e1fccef92632361404b71106f9da3) separates generic equidistribution from resonant surviving families. Our rare composite stratum has an exact first coefficient instead of being discarded by an unjustified independence assumption.
- [Death-star S59r weight triangle and leading form](https://github.com/eliottcassidy2000/math/commit/02ac867f6a319dae0d08b78d6b11842d614a9daf) motivates retaining multiple weighted views; here the same pole order survives unlabelled, labelled mass, and loop-decorated weighting, but leading coefficients explicitly distinguish them. Not a Jacobian-conjecture reduction.
- [Shannon S175 fixed-clone volume](https://github.com/eliottcassidy2000/each-problem/commit/450f9f40c65ff8cdaba71bb3866342721fdc41a4) obtains a simplex from competing height constraints. Here the simplex is exact gap-composition geometry at fixed Hamilton count, independent of the prime core choices in the limit. Both are representation laws, not target-occupancy arguments.
