# GLn audit: quantitative independent-copy separators, with sharp logarithmic-square cost

Source pin [constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Follow-up to [orbit repetition layers](https://github.com/eliottcassidy2000/each-problem/commit/3b05340d4dcf0af143851d683f0f18ba171cec2f). This is a bounded source audit and an independent elementary resource theorem, not a new Lean build or validation of the entire proposed arithmetic model.

## Source reading

All seven files below (under GaussianModel/Foundations/Orbits) were personally read in full in this installment, including the imported dependencies identified by the previous pass:

- IndependentConditions.lean L1–156: eventually_land transfers high translates to fine packing; tendsto_packing establishes corank additivity in the limit by stabilizer-injective cells; Family.abs_sub_le compares a named family to its integral of share; Periodic.chain recursively isolates a first periodic class using Shares.exists_first and the share product; sum_conditions_le applies it to Family.exists_one and uses sum_jetCorank_le on each disjoint packing. The eventual quantifier is for a *fixed finite* bank I, τ, packing and ε; after k is sufficiently large it works for all finite κ and neutral E. It does not provide a uniform effective k across growing banks.
- Staircase.lean L1–114: Curve.staircase uses disjoint-site copies and an actual ordered chain of kernels; area_le approximates crossing profiles by boxes with the source's independently supplied graph-box inequality.
- LinearAlgebra.lean L1–130: abs_excess_sub_sum_le uses two errors (landing and filling); sum_jetCorank_le charges failure of independence; staircase inducts by maximal rank along the chain and uses equality of *every* finite intersection image, not equality of separate ranks.
- ClosedOrbits.lean L1–149: Family.exists_copy moves countable sites off each other; exists_mul and exists_union realize product and probabilistic union of shares using independent copies. Periodic.setoid identifies full share profiles up to translation; Periodic.isConj identifies primitive period up to conjugacy; periodic shares instantiate the separation interface.
- Separation.lean L1–152: exists_sharp uses 1-(1-s^m)^n; Boolean.separated uses compactness plus multiplication and probabilistic union, Shares.exists_first chooses a minimal element of a preorder and uses recurrent periodicity to rule out a strictly one-sided self-comparison.
- Integrals.lean L1–127: exists_stairs obtains strictly inner area approximation by uniformly continuous compact packing; crossings_of_bezout balances h=exp(-pos(z)/2), not a separate unproved square-root hypothesis.
- Bezout.lean L1–82: independent site copies, area, sum_conditions_le and section height bounds are combined before the analytic crossing wrapper.

This locates the finite-orbit independence argument; still upstream are the actual graph-box estimate, sufficient sections, and the realization/axiom dependencies. No transitive axiom audit or independent kernel run. Re-reading prior complete modules is not counted as new coverage.

## New theorem: independent-copy cost of sharp Boolean separation

Let a share s lie in [0,1]. A read-once independent-copy formula starts from copies of s and constants 0,1 and uses P(s,t)=st and U(s,t)=1-(1-s)(1-t). Its cost N is the number of nonconstant input occurrences (not the number of distinct DAG nodes). Fix 0<a<b<1 and 0<ε≤1/8. For F(a)≤ε and F(b)≥1−ε, the minimum possible cost has bounds

    log(1/ε)^2 / [log(1/a) log(1/(1-b))] ≤ N_min
       ≤ C (max(1,1/(4(b-a))))^γ (log_2(1/ε))^2,

where γ=log(4)/log(6/5) < 8, with an absolute C (not optimized). In particular the ε exponent is exactly two for every fixed interior pair. This is a sharp order of *physical independent leaves*, not an assertion about the smallest Lean term, shared subcircuits, or arbitrary correlated observations.

### Lower bound

Delete constants by simplifying an AND/OR formula. A constant formula cannot satisfy the two endpoint inequalities. View the remaining formula on independent Bernoulli(s) leaves. Let c1 and c0 be its smallest 1-certificate and 0-certificate sizes. At an AND node, c1=c1(left)+c1(right), c0=min(c0(left),c0(right)); at an OR node interchange sum and min. Since all children have disjoint leaves, induction gives c0*c1≤N: e.g. for AND, min(c0L,c0R)(c1L+c1R)≤c0L*c1L+c0R*c1R. Both equal 1 at a leaf.

Forcing all leaves in a minimal 1-certificate to 1 gives probability a^c1, so F(a)≥a^c1. Forcing a minimal 0-certificate to 0 gives probability (1-b)^c0, so 1-F(b)≥(1-b)^c0. Multiply the resulting bounds on c1,c0. This proves the lower bound without differentiability or a tail approximation.

### Upper bound: gap steering, then two-sided purification

Write x=(a+b)/2, d=(b-a)/2. While b-a<1/4, choose U(s,s)=2s-s² when x≤1/2 and P(s,s)=s² otherwise. Both preserve order. The gap is multiplied respectively by 2(1-x) or 2x, always ≥1. If x≤2/5 or x≥3/5 the multiplier is ≥6/5. Otherwise, in the lower half the next midpoint is 2x-x²-d²>16/25−1/64>3/5. In the upper half it is x²+d²<9/25+1/64<2/5. Thus, unless the threshold has already been reached, every two steps multiply the gap by at least 6/5. At most 2 ceil(log_(6/5)(1/(4(b-a)))) steps suffice when the starting gap is below 1/4, and zero otherwise. Each step doubles the leaves. This yields the displayed exponent γ with an extra factor at most 4.

Now call the separated endpoints A,B, with B-A≥1/4, and let t=(A+B)/2. We have 1/8≤t≤7/8, A/t≤7/8, B/t≥9/8 and A≤3/4. Apply the source's explicit shape H(s)=1-(1-s^20)^n, n=ceil(t^-20). It uses at most 20(8^20+1) independent copies of its input. By the union bound,

    H(A)≤n A^20≤(7/8)^20+(3/4)^20<1/8.

Also 1-H(B)≤exp(-n B^20)≤exp(-(9/8)^20)<exp(-3)<1/8. The rational inequalities are exact; e³>8 follows already from the first four series terms.

Finally g(s)=1-(1-s²)^2 uses four independent copies. For low value u and high value v set e=max(4u,4(1-v)). Then 4g(u)≤8u²≤(4u)², and 4(1-g(v))=4(1-v²)²≤16(1-v)². Thus e_new≤e². Starting e≤1/2, r purification levels give endpoint error at most 2^(-2^r)/4 at cost 4^r. Choosing the first r with 2^r≥log₂(1/ε) costs at most 4 log₂(1/ε)^2. Combining the steps proves the upper bound (e.g. C=320(8^20+1)).

The source's exists_sharp establishes existence, not this resource bound; its single power-union formula can incur polynomial cost in 1/ε. Here the fixed-gap initial bridge costs an absolute constant, while the small-error purification has sharp log-square cost. The bounds concern *the rank share multiplication and union interface with independent copies*. They do not bound the number of sites needed to realize an initial separating observer, or the geometric k cutoff in the subsequent orbit-chain proof.

### Finite exact replay

For all integer endpoints 0≤a<b≤64 with 4(b−a)<64, use rational numerator arithmetic with denominator 64, then 64², then 64⁴. Check the first step is nondecreasing in gap; if it crosses 1/4, stop (204 pairs); otherwise verify by cross multiplication that the two-step gap ≥6/5 times initial gap (651 pairs). Exactly check 8*(7^20+6^20)<8^20 and 9^20>3*8^20. For certificate-size recursion, start state {(1,1)} at one leaf. For each n=2..12 partition n=i+(n−i), combine every feasible state pair by the two min/sum rules and retain distinct pairs. All 6,076 combinations satisfy c0*c1≤n; state counts 1,2,4,7,9,13,15,19,22,26,28,34. These checks support the elementary proof; they are not a Lean replay.

## Secondary exact jet-corank refinement in ordinary linear algebra

In a finite-dimensional vector space V with subspaces K_i and N≤∩K_i, write A_i=K_i^⊥, A=ΣA_i, L=E^⊥ for another subspace E. The kernel R of ⊕A_i→A (summation) has dimension Σcodim K_i−codim ∩K_i. Restricting to ⊕(A_i∩L) gives the kernel R_L=R∩⊕L. Consequently

    Σ codim(E+K_i)−codim(E+∩K_i)
      = dim R_L − dim[(A∩L)/Σ(A_i∩L)].

This gives the source's ordinary sum_jetCorank upper bound and identifies both losses exactly. Replacing ∩K_i by N subtracts the additional nonnegative codimension difference. Equality in the bound with N=∩K_i holds precisely when R⊂⊕L and A∩L=Σ(A_i∩L). The first condition retains all dependencies, the second says every surviving combined condition decomposes into surviving local conditions. These are independent tests: in V*=F² choose A1=span(e1), A2=span(e2), L=span(e1+e2); R=0 but the second quotient has dimension one. If A1=A2=span(e1), L=0, the second quotient is zero but R_L=0 and R has dimension one. The formula is just rank-nullity on the two summation maps. It applies to ordinary finite-dimensional vector spaces in every characteristic; no identification with all of the source's generalized rank lattices is assumed.

## Cross-links and next question

- [Pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) explicitly separates pairwise occupancy from higher-order Krawtchouk corrections; the product certificate bound here similarly distinguishes counting literals from independent witnesses.
- [The hyperbolic (2,3,7) product-deficit equality](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) uses an exact product and a threshold gap rather than the approximate numerical echo 42. Here the lower product c0*c1≤N is the genuine resource threshold; the heptagonal analogy is a question, not an implication for Collatz.
- [Threshold shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) distinguishes a finite covered stratum from its remaining moment-tail cases. Our fixed-gap bridge must likewise precede the small-error limit.
- Peer [collision hash and permutation concentrator bounds](https://github.com/eliottcassidy2000/each-problem/commit/091de1353cc6fff99e2df4de7ded7170417bc4bb) count literal copies/buckets, not merely a semantic description. This suggests a useful next question: can the gap exponent γ be improved to the binomial-information scale 2 using only independent AND/OR formulas? The current theorem does not assert optimal dependence on b-a.

For the Collatz heptagon/ternary route, a verified separating share with independent copies would now have a concrete purification budget. Neither the existence of a share that distinguishes escaping roots nor physical independence of its copies follows from the Boolean algebra. Next GLn audit: the graph boxes, enough sections and high-translate input, in particular the source of the uniform height correction. Continue distinguishing conditional geometry from arithmetic conclusions.
