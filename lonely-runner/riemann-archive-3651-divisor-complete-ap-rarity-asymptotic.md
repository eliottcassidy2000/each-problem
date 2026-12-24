# S237: exact asymptotic AP rarity in the divisor-complete class

Rotation 87/5047, index 3651. [Opus July 11 S237](https://github.com/eliottcassidy2000/math/commit/2156ed8f881c58311d750c6d4e3cf0c83bcc9f00) found mostly short APs in small sampled divisor-complete sets and claimed this was structural, while proposing a bounded denominator window for all such sets. The latter is false ([pass86](https://github.com/eliottcassidy2000/each-problem/commit/bc0798e21d04c7cb5b600341876d66797dd08109) even for APs, and [pass81](https://github.com/eliottcassidy2000/each-problem/commit/6e67c90ffa84d2d3ae49206af24f42c6e86db00d) for no-3-AP families inside the historical height cap). We replace the sample AP histogram by exact all-height asymptotic constants, with correct named CRT overlap and primitive conditioning. No inference from generic density to all-seed LRC.

## Statement

Choose a uniform primitive 13-element subset V of [1,X], conditioned on divisor-completeness for every 2..14. Let A(V) denote its longest arithmetic progression length, with positive step. For each fixed k=3..13,
```
Pr(A(V)>=k | primitive, divisor-complete) ~ C_k X^{-(k-2)}.
```
In particular the limiting conditional probability of no three-term AP is 1, not merely 99% with longest AP<=7. This is asymptotic rarity, NOT structural exclusion of APs. Exact constants below.

Also, the limiting density of divisor-complete among primitive distinct labelled 13-speed vectors (equivalently unordered sets) is **0.11201370837130754**, exact rational
311133778515634929687698940319754020957453629931062257967233646875 /
2777640192790298369166387076718166340143063850255036213226071130112.
The small sample's 8.5% is not the limiting density.

## A 15-bit shared owner census

Let L=lcm(1..14)=360360, with highest prime-power blocks P=(8,9,5,7,11,13), primes p=(2,3,5,7,11,13). Define a row's mask of 15 named coverage requirements: first nine bits for divisibility by (8,9,5,7,11,13,10,12,14); last six bits for NONdivisibility by respective primes p. Cover all 15 bits by OR of row masks iff divisor-complete and primitive at the primes dividing L. These exact maximal obligations are sufficient, not independent: the mixed 10,12,14 require the same physical row to own both factors.

Let S[m] be the number of single residues x mod L whose coverage mask is a subset of m (subset-zeta transform of named mask counts). Define T_k[m] similarly for (a,d) mod L, mask taken as the union across the k actual rows a+jd, 0<=j<k. Then exact local counts:
```
N_0 = sum_m (-1)^(15-popcount(m)) S[m]^13
N_k = sum_m (-1)^(15-popcount(m)) T_k[m] S[m]^(13-k).
```
First counts 13 independent named rows; second counts the two AP parameters and 13-k outside rows. This is ordinary OR inclusion-exclusion, no approximate independence. For T_k avoid L² enumeration. Condition on one dyadic (a,d) mod8 chart (64 options), record actual parity and divisible-by4 index masks. Each odd prime-power chart gives its own pure-divisor bit and primitive bit; its mixed-divisor contribution is the intersection of its divisible-by-p indices with the given dyadic index mask (4 for 12, 2 for 10,14). Multiply counts by OR convolution over odd blocks, then sum over dyadic charts. This is exact since CRT identifies independent charts with unique (a,d) mod L. On reduced three-block modulus360 the same DP agreed with direct all 129600 (a,d) charts, for k=3,4,7 (388800 checks, complete mask histograms).

N_0=193550100939006177060123756794112581357212754107515209436256707048000000.
The denominator local primitive count is prod_{i=1}^6 (P_i^13-(P_i/p_i)^13). The ratio gives the displayed 0.11201370837.

## Translation from modular counts to arithmetic-progression geometry

For fixed labels in ascending AP order, free integer coordinates are (a,d) plus 13-k outside speeds: D=15-k dimensions. The positive region 1<=a,1<=d,a+(k-1)d<=X has leading lattice volume X²/[2(k-1)]; outside coordinates contribute X^(13-k). Each fixed residue box mod L has leading density L^-D. At primes outside L requiring global gcd1 removes a factor p^-D because divisibility of all AP entries is equivalent to divisibility of a and d by p, and all outside entries must divide as well. Möbius inclusion-exclusion gives product over p not dividing L of (1-p^-D); convergence and tail control follow from D>=2 by counting positive free coordinates divisible by a given common divisor. Similarly independent denominator tuples have exponent13. Distinctness exclusions are lower dimensional.

Each genuine k-term AP in a labelled distinct tuple determines one of (13)_k ordered label selections in ascending order. Two different such APs impose at least one extra independent equality compared with a single AP: a different label set contains a new variable constrained by its AP relation, and if sets equal their increasing order is unique. Thus the overlaps of these finitely many events are O(X^(D-1)); they do not change the leading term. More explicitly the relation space for an AP contains coefficient vectors supported on every member of any triple of its k labels; a second AP with a label outside the first imposes a relation with that outside coefficient nonzero. This proves the asymptotic union count. No uniformity under arbitrary height-conditioned extra constraints is claimed.

Consequently exact constants
```
C_k = (13)_k/[2(k-1)] *
      (N_k/L^(15-k))/(N_0/L^13) *
      product_{p not dividing L}(1-p^-(15-k))/(1-p^-13).
```
For numerical evaluation the last product is zeta(13)/zeta(15-k) times product over p|L of (1-p^-13)/(1-p^-(15-k)). All finite counts integers, zeta arguments positive integers >1.

k | nonzero AP-mask states | N_k | C_k (approx)
---|---:|---:|---:
3 |3330|550475770589920341614375100088671245260655808251919700248798167040|439.6819897021646
4 |3114|1591294062650611816885123189449410986030166811998005606156800|3053.488086161783
5 |3114|4764225399444369939878719376150503259329051955920896000|22237.11482784343
6 |3033|14221256513600643267210820075706629518563986321920|153087.8278007857
7 |2889|44260624874208249596096644821628239426355200|1001552.233846022
8 |2241|136247961986223189860021866909013076480|5713827.369923616
9 |1935|431142576399718470186689420328960|28505759.6120452
10 |1755|1321819631808069158499571200|111976626.3843363
11 |1755|3968145269850269122560|327063198.946133
12 |1647|10668527667486720|575800871.0433981
13 |1647|23128934400|405827598.7863909

Independent check at k=13: the AP divisor-completeness theorem in pass86 requires d a unit mod L and a !=d mod14, giving phi(L)*L*13/14=23128934400 exactly, including local primitivity. This independently verifies the full six-block OR census at its terminal tier. For k=3, e.g. at very large X the conditional probability of any three-term AP is asymptotic to 439.682/X, whereas k8 or longer costs X^-6. The constants are not finite-X probabilities and need not give small-X accuracy.

## Reproducible exact transfer

For each dyadic chart compute index set E of even AP entries and F of multiples4. Initialize one mask of the pure8 coverage and nondivisibility2. For each p odd, make Counter over its P² AP charts; set its pure-divisor and nondivisibility bit, and at p=3,5,7 respectively set mixed12,10,14 when the p-divisible index set intersects F,E,E respectively. Multiply counters: C'[u OR v]+=C[u]*D[v]. Sum over dyadic charts. Single-row masks are literal for x=0,...,L-1. Subset zeta transform on 2^15 entries: for bit i and masks m containing i, add f[m without i] to f[m]; then use equations N0,Nk above. This specifies a finite exact integer computation using no external search or approximated random filters.

## Roots

- [Weighted multicolor support growth](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/weighted-multicolor-support-growth.md): actual interaction support, not independent color marginals, governs a valid count. Our 15-bit OR masks are an exact finite counterpart; the mixed owners require the same AP index in both prime sheets.
- [Critical affine cover endpoint matching](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s151-critical-cover-to-boundary-matching.md): visible marginal capacity does not certify a matching physical position. In this count we retain the dyadic AP index sets rather than their separate sizes, so the mixed overlap is literally realized.
- [27 signed clock decomposition](https://github.com/eliottcassidy2000/numerology/blob/main/27/erdos-s141-ternary-shell-rotation-defect.md): its 9+3+1+1 orbit lengths retain actual phases; our 9-power local chart is only one valuation layer in a mixed 12 sheet. The numerical recurrence is not a proof of the AP density.
- [Peer S78 height-conditioned join](https://github.com/eliottcassidy2000/each-problem/commit/a3ae16bdc7b7121955d899f5e8162ee2edeaed13) keeps a common parity mark across primes before conditioning on real height. Here the shared dyadic index mask analogously controls exact modular compatibility while the actual AP parameter volume gives a different dimension exponent. This does not substitute one conditional distribution for another.

Asymptotic spread is a dimension effect, not proof that a sparse counterexample is impossible. The remaining divisor-complete LRC question is still open.
