# Curvature duals: an exact twin-prime equivalence and squarefree density

Archive pass 810/index546, [Opus March 16 S90bx](https://github.com/eliottcassidy2000/math/commit/cdd7bfc3579cf847905af71cfafd25fd02427e0a). Correct its arithmetic: κ(n)=6/n−1 has integer zero-sum pairs (4,12),(6,6),(12,4), not an infinite dual at 6. The product 48 is correct for the distinct pair; 6 is the genuine fixed point. The complementary-product factorial identity is not peculiar to Bott: for every even 2m the product of i(2m−i) for i=1,…,m−1 and the final m² is m(2m−1)!=(2m)!/2. The 8 case equals |A₈| for that elementary reason. Also A(n²)=2S(n)A(n). No physics inference follows. Here we obtain exact arithmetic statements about the generalized curvature dual, including a twin-prime equivalence, not a proof of twin primes.

## 1. Generalized duality with a complete coprime fiber

At positive integer pivot a, set κ_a(n)=2a/n−1. Positive integer zero-sum duals (n,m) satisfy
1/n+1/m=1/a, equivalently (n−a)(m−a)=a².
Necessarily n,m>a. Every ordered pair has the unique form
a=tuv, n=t u(u+v), m=t v(u+v),
where t,u,v positive integers, gcd(u,v)=1.
Proof: write n=g u,m=g v with g=gcd(n,m); the equation gives a=g uv/(u+v). Since gcd(uv,u+v)=1, u+v divides g, so g=t(u+v); conversely the formula works. In particular n−a=tu²,m−a=tv². The difference factors share precisely gcd t and each quotient is a perfect square, a real marked dual pair rather than a coincidence of two products. The number of ordered pairs at a=∏p^e is τ(a²)=∏(2e+1): each prime's contribution to u or v is 1..e or it goes entirely to t. The only equal pair is n=m=2a.

For the source a=3 this gives the three ordered pairs above. The square/dodecagon is one mixed pair of unit scale and its reciprocal curvature does not assert the existence of a flat vertex figure made from those faces.

## 2. Exact endpoint prime budget

Write Ω for the number of prime factors counting multiplicity. Then
Ω(n)=Ω(t)+Ω(u)+Ω(u+v), and Ω(m)=Ω(t)+Ω(v)+Ω(u+v).
As a consequence, if one endpoint is prime p, its factors in the displayed product force t=u=1 and u+v=p, so a=p−1, m=p(p−1); p=2 gives the diagonal. Distinct dual prime powers are impossible: their gcd t(u+v)>1 forces the same prime base, but u and v are coprime and both coprime to u+v, so u=v=1.

**Twin-prime equivalence.** There are infinitely many distinct dual pairs with both endpoints semiprime (Ω=2) if and only if there are infinitely many twin primes. More precisely every such unordered pair is
(a,n,m)=(2p,2(p+2),p(p+2))
where p and p+2 are both odd primes.
Proof: equal budgets give Ω(u)=Ω(v). Distinctness and coprimality force u,v≥2, so Ω(u),Ω(v)≥1, and Ω(u+v)≥1. The budget 2 forces t=1 and u,v,u+v all prime. The sum of two odd primes is even and >2; hence exactly one of u,v is 2, and the other is an odd prime p whose successor p+2 is prime. Conversely any such twin pair supplies the displayed duals, and these endpoints are distinct squarefree semiprimes. The correspondence is bijective. Thus the source's curvature-dual product admits a genuine exact twin-prime reformulation, unlike the heuristic p−6 reading. No assertion of infinitude is obtained.

For both endpoints of budget 3, the same coprime normal form gives exactly three cases: (Ω(u)=Ω(v),Ω(u+v),Ω(t))=(1,1,1),(1,2,0),(2,1,0). This separates an elementary inflation of the twin-prime pair from two new semiprime/sum configurations. In particular equality of endpoint budgets is a structural condition on the primitive parameter pair, not on the size of the pivot alone.

Exhaustive divisor replay of unordered duals for a≤5000 evaluated 82195 pairs, finding 72 distinct semiprime-semiprime pairs, all of the displayed form.

## 3. Density of primitive squarefree duals

For t=1 count ordered coprime u,v≥1 with uv≤X and both dual endpoints squarefree. Because u,v,u+v are pairwise coprime, the squarefree requirement is exactly that all three are squarefree. Then
N(X) ~ C X log X,     C=prod_p(1−4/p²+3/p³)>0.
The product to p≤100000 is approximately 0.17789211249035014. The unordered count is asymptotically half this. This is an absolute asymptotic in an elementary two-parameter arithmetic family; it does not imply a positive density of pivots admitting a semiprime pair (section 2).

Proof: sum over u≤√X, u squarefree, and u≤v≤Y=X/u. The natural density of v satisfying gcd(u,v)=1 and v,v+u squarefree is
ρ(u)=prod_{p|u}(1−1/p) prod_{p∤u}(1−2/p²).
For p|u, coprimality excludes the single residue class 0 modulo p, making both squares automatic. For p∤u the excluded classes v=0,-u mod p² are distinct. This local density estimate is uniform enough here: sieve only p≤z=√log X by inclusion-exclusion, retaining the full gcd condition through divisors of u. The period counts for each included combination differ from length times density by O(1) by CRT, so the total error per u is O(τ(u)3^z). For p>z that do not divide u, the bad events p²|v or p²|v+u affect at most O(Y/z+√(Y+u)) additional v (sum Y/p²+1). The missing Euler factors likewise cost O(Y/z) in the main term. Thus the count per squarefree u is (Y−u+O(1))ρ(u)+O(τ(u)3^z+Y/z+√(Y+u)). Upon summing u≤√X, the errors are O(X^(1/2+o(1))+X log X/z+X^3/4)=o(X log X) (use Y≥u and the elementary divisor bound). The −u terms total O(X).

Let C₀=prod(1−2/p²) and f(u)=μ²(u) prod_{p|u}(1−1/p)/(1−2/p²). Then ρ(u)μ²(u)=C₀ f(u). The mean of f is A=prod_p(1−1/p)(1+r_p/p) where r_p=(1−1/p)/(1−2/p²). To justify this, write f=1*g. Multiplicativity gives g(p)=r_p−1=O(1/p), g(p²)=−r_p=O(1), g(p^j)=0 for j≥3. Hence ∑|g(d)|/d converges, and averaging the divisor sum gives ∑_{u≤T}f(u)=AT+o(T) by dominated convergence. Partial summation gives ∑_{u≤√X}f(u)/u=(A/2)log X+o(log X). The ordered count doubles the half-hyperbola count, changing at most one diagonal pair. Multiplying and simplifying C₀A yields
(1−2/p²)(1−1/p)(1+r_p/p)=(1−1/p)(1+1/p−3/p²)=1−4/p²+3/p³.
All factors are positive (at p=2 the factor is 3/8) and the product converges.

Finite literal ordered counts X,N(X),N(X)/(X log X):
100, 125, 0.2714340511895324;
1000, 1721, 0.2491402677851655;
10000, 21321, 0.2314898162164808;
100000, 253777, 0.22042790146792304;
1000000, 2947121, 0.21331973130019893.
The finite ratios approach the constant slowly and are not treated as an exact density estimate.

For t>1, squarefree endpoints further require t squarefree and gcd(t,uv(u+v))=1. This excludes every even t: among u,v,u+v at least one is even. For a fixed odd squarefree t, the modified local density replaces the factor 1−4/p²+3/p³ at each p|t by (p−1)(p−2)/p². The same fixed-t sieve argument proves N_t(X) ~ C_t (X/t) log(X/t) for pivot ≤X, with C_t the product of these modified factors. Summing uniformly over growing t requires a separate proof; this note establishes only the fixed-t and primitive asymptotics.

## Further arithmetic and geometric links

- [Shifted three-to-five Fermat/Petersen clock](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/rule90-shifted-three-five-fermat-petersen-clock.md) identifies the Euclidean and spherical dualities by a genuine reciprocal equation; our generalized duality uses the same exact algebra but not the same realizability requirements.
- [Platonic flat-grid refinement](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/platonic-flat-grid-refinement-and-petersen-curvature-defects.md) separates curvature cancellation at one marked flag from the actual global surface. Section 2 is a number-theoretic equivalence, not a polygon tiling construction.
- [Duality and the three-to-five signed Moore layers](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/signed_89_11_curvature_moore_layers_20261208.md) distinguishes several readings of duality. The t,u,v split here is canonical and preserves the endpoint factor budgets, rather than identifying any two equal products.
- The [peer's coprime-core valuation gate](https://github.com/eliottcassidy2000/each-problem/commit/a9fb7801e91cedd2b2c4f7210a06fa7b346ed92f) makes pairwise coprimality decisive for a signed Bézout construction; here gcd(u,v)=1 is the exact condition permitting recovery of the dual pivot and local squarefree Euler factors. This does not supply a Hamilton-neutral core or resolve Chan–Pak.

Next test: can the twin-prime reformulation be combined with an actual structural additive certificate? Or can the fixed-t density sum be made uniform and the full squarefree-dual count determined? Neither is a proof of the underlying open conjecture.
