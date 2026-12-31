# Transfer 989 — S166b: exact Toeplitz range cutoff for the Weierstrass unit

Chronological archive record mac-mini:2026-07-22:S166b, [a1965733c2066c398430570ae83bb370c1d6270e](https://github.com/eliottcassidy2000/math/commit/a1965733c2066c398430570ae83bb370c1d6270e). Read complete revised [GMC2DvdKWeierstrass.lean](https://github.com/eliottcassidy2000/math/blob/a1965733c2066c398430570ae83bb370c1d6270e/04-computation/lean/TournamentH7/TournamentH7/GMC2DvdKWeierstrass.lean) and removed proof in diff. The original session ceded a duplicate unit-origin normalization to death-star S115; it retains the monic factor and product P(0)h(0)=−tR(0). This transfer does not duplicate the Lean proof or claim a new proof of GMC(2). It gives a finite, division-free determinant observer for the specific unit, over every commutative coefficient ring.

## 1. Root-free preparation

Let F(x)=Σ_(s=−a)^b c_s x^s, a,b>=1, R=x^a F. Work over an arbitrary commutative ring A, formally in t. There is a unique factorization

    x^a − tR(x) = P(x,t) h(x,t)
    P monic of degree a, P≡x^a mod t,
    h≡1 mod t, polynomial in x of degree <=b over A[[t]].

Write P=x^a+Σ_(n>=1)t^n p_n(x), h=1+Σ_(n>=1)t^n h_n(x). At stage n take

    Z_n = −[n=1] R − Σ_(i=1)^(n−1) p_i h_(n−i).

Split Z_n at x-degree a: p_n is its part below degree a, and h_n=x^(−a) times its part at/above degree a. The recursion is unique because multiplication by x^a shifts exponents without division. It is integral polynomial in the coefficient variables. It gives deg h_1<=b and deg h_n<=b−1 for n>=2; in particular h's coefficient at x^b is exactly −t c_b. This supplies unit normalization h(0,0)=1 and P(0,t)h(0,t)=−t c_(−a) over arbitrary rings, not only fields. Write U(t)=h(0,t). Then P(0,t)/t=−c_(−a)/U(t). Over a field the order is exactly one only when c_(−a)≠0.

## 2. Exact marked determinant relation

Let T_n be the n×n Toeplitz matrix with entry c_(j−i) for i,j=0..n−1, and D_n(t)=det(I−t T_n), D_0=1. A zero-sum cyclic step word w=(s_1,...,s_k) has weight C(w)=Π c_(s_i), and range r(w)=max S_j−min S_j for S_j=Σ_(i<=j)s_i, S_0=0. Both are invariant under cyclic rotation. Its allowed absolute translations into n sites are exactly max(0,n−r(w)).

Take primitive step necklaces (a word is primitive if it is not a repeated shorter word) with total step zero. Then the following formal product identities hold in A[[t]]:

    D_(n+1)/D_n = Π_(primitive zero-sum necklaces w, r(w)<=n) (1−C(w)t^|w|).
    U = Π_(all primitive zero-sum necklaces w) (1−C(w)t^|w|).
    U / (D_(n+1)/D_n) = Π_(primitive zero-sum necklaces w, r(w)>n) (1−C(w)t^|w|).

Proof over the universal rational polynomial coefficient ring first. Log det(I−tT_n)=−Σ_(k>=1) tr(T_n^k)t^k/k. Each zero-sum word contributes its weight times max(0,n−r); replacing n by n+1 and subtracting makes this multiplicity exactly the indicator r<=n. Similarly log(1−tF)=log(x^(−a)P)+log h in the t-adic Laurent coefficient ring. Every nonconstant term of x^(−a)P is strictly negative in x, so its logarithm has zero constant term in x. The other logarithm has CT log h=log U. Thus log U=−Σ CT(F^k)t^k/k. A primitive length l necklace has exactly l cyclic roots. Repetitions preserve its range (a repeated zero-sum word's base word is itself zero-sum). Grouping the log sums by primitive necklace gives the three formulas. Each coefficient of every side is an integer polynomial in the c_s: preparation recursion, normalized determinant division, and finite-per-degree necklace product are all integral. Hence the equalities descend from the universal rational ring to its integral subring and specialize to ANY A, including Z/p^e. No division by a ghost index survives.

Unlike the previous [ghost/Hasse precision ledger](https://github.com/eliottcassidy2000/each-problem/commit/21a8799a894a797dcf55d32121db1acb8b7c5a29), the finite determinants read the *actual* unit, not just its logarithmic derivative. In the sign convention of the previous positive ghost, this is the reciprocal unit, namely tU'/U=−Σ CT(F^k)t^k. The determinant formula takes the negative logarithm sign literally.

## 3. Sharp finite horizon

For full allowed step interval [−a,b], the maximum possible range of a zero-sum word of length at most K is the largest integer r with

    ceil(r/a)+ceil(r/b)<=K.

Indeed any path spanning r must accumulate at least r positive and r negative displacement, so it needs at least those respective numbers of steps. Conversely group ceil(r/b) positive steps of sizes <=b summing r, followed by ceil(r/a) negative steps of magnitudes <=a summing r; this is primitive (one positive run and one negative run) for r>0. Thus for fixed n the shortest word excluded by the determinant ratio has exactly

    K_n = ceil((n+1)/a)+ceil((n+1)/b).

It follows that U≡D_(n+1)/D_n mod t^K_n over EVERY ring. If all c_s=1 over Z, the coefficient at t^K_n of U/ratio is strictly negative, since at least one primitive excluded necklace exists and all weights are positive. This proves the cutoff is sharp uniformly over coefficient rings and choices of coefficients, not that every specialization including finite characteristic has the same first error. Accordingly to read U through degree K, matrix size n need only be the least n with K_n>K. The largest necessary matrix has size n+1; asymptotically n=(ab/(a+b))K+O_(a,b)(1). P(0) follows by multiplying the inverse by −t c_(−a), gaining one t-adic order. For support only {−a,b} put g=gcd(a,b), d=(a+b)/g, L=lcm(a,b); the exact first possibly missed length is d(floor(n/L)+1), since zero-sum counts occur in primitive ratio b/g:a/g and range at most the total positive displacement. Grouped signs attain it. If one shore is absent, only zero steps can form closed words and the determinant ratio equals 1−tc_0 at every n.

## 4. Exact replay and connections

3,980 coefficient checks: a,b=1..4,n=0..8, five integer coefficient choices per case (all-one plus four seeded choices in [−3,3]), compare unique preparation with determinants via exact trace/Newton recurrence and formal division through min(10,K_n). Every forced coefficient agreed; all 128 applicable all-one first-error tests were nonzero. Separately enumerate primitive necklaces literally for a,b<=2, degree<=7,n=0..7; exact product equals determinant ratio in all 32 tests. Replay was ordinary integer computation, not a new Lean compilation.

Three read archive lenses: [signed local Toeplitz inertia](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/gauss_ramanujan_local_toeplitz_inertia_and_congruence_20261212.md) keeps finite matrix data but asks a different positivity question; [THM-502 closed-walk coefficient law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-502-the-closed-walk-census-ladder-and-coefficient-law.md) keeps rooting multiplicity; [square-sum displacement necklaces](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session40_marked_ports_square_sum_20261023/audit-third/check_displacement_necklaces.py) keeps cyclic displacement but works modulo a prime and forbids revisits. Here range, not just winding or length, is exactly the missing physical mark. [Hardy's cutoff-seven free packing monoid](https://github.com/eliottcassidy2000/each-problem/commit/2102c3a7f2fc2999804cff3a11d92df81fda07bb) is a useful contrast: bounded SCC gives finitely many literal generators for simple-cycle packing, whereas this determinant product uses infinitely many primitive walks and a marked interval cutoff. Neither answer is the unrestricted Chan–Pak problem.

Next: determine sharp determinant range cutoffs for lacunary supports over prime powers, where nilpotent weights may erase the first omitted necklace, but frozen characteristic-zero lengths no longer decide actual precision.
