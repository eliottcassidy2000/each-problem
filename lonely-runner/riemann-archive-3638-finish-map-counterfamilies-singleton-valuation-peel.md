# Archive 3638 — S224 finish-map obstruction and an exact singleton-valuation peel

**Source:** [Opus S224](https://github.com/eliottcassidy2000/math/commit/8a6c0e70914fecc3ec565eb3170925e179be2b27), proposes far-core lower bound L>=L_iid-0.0161 E2vis and E2vis<=206 for excess at least k-1, and finite Freiman normalization at excess k-2. All three steps need correction. We give an actual all-height counterfamily to the proposed estimate and a rigorous substitute that closes an infinite subclass. No LRC14 or general far-bound claim.

Notation: k=|E|, 0 in E, N=#missing labels among seven sectors, Phi=P(N=0)+P(N=1)/3, L=6 E N-E[N(N-1)], L_iid=36(6/7)^(k-1)-30(5/7)^(k-1). The ordered two-sum representation count r(t) gives E2vis=sum_(7 not dividing t)r(t)^2, and exc=|E+E|-(2k-1). For difference rather than sum representation the counterexample to the energy ceiling below also works.

## 1. Exact singleton lower-valuation independence relative to an arbitrary high core

General q, characteristic prime powers p^e||q. Suppose distinct low offsets a_1,...,a_r are ordered so that v_p(a_(i+1))>=v_p(a_i)+e for ALL p|q, and every nonzero high-core offset c has v_p(c)>=v_p(a_r)+e for every p|q. Then the full vector of low sector labels is exactly independent uniform, INDEPENDENT OF THE ENTIRE named high-core sector vector, which may itself have arbitrary dependence.

Proof: any nonconstant Fourier term involving a low coordinate has unique lowest p-valuation term at that coordinate for every p|q. In an integer resonance sum n_i a_i+sum m_j c_j=0 the corresponding nonzero frequency is divisible by every p^e||q, hence by q. Its interval Fourier coefficient vanishes. Bounded Fejer smoothing and dominated convergence justify the joint law, as in S221; retain terms supported wholly on the high core instead of assuming they vanish. This handles arbitrary joint high-core events, not merely pairwise tests.

Let M be the initial missing-label count in that core. Adding the r independent uniform labels gives exact factorial moment transfer
E[(N)_j]=(1-j/q)^r E[(M)_j].
For each ordered j-tuple of initially absent labels, every new draw avoids its j members with probability 1-j/q. Equivalently the one-step backward operator on any function g is T g(n)=(1-n/q)g(n)+(n/q)g(n-1), with T g(0)=g(0). This is an actual one-parameter conditional law despite the deterministic circle time.

**Uniform all-height Phi cap on arbitrary high cores of size <=6, k=8..11.** Absorb enough of the independent labels to make a base of exactly six vertices (including zero); remaining independent labels are still independent of that new base. At least one base runner has marginal hit probability 1/7 in sector0; on this event the six vertices occupy at most five labels, so M>=2; always M>=1. Since g(n)=1,1/3,0,... is decreasing and T preserves monotonicity (couple draws by nested missing sets), for k-6 remaining draws
Phi <= (6/7)(T^(k-6) g)(1)+(1/7)(T^(k-6) g)(2).
Exact values for k=8,9,10,11 are 478/1029, 3872/7203, 4330/7203, 231656/352947, respectively. All are strictly below the source's corresponding caps 1979/4004,55/91,66/91,6/7. This genuinely closes the branch even when the coherent high core has unknown occupation structure.

## 2. Far additive excess does NOT force near-iid by the proposed constant

For any k>=5 and any positive d divisible by49, use E={0,d,2d,...,(k-3)d,1,7}. The high AP has k-2 elements; the two low labels are independent of it and each other by section 1. All low-low sums 2,8,14 are separate from the high+low and high+high sums, because d>=49. Hence |E+E|=4k-6, exc=2k-5>=k-1; E2vis=4(k-2)+5=4k-3 (high+1 has multiplicity2, 1+1 multiplicity1, 1+7 multiplicity2; everything else multiple of7). gcd=1. The normalized arbitrary-height family is genuinely far by the archive's own split.

For k9 the high core normalized 0..6 has exact missing histogram (31/210,12/35,27/140,29/210,13/140,13/210,1/42); after two independent low draws
L=66733/10290, L_iid=6963918/823543, E2vis=33, exc=13.
The required coefficient C=(L_iid-L)/E2vis=48691607/815307570>0.05972, nearly four times 0.0161. The proposed inequality is FALSE at every height in this explicit primitive family. At k10 the analogous L=188864/36015, E2vis=37 and necessary C=1388812342/22396251885>0.06201. Both actual L values still clear their intended caps; these are failures of the proposed proof method, not counterexamples to coverage.
If one insists on the difference-based visible energy, these examples have nonzero correction despite the entire coherent high core's differences being invisible mod7. The faulty inference is deleting resonances whose *offset sums* are divisible by7: vanishing of a sector Fourier coefficient at frequencies multiple7 is a statement about Fourier frequency, not about offset labels modulo7.

## 3. Energy ceiling and thin band fail separately

At k9 E=(0,1,2,8,9,10,16,17,18) is exactly the 3×3 direct-sum rectangle. It has exc=8 and E2vis=352, violating the claimed ceiling206. The difference-version visible energy is 246, also >206. Direct exact coverage gives L=64075/8568. At k10 E=(0,1,2,7,8,9,10,15,16,17) has exc=10 and visible sum energy488, difference energy314. As finite controls, enumerate every subset of 1..24 of size k-1 with stationary0; count 733388 far panels at k9 and 1303384 at k10, with maximum visible sum energies 352 and488 respectively (the listed witnesses attain them). Integer computation: accumulate ordered r(i+j), count nonzero support, test excess>=k-1, sum squared entries in residues 1..6. No empirical regression is relied on for the counterexamples.

At the exact thin band, take E={0,d,2d,...,(k-2)d,1}, d>=3. Distinct sum blocks are 2k-3 high-high, k-1 high+1, and singleton2. Thus |E+E|=3k-3 and exc=k-2. Its gcd is1 and diameter (k-2)d, so any integer AP containing it has step1 and length at least (k-2)d+1, unbounded. The source's proposed extension of the 3k-4 progression conclusion by one level is false. Unlike a formal finite table, our earlier [all-height near-AP closure](https://github.com/eliottcassidy2000/each-problem/commit/524089d6789d01186679f7969c86fcb7feac7290) actually handles this particular thin-band family.

## 4. Archive dictionary and next boundary

- [Named mod27 fork clock and ordinal seams](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fermat-marked-clock-and-ordinal-seam.md): conditional Haar transport is not an unmarked integer-root clock; the exact factorial moment operator here genuinely composes with the full high-core law.
- [Residual sections to prime-power tree](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s168-residual-section-to-valuation-tree.md): early decisions can be independent of later layers in a particular physical coordinate system. We proved precisely the version for singleton ordered valuation labels; no generic independent-packet shortcut.
- [Septimal first survival fraction 1/49](https://github.com/eliottcassidy2000/numerology/blob/main/49/erdos-s168-sharp-septimal-valuation-survival.md): two nested layers remain named; our far counterfamily starts its high core at 49, making both low digits independent of it. Different observables, real common valuation architecture.
- Erdős [S171 near-dilation and actual multi-clock lifts](https://github.com/eliottcassidy2000/each-problem/commit/56bf454e503d7963f7c44626b689b75d4e6b1041) is the complementary literal one-time geometric construction: a false absolute cutoff may coexist with valid descent. In our all-height valuation peel the source's statistical estimate fails while an exact conditional transfer proves a scoped cap.

Next: high cores of size seven or more with short marked relations, or valuation blocks with >1 low runner and hence unresolved joint phase. A valid all-order decorrelation inequality requires actual weighted relations, not just sumset energy. No declaration of solved LRC, no new Lean verification.