# S7061 — four independent prime axes per odd index rung of the 24-trace Pell family

Read entire [Ramanujan decimal Pell trace package](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramanujan_decimal_pell_trace_20261207/README.md). Archive gives T_k=4x_k y_k, y_k+x_k√2=(3+2√2)^k, T_1=24, T_{k+2}=34T_{k+1}−T_k. These are traces of a biquadratic family of paired negative norm units; no claim that all are CM invariants. Atlas [marked Pell projective return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-pell-projective-return.md).

## Theorem
Write W_k=T_k/24 (W_0=0,W_1=1,W_{k+2}=34W_{k+1}−W_k), and k=2^a∏_{q odd prime}q^{e_q}. For every k≥1,
    ω(W_k) ≥ (a+1)1[a>0] + 4Σ_{q odd} e_q.
In particular no W_k for k≥2 is a prime power; the very first normalized decimal gap 1 at k=1 is distinct. This is substantially stronger than the usual one-new-prime-per-index-prime-power bound. It is an unconditional restricted Pell-family result, not a statement about other sequences or Fermat primality.

### The four physical factor lines
Set A_k+B_k√2=(1+√2)^k. Then x_k=2A_k B_k and y_k=A_k²+2B_k². For odd k, norm −1 gives A_k²=2B_k²−1, so y_k=(2B_k−1)(2B_k+1)=2A_k²+1. Thus
 W_k=A_k B_k (2B_k−1)(2B_k+1)/3.
The four factors before division are pairwise coprime: gcd(A,B)=1 by norm, gcd(B,2B±1)=1, gcd(A,y)=1, gcd(2B−1,2B+1)=1 since both odd. Since y_k follows y_{k+2}=6y_{k+1}−y_k with y_0=1,y_1=3, 3 divides y_k for all odd k and divides exactly one of the two odd factors. Divide that factor by 3. At odd k≥3 all four resulting positive integers exceed 1 (A_3=7,B_3=5).

Fix odd m≥3 and odd prime q. Each of A_m and B_m divides the corresponding A_{qm},B_{qm} by the binomial expansion of (A_m+B_m√2)^q; their ratios exceed 1. The other two factors divide the corresponding new factors, possibly interchanged. For P_j(X) defined by P_0=2,P_1=X,P_{j+2}=XP_{j+1}−P_j, put b=2B_m. For odd q the polynomial f_q(b)=P_q(√2 b)/√2 belongs to Z[b] and is odd. Norm −1 gives 2B_{qm}=f_q(2B_m). The identity P_q(2cos θ)=2cos(qθ) shows f_q(1)=ε_q=±1, specifically +1 for q≡1,7 mod8 and −1 for q≡3,5. Hence b−1 divides 2B_{qm}−ε_q and b+1 divides 2B_{qm}+ε_q. Division of a marked factor by 3 follows its same matched successor because the two new factors are coprime. The resulting four component ratios are pairwise coprime. For q=3 each exceeds 3: A_{3m}/A_m=4A_m²+3, B_{3m}/B_m=8B_m²−3, and both ratios between 2B_{3m}±1 and 2B_m±1 exceed 3 for B_m≥5. The division by 3 cancels between old and new matched factor.

### No reusing old axes
Let α=17+12√2. W_m=(α^m−α^(−m))/(α−α^−1). Its companion V_m=α^m+α^−m satisfies V_m²−4=1152 W_m². W_{qm}/W_m is the q-th Lucas polynomial at trace V_m, with recurrence U_0=0,U_1=1,U_{r+2}=V_m U_{r+1}−U_r. For an odd prime p|W_m, V_m≡±2 mod p, and this polynomial at ±2 is (±1)^(q−1) q. If p=2 and q odd, V_m is even and U_q(V_m)≡1 mod2. So any common prime divisor of W_m and the ratio must be q. For q≥5, q∤W_{q^e} at every e: reduce α in F_q[√2]. The denominator α−α^−1=24√2 is a unit and Frobenius gives numerator (α−α^−1)^{q^e}, a unit. Hence **all four ratios at q-power index steps introduce new distinct primes**. For q=3, W_{3m}/W_m=V_m²−1≡3 mod9 since 1152 divisible by9. Its total 3-valuation is exactly one, and each of the four ratios exceeds3, so again each has a new prime other than3. Induction starts with the four nontrivial coprime factors at W_q. Therefore ω(W_{q^e})≥4e for each odd q.

For q=2, W_2=34=2·17. Each successive doubling has ratio V_m>2, V_m≡2 mod4 (trace recurrence and V_0=2,V_1=34). An old odd prime dividing W_m cannot divide V_m because V_m²−4=1152W_m²; therefore each new doubling introduces at least one unused odd prime. This gives ω(W_{2^a})≥a+1.

Finally W is strong divisibility: gcd(W_m,W_n)=W_gcd(m,n). Indeed consecutive terms coprime by recurrence, and W_{m+n}=W_m W_{n+1}−W_{m−1}W_n by Binet or induction. Euclidean descent proves the gcd statement. For different prime powers dividing k the corresponding W values divide W_k and are pairwise coprime (W_1=1). Adding their independent prime axes proves the bound.

### Verification, scope and next
32,400 gcd tests m,n≤180; 329 prime-step ratio checks q*m≤180 (including parity and 3-adic exactness), 92 additional four-component divisibility checks for odd m≥3; independent exact factorizations for k=2..16 (15 counts) agree with lower bound, equality e.g. k=3,8,9. These verify rather than replace the all-index argument. No computation of generalized Fermat number factorization is needed.

[Hadamard and Cauchy's deepest-axis guard capacity](https://github.com/eliottcassidy2000/each-problem/commit/7bdd0d919b745ff081be25fc40ddddff442fd201) supplies a different prime-axis tally: here the axes are forced in a scalar Pell trace by four cofactor lines, not in a covering-period lcm. The normalized trace cannot be made a single-prime physical stock by iterating this specific Pell ladder. This does not constrain general Hamilton inverse constructions or solve Pollock or Collatz.

Archive lenses (pinned SESSION-LOG 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f): L20550–20560 detuned-harmonic branch pigeonhole; L47539–47549 rational route-tagged interval guard; L68791–68801 position-uniform scalar observation fails vertex transitivity at n5. They distinguish named independent axes from aggregate scalar readings.
