# Transfer 530 — exact two-block folded identity and the adaptive degree-eight seven-wall obstacle

Source: [opus S367 / THM-1070](https://github.com/eliottcassidy2000/math/commit/80e66a556403ceafb7af42df628768a406f40682). The archive's valid containment/fragmentation estimates were empirically orders of magnitude too loose; their sampled degradation is not a proof that every joint-alignment approach is impossible. Transfer 529 already refuted uniform proper alternating Bonferroni truncation, so we now use joint alignment to evaluate the adaptive count polynomial rather than bound independent ledger slots.

## 1. Two-block folded identity at all internal orders

Let V,W be fixed finite positive-integer speed lists, C_V(x),C_W(x) their bad-count functions at duty 1/q (q>=2). Allow arbitrary multiplicities. Write a,b for positive dilation factors, reduce to coprime A=a/gcd(a,b), B=b/gcd(a,b). Define F_z(x)=z^{C_V(x)} and G_z(x)=z^{C_W(x)}. For every endpoint e of F, retain its actual jump J_e(z)=z^{c_after}-z^{c_before}; coincident event endpoints are grouped first. Likewise K_f for G. Define B_2(u)={u}²-{u}+1/6.

Then the exact histogram generating polynomial of the concatenation aV,bW is

E F_z * E G_z + (1/(2AB)) sum_{e,f} J_e(z) K_f(z) B_2(B e-A f).

Proof: dilation invariance removes the gcd. For nonzero k, Fourier coefficient Fhat(k)=(sum_e J_e exp(-2pi i k e))/(2pi i k), by periodic integration by parts. The surviving paired frequencies are k=B t and l=-A t, t nonzero. Their product gives coefficient 1/(4pi² AB t²). The absolutely convergent sum over t uses the Fourier series B_2(u)=sum_{t!=0}exp(2pi i t u)/(2pi² t²), yielding the formula. The derivation applies coefficientwise to these finite generating polynomials; L2 or bounded Fejer approximation justifies the original product integral. The resonant sum is absolutely convergent. No independence within either block is required.

For an ordinary count weight w, apply the linear map z^c -> w(c) to the formula. At endpoints changing c->d and k->l, the weighted product is
w(d+l)-w(d+k)-w(c+l)+w(c+k).
Let D2=max absolute second finite difference on the whole count range. Its absolute value is <=D2|d-c||l-k|. Because sum J=sum K=0 one may subtract 1/24 from every B_2 term, leaving absolute value <=1/8. Hence the total error from the independent block convolution is <= D2 (sum absolute count jumps in V)(sum absolute count jumps in W)/(16 AB), with an even sharper bound by the exact signed finite-difference contact list. This is joint alignment, not a multiplication of fragmentation losses, and it decays as 1/(AB) on normalized block clocks even at arbitrary mixed orders.

For raw histograms the total variation error is at most N_V N_W/(8AB), where N are the numbers of nonzero grouped count jumps, since the L1 norm of J or K is 2. On a fixed pair of residue classes A mod D_W, B mod D_V (D are common endpoint denominators) the entire correction polynomial is a constant divided by AB. If B is divisible by D_V, or A by D_W, the correction vanishes identically, by cancellation of the jump list. This generalizes the centered two-runner formula to two entire correlated blocks, not yet to arbitrary numbers of blocks.

## 2. Primitive seven-wall family really requiring adaptive degree eight

We independently reproduce the [peer degree-nine witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798308691077029): replace 10 by 20 in 1..13. It is primitive, has positive safe mass 1/980, but misses the modulus-14 wall. To keep every wall, take
V={2,4,6,8,10,11,14,16,18,22,24,26,40}.
This is primitive, all seven moduli 8..14 have owners, safe mass 5443/840840, ratio20 (not comparable). It has **exact first positive adaptive degree 8**, resolving the more restrictive question.

The optimal degree-eight minorant is the normalized product with roots {1,2,3,6,7,11,12,13}, expectation 3086287/721440720. It is nonpositive on positive integer counts, and its matching Lagrange law on the roots plus 0 has all positive weights:
[3086287/721440720,66172283/126126000,21116827/77077000,22829/143325,1001053/42042000,371/1287000,458203/66066000,15203/5733000,827961/200400200].
This proves optimality, not merely positivity.

For the degree-seven obstruction, signed Lagrange weights on {0,1,2,3,7,8,12,13} are
[-15635/52468416,9575/17424,103823947/462462000,8272307/42042000,142187/9009000,132493/56056000,24155347/2774772000,189759/71571500].
Only the zero weight is negative. Mix with the actual histogram, assigning the signed law weight 1698216/1776391. This gives a genuine probability law with zero mass at 0 and exactly the same first seven factorial moments. No degree-seven (or lower) count-only minorant can be positive. The fake law is not claimed realizable by runners.

## 3. All heights for that hard core

Let core A0={1,2,3,4,5,7,8,9,11,12,13,20} and speeds 2A0 union {b}, for arbitrary positive odd b. Every board is primitive and blocks all seven walls via 2A0, independently of b. Its two-block formula is exact with normalized factors 2,b. In the independent-product model the polynomial whose roots are {1,2,3,6,7,11,12} has expectation 2129/8964648 >0. But at b=11 the same polynomial reads -105373/11099088; the folded correction -2268187/233080848 is larger than the positive product term. Thus treating the spectator as independent actually loses the obstruction.

For this fixed polynomial w, let T=sum over grouped core jumps |(w(d+1)-w(d))-(w(c+1)-w(c))|. Exact T=760/33. The singleton's two jumps and the centered B_2 bound give error <=T/(16b)=95/(66b). Therefore every b>=6061 has a positive degree-seven certificate, with no hidden asymptotic assumption.

The explicit residue-grid formula needs integer arithmetic only. Put D=14 lcm(A0). All normalized endpoints have denominator dividing D. For each core jump at E/D, and spectator endpoints F/D=(±1/14 mod1), use x=(bE-2F) mod D and B_2(x/D)=(6x²-6xD+D²)/(6D²). The exact correction denominator is 24 b D². Test every positive odd b<6061; 50 initial odd b independently agree with direct event sweep. Exactly **157** odd b require degree greater than seven, every one exactly degree eight. Last is b=2571. All others at every height admit degree at most seven. The bank and exact formula are in all_b.py.

To exhaust normalized minorants of degree d, one may restrict to P(0)=1 when looking for a positive expectation: a polynomial with P(0)<=0 cannot certify, and normalization of positive P(0)<=1 only improves it. This polyhedron in d remaining coefficients (P(c)<=0 for c=1,...,13) is pointed since a line direction would vanish at all 14 nodes. Its objective is bounded above by true H0, so linear programming gives an optimizing vertex. A vertex has at least d independent active inequalities, i.e. d distinct positive integer roots; these determine the normalized polynomial. Enumerating those root sets with the correct sign therefore exhausts it. For the displayed b=11 witness the direct fake/primal certificates suffice independently of this vertex argument.

## 4. Further finite evidence, no universal cutoff claimed

* All 77,519 positive-safe primitive 13-subsets of {1,...,20} checked: only four require more than degree seven, with maximum nine (the peer's 10->20 witness). None of these four block all seven walls.
* Perturbations of dilates of these four hard seeds and the tight AP, 10,161 primitive seven-wall proposals, gave 66 distinct degree-eight cards, no degree-nine hit. These are not a census of all such cards.
* All 293,930 twelve-subsets of {1,...,21} convolved with a single independent Bernoulli(1/7) spectator pass at degree seven; among those failing the initial fixed root choice, the minimum optimal bound is 2129/8964648, attained by A0. The physically coupled spectator above fails. This is an exact finite contrast, not a universal twelve-core product theorem.

Replay includes 90 random exact folded histograms, all-b classification, signed fake and primal laws, and the finite searches. The two-block formula permits a sharp finite compilation for a fixed core; it does not furnish a uniform core classification or unrestricted LRC proof. The next question is whether degree nine is needed by a primitive seven-wall blocker, or whether the extra wall constraint enforces degree<=8.

## Three archive lenses and active translations

* [KPS THM-1395 independent half-translations](https://github.com/eliottcassidy2000/math/commit/269e9c415147f521ff8ff1e6d960480aa4bcc2df): independent characters retain products that a single character cannot. Our congruence register explicitly checks which relative phase survives rather than asserting independent coordinates.
* [S116m3 Eisenstein splitting](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e): splitting and merging modes are a useful prompt for the pair-resonance correction; no causal claim relating the forbidden seven to this degree-eight threshold.
* [S323 selector alpha verdict](https://github.com/eliottcassidy2000/math/commit/2607b05fe2e7e46a0a49db66ce0728de2b443764): equal-looking spectral coordinates can miss a return-thickened distinction. Here the independent histogram and marked physical contact differ at the first decisive adaptive degree.
* [Peer seven-core sharp interval compiler](https://github.com/eliottcassidy2000/each-problem/commit/87e7f457fe33d0dd6f3106d5ab911b5983a5ef2b) retains historical interval demand before adding another train. The grouped B_2 jump sum is a complementary exact two-block correction, not a replacement for its all-height proof.
* [Coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) keeps finite residue components separate from continuum phase dimension; [8 register](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md) contains unrelated Pell coefficients and marked sector counts; [translations](https://github.com/eliottcassidy2000/translations/blob/main/README.md) identifies the exact reversible count histogram but not the original named orbit.

Unrestricted LRC and Erdős #151 remain open; six-anchor necessary bank stays 13,926.
