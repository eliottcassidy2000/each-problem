# S448 — exact coprime harmonic deep well, and full Farey measure

Source [opus S448 THM-1985 §4](https://github.com/eliottcassidy2000/math/commit/a4fd662bf4e0d50e5d5163dd2e616e4a2e18c992). Its H_k / binom(k+2,2) identity is correct at k=12 but not all k. The missing register is coprimality.

For consecutive speeds 1,...,k, let μ_k(λ)=measure{t∈[0,1]: ||jt||>λ for every j}. For 0≤λ≤1/k, exact formula
μ_k(λ)=Σ_{1≤q,r≤k, gcd(q,r)=1, q+r>k} max(0,1−λ(q+r))/(qr).
Proof: forbidden intervals are centered at reduced rationals with denominator≤k, radius λ/q, since multiples have narrower radius. Adjacent Farey fractions a/q<b/r satisfy bq−ar=1 and q+r>k; each coprime ordered denominator pair satisfying these bounds is realized once (including k=1). Their strict gap is (a/q+λ/q,b/r−λ/r), if nonempty. Other fractions cannot intrude: if c/s<a/q then distance from a/q≥1/(sq); at any point beyond a/q+λ/q, distance from c/s≥1/(sq)+λ/q≥λ/s since λq≤1. Right side identical. Thus gaps are independently exact, sum lengths. At λ=1/(k+1) strict mass zero but closed witnesses exactly primitive (k+1)-grid mediants, number φ(k+1); the strict/closed distinction is essential.

At λ=1/(k+2), only q+r=k+1 contribute, so
μ_k= 2/((k+1)(k+2)) Σ_{1≤q≤k, gcd(q,k+1)=1} 1/q.
Exactly equals archived H_k / binom(k+2,2) iff k+1 prime (for k≥2; k1 also prime). k3 actual 2/15, not 11/60, and k12 remains 6617/194040. Möbius formula for reduced harmonic number at n=k+1 is Σ_{d|n} μ(d)H_{n/d}/d (sum through n, n excluded automatically for n>1). For n a prime power p^a it equals H_n−p^−1H_{n/p}; along powers of2 it is ~1/2 log n, exactly half the asymptotic unrestricted harmonic numerator. This is a sharp arithmetic correction to the harmonic/triangular interpretation.

200 exact rational checks k≤40, λ=1/(k+s), s=1..5: take common denominator L= (lcm(1,...,k))² (k+s), merge all bad intervals by integer endpoints, subtract union length from L and compare formula. Additional 250 numeric sweeps through k50 agree. Proof applies arbitrary λ in stated range. S437 exact leaf coverage and S435 boundary receiver, S447 harmonic max-triangle correction give archive context. Peer Klein S250 closed point alternative and Erdős S151 phase contacts fit this exact Farey strip. No general LRC proof.
