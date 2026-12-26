# Transfers 818–820: multinacci thresholds and literal score fibers

Pinned source sessions: [S20b](https://github.com/eliottcassidy2000/math/blob/ba208291aa21d04d9cf490d9ea4d5354b9b63506/agents/broadcast/MSG-396-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20b.md), [S20ba](https://github.com/eliottcassidy2000/math/blob/41b8068f0680795be7771abd37aeed6de16f6ca5/agents/broadcast/MSG-451-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20ba.md), [S20bb](https://github.com/eliottcassidy2000/math/blob/fe2b9b250bb45008c7d9d2570e4f202f08493d8d/agents/broadcast/MSG-452-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20bb.md). We audit the numerical and structural claims separately. The sharpest new result is the score-collision estimate below. No link to hardness thresholds or completion of Chan–Pak is asserted.

## 818: the actual root gaps

Let ρ_p be the positive root greater than one of x^p=x^{p−1}+⋯+1. Its gap δ=2−ρ_p satisfies δ=(2−δ)^(−p). Bracket δ between 2^(−p) and 2^(1−p) for p≥3 by testing the two ends; on that small interval the right-hand side is a contraction for sufficiently large p. Taylor expansion gives
\[
2-\rho_p=2^{-p}+\tfrac p2\,4^{-p}+O(p^2 8^{-p}),\qquad
\rho_{p+1}-\rho_p=2^{-p-1}+\tfrac{3p-1}{8}4^{-p}+O(p^2 8^{-p}).
\]
Indeed δ=O(2^(−p)) and δ=2^(−p)(1+pδ/2+O(p²δ²)); reinsert the first approximation in the linear term. This proves exponential crowding of these roots, not a complexity phase diagram.

## 819–820: which exact fibers generalize?

For b equally likely outcomes and bk trials, the probability of equal occupation of all b bins is
\[
 a_{b,k}=\frac{(bk)!}{(k!)^b\,b^{bk}}\sim \sqrt b\,(2\pi k)^{-(b-1)/2}.
\]
Its coefficient ratio is \(\prod_{j=1}^{b-1}(k+j/b)/(k+1)^{b-1}\). For b=2 this is the archived central-binomial return and the function (1−z)^(-1/2), with two-sheeted monodromy. For b=3 it gives \({}_2F_1(1/3,2/3;1;z)\), a logarithmic branch at z=1, not coefficients of (1−z)^(-1/3). See [NIST's logarithmic continuation](https://dlmf.nist.gov/15.8.E10); the coefficient of −log(1−z) is √3/(2π), also read directly by Stirling. The archived algebraic family (1−z)^(-a) still has the correct prefix-sum identity, since multiplication by (1−z)^(-1) is discrete summation. It is a parameterized generating function, not the literal b-way occupancy experiment. No modular-group action on all parameters is inferred.

The weight list 1,3,5,7,8,8,8,8,7,5,3,1 in S20ba is the n=4 instance of its displayed product (six bits), not n=5 (ten bits). The S20bb n=5 regular tournament distance list is independently correct: enumerating the 1024 orientations gives 24 regular ones and enumerator \(1+5y^3+5y^4+2y^5+5y^6+5y^7+y^{10}\) from each base. Converse gives palindromicity, and differing same-score arcs form an Eulerian graph, so distance below three is impossible; reversing a directed triangle witnesses equality. This is a 24-element nonlinear distance code, not a binary-linear self-dual code.

## True multiway named tournament score collisions

In a uniform tournament, mark b vertices and expose all their internal arcs. Let sᵢ be their internal wins and let m be the outside population. Independently for each marked vertex the additional wins have law Bin(m,1/2), because the crossing edges used by different vertices are disjoint. Write \(\bar s=(b-1)/2\), \(V=\sum_i(s_i-\bar s)^2\). Uniformly over all exposed boards for \(b=o(m^{3/5})\),
\[
 \Pr(\text{all marked scores equal}\mid s)=
 (1+o(1))\,b^{-1/2}\Big(\frac2{\pi m}\Big)^{(b-1)/2}
 \exp(-2V/m).
\]
Thus the archived binary polynomial decay is one codimension-one case of a literal b−1 score constraint. At \(b\sim c\,m^{3/5}\) the displayed approximation without a new quartic multiplier already fails for transitive internal boards: the ratio tends to \(\exp(-c^5/60)\).

**Proof.** Sum the product of b binomial masses at l−sᵢ over the common score l. Set \(x=l-m/2-\bar s\). In the central range \(|x|\le\sqrt{m/b}\log m\), Stirling's formula for a mass at deviation z gives
\[
\log p_m(m/2+z)=\tfrac12\log(2/(\pi m))-2z^2/m-4z^4/(3m^3)+
O(m^{-1}+z^2/m^2+z^6/m^5).
\]
Apply to \(z=x-(s_i-\bar s)\). The quadratic sum is \(bx^2+V\). For \(b=o(m^{3/5})\) the quartic absolute sum divided by \(m^3\) is \(O(b^5/m^3+\log^4(m)/(bm))=o(1)\), and the other errors are also \(o(1)\) uniformly. Outside the central range, the successive binomial probability ratios give the all-range envelope \(p_m(m/2+z)\le \sqrt{2/(\pi m)}\exp(O(1/m)-2z^2/(m+1))\). For even m, sum \(\log((m+1-2j)/(m+1+2j))\le-4j/(m+1)\) for half-integers j; for odd m use integers j starting at 1. Since \(V=O(b^3)\) and \(b^3/m^2=o(1)\), the envelope makes the outside sum negligible relative to the central Gaussian sum. That sum, on an arbitrary translate of the integer lattice, is asymptotic to \(\sqrt{\pi m/(2b)}\): its mesh after rescaling tends to zero. At \(b\sim c m^{3/5}\) with sᵢ ranging from 0 to b−1, \(\sum(s_i-\bar s)^4\sim b^5/80\). In the same central window replacing z by \(-(s_i-\bar s)\) in the quartic sum changes it by \(o(m^3)\), and the sixth-order error is \(o(1)\). This proves the boundary multiplier.

Peer bridge: the earlier [simultaneous score-preserving matching flips](https://github.com/eliottcassidy2000/each-problem/commit/2391a0c953866315d416048a9432163f0b01cc5c) have a different collision event (a sorted multiset, not all named scores equal). Here the internal score vector appears through its quadratic and then quartic spread even though the outside carrier remains independent.
