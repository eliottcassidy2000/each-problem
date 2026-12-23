# S184: complement-orbit local atoms and a two-transition random hole theorem

Source [S184 infinite-hole atoms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/nearby/NOTE.md). Extend its rank bounds and prime-hole crossover to arbitrary rank K>=2.

## Deterministic local theorem

Delete all numbers of multiplicative degree Omega<K (excluding 1), and an arbitrary subset of numbers of degree K. No higher degree is deleted. Let W,T be the weak/strict artificial atom sets as in S184; primes (and ambient strict-empty prime squares for T) are not artificial atoms.

- All retained n of rank K through 2K-1 are weak atoms, and strict atoms except prime squares.
- Rank 2K: write n=prod p_i^e_i, D=[z^K]prod(1+z+...+z^e_i), and f=1 if every e_i is even, else0. There are (D-f)/2 complementary pairs among degree-K divisors and f fixed points. Weak atomicity is exactly at least one hole in each pair and deletion of the fixed point. Strict atomicity has the same distinct-pair condition but no constraint at a fixed point.
- Rank 2K+1: atomicity of either type iff all degree-K divisors are holes. Smaller factor ranks are already holes and the other factor is retained.
- Higher: no weak atoms; the only further strict atoms are p^(2K+2) if p^K is a hole (by the S184 sharp equality theorem).

Proof of rank 2K: only degree K+K factor pairs can survive. Complement d->n/d is an involution with one fixed point iff n is square. Strict excludes the fixed pair only. For K>=2 the ambient strict fiber contains a 1+2K-1 rank split, so genuine strict nonemptiness is automatic. This also proves the exact local assignment counts 3^((D-f)/2) weak and 2^f times that strict: three choices at each pair, versus four before excluding both retained. Distinct divisor choices are local; globally different targets can share holes.

For squarefree rank4, D=6 pairs into three complementary matchings; exactly 27 of 64 hole masks give weak atoms. Thus the six-edge K4 tiling alphabet really is the local divisor membership alphabet, and the three pair constraints are a geometric opposite-edge law. For squarefree rank6, 20 choices divide into10 opposite pairs (59,049 of 1,048,576 masks). For squarefree rank5, all ten edges of K5 must be deleted. Repeated factors replace K4/K5 edges by divisor orbits: n=p²q² has D=3,f=1, weak3 and strict6. Exact controls exhaust the 64 and 1,048,576 masks and a further 17,932 masks across every repeated exponent partition of ranks4,6.

## Random coupled holes and two phase transitions

Independently give each degree-K number a uniform [0,1] mark. For s>1 write L=log(1/(s-1)) and set p(L)=c L^-alpha (truncate at 1; assume 0<c<=1 when alpha=0). A degree-K number is a hole if its mark is <=p(L). All lower ranks remain deleted. This is a coupled family of portfolios, with varying p when alpha>0, not a claim about a deterministic application-specific set.

Let D_W(s),D_T(s) be the Dirichlet sums of the resulting artificial atoms; B=binom(2K,K)/2, C=binom(2K+1,K), E0=2K-1, E1=2K-alpha B, E2=2K+1-alpha C. Then almost surely BOTH D_W and D_T are asymptotic to the sum of all leading terms among

    T0=L^(2K-1)/(2K-1)!
    T1=(2c)^B L^(2K-alpha B)/(2K)!   (alpha>0)
    T2=c^C L^(2K+1-alpha C)/(2K+1)!.

At alpha=0 use (2c-c²)^B in T1, but T2 wins regardless. Thus the two exact crossovers are alpha1=1/(C-B) and alpha2=1/B, with T2 winning before alpha1, T1 between them, T0 after alpha2, and the adjacent constants adding at equality. C>2B since C/binom(2K,K)=(2K+1)/(K+1)>1. In particular K=2 gives B=3,C=10, alpha1=1/7 and alpha2=1/3. K=3 gives B=10,C=35, alpha1=1/25 and alpha2=1/10.

### Proof of expected leading terms

The squarefree rank-m weighted prime product sum is asymptotic to L^m/m!: expand P(s)^m, discard products with repeated primes using P(2s)=O(1), and divide by m!. P(s)=L+O(1) as in S184. For rank2K squarefree, independent distinct complementary divisor pairs give probability (2p-p²)^B. Rank2K+1 squarefree gives p^C. Rank 2K-1 is always retained and atomic. Lower ranks contribute O(L^(2K-2)). Strict differs only by square diagonal cases and prime powers, which have bounded Dirichlet sums (squares sum bounded by zeta(2s)), so strict and weak share the asymptotic.

Repeated prime exponents remove at least two divergent singleton factors: at rank2K they contribute O(L^(2K-2)). At rank2K+1, only the one-square shape q² times 2K-1 distinct further primes may contribute O(L^(2K-1)); its atom probability is O(p) as at least one degree-K divisor must be a hole. Thus it is o(T0) for alpha>0; at alpha=0 it is lower order than T2. All other repeated shapes contribute O(L^(2K-2)). This establishes the expected phase law.

### Almost sure concentration (including crossover points)

Let m=2K+1. Squarefree top-rank indicators on two target prime sets are independent if their intersection has l<K primes. For l>=K their joint probability is <=p^(2C-binomial(l,K)). Summing target weights over ordered pairs sharing l primes costs O(P(2s)^l P(s)^(2m-2l))=O(L^(2m-2l)), uniformly for fixed K. Hence variance is bounded by sum_{l>=K} O(L^(2m-2l) p^(2C-binomial(l,K))). Normalize by L^(2E), E=max(E0,E1,E2). For alpha<=alpha1 the exponent is -2l+alpha binomial(l,K) <= -2K+C/(C-B)<-2 since K>=2 and C/(C-B)<2. For alpha1<=alpha<=alpha2 it is 2-2l-alpha(2C-binomial(l,K)-2B)<=2-2l<=-2. For alpha>=alpha2 it is 4-2l-alpha(2C-binomial(l,K))<=4-2K-C/B<-2. Thus every normalized variance is O(L^-2).

At rank2K, an atomicity indicator is the union of 2^B named choices of one deleted member in each complementary pair. Joint with a second target sharing l primes is bounded by 4^B p^(2B-min(B,binomial(l,K))), because at most min(B,binomial(l,K)) selected degree-K divisors can coincide. Independence again holds for l<K. If alpha<=alpha2, normalize using E>=E1: exponent <= -2l+alpha B <= -2K+1<=-3. If alpha>=alpha2, use E>=E0: exponent <=2-2l-alpha B<=1-2l<=-3. Hence these squarefree rank2K sums concentrate too.

Apply Chebyshev and Borel-Cantelli at L=n for each positive rational error tolerance, obtaining centered errors o(n^E) almost surely. For L in [n,n+1] the squarefree rank2K and rank2K+1 sums are each monotone increasing in p and decreasing in s. Sandwich by the crossed parameters (s(n),p(n+1)), (s(n+1),p(n)); the same summable variance proof applies to these along integer n and the expected asymptotics are unchanged. Thus convergence holds at every real L tending to infinity.

For the exceptional one-square shape when alpha>0, atomicity forces every degree-K product among the 2K-1 other distinct primes to be deleted. Fix any rational p0>0. Eventually p(L)<=p0. Bound the contribution by P(2s) times the squarefree rank-(2K-1) weighted sum in which all its K-subsets have marks<=p0. The same overlap variance estimate with fixed p0 gives convergence of this latter sum divided by L^(2K-1) almost surely to p0^binom(2K-1,K)/(2K-1)! (Chebyshev at integer L, monotonic interpolation). Let rational p0 decrease to0. The normalized exceptional contribution vanishes almost surely. Other repeated shapes and all lower ranks have deterministic smaller bounds. At alpha=0 the exceptional shape is already smaller than T2. This proves the entire coupled almost-sure law.

## Fresh archive connections

- [May S2 pair-automaton DP](https://github.com/eliottcassidy2000/math/commit/43da82d6228b9b51a80602c1f08fb6b9d03a5709): independent window product versus chained correction. The complement orbit factors here are exact locally; intersections of prime supports are the chained covariance correction.
- [June S22 metagraph H variance](https://github.com/eliottcassidy2000/math/commit/849ebd1dc35d97118796a04959fdac7afea4281c): CV²~2/n from a shared succession count; our second moment also reduces to overlapping named supports, not treating all atom events as independent.
- [July S78 Riesz finite correlation resummation](https://github.com/eliottcassidy2000/math/commit/b8e1b51df6ca46c8d45ef221ca0fa9c1f43f9394): isolate exactly which subset intersections can contribute to a normalized covariance; our overlap cutoff l>=K is the exact arithmetic analogue, without asserting the runner conjecture.
- [Gauss S139 weighted determinant stability](https://app.slack.com/archives/C0CR5PHT4LR/p1798060624599229): keeps physical disjoint shores rather than a scalar margin; our rank2K opposite-factor pairs are literal disjoint shore constraints. The K4 and K5 structure, repeated primes square diagonal, and rank6 twenty choices give concrete tournament/1/8-wedge links rather than proof of an unrelated conjecture.

This extends the archive infinite-hole classification into a precise probabilistic asymptotic. It does not prove an odd-perfect, prime-pattern or tournament-spectrum conjecture.
