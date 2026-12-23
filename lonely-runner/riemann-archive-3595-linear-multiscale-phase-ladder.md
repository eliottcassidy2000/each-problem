# Linear-separation multi-scale witnesses with a single last-scale denominator

Rotation index 3595, stable ID klein:2026-07-10:S245. Source [THM-694 / LRCMultiScaleWitness historic proof](https://github.com/eliottcassidy2000/math/commit/90b87e55c59828a3cc8735fe110d2cca205377f2). The source achieves explicit compositional witnesses at modulus q V_1 ... V_r, requiring quadratic (and further product-dependent) height separation because its new digit may have the size of the entire old modulus. We keep the actual rational time instead of its old numerator and denominator. This makes every next digit a nearest *phase* operation. All proofs below are rational inequalities, not a new Lean build.

## Exact cumulative-error certificate

Write an increasing ladder of positive integer heights H_1,...,H_k and distinct fast speeds H_j−e with e in a finite normalized set E_j of nonnegative offsets (<H_j). Core P is finite positive integers. Fix alpha=a/q with 8≤q≤13 and nonzero r_p=pa mod q for all core p. For each j choose a missed phase b_j mod q such that (b_j−ea) mod q is nonzero for all e in E_j. Pigeonhole supplies b_j if |E_j|<q, including composite q. Define t_0=alpha and

    t_j = (floor(H_j t_(j−1) − b_j/q + 1/2) + b_j/q)/H_j.

Then H_j t_j ≡ b_j/q mod1 exactly and |t_j−t_(j−1)|≤1/(2H_j). This is a mixed-radix phase rounding, not preservation of the previous numerator.

For a finite ladder put A_j=(1/2)sum_{i≤j}1/H_i, F_j=(1/2)sum_{i>j}1/H_i. For every p and every (j,e) the following exact implication holds:

    p A_k < ||p alpha||−1/14,
    e A_j + (H_j−e) F_j < ||b_j/q−e alpha||−1/14.

Under these inequalities t_k is a strict lonely witness for the entire family. Proof: the core displacement at t_k is at most p A_k. At its insertion, (H_j−e)t_j ≡ b_j/q−e alpha−e(t_j−alpha). Subsequent motion contributes (H_j−e)(t_k−t_j). Apply the triangle inequality on R/Z and the two telescoping bounds. There is no omitted factor of an old denominator. The final denominator divides q H_k, not q times the product of the heights. Every inequality is rational. This is a sufficient signed-error certificate; actual phase motions can cancel and succeed even when it does not.

## All-order linear separation

Let B=max({1} union P), D=max({0} union all E_j), rho=1/182. Every nonzero q-net residue above has margin at least rho (1/13−1/14), regardless of the prime/composite distinction. Suppose H_(j+1)≥R H_j for R>1+1/(2rho)=92. Finite geometric sums give A_j < R/[2H_1(R−1)] and F_j < 1/[2H_j(R−1)]. Consequently the following uniform sufficient conditions imply the exact cumulative certificate:

    H_1 ≥ B R/[2rho(R−1)],
    H_1 ≥ D R/[2rho(R−1)−1],
    H_1 > D.

For the second, the cluster bound is at most D R/[2H_1(R−1)] + 1/[2(R−1)] ≤ rho, with strict inequality for the finite sums. In the D=0 case the second inequality is vacuous and the other term is already strictly below rho. At R=183 the clean fence is

    H_1 ≥ max(183D, ceil(183 B/2), 1),
    H_(j+1) ≥ 183 H_j.

Thus only a *constant linear separation ratio* is needed at every level. No quadratic scale fence or growing product denominator. If q or individual residues have larger clearance, use the actual minimum rho in the same proof; the constant 92 is a limiting sufficient ratio in this construction, not a universal necessary threshold for all multiscale witnesses. This result works for any finite number of clusters, not only when there are thirteen speeds in total.

### Source three-scale example: outer height 3846 instead of 1.638 billion

For the source P={1,2,3}, H_1=3000, E_1={0,1}, q=13, a=1, b_1=2, the actual intermediate time is 601/7800. Keep its strict core+inner component. Exact floor inequalities give its endpoints

    l=3235/41986,  r=3247/42000.

Its midpoint z=19442753/251916000 maximizes the symmetric physical time radius in that component. For the top offsets E_2={0,...,7} take b_2=8. For a final top height W, tune t=nearest(z,W,8,13). The exact uniform sufficient bound is

    W > max(7, max_{p in {1,2,3,2999,3000}} p/(2(||pz||−1/14)),
                 max_{e in E_2} e/(2(||8/13−e z||−1/14)))
      = 17994000/4679 = 3845.6935... .

Hence every integer W≥3846 works. All speeds are distinct in this range. The archived sufficient W>1,638,000,000 is unnecessary. At the source W=2,000,000,000, the new time is 125416701/1625000000 (reduced) with denominator dividing 26,000,000,000, rather than 78,000,000,000,000. If retaining the actual intermediate t_1 rather than its midpoint, the uniform bound is 81872700/293 ≈279429.01; re-centering is responsible for the additional large improvement. Exact first 999 integer W after each bound checked, in addition to analytical all-height proof.

## Infinite ladders and a Cantor family of common witnesses

The same information retention works for infinitely many lacunary clusters. If we strengthen both H_1 bounds strictly and use a fixed R, telescoping gives a Cauchy sequence t_j converging to t_infty. The error bounds with infinite series are now strict by the original strict choice, so t_infty simultaneously witnesses every speed. This establishes a uniform-margin infinite example when offsets and core remain bounded and the same missed classes are available at the base. It is not a theorem for an arbitrary infinite family of integers.

There is also a genuinely branching construction with many times rather than one greedy orbit. Take epsilon=rho/(3 max(B,D,1)) and eta=rho/3. Begin with [alpha−epsilon, alpha+epsilon]. Inside a parent of radius eta/H_(j−1), retain every full child interval centered at (n+b_j/q)/H_j with radius eta/H_j. Any retained point satisfies |t−alpha|≤epsilon, and ||H_j t−b_j/q||≤eta. Thus all core norm values have error at most B epsilon≤rho/3 and all cluster values error at most eta+D epsilon≤2rho/3, strictly inside the safe bands.

The possible centers per parent have grid spacing 1/H_j in a closed interval of length 2eta/H_(j−1)−2eta/H_j. Therefore every parent has at least floor(2eta(H_j/H_(j−1)−1)) children. Start likewise with lower count floor(2epsilon H_1−2eta). If H_1≥(1+eta)/epsilon and ratios H_j/H_(j−1)≥1+1/eta=547, there are at least TWO disjoint children at each step. Their intervals shrink to zero. This proves an uncountable perfect set of common witness times by choosing two children per parent, not just a single limiting point. If the ratios are bounded also above by R_max, uniform binary mass and the physical gap ≥(1−2eta)/H_j give Hausdorff dimension at least log2/log R_max: for r between consecutive gap scales a length-r interval meets at most one previous-level parent, with mass ≤2^−(j−1)≤C r^(log2/log R_max). This is a named Cantor subconstruction, not an exact dimension of the full safe set. In particular infinite constraints can be solved by a fractal recursive bank without claiming a relation to the decimal digits of pi.

## Exact replay (excerpt)

    from fractions import Fraction as F
    from math import floor,ceil
    def norm(x):
        x=x%1;return min(x,1-x)
    def nearest(t,H,b,q):
        return (floor(H*t-F(b,q)+F(1,2))+F(b,q))/H
    def certify(P,Es,Hs,q,a,bs):
        t=F(a,q)
        for H,b in zip(Hs,bs):
            t=nearest(t,H,b,q)
        assert (q*Hs[-1]*t).denominator==1
        assert all(norm(p*t)>F(1,14) for p in P)
        assert all(norm((H-e)*t)>F(1,14) for H,E in zip(Hs,Es) for e in E)
        return t

750 random rational ladders, 2,955 successive levels, 13,800 speed checks, with q in 8..13 and ratios 183..201, satisfied the finite theorem. The source midpoint computation used exact intersection of the five floor intervals, exact deficit fractions and independent modular replay. No floating arithmetic is required.

## Three archive connections and a peer question

- [Congruence-grid whole-fiber interpolation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/congruence-grid-whole-fiber-interpolation.md): retaining a whole physical fiber instead of passing only local line constraints is essential; here the live interval is the retained object and the next phase is placed directly inside it. Can its trace-degree cutoff be analogized to the exact child count rather than a product modulus?
- [Defect-five exact rational interval branch certificate](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/defect-five-to-exact-rational-interval-branch-certificate.md): the same rational carving supports a recursive proof, with the new lacunary construction a literal infinite branch tree. The prior 23,551 leaf audit concerns a different finite family and is not invoked as a proof.
- [183 odd-board carry order and Ostrowski denominator](https://github.com/eliottcassidy2000/numerology/blob/main/183/odd-board-carry-order-and-ostrowski-denominator.md): 183 here is 1+2·91, a sufficient separation ratio. In the deep well [0;13,14]=14/183 is an actual denominator, while a characteristic-13 Witt carry has order183. Can a replaceable phase margin make the 183 bound descend along the Ostrowski ladder? These are different mechanisms, not a proved equivalence.
- [Peer S404 relative parity receiver](https://github.com/eliottcassidy2000/each-problem/commit/ffd228873256256bc959a320ac114a25fc040645) answers the last S243 question by comparison components (c−1 extra reads in the unrestricted bit model); the actual phase intervals here are additional geometric constraints that may reduce this abstract budget. [S153 regular affine digit language](https://github.com/eliottcassidy2000/each-problem/commit/f159228f085572a980bca7d80648d25257ad89dc) also suggests testing child-label regularity when H_j/H_(j−1) is an integer radix rather than arbitrary ratios. The child count here preserves physical feasibility, not merely scalar word coverage.

General LRC and positivity for genuinely coupled (not separated) clusters remain open.
