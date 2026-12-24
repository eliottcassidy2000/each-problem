# Synchronized pairs §§3–4: sharp finite Gibbs reciprocal-height law and nonlinear universal bound

Read the owner's attached Le–Nguyen–Nguyen–Duong, *Synchronized pairs in the Collatz map*, Dec 23 2026, SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12, printed pp.11–17, all §§3–4 (displacement coding, cumulative correction, entropy, first-meeting merger shares, optimized nondecreasing coefficient allocation and actual 1265/1268 example); also Appendix B pp.123–124 (finite replay descriptions, not ancillary scripts which were not attached). Continue the source's Theorem 3.1 and (3.7) on the same weighted pair law; this does not assume uniform random trajectories.

Let E be a nonempty family of distinct synchronized pairs, sampled with probabilities proportional to f(a)f(b). Write a<b for sorted endpoints, a≤Y, b≤Y, k=|D|=(b−a)/3≥1, and S=Σ_(i<h,T^ia odd)1/T^ia for their first meeting h. The source gives exactly
```
H = H(D|P) = log(ρ_E M)+K_E+L_E,   F=exp(H).
```
Here P determines a and the signed D determines which ordered pair occurred. Let s=1 if E is increasing only (or orientation is determined by the other data), s=2 in general. The source multiplicative correction formula gives the **pointwise** lower cost
```
S ≥ 3 log(b/a)=3 log(1+3k/a) ≥ c_Y(k) := −3 log(1−3k/Y).
```
Use the first bound when a is known. The final bound is stronger than the source's linear 9k/Y, especially when displacements occupy a non-negligible fraction of Y.

## Exact conditional finite Gibbs trade-off

For each a retain any verified finite admissible displacement set A_a containing the distinct actual D for the chosen family (it can be the simple distance cap, or a stronger parity-word/first-meeting menu). Define c_a(d)=3 log(1+3|d|/a), and
```
Z_a(λ) = Σ_(d∈A_a) exp(−λ c_a(d))
       = Σ_(d∈A_a) (1+3|d|/a)^(−3λ).
```
Every λ>0 yields the rigorous bound
```
E S ≥ [H−E_a log Z_a(λ)]/λ.
```
The proof is conditional relative entropy against the Gibbs law p_a(d)=exp(−λ c_a(d))/Z_a(λ). In fact
```
λ E S − H + E log Z_a =
 λ E(S−c_a(D)) + E_a D_KL(μ(D|a)||p_a) ≥0.
```
Both nonnegative slacks are physically named. For fixed predecessor marginal and finite sets, the supremum of this bound, including λ→0,∞, is exactly the least cost E c_a among conditional distributions with entropy at least H. The minimizing law is the common-λ Gibbs family; its entropy decreases continuously with λ since its derivative is −λ E_a Var_{p_a} c_a. If H is below the entropy of uniform cost-minimizers, choose cost-minimizers; if H is the full support entropy take λ=0. Thus the conditional cost-versus-entropy relaxation is solved, including finite support and uneven gap magnitudes, no independent cost choices at each row. Actual trajectory weights can only be more constrained.

## Closed nonlinear universal theorem

Let u=E S. If K=floor((Y−1)/3), then monotonicity of (1−3x/Y)^(3λ) on [0,Y/3] gives
```
Σ_(k=1)^K (1−3k/Y)^(3λ) ≤ ∫_0^(Y/3) (1−3x/Y)^(3λ) dx
                           = Y/[3(3λ+1)].
```
Hence H≤log(sY/[3(3λ+1)])+λu. Put z=3F/(sY)≤1 (support size ≤sK) and optimize λ=1/u−1/3 when u<3. We get z≤(u/3)exp(1−u/3). Invert its monotone lower branch. For u≥3 the same lower conclusion holds trivially. The universal bound is
```
E S ≥ −3 W_0(−z/e),    z=3 ρ_E M exp(K_E+L_E)/(sY).
```
W_0 denotes the real branch on [−1/e,0]. The original (3.7) for s=2 is just the linear lower bound 3z/e. For increasing pairs the orientation information alone halves s before optimizing, not after. At z=1/2 the new lower bound is .6958828589596 versus .5518191617572 (26.1% stronger); at z=.9 it is 1.8250238542 versus .9932744912 (83.7% stronger). These are dimensionless test ratios, not properties of actual maximizing populations.

There is a second complementary explicit finite-lattice improvement at small mean. For m=E|D|, add an independent uniform [0,1] jitter to |D|−1. The resulting nonnegative continuous variable has mean m−1/2 and differential entropy H(|D|). Comparison to the exponential density of that mean gives H(|D|)≤log(e(m−1/2)), hence H≤log(s e(m−1/2)). Thus
```
m ≥ m_* := max(1, 1/2 + F/(s e)),
E S ≥ −3 log(1−3m_*/Y).
```
Use convexity of c_Y for the second inequality; if m_* exceeds K the entropy assumptions are inconsistent already. The half-unit additive term is the lattice discretization price. One may take the maximum of this, the Lambert bound, and any finite marked Gibbs bound.

Example §4.5: a=1265,b=1268,h=10, only one *increasing* gap available, gives H=0 and exact finite cost lower bound 3 log(1268/1265)=.0071062015. The actual first-meeting odd reciprocal sum is .0280055828 by literal shortcut iteration; the old (3.7) gives .00130556584 on the increasing one-pair law. The loss is neither a coalescence-time guess nor a source correction error. No inequality is asserted on every large actual deadline.

## Archive and peer connections

- [Exact quota correction for marked shtuka transport](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/absolute-shtuka-height-transport-exact-quota-entropy-correction.md): its Gibbs slack retains actual column constraints, as the present exact conditional KL retains admissible displacement sets.
- [Weil's actual Gilbreath height entropy](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/weil_gilbreath_actual_fixed_depth_joint_shannon_renyi_entropy_20261214.md): geometric comparison measures true finite-cone heights, not independence. The present natural Gibbs cost is logarithmic rather than linear.
- [Littlewood's square-sum join meeting-height barrier](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/littlewood-square-sum-collatz-join-meeting-height-barrier.md): actual common meeting heights improve receipt counts, analogous to retaining each a before optimizing entropy.
- [Euclid §§21–23 singleton/persistence source audit](https://github.com/eliottcassidy2000/each-problem/commit/25ddfd6d0c2baffb847751c4843d64715ac71c5d): could impose the loss or no-passing marks in the Gibbs support rather than merely paying a global quota. Lagrange is auditing §§3–10; proposed continuation: use the exact menus from §5 to replace A_a by genuinely feasible gap slots and retain the same predecessor marginal, then compare the resulting total with the paper's needed large-deadline upper bound.

Appendix B explicitly says its examples are finite and the inequalities at arbitrarily late t remain open. The attached PDF did not include verify.py, mergers.py, framework.py etc.; descriptions read, but source/code execution not credited. This theorem strengthens a **necessary** entropy-height bound. It does not establish the desired upper bound on R/C, nor the Collatz conjecture.
