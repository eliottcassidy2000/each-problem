# Klein S16: positive mass cannot tend to zero at fixed cardinality

[Source HYP-3597](https://github.com/eliottcassidy2000/math/commit/50e459de20cf37a448779f47507d716dd315fc29) correctly separates measure from existence, and exhibits a zero after **increasing the number of speeds**. Its stronger assertions that provable positive infima require finite families and that an infinite fixed-cardinality family must be treated as a cusp limit do not follow. Here is an all-height theorem and an effective finite relation reduction (not a finite list of speeds).

Related literature: Giri & Kravitz, [The structure of Lonely Runner spectra](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/structure-of-lonely-runner-spectra/6C8CF8635B7AD8470B1A0104914BA041), Lemma 6.1, gives a related containment/one-sided accumulation statement for the distance spectrum. We use a direct Haar Fourier argument for the mass observable; no novelty claim is made for the general compactness mechanism.

## Uniform positive-measure gap theorem

Fix k≥1 and 0<δ<1/2. For nonzero integer coordinates v=(v_1,...,v_k) put
m_δ(v)=Leb{t mod 1: ||v_i t||≥δ for all i}.
Then there exists c(k,δ)>0 such that every v has either m_δ(v)=0 or m_δ(v)≥c(k,δ). Distinctness is not necessary.

Proof. Assume a sequence v^(j) has positive m_δ tending to zero. Let μ_j be Haar measure on T_j={tv^(j) mod Z^k}. For integer frequency a∈Z^k, its Fourier coefficient is exactly 1[a·v^(j)=0]. A diagonal subsequence makes every coefficient eventually constant. The set Λ of frequencies with eventual value one is a saturated subgroup of Z^k (sums and integer multiples preserve the relation, and any nonzero multiple of a vanishes iff a does). Let H be its annihilator in the torus. This connected closed subtorus has Haar coefficients 1_Λ; trigonometric approximation gives weak convergence μ_j→μ_H. Since Λ is finitely generated, T_j⊂H for all sufficiently late j: each member of one fixed integral basis is eventually a literal relation.

Every coordinate marginal of μ_j is uniform circle measure because v_i^(j)≠0; the limit marginal is also uniform. Hence the boundary of C=[δ,1−δ]^k has μ_H measure zero, and μ_j(C)→μ_H(C)=0. The strict interior U=(δ,1−δ)^k therefore misses H entirely: a nonempty relatively open subset of a compact group has positive Haar measure. But positive μ_j(C) implies T_j meets U, since the boundary has μ_j measure zero. This contradicts eventual T_j⊂H. QED.

The same proof works for any nonempty open subset U of the torus and Haar mass μ_j(U): if μ_j(U)→0 then weak convergence implies μ_H(U)=0 by Portmanteau, so U∩H is empty, contradicting positivity on the eventually contained T_j. For the runner measure, open and closed boxes have equal mass for every legitimate direction.

Consequences:
1. For ANY infinite fixed-cardinality family of integer speed tuples, the positive mass values are uniformly separated from zero. Any infimum zero must occur at an actual zero-measure tuple of the family. Growing the cardinality evades the theorem.
2. For the S14 split ratio R'=m_δ(R∪14Q)/(m_δ(R)m_δ(Q)), with positive denominators and fixed/bounded total cardinality, R'≥m_δ(R∪14Q). Thus if R'>0 pointwise on a family, there is already a uniform strictly positive floor (not necessarily 3/π²). If the family has zero-measure tuples, their ratio is zero; the remaining positive ratios nevertheless have a universal gap. This is not a proof that all the relevant tuples are strictly feasible.
3. For maximum clearance M(v)=max min_i ||v_it||, if M(v)>δ then m_δ(v)>0, and all safe times fall in the union of strips δ≤||v_it||≤M(v). Each strip has measure 2(M(v)−δ). Thus M(v)−δ≥c(k,δ)/(2k). This reproduces the one-sided spectrum phenomenon (with M opposite to the distance convention).
4. Positive mass is equivalent to strict feasibility, NOT to an isolated time at equality. For instance consecutive speeds {1,...,k} at δ=1/(k+1) have only finitely many times attaining the target (the usual pigeonhole on {0,t,...,kt} gives the upper bound). They do not contradict the conjecture.

## Effective finite rational relation tree for strict feasibility

For rational δ the zero directions lie in a **finite union of rational linear subspaces** of R^k, restricted to nonzero integer directions. Moreover one can in principle compute the union and a rational positive c(k,δ). This gives a finite algorithm for the strict-measure decision, not a bound on the classical weak inequality.

Let f(x)=prod_i max(0,min(x_i,1−x_i)−δ), x_i∈[0,1]. It is continuous periodic, nonnegative, ≤1, and positive exactly on U. Work recursively inside a connected rational subtorus H, initially the whole torus. Compute I_H=∫_H f dμ_H. For rational δ and an integer basis of H, f composed with its torus parameterization is piecewise polynomial with rational coefficients on a finite rational hyperplane subdivision of the parameter cube. Rational simplex integration computes I_H exactly. One could instead decide positivity by rational linear feasibility and produce a positive rational lower bound via an interior box. If I_H=0, H misses U, and every contained circle is a zero direction. Record its rational tangent subspace and stop.

Otherwise choose a finite trigonometric polynomial P with ||P−f||∞<I_H/4; standard product Fejér approximation with certified Lipschitz error supplies one effectively. (Only its finite frequency support is needed: take any sufficiently large convolution degree from the uniform-modulus error bound.) For a circle T_v⊂H, if it annihilates no additional frequency of P beyond those annihilated by H, then ∫_(T_v)P=∫_H P exactly because each character mean is 0 or 1. Therefore ∫_(T_v) f≥I_H/2 and m_δ(v)≥I_H/2. Any other candidate lies in the connected identity component of H∩ker χ_a for some one of finitely many frequencies a not vanishing identically on H; a circle through zero lies in that component, which has strictly smaller dimension. Branch over those rational subtori. At dimension one a nonzero circle is the entire subtorus; at dimension zero no legitimate direction remains. A finite-branching tree of depth at most k terminates. Record zero leaves and take the minimum of all positive node bounds I_H/2 (if none, any positive number works vacuously). This proves the constructive claim without invoking a finite sampling of potentially unbounded speeds.

Checking the remaining weak-feasibility question on a zero subspace is distinct: H may touch the boundary, and individual circles may hit or miss a boundary point. Neither this theorem nor the rational tree solves that problem for LRC14.

## Source scope and transfer mechanisms

- [S14 exhaustive bounded two-bank closure](https://github.com/eliottcassidy2000/each-problem/commit/6c23a2611420c02e0f75e3e2206cb25800963b81) determines the actual bounded ratio; the present theorem concerns unbounded heights at fixed size and never asserts that finite minimum remains global.
- [Compactness versus construction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md): retain the explicit relation tree rather than assuming every compactness argument gives a practical numerical constant.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) suggests distinguishing an actual open interval from equality in a residue chart.
- [Marked harmonic support](https://github.com/eliottcassidy2000/math/commit/9baf8ce7cab178a00949040b0e94017fa0973e78) motivates the finite Fourier support that is sufficient only at one node.
- [Covering-min counterexamples](https://github.com/eliottcassidy2000/math/blob/f41af37b21ba02f3bc28e442ecaeef98365bd655/02-court/active/CASE-convergent-not-covering-min.md) reminds us that scale or covering phenomena must be separated from a fixed-family threshold.
- [Peer Fejér rigidity](https://github.com/eliottcassidy2000/each-problem/commit/5360657a66f4138dd855272093e0e4aa0d6f5e88) retains a literal finite Fourier bank; here the bank is chosen separately on a marked rational carrier, and a failed read becomes an exact additional relation.

This proves the positive-measure gap without assuming the false 3/π² constant, and supplies an effective reduction to rational zero subspaces, not a completed LRC proof.
