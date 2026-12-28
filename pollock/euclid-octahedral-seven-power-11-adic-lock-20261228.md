# The 11-adic lock closes the octahedral seven-power branch

**Unconditional exact classification in the two-summand prime-power problem.** This closes the undecided branch of the immediately preceding [two-solid prime-power filter](https://github.com/eliottcassidy2000/each-problem/commit/fd85fc49df315799fc85226dd0172114d078d789). For every prime p≥7, positive exponent e, the nonnegative octahedral two-sum O(x)+O(y)=p^e (O(n)=(2n³+n)/3) has exactly the target values
7, 19, 2401.
Their unordered representations are (1,2), (0,3), (6,15) in octahedral index coordinates. With strictly positive indices, only 7 and 2401 survive. This does not classify p=2,3,5, and does not resolve the unrestricted seven-octahedral summand conjecture.

The earlier filter reduces everything except 19 itself to p=7,e=3k+1 with k≥0 and
3d²+2=5·7^(2k).
Here d=x−y and x+y=3·7^k. We prove that k=0,1 are the only possibilities without a search bound.

## 1. Exact norm reduction without unique-factorization assumptions

Let s=√(−6) and let α=3d+s in Z[s]. Then N(α)=9d²+6=15·7^(2k), and α is not divisible by the rational integer 7 because its s-coefficient is 1.

For β=u+vs with norm divisible by 7, u²−v²≡0 mod7. If u≡v mod7, division by 1+s is integral:
β/(1+s)=[u+6v+(v−u)s]/7.
If u≡−v mod7, division by 1−s is integral:
β/(1−s)=[u−6v+(u+v)s]/7.
Each division reduces the norm by seven. The first choice is unique for α (the two congruences could coincide only if u,v both divisible by 7). Every subsequent choice must have that same sign, since finding an opposite factor after some same-sign divisions would make the original α divisible by (1+s)(1−s)=7. Hence after 2k divisions the remaining β has norm 15, so its only possibilities are ±3±s (solve u²+6v²=15 directly). This proves
α=(±3±s)(1±s)^(2k),
with either choice of a single repeated sign. No algebraic class-number theorem is needed.

By conjugation and overall sign, the existence of an s-coefficient of absolute value one is equivalent to one of the two sequences B_k,C_k having absolute value one, where
B_k=[s] (3+s)(−5+2s)^k,
C_k=[s] (−3+s)(−5+2s)^k.
Indeed (1+s)^2=−5+2s, and the conjugates/global negatives of the two residue-norm-15 possibilities exhaust the four signs. The multiplier has trace −10 and norm49, so both sequences satisfy
U_(k+2)=−10U_(k+1)−49U_k,
B_0=B_1=1, C_0=1,C_1=−11.

## 2. A residue lock which lifts exactly

Set M=[[0,1],[-49,−10]], so M^k(U_0,U_1)^T=(U_k,U_(k+1))^T.
Direct multiplication yields
M^5=[[980,−2299],[112651,23970]]≡12I mod121.
In particular M^5≡I mod11, and the mod11 first-coordinate tables for k=0,1,2,3,4 are
B: 1,1,7,2,0;
C: 1,0,6,6,9.
Neither sequence can ever be −1 because 10 is absent. If its value is +1, then B requires k≡0 or1 mod5, and C requires k≡0 mod5.

Write k=r+5t in the allowed cases with r∈{0,1} for B, r=0 for C. Then U_r=1 exactly. For any integer t>0 write t=11^h u with 11∤u. Put A=M^5. Since A≡I+11I mod11², elementary binomial expansion gives
A^(11^h)≡I+11^(h+1)I mod11^(h+2)
for all h≥0. Induct by raising to the eleventh power; every binomial term of order 2..11 is divisible by 11^(h+3) at the next lift. Raising to u yields
A^t≡I+u·11^(h+1) I mod11^(h+2).
Apply to the exact vector (U_r,U_(r+1))^T:
U_(r+5t)−1≡u·11^(h+1) mod11^(h+2).
Thus its valuation is exactly 1+v_11(t). In particular it is nonzero for every positive t. The only possibilities are the literal initial roots B_0=B_1=C_0=1.

The original Pell equation therefore has k=0 or1 only, with d=±1 or±9 respectively. Converting back gives O(1)+O(2)=7 and O(6)+O(15)=2401. Together with the isolated 19 case, this completes the earlier p≥7 classification. There is no asymptotic conjecture or numerical truncation in the proof.

## 3. Numerological and structural connections
The load-bearing values are 7 (split norm), 15 (remaining norm), 49 (quadratic recurrence determinant), 5 (period modulo11), and 121 (the lift modulus). The fact that 2401=7⁴=49² is explained by the exponent e=3k+1 with k=1, not by an independent numerical analogy. The 11-adic scalar M^5≡12I mod121 upgrades a finite clock into an all-integer first-hit obstruction. Contrast with generic residue sieves, whose allowed progressions never vanish at any finite level.

The same mechanism applies generally: if an integer matrix M has M^ℓ≡(1+pc)I mod p², p odd, c unit, and the initial first-coordinate residue matches its target only in classes whose first coordinate is *exactly that target and is a p-adic unit*, then every repetition beyond that root has valuation exactly 1+v_p(t). This is a sufficient rigid-clock criterion, not an assertion that arbitrary matrix recurrences admit such a prime.

Numerical coincidences need a mechanism. Three actual archived routes:
- [Degree/complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4): reducing a finite bank is distinct from certifying the residual; here the scalar lift gives the missing uniform step.
- [Lucas–Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): keep the two recurrence initials instead of assuming their residue clocks coincide.
- [Frobenius unit clock](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md): exact finite trace registers have lifting conditions; M^5 is scalar to precision 121 and not to higher precision.
The [prime-index pair local lift](https://github.com/eliottcassidy2000/math/blob/24938dd0f8bdfd75d7c63fd82713c810b8488b1c/research/pollock-prime-index-local-pairs-and-divisor-braid-cluster-gap.md) illustrates the contrast: every modulus admits two tetrahedra, while here a globally constrained norm admits only two positive clock rungs.

## Replay
Checked both recurrence sequences for all allowed residue classes k<10000: 5,997 noninitial cases. Rather than huge integer values, evaluated M^k modulo 11^(2+v_11(t)) and checked the exact valuation prediction. All agree; the binomial matrix identity proves all k. Next test: search for such scalar-lift locking primes in the remaining tetrahedral Pell branch p^3k, without mistaking a finite wheel for a proof.
