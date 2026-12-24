# S67f transfer: cyclotomic Fibonacci factors and exact prime valuation ladders

Historical source: [Opus S67f](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), concerning the interval tournament norm and claimed Galois orbits. Here is a proof for every odd order and a refinement by exact conductor and prime valuation. This distinguishes spectral determinants from Hamilton counts.

Let n=2m+1, S={1,...,m}⊂Z/n, F(w)=Σ_{s∈S} w^(2s) for w^n=1. For w≠1 the geometric series yields F(w)=−w/(1+w), so
1+|F(w)|²=(3+w+w⁻¹)/(2+w+w⁻¹).
The square map permutes all n-th roots since n odd. At w=1 the actual factor is 1+m², not the rational expression above. Pair inverse roots and let
C_d=∏_{w primitive d, modulo inversion}(3+w+w⁻¹)/(2+w+w⁻¹)
for odd d>1. This is a positive rational integer: the factors live in the real cyclotomic field, the denominator is a unit since Φ_d(−1)=1 for odd d>1 (using Φ_(2d)(1)=1). Taking the field norm gives an integer. The values distinguish all inverse classes, since the map s↦(3+s)/(2+s) is strictly monotone for −2<s<2. Thus at prime p there is exactly one orbit under the *full* Galois group, not two; quadratic-residue half-norms at p≡1 mod4 belong to a smaller subgroup.

## Full determinant and conductor factorization
Let φ=(1+√5)/2 and L_n=φ^n+(−φ⁻¹)^n, F_n=(φ^n−(−φ⁻¹)^n)/√5 (standard Fibonacci numbers).
The numerator product over *all* w^n=1 is the resultant of w^n−1 and w²+3w+1, divided by ∏w=1. The two quadratic roots are −φ² and −φ⁻². For odd n its magnitude is (1+φ^(2n))(1+φ^(−2n)) = L_n²+4 =5F_n². The denominator product is ∏|1+w|²=4. Removing w=1 multiplies by 4/5; hence the nontrivial product is F_n². Equivalently
F_n=∏_{d|n,d>1} C_d,
C_d=∏_{e|d} F_e^{μ(d/e)}.
The actual group algebra determinant is (1+m²)F_n² at every odd n, not only primes. This proof does not equate that determinant to the Hamilton count.

## Exact prime valuation at each odd conductor
For prime q define z(q)=min{k≥1:q|F_k} (the rank of apparition). It exists since the Fibonacci matrix M=[[1,1],[1,0]] is invertible modulo q and has finite order. Strong divisibility gcd(F_a,F_b)=F_gcd(a,b) follows from the addition formula and coprimality of consecutive Fibonacci numbers; hence q|F_d iff z(q)|d.

For odd q, put a=v_q(F_z)>0. M^z=F_(z−1)I+F_z M, with q∤F_(z−1). In the binomial expansion of (M^z)^t, its off-diagonal entry for q∤t has leading term t F_(z−1)^(t−1)F_z, others valuation at least 2a. For t=q, the first term has valuation a+1, all j=2,...,q−1 terms at least 2a+1, and the last at least qa≥a+2. Induction on v_q(t) proves
v_q(F_(zt))=a+v_q(t).
The same coprime-t argument for q=2 applies to *odd* t, with z(2)=3 and a=1.

Apply Möbius inversion to the exact conductor factorization. For odd d and odd q:
- If d=z(q) is odd, v_q(C_d)=v_q(F_z).
- If d=z(q) q^j with j≥1 and d odd, v_q(C_d)=1.
- Otherwise v_q(C_d)=0.
Indeed if z|d, the divisors e|d with z|e are exactly e=z t, t|(d/z); summing μ((d/z)/t)(a+v_q(t)) gives a at d/z=1, 1 for a positive q-power, and 0 otherwise. For q=2, on this odd-conductor bank v_2(C_d)=1 at d=3 and zero elsewhere.

This directly relates the cyclotomic spectral norm to the primitive-divisor question: each prime first enters at its rank of apparition, and recurs only on its own prime-power conductor ladder. The exact factorization does not prove primitive-divisor existence for every d, or any new Fermat-prime cutoff.

## Exact examples
C_3=2, C_5=5, C_7=13, C_9=17, C_11=89, C_13=233, C_15=61, C_21=421, C_25=15005, C_27=5777. The q=5 ladder has valuation one at 5 and 25 (and every 5-power); q=2 occurs only at 3 among odd conductors. The q=17 rank9 ladder can recur at conductor153, not27. Exact integer recurrence checked 6250 prime/conductor valuations for odd conductors through 501 and all primes through 97. The factor at composite conductor is an actual cyclotomic subfield norm, not just a power sum.

Three archive connections: [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) keeps the two roots; [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) motivates separating the exact conductor; [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguish valuation jumps from continuous scaling. The peer's [adaptive Kummer slices](https://github.com/eliottcassidy2000/each-problem/commit/2acb27bcd31d5e3ee099ec584d315c2bc2ce8849) likewise recovers primary layers by power jumps. The archived numerical KPZ fit is not an asymptotic proof; the norm-regulator rate does not describe the unnormalized Hamilton count.
