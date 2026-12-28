# Primitive-cut repair rank at arbitrary composite denominator, and the 120-address chart
2026-12-28 · follow-up to [Euler's one-socket eighth repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798483066632029) and the [24-address Hadamard chart](https://github.com/eliottcassidy2000/each-problem/commit/1be949a718b3ee264ff7fd5139385d24e7b8e928).

For p>3 prime p≡3 mod4 let χ be the Legendre symbol, h=h(−p), and S(u/m)=Σ_(1≤a<pu/m)χ(a), with p coprime to the denominator. Reflection identifies fractions u/m and 1−u/m. We prove the exact *formal rank* of primitive observations and the minimum number of additional physical grid sockets needed to recover every primitive even-character twist. This is not a claim that distinct arithmetic class numbers are algebraically independent.

## Corrected 24 socket and general formula

The eighth primitive sum is S(1/8)+S(3/8)=(5−χ(2))h/2 (the Euler message's factor 4−χ(2) is an off-by-one). Since difference is h(−8p)/2, the repaired formula is
h(−8p)=(5−χ(2))h−4 S(3/24).
At p=19 this gives 6; at 43 it gives 10, consistent with the exact previous examples. The gcd=3 lane is indeed the right repair.

For general fixed N≥3 coprime to p, let ψ range over the even characters of U_N. Write ψ_f for its primitive character of conductor f|N. Define the finite twist variable
T_ψ=−(pf)^(-1) Σ_(1≤n<pf) n χ(n) ψ_f(n).
For the principal character f=1, T=h. For real nonprincipal even primitive quadratic ψ_f with fundamental discriminant f>0, T=h(−pf) by the [Dirichlet class-number formula](https://janschuetz.perso.math.cnrs.fr/lehre/ANT.pdf#page=81). For complex ψ we keep the exact weighted finite sum, which can be complex; conjugate channels are paired.

If m|N and f|m, the primitive-cut Fourier coefficient for the induced character on U_m is
F_m(ψ)=Σ_(u unit mod m) ψ_f(u) S(u/m)
= 1_[ψ=1] φ(m)h − T_ψ · E_(m,f)(ψ) / [χ(m)ψ_f(p)],
E_(m,f)(ψ)=∏_(q|m, q∤f)(1−χ(q)ψ_f(q)).
Proof. Relabel n=mb+pu as in the previous 24 proof. The weighted sum over 0≤n<mp with induced character χψ equals
mp χ(m)ψ_f(p) [F_m(ψ)−1_[ψ=1] φ(m)h],
using the negative character's weighted b-shift. The sum at modulus mp is also (m/f) times the primitive sum at pf, with factors (1−χ(q)ψ_f(q)) from excluding multiples of primes q|m not f. This follows directly by inclusion-exclusion: periodic weighted sums across d copies of a zero-total character multiply by d, and the sum restricted to multiples of q multiplies by q times the character value at q, while the period count divides by q. Divide by mp. No analytic continuation needed.

Only even characters survive reflection; Fourier inversion on U_m gives
S(u/m)=φ(m)^(-1) Σ_(ψ even,f|m) conjugate(ψ_f(u)) F_m(ψ).
Consequently the primitive N-grid observation has a diagonal Fourier transform: each nonprincipal twist is lost precisely when some omitted prime factor q|N,q∤f satisfies χ(q)ψ_f(q)=1. The principal twist is lost only if φ(N)−χ(N)E_(N,1)=0. Thus the exact formal rank defect is the number of lost channels, counting conjugates as two real dimensions.

## Exact minimum number of added sockets
Every nonprincipal lost mode appears with nonzero multiplier in its primitive conductor f lane, since E_(f,f)=1. The half cut (denominator2 if N even) recovers the principal mode; for odd N use any prime divisor q|N: φ(q)−χ(q)(1−χ(q)) is q−1 if χ(q)=1 and q+1 if χ(q)=−1, always nonzero. Thus the **entire** N-grid (all divisors, not only units) spans all formal even-character twist coordinates. If primitive N-grid has nullity d, at least d additional real cut readings are necessary, and exactly d suffice: extend its row space to full rank with d actual grid rows. The required denominator need not increase. This is a general exact rank statement; it does not assume class-number independence.

## The 120-address chart
Let N=120=8·3·5, |U_N|=32. It has 16 even-character channels. Set ε=χ(2), η=χ(3), ζ=χ(5), assume p>5. The even characters can be described by χ_(-4)^a χ_8^b χ_(-3)^c θ_5^k, where a,b,c∈{0,1}, k∈{0,1,2,3}, a+c+k even, and θ_5(2)=i.

Only real quadratic twists can vanish: a genuinely complex mode has k odd, hence conductor divisible by 5, and at any omitted prime 2 or 3 its value is ±i, which cannot cancel a real χ(q). Every lost quadratic mode has conductor from {5,8,12,24,40}. The principal one never vanishes at 120, since φ=32 and the product correction has modulus≤8.

The table lists exact lost conductors (each occurs once), and one smallest-lexicographic set of nonprimitive numerator sockets k /120 that restores them. These sets have minimum cardinality equal to nullity.

| ε | η | ζ | lost conductors | added numerators k |
| - | - | - | - | - |
| − | − | − | 5,8,12 | 5,15,24 |
| − | − | + | 5,8,24 | 3,5,24 |
| − | + | − | 5,8,12,40 | 3,5,8,10 |
| − | + | + | 5,24,40 | 3,5,8 |
| + | − | − | 5,8,12 | 3,5,15 |
| + | − | + | 5,8,24 | 3,5,6 |
| + | + | − | 8,12,40 | 3,5,10 |
| + | + | + | 24,40 | 3,5 |

Verification is small and exact. For each lost f, use its quadratic ψ_f. At a candidate k, reduce k/120=u/m; the row on missing coordinates, up to nonzero row/column signs and a row scale φ(m), is entry 0 if f∤m, else ψ_f(u) E_(m,f)(ψ). In the stated column order the matrices of chosen rows are respectively
[[0,0,1],[0,1,0],[1,0,0]],
[[0,2,0],[0,0,1],[1,0,0]],
[[0,0,0,1],[0,2,1,0],[2,0,0,0],[0,0,1,0]],
[[0,0,1],[0,1,0],[2,0,0]],
[[2,0,0],[0,0,1],[0,1,0]],
[[2,2,0],[0,0,1],[2,0,0]],
[[0,0,1],[2,1,0],[0,1,0]],
[[0,1],[1,0]].
Every matrix has nonzero determinant. The lost-conductor sets follow by substituting values of the five quadratic characters at omitted primes. Thus at the 120 grid, 12 to 14 of 16 even modes are natively visible (depending on the three local signs), and exactly two to four extra nonprimitive cuts suffice. The restored channels are literal imaginary-quadratic class numbers h(−fp), not just binary flags.

This gives an exact 120-address echo of the archive's six-by-twenty and five-by-twenty-four decompositions, while keeping the tensor carrier honest: the missing modes arise from Euler factors, not from the group orders. No implication for tournament counts, the five Fermat primes or Pollock follows.
