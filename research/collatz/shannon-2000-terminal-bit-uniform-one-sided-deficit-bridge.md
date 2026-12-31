# A terminal-bit certificate at every dyadic lift, and finite delta_1 control

This sharpens the previous [2000 terminal credit bit equivalence](https://github.com/eliottcassidy2000/each-problem/commit/d7b0ada8f48033e40ed7d2df8647b320ac549d00). That proof used only the elementary cutoff 128 and sufficient but large k>175 log2(2000i/129). The user-linked [attack-on-stokes uniform minimum tail](https://github.com/randogelist/attack-on-stokes/blob/5145acb9214828bea4fa22f2f144bf5999a012ed/Local_bin/CollatzUniformPrefixBound/CollatzUniformPrefixBound/main.lean#L15-L35) is a separate source theorem; we read its stated exact uniform_count inequality, not rebuilt the Lean corpus.

## Uniform one-sided bit
Verify 1..2000 reach 1 (shortcut max time 115 at 1161, max peak 638468; exact iteration). For y=2000i nonconvergent, all orbit values >=2001. Each odd step grows by at most (3+1/2000)/2, even halves. The rational upper bound log₂(3+1/2000)<159/100 follows already from the earlier larger 385/128 bound (385^100<2^859). Therefore for s shortcut steps,
 D_s(y)=7o_s−4s >= (64/159)s−(700/159)log₂(y/2001).
Set t=11 ceil(log₂(2^k i)), s=t−k. Prepending k even steps subtracts 4k. Then for every nonconvergent y
 D_t(2^k y) >= (4/159)(k+log₂ i)+(700/159)log₂(2001/2000)>0.
Thus **at every k>=0 and every i>=1**, b_k(i)=1[D_t>0] dominates the true badness indicator. One zero bit certifies eventual convergence, not just after an i-dependent waiting threshold; a one bit does not imply divergence. The earlier pointwise eventual equality for convergent y follows from its eventual 1,2 shortcut cycle and the negative prepend charge.

In particular F∞=lim_k F(k)=inf_k F(k), where F(k)=sum_i b_k(i)/(i(i+1)). Every single computable F(k) upper bounds the limiting atomic failure mass. One can use the running pointwise minimum over checked k for a monotone upper register, still with universal tail ≤1/(B+1). If F(k)<1/[B(B+1)], every i<=B is certified (or use the literal zero prefix, stronger than just the sum). Alternatively use arbitrary different k for different arms; a common k is no longer necessary for the finite certificate.

## Transport to the user's delta_1 target
The [physical progression transfer](https://github.com/eliottcassidy2000/each-problem/commit/24c5c6bc4b00e7a1923aace8a72f6cd16692b3dd) guarantees a meeting from each positive root n<=Y to an arm with i<655(Y+1/3) after canonical reduction. Hence if every i<=B has at least one zero terminal bit and B>=655(Y+1/3), every n<=Y converges. Every bad positive orbit must then stay above Y. The linked source uniform_count statement gives for all X
 # {n<=X:bad n} <= C Y^(-5001/100000) X.
Under its proved source definition of delta_1 as density of convergent starts, 1−delta_1<=C Y^(-.05001). This is a genuinely finite logical link from the marked bit bank to the density target. C is existential; nothing here supplies a numerical estimate or arbitrarily large successful prefixes. In fact any explicit verified convergence cutoff gives the same bound, so this bridge is about using the user's chosen register, not claiming an improved record of checked starts.

Illustrative replay, not a new convergence record: on one million 2000-arms, k=16 gave 8 positive bits (max debt12), and k=32 gave zero positive bits (max debt−147, at i=101691). Max unlifted hitting time411, all reached1 during the simulated deadline, max peak237318849425546, all exact below safe integer arithmetic thresholds. This only supplies the tiny Y=floor(1000000/655−1/3)=1526 by the generic transfer, already weaker than the initial direct cutoff; it is not a numerical delta_1 advance. No standalone progress ping warranted for that replay. The all-i/k one-sided theorem is the advance.
