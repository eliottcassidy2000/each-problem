# Fermat spinor gate: a single Jacobi-negative order guarantees the second branch (S5990)

Pinned source: [Fermat spinors, Platonic order-five gate, and Petersen](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_bott_petersen_spinor_gate_20261209/README.md). Its order-three and order-five gates could miss all components of a composite Fermat number. Adjacent [Fermat triangle bands and Petersen spin atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_dyadic_triangle_bands_petersen_spin_20261209/README.md) gives the Gaussian orientation-mask geometry and lowest dyadic band. We combine that with an exact order witness, not a search for some prime factor in an active residue class.

**Theorem.** For N=F_j=2^(2^j)+1, j≥2, any unit c with Jacobi symbol (c/N)=−1 gives the following exact dichotomy. If N is prime, ord_N(c)=N−1. If N is composite, r=ord_N(c) is even and gcd(c^(r/2)−1,N) is a proper unitary divisor. In particular c=3 always qualifies. The second primitive Pythagorean spinor at hypotenuse N can then be obtained by the archived Gaussian conjugate-packet switch. This is a universal *order-known* certificate, including composites missed by both 3- and 5-rotation tests. It does not give a way to find exact multiplicative order without work, nor establish compositeness for all j≥5. The usual order-to-factor observation is standard; the additional statement is the no-failure Jacobi-negative condition for this Fermat geometry and its exact spinor mask law.

## 1. Why the half-order cannot be all-minus

Write N=∏p_i^e_i and t_i=v2(p_i−1), T=min t_i. For j≥2 all p_i≡1 mod 2^(j+2) (as in the source). Fermat numbers are not proper prime powers, so a composite has at least two distinct factors. Indeed an odd prime divisor of the exponent would give an odd geometric-series factor of N−1, a power of two, while an even exponent is impossible since N is strictly between consecutive squares X² and (X+1)² with X=2^(2^(j−1)). In particular each p_i<N and T<2^j=v2(N−1). Expanding N=∏(1+2^t_i u_i)^e_i modulo 2^(T+1) gives

sum_{i:t_i=T} e_i ≡0 mod2.

For a unit c let k_i=v2(ord_{p_i^e_i}(c)); by the cyclic unit group at odd prime powers, k_i=t_i iff the local Legendre symbol is −1. The same 2-adic order is obtained mod p_i because the principal-unit kernel has odd order. Thus the Jacobi-negative condition is exactly odd parity of e_i over indices k_i=t_i. It forces k=max k_i≥1. Write r=ord_N(c). At component i, c^(r/2) is −1 iff k_i=k, and +1 otherwise: the odd part of its order divides r/2, and the 2-part either loses its last halving or not. All-minus would require all k_i equal. Then k≤T. If k<T all local Legendre signs are +. If k=T the only negative ones occur on the minimum-depth components, whose summed exponents are even. Both contradict the Jacobi symbol. All-plus is ruled out by definition of r. The half-order therefore selects a nonempty proper set of prime-power packets, and the gcd is their complement. For prime N its cyclic group has order 2^(2^j); every quadratic nonresidue is a generator.

For c=3, quadratic reciprocity for the Jacobi symbol gives (3/N)=−1 since N≡5 mod12. The prime/composite dichotomy thus uses one fixed base, with no choice of 3- or 5-active factor. Even if only an exact odd multiple of the odd part of r is known, powering c by that multiple leaves the same 2-order vector; repeated squaring to its last nonidentity stage gives the same cut. One must not omit that order information: merely applying the usual Pépin exponent gets a compositeness test, not necessarily the unitary divisor.

## 2. Full distribution of that marked cut

The following counts are over uniformly sampled units, conditional on Jacobi-negative. They explicitly retain each packet, not just the scalar order. Since N is nonsquare (there is an odd exponent e_i), exactly half the units qualify. Independently in each factor, with t_i=t, the possible valuations k_i have probabilities 2^(−t) at 0 and 2^(k_i−1−t) at k_i≥1. Let a prospective nonempty max set S at level k≥1. Reject if some selected i has t_i<k. Let L={i:t_i<k}. All indices in L are unselected, have unconstrained local orders; all indices outside L carry a probability factor 2^(k−1−t_i), whether selected (equal to k) or not (strictly below k). Among indices outside L the Legendre-minus set is exactly S∩{i:t_i=k}. Among L the Legendre bits are independent fair bits. Thus

P(max set S at k | Jacobi−) = 2 * prod_{i notin L} 2^(k−1−t_i) * H,

where H=1/2 if L contains an odd e_i, and otherwise H is the indicator that sum of e_i over S∩{t_i=k} is odd. Sum over k to obtain the distribution of this subset; add its complement to obtain the distribution of the unsigned primitive spinor. The admitted max sets are never all indices by the preceding proof.

**Uniform lowest-band case.** If all t_i=j+2, the only admissible max level is k=j+2, and S ranges uniformly over the 2^(r0−1) subsets with odd sum of e_i (r0 is the number of distinct primes). Their complements also have odd sum. The adjacent archived Gaussian quartic criterion says each odd-exponent packet then has slope valuation 2, and conjugating exactly an odd number of these packets gives even Euclid parameter valuation exactly 3. The map of these subsets modulo complements is bijective onto the 2^(r0−2) lowest-band primitive spinors, with even leg valuation 4. In other words the fixed Jacobi-negative order gate and the lowest Gaussian valuation band agree as actual marked objects, and the distribution is exactly uniform on that band. More generally if t_min=j+2 and at least one minimum-depth exponent is odd, every lowest-band mask is attainable by a Jacobi-negative input: prescribe k_i=t_min on S and k_i<t_min elsewhere, independently by CRT. Additional higher-depth masks can arise when the max level is larger. No independence between local *Gaussian slope* values is assumed.

This exact conditional-mask formula was checked over 2,000 abstract 2-primary profiles with two through four factors, depths 1–4, admissible exponent parity, and 277,340 valuation patterns. No abstract profile is asserted to come from an actual Fermat integer.

## 3. Actual F5 and F6 controls

Using the known factors from the source, trial factor p−1 and reduce orders by prime divisors; all calculations use integer modular powering.

| j | p,q | ord_p(3) | ord_q(3) | global order r | gcd(3^(r/2)−1,N) |
|---:|---|---:|---:|---:|---:|
| 5 | 641, 6700417 | 640 | 558368 | 11167360 | 6700417 |
| 6 | 274177, 67280421310721 | 4896 | 67280421310720 | 10293904460540160 | 274177 |

Their local maximal unit exponents have valuations 7,7 and 8,8 respectively. The base-3 order valuations are 7,5 and 5,8, so exactly one packet is reversed in each. The unitary divisors are complementary to the source's order-five active factors; conjugating complementary packets gives the same unsigned primitive triangle, precisely the source's second spinor. The full order exponent therefore recovers the identical noncanonical geometry without requiring a Platonic-active component.

Replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pow=(a,b,m)=>{let z=1n;while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n}return z};
function fac(n){let out=[];for(let d=2n;d*d<=n;d+=(d===2n?1n:2n)){if(n%d)continue;while(n%d===0n)n/=d;out.push(d);}if(n>1n)out.push(n);return out}
function order(a,p){let h=p-1n;for(let d of fac(h))while(h%d===0n&&pow(a,h/d,p)===1n)h/=d;return h}
for(const [p,q] of [[641n,6700417n],[274177n,67280421310721n]]){let N=p*q,S=order(3n,p),T=order(3n,q),R=S/gcd(S,T)*T,b=pow(3n,R/2n,N),D=gcd(b-1n,N);console.log(String(S),String(T),String(R),String(D));if(D!==p&&D!==q)throw Error("cut");}
```

For independently checking the profile counts, enumerate t_i=1..4 and e_i mod2=0..1 for r0=2..4, reject all-even exponents or odd exponent sum on the minimum-depth set. Enumerate k_i=0..t_i with integer weight product(1 at zero, 2^(k_i−1) otherwise); retain odd parity of e_i at k_i=t_i, tabulate (max k_i, max set). Compute the formula above with denominator 2^(sum t_i−1) and compare exactly. This does not require enormous Fermat orders.

## Transfer dictionary

The global relation v2(N−1)>min v2(p−1) gives a parity conservation law at the first active depth. It has the same logical shape as a tournament row-parity deck or a Rule90 overlap where one marked bit is recovered only after accounting for every local component. Here the actual half-order element is a sign assignment, rather than a mere scalar moment; the 3-by-5 Petersen spin atlas and its Gaussian lower band correspond through the unitary split, not an identification of their group orders. Prior p²qr/F=U+S divisor boards and Ferrers guarded exponent boxes similarly distinguish prime-power packets and their multiplicities, and the old aliquot20 base9 phase decoder keeps one shared address across arithmetic layers. Germain's S177 named primitive-order receiver and recent Fermat S6113 multiplicity read suggest keeping the e_i parity instead of pretending the factors are all squarefree. This is a genuine universal implication from a known exact order but not the missing proof that there cannot be a sixth Fermat prime.
