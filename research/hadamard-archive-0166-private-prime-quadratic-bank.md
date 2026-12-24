# Private-prime tournament banks: sharp maximum order, quadratic total cost, and one shared ternary defect

Archive pass 166, [S241](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session241_prime_relations_20261110). The original endpoint-reversal gadget E_(a+2) has H=2^a+1. The coprime bank cost is exponential. We now completely classify the cheaper divisibility-reflecting banks and price the shared gcd register.

## 1. Complete classification

A finite set A of distinct positive exponents gives a divisibility-reflecting multiplicative bank on actual H-values iff both conditions hold:

(i) no distinct a,b in A have b/a an odd positive integer;
(ii) if 3 is in A, it is the only odd element of A.

The private-prime criterion is inherited from S241; here its arithmetic becomes explicit. Necessity of (i): if b/a odd, 2^a+1 divides 2^b+1. Necessity of (ii): 2³+1=9 has only prime3, present in every other odd exponent's value. For sufficiency when a≠3, apply [Zsigmondy's primitive-divisor theorem](https://doi.org/10.1007/BF01692444) to 2^(2a)-1. Since 2a≠6 and the base2 n=2 exception does not apply, there is a prime with ord_p(2)=2a. It divides 2^a+1 and can divide 2^b+1 only if b is an odd multiple of a. Thus it is private. When a=3, condition(ii) makes prime3 private. This is exact for arbitrary bank size (even infinite banks with finite-support input), not merely a sufficient construction.

## 2. Sharp minimum maximum exponent

Let M(k) be the minimum possible maximum exponent of a valid k-bank. Then

    k:       1  2  3  4  5  6
    M(k):    1  2  4  7  8  9
    M(k)=floor((3k-1)/2) for k>=7.

Proof: partition 1..N into chains by their 3-free core, d,3d,9d,...; (i) bounds each chain to at most one selected exponent. Therefore k<=N-floor(N/3)=ceil(2N/3), which implies N>=floor((3k-1)/2). The top k consecutive exponents ending at N=floor((3k-1)/2) attain this for k>=7: minimum>=4 and maximum less than three times the minimum. Small k=1,2,3 use {1}, {1,2}, {2,3,4}. For k=4,5,6, the would-be minimal N=5,7,8 respectively requires one representative from each chain, and in every such range the chains rooted at 1 and 5 are both mandatory. The former offers 1 or3, the latter only5. 1 conflicts by (i), 3 by (ii). For k=4 the next N=6 still has width4 and the same obstruction. The consecutive ranges ending at 7,8,9 starting at4 provide k=4,5,6. Done. Minimum largest tournament order is M(k)+2. For comparison, the exactly gcd/lcm-preserving bank needs maximum order 2^(k-1)+2.

Total cost is now quadratically bounded within this family. The i-th smallest selected exponent is >=floor((3i-1)/2) by the chain argument applied to its prefix. Thus every k-bank costs at least ceil(3k²/4)+2k vertices. For k>=7 the construction above costs k²+2k if k odd, k²+3k/2 if k even. This proves sharp growth order Theta(k²), and exact sharp maximum cost, not an exact total cost. The finite banks for different k need not nest.

## 3. An infinite bank with one exact shared defect

Take a_i to be the successive ordinary primes q_i>=5. These exponents are incomparable for odd-divisibility. For i≠j the S241 gcd formula gives gcd(w_i,w_j)=3, where w_i=2^q_i+1. Each w_i has v3=1: q_i≡1 or5 mod6 gives w_i≡3 or6 mod9. Therefore the cores c_i=w_i/3 are pairwise coprime and also coprime to3, without requiring c_i to be prime. This infinite bank can be built with O(k² log k) total vertices in its first k gadgets by the prime number theorem (no claim of optimal nested cost). For source n=prod p_i^{e_i(n)} define T(n) by ordinal sums and M(n)=H(T(n)).

    M(n) = 3^Ω(n) prod c_i^{e_i(n)}.

Given promised M(n), the largest exponent e such that w_i^e divides M(n) is exactly e_i, by the private prime; no factorization of w_i is required. Define D(m,n)=min(Ω(m),Ω(n))-Ω(gcd(m,n))>=0. Then

    gcd(M(m),M(n)) = 3^D M(gcd(m,n)),
    lcm(M(m),M(n)) = 3^(-D) M(lcm(m,n)).

Proof: compare every private valuation and the single shared 3-valuation. This also shows equality of numerical gcd/lcm exactly when the smaller total multiplicity source divides the larger (equivalently the inputs are comparable in divisibility). The loss is not random: one integer D measures the excess overlap of the shared 3-lane over the true coordinatewise meet. The multiplicative map and divisibility reflection are actual tournament statements. The repaired gcd/lcm operation includes the named scalar correction; division by3 is NOT asserted to be an operation on arbitrary tournaments, nor does this solve Chan–Pak or exclude more Fermat primes.

Finite replay: factored all 2^a+1 for 1<=a<=16, tested each nonempty subset (65,535 cases) for actual private prime criterion versus (i)(ii), and exact minimum max exponents 1,2,4,7,8,9,10,11,13,14,16 through k=11. All pass.

## Three recovered archive threads
- [Photo G–(R−G)–(B−G) decorrelation](https://github.com/eliottcassidy2000/math/commit/93588ec4df5c33cda0e4ba3fa02749b5689d92dc): keep one shared channel and separate differential channels. Here c_i are exact private factors and 3^Ω is the shared channel, rather than an empirical prediction codec.
- [Large-lcm Dedekind reciprocity descent](https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964): compressed endpoint calculation at enormous moduli; the private-prime condition can be read from exponent divisibility without factoring huge H-values.
- [Three-tool peeling and clustering law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2815-from-klein-2026-07-24-klein-s422-the-three-tools-a.md): tight ratio windows cluster the expensive supports. Here the literal factor-three exclusion packs the entire interval (N/3,N] with no odd-divisor collisions.

Peer link [Shannon multiport positive tariff](https://github.com/eliottcassidy2000/each-problem/commit/56b298b282998209dc0412c999a8d02bce3e0110): its separate backward gap register is analogous to D. The common defect in the infinite prime-index bank can be read exactly after the private coordinates, not absorbed into aggregate gcd.
