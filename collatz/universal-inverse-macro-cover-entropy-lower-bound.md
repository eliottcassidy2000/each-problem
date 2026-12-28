# Entropy lower bound on every universal inverse-macro cover

The [exact finite macro cover and constant-prefactor bound](https://github.com/eliottcassidy2000/each-problem/commit/e535ce3d6174d5570fdd0d54d08521dbabdb01be) lead to a natural question: how close to the minimum possible even/odd cost can a strategy valid for ALL 3-adic unit inputs get? There is a strict information-theoretic lower barrier.

An inverse macro starts from a 3-adic unit m, uses K≥1 odd inverses and E≥1 even doublings, with all intermediate odd-inverse outputs integral units. Think of each odd inverse as (2^(j+1)m+1)/3 after j≥0 doublings. A macro word is (j_1,...,j_K), Σj_i=E. A universal ratio-a cover means that every unit has some finite admissible macro with E≤aK, endpoint again a unit. No bounded-length assumption is needed initially.

**Theorem.** Any universal ratio satisfies

(1+a) ln(1+a) − a ln a > ln 3.

In particular a>a_*≈0.6417941207724803, the unique positive equality root. The leading base 2(2/3)^(1/a) in the nearest-gap upper construction cannot be pushed to or below 1.06330182237 by a universal unit-cover argument of this kind. This is a barrier on the METHOD and not a lower bound on the actual nearest gap for the single negative root 1.

## Exact word-residue budget

For a fixed odd-inverse word with K odd inverses, successive inverse integrality conditions select one residue class modulo 3^K, or no admissible class if any intermediate unit condition fails. Equivalently the composition is (2^(E+K)m+C)/3^K, and since 2 is a unit the final integrality selects one class; the intermediate conditions can only shrink it. Of its three lifts modulo 3^(K+1), precisely two have unit final output when the base class is valid. Restricting the initial input to units, whose normalized Haar mass is 2/3 in Z_3, gives each word measure at most 3^(−K) in the unit population. There are exactly binom(K+floor(aK), K) nonnegative K-tuples of total even cost≤floor(aK), including the zero-cost word as harmless overcounting.

Each admissible finite macro is a clopen residue condition on the compact group Z_3^×. If they cover every unit, compactness provides a finite subcover, hence a maximum length L. Compose chosen macros until the total odd count first reaches a prescribed large K_0. The total is a length k in [K_0,K_0+L−1], total E≤ak, and the resulting word is still admissible. Thus the union bound on the whole unit group gives the necessary inequality

1 ≤ Σ_(k=K_0)^(K_0+L−1) binom(k+floor(ak), k) 3^(−k)

for every K_0.

For fixed a>0, Stirling's formula bounds the summand by C_a k^(−1/2) exp{k[(1+a)ln(1+a)−a ln a−ln3]}. If the bracket is negative OR zero, the finite-width sum tends to zero as K_0→∞. This contradicts coverage. The equality case is thus excluded as well as the subcritical ratios.

The current 6/5 cover is well above this entropy lower limit; it is an explicit constructive upper result, not an optimal policy theorem. Nor does the lower limit prohibit a faster path starting from the particular unit 2, or a non-universal method tailored to specific even budgets. It isolates an unavoidable three-adic address expenditure for strategies guaranteed at every unit. No convergence or uniform pointwise nearest-gap lower rate follows.
