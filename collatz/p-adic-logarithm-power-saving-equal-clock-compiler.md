# Power-saving equal-clock translation compiler from p-adic logarithmic forms

Improves the elementary [O(M/log M) positive F/G translation compiler](https://github.com/eliottcassidy2000/each-problem/commit/c7b14b2ca003436530f41596301a5c556c05b1ba) using a named classical theorem. For each fixed p=5 or 23 there exists an effectively computable δ_p>0 such that every translation mod M=p^a is attained by expanding words of a single common slope-one clock of length O_p(M^(1−δ_p)), using only F=(9h+19)/8 and G=(27h+65)/16. This is **unconditional given the published p-adic linear-forms theorem of Kunrui Yu**, not a new proof of that theorem and not a descent claim.

[Kunrui Yu, *p-adic logarithmic forms and group varieties II*, Acta Arithmetica 89 (1999), 337–378, Theorem 1, (1.2),(1.8),(1.9),(1.10)](https://bibliotekanauki.pl/articles/1390501.pdf). For two fixed p-units A=9/8,C=27/16, it gives a constant c_p>0 such that
[
 v_p(A^f C^g-1)\le c_p\log \max(3,|f|,|g|)
]
whenever the expression is nonzero. To meet the stated field condition (1.2), take K=Q(i) for p=5, where 5 splits and the ramification index is one, and K=Q for p=23≡3 mod4. Both A,C are p-units and independent (their two rational prime-exponent vectors have determinant −1), so nonzero (f,g) gives a nonzero expression. The logarithmic bound is exactly the fixed-height specialization of Theorem 1; its explicit constant, however large, suffices.

For the slope-one lattice Λ_a, any nonzero vector has v_p≥a, hence max(|f|,|g|)≥exp(a/c_p)=M^{1/(c_p log p)} for large a. As in the earlier elementary proof, the reduced two-dimensional basis has covering radius O(M/λ_1+√M). Choose δ_p=min(1/4,1/(2c_p log p)), obtaining covering radius O(M^(1−δ_p)). The Prouhet digit windows consume (p−1)(2^a−1)=O(M^{log_p2}) = o(M^(1/2)) for both primes. Find the padded positive exponent vector near the point above both required block counts and let the fixed padding scale the complete intercept set. All words share total F,G counts, hence exactly the same positive valuation clock and slope 1 modulo M. This proves the power saving.

There is a corresponding **universal lower bound** for the total valuation clock of any nonempty accelerated word with slope 1 mod p^a, even outside the F/G menu: its scalar slope is 3^r/2^E for positive odd-step count r and positive total valuation E. Applying Yu directly to the independent p-units 3,2 yields r+E≥M^η_p for some effectively computable η_p>0 (with an adjusted constant for finitely many small a). Thus a uniformly logarithmic slope-one clock is impossible, irrespective of how intercepts are chosen.

## Conditional square-root endpoint

If the fixed-unit p-adic irrationality estimate were optimal in the Dirichlet sense
[
 v_p(A^fC^g-1)\le (2+\varepsilon)\log_p\max(3,|f|,|g|)+O_{p,\varepsilon}(1)
]
for every ε>0, the lattice shortest-vector lower bound would be M^(1/2−o(1)), and the compiler above would have common clock M^(1/2+o(1)). This would match the same lower bound for slope-one relations in that menu to subpower factors. The optimal estimate is not proved here, and is not needed for the unconditional power saving. The actual Collatz input cylinders remain distinct. Neither the elementary nor the p-adic compiler proves that a fixed physical trajectory follows any selected word.
