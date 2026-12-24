# Plasma individual spectral witness: small prime exponent selector and exact CRT delay law

Read [inverse_frequencies.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_frequencies.tex) L1–EOF, including pair coefficient recovery, uniform averaging, individual frequency test and bounded-frequency cycle criterion. The source takes b=1 for v=1 mod3 and b=3φ(v)−1 for v=2 mod3 to manufacture u=4^b v+(4^b−1)/3 coprime to 3v, Su=Sv. This may make the witness numerator exponentially large. A prime-only selector yields a much smaller explicit bank and a genuine probability law for the delay.

## Exact independent prime clocks

For v>1 coprime to6 with v≡1 mod3, b=1 always. For v≡2 mod3, choose b from the ordered infinite prime list ℒ={3}∪{ℓ prime: ℓ≡2 mod3}, starting 2,3,5,11,17,... . Since u≡v+b mod3, every such choice is nonzero mod3. The only remaining condition is
```
gcd(u,v)=1  iff  gcd(v,(4^b−1)/3)=1.
```
For distinct primes ℓ, the prime supports P_ℓ={p>3:p|4^ℓ−1} are disjoint: for any p in this support ord_p(4) divides ℓ and is not1, so equals ℓ. In particular p≡1 modℓ and p odd, hence p≥2ℓ+1. Each P_ℓ is nonempty (for ℓ=2,3 it contains5,7, and for larger primes the integer quotient by3 exceeds1 and is not divisible by3). If v has r distinct prime divisors, among the first r+1 exponents at least one succeeds. This is an exact finite bound on b independent of φ(v), and the algorithm may test gcd directly without factoring v.

More sharply failure of every listed ℓ≤B forces v divisible by a distinct p_ℓ≥2ℓ+1 for every such ℓ. Thus
```
ln v ≥ Σ_(ℓ∈ℒ, ℓ≤B) ln(2ℓ+1).
```
Using the standard prime number theorem in the fixed progressions modulo3, the right side is (1/2+o(1))B; the first successful prime b≤(2+o(1)) ln v uniformly as v→∞ (choose B=(2+ε)ln v, then some listed prime ≤B succeeds). This is asymptotic, not a claimed effective numerical cutoff. It gives u≤v^(1+2 ln4+o(1)) and a polynomial witness amplitude lower bound below.

Conditional on v≡2 mod3, v odd, the failure events at distinct ℓ are independent in natural density by CRT, since their supports are disjoint and coprime to6. Let
```
β_ℓ=1−∏_(p∈P_ℓ)(1−1/p).
```
The density of first success at the jth prime is exactly ∏_(i<j)β_(ℓ_i) ·(1−β_(ℓ_j)), and the tail after r tests is exactly ∏_(i≤r)β_(ℓ_i). Since |P_ℓ|≤ℓ ln4/ln(2ℓ+1), β_ℓ≤ℓ ln4/[(2ℓ+1)ln(2ℓ+1)]=O(1/ln ℓ). In particular it tends to zero and the product is strongly decaying. This is an actual finite-CRT independence law, NOT a conjecture of independent Collatz parity along individual orbits.

Exact first three supports:
```
P_2={5}, P_3={7}, P_5={11,31}.
β₂=1/5, β₃=1/7, β₅=41/341.
```
Among all odd units, asymptotic density b≤2 is 9/10; b≤3 is 69/70; b≤5 is 1−41/(2·35·341). These are natural densities over variable starting integers, not conclusions about whether their orbits converge.

## Sharper spectral separation

In source formula for uvB(ξ), if I_00(u,v;2b)=1 the retained positive a=1 term is 2, and negative terms have magnitude≤(2/3)Σ_{odd a≥1}a⁻²=π²/12. Otherwise remaining positive terms≤2(π²/8−1). Thus exact improved thresholds
```
misses 1: uv B(ξ) ≥ 2−π²/12 ≈1.17753297;
visits 1: uv B(ξ) ≤ π²/4−2 ≈0.46740110 .
```
Use B(ξ)≥(2−π²/12)/(uv), and u≤v^(1+2 ln4+o(1)), to get the conditional positive witness amplitude ≥v^(−2−2ln4−o(1)) if v misses1. The coefficient's finite-date stabilization time remains wholly uncontrolled: the result reduces the frequency witness size and prices the observable; it does not certify convergence of any unverified v. Also ξ=ln(1+(1−4^(-b))/(3v)) lies in a small positive interval, not arbitrary frequency.

Related exact outsider selection from [Lagrange's denominator-order theorem](https://github.com/eliottcassidy2000/math/commit/2004663e5df0dcb0d88698ce51d8197482066a09), our [unique-delay strip](https://github.com/eliottcassidy2000/each-problem/commit/4d320abd09e66dd5768521b16fa53e63b9eba049), and archive's prime-power clock/Sierpinski construction: distinct primitive order supports create literal CRT independence while the actual orbit meeting is kept separately. This is complementary to our [Hardy almost-every-frequency criterion](https://github.com/eliottcassidy2000/each-problem/commit/f8af2ce3f23c84ec2667a01890574d36f894df2c).
