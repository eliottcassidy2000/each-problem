# S5: exact 3/5 phase transition with a prescribed number of strong components

Source audit: [monad-compute S5](https://github.com/eliottcassidy2000/math/commit/d82ab5f223d4470a1da8998cb652f1bcfa3b62ab) computes strong-min(8)=45 correctly; its attribution of the recurrence p(n)=p(n−1)+p(n−2)+1 to Busch is incorrect. The actual primary source is [Busch, A Note on the Number of Hamiltonian Paths in Strong Tournaments, 2006, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf). For a strong component on n≥3 vertices, the minimum is
f(n)=3^a 5^b,
where a∈{0,1,2} is determined by 2a≡n−1 (mod 3) and b=(n−1−2a)/3. In particular f(8)=9·5=45, f(9)=75, f(10)=125. The original census is consistent with Busch, not a counterexample.

**New exact joint extremum.** Fix k≥1 nontrivial strongly connected components and m≥3k vertices in those components (allow arbitrary additional singleton components). Put E=m−k≥2k. Among all tournaments with these marked component sizes only in aggregate, the minimum H(T) is
3^A 5^B,
where A is the smallest nonnegative integer satisfying A≥3k−E and 2A≡E mod 3, and B=(E−2A)/3. Explicitly:
- for 2k≤E≤3k: A=3k−E and B=E−2k;
- for E≥3k: A∈{0,1,2} is determined solely by E modulo 3, and B=(E−2A)/3.

The transition occurs exactly at m=4k. Below it the optimal components are all of order 3 or 4, with an exact tradeoff of triangle and four-vertex atoms; above it the phase residues of the total excess, not the raw average component size, specify the minimal arithmetic factor.

Proof. Strong components of a tournament are linearly ordered and every Hamilton path is their ordered concatentation, so H is the product of their Hamilton counts. For component i write e_i=n_i−1=2a_i+3b_i, with a_i∈{0,1,2}, b_i≥0 and a_i+b_i≥1. By Busch the minimum for a fixed order is precisely 3^{a_i}5^{b_i}. Sum over all components to get A'=Σa_i, B'=Σb_i, E=2A'+3B', A'+B'≥k. Thus A'≥3k−E and the congruence is necessary. Along the feasible congruence class, increasing A' by 3 reduces B' by 2 and multiplies H by 27/25>1, so the smallest feasible A' is best.

It remains to show the announced minimum A is feasible. If E≤3k, A=3k−E, B=E−2k, A+B=k; assign A components the (a,b) pair (1,0) and B the pair (0,1). If E≥3k and A=0, B≥k, assign at least one b to each component and distribute excess b arbitrarily. If A=1, B≥k, put the a atom in any component. If A=2, B≥k−1: put both a atoms in one component, and at least one b in every other component; remaining b may be assigned anywhere. Every component is valid, and Busch provides a minimizer at each order. Their ordered sum achieves the bound.

Equality criterion: every cyclic SCC is itself an order-minimizer, and its aggregate a,b values match the minimal A,B above. Arbitrary singleton padding does not change the count. No classification of all strong order-minimizers is needed.

This is a rigorous 3-versus-5 transition in a named component constraint, not the full Chan–Pak Hamilton spectrum conjecture. For fixed H, it additionally provides an exact lower-cost obstruction to any proposed combination of cyclic SCC count and occupied sites. The archive's low H gaps 7 and 21 follow from component factorization and the actual Busch lower bound at n≥7 together with the small strong spectra; the finite n≤8 semigroup alone should not be described as proving all future odd H values attainable.
