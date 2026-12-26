# S177 — a Fermat-prime top-two obstruction from the exact supplier network

Source: [S177 Euler-aware support graph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/odd_order_support_theorem.md) and [LCM closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/lcm_neighborhood_closure.md). The source retains denominator exceptions and Euler parity. We specialize to Fermat prime targets to obtain an elementary support-height obstruction. This does not exclude odd perfect numbers, settle the number of Fermat primes, or assert literature priority.

Suppose N is odd perfect, with prime factors p and exponents a_p, Euler prime q≡1 mod4, a_q≡1 mod4, others positive even. Let r be any prime divisor with r−1 a power of 2 (thus a Fermat prime).

For every supplier p≠r such that r|sigma(p^a_p), write n=a_p+1. If p is ordinary, n is odd, so ord_r(p)=1 and p≡1 modr. The denominator exception forces r|n. If p=q is Euler, n≡2 mod4, so ord_r(q)≤2. Thus q≡±1 modr; for +1 again r|n. All such suppliers are strictly larger than r, because p is a positive odd prime and the only positive residue representatives <=r for +1,−1 are 1 and r−1, neither an odd prime. Since the total incoming valuation equals a_r>0, at least one supplier exists. **Hence the largest prime divisor of N can never be a Fermat prime.**

The following refinement is elementary, a special primitive-divisor argument requiring no full Bang–Zsigmondy theorem.

**Second-supplier lemma.** If a supplier p of r has r|n, then there is a further support prime s>r distinct from p.

Proof: let t=1 if p≡1 modr and t=2 if p≡−1 modr. In the latter case p is Euler and 2|n. In both cases tr|n. Put A=p^t≡1 modr. The number

    C=1+A+...+A^(r−1)=(A^r−1)/(A−1)

has valuation v_r(C)=1 by odd-prime LTE, and C>r because A>1. There exists a prime s≠r dividing C. It is odd (A odd, r odd, so C odd), and s≠p (C≡1 modp). If A≡1 mods then C≡r mods, contradiction to s≠r. Otherwise ord_s(A)=r, hence r|s−1, so s>=2r+1. Also p^t≠1 mods, so p≠1 mods; p^n≡1 mods since tr|n. Consequently s divides sigma(p^a_p) and belongs to the support. QED.

**Top-two theorem.** If r is the second-largest support prime, the largest prime must be the Euler prime q, with

    q≡−1 modr,   r∤(a_q+1),   v_r(q+1)=a_r (positive even),
    q >= 2*r^a_r − 1 >= 2r²−1.

Indeed all suppliers of r lie above r, so only the largest prime can supply the full valuation. An ordinary supplier, or an Euler +1 supplier, requires r|n and hence contradicts the second-supplier lemma. An Euler −1 supplier with r|n also contradicts it. The survivor is precisely Euler −1 with r∤n. Odd-prime LTE on q^(2(n/2))−1 with r∤q−1 gives v_r(sigma(q^a_q))=v_r(q+1)+v_r(n/2)=v_r(q+1). This equals the entire a_r; r is ordinary, hence a_r≥2 even. As q+1 is even, it is at least 2r^a_r.

In particular, if the Euler prime is itself a Fermat prime, it cannot be the largest OR second-largest prime factor. Every ordinary supplier to any Fermat-prime factor forces two distinct larger support primes, even when the supplier exponent is not specified. A Fermat target with only one larger support prime has the explicit exact valuation obligation above. Compare the graph-only support sieve: it can register q→r without revealing this forced large second supplier or the exceptional exponent condition. This refinement is an arithmetic height and role statement; it is not an abundance argument.

Concrete hostile to unwarranted strengthening: q=17, r=3, a_q=1 has sigma(17)=18 and v_3=2; q is Euler-eligible, r is a Fermat prime, and the exact survivor conditions hold. Similarly q=577,r=17,a_q=1 gives sigma(q)=578=2·17². Neither local assignment is asserted to complete an odd perfect number. These show the second-largest branch cannot be discarded solely by the supplier argument.
