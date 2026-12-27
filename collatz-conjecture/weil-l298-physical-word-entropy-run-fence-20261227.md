# L298 physical seed entropy and a two-sided run-length fence

We combine two independent in-house checked deductions, [the global physical seed cap](https://github.com/eliottcassidy2000/each-problem/commit/0e93a6d5165b3dd41cb1d5ab3228514fe8aab5ac) and [the full grammar saddle](https://github.com/eliottcassidy2000/each-problem/commit/b4b7e7b51bffb81c5c07527ba2046fb63846a852). These concern the pinned [Plasma L298](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/d1/L298_floor_word/_proof.md) local word language, actual shortcut parity realization, and nondecreasing endpoints. Neither assumes convergence or a divergent trajectory.

A=(3x+2)/4, B=(9x+10)/8, C=(9x+20)/16. The head is A or C, total a+2c=h+1, b B's, O=2b+h+1, N=3b+2h+3, slope alpha=(3/8)(3/4)^h(9/8)^b. Consider alpha<1 and a valid positive integral run from x to y>=x.

## Both endpoints and the full word entropy

The maximal affine carry beta_max<(240/7)(4/3)^h and [Matveev's fixed-log bound](https://doi.org/10.1070/IM2000v064n06ABEH000314) give (1-alpha)^-1<=C_0(h+1)^C, with absolute constants, because 3^O and 2^N are distinct and O,N=O(h+1). Then x<=beta_max/(1-alpha)=:K_h, and y=alpha x+beta<=alpha K_h+beta_max=K_h. Thus *both* physical endpoints are <=K_h<=C_1(h+1)^C(4/3)^h, including the closest subunit cell.

Let rho=ln(4/3)/ln(9/8)=2.442474596..., z>0 the saddle solving (2rho+1)z²+(rho+1)z-1=0, z=0.2129594318..., and Z=1-z-z². The full grammar count satisfies, uniformly for b=rho h+O(1),

    log F_h(b) = h[-log z-rho log Z] - (1/2)log h + O(1).

This follows directly from the linked full saddle; an elementary exponential-order proof uses the multinomial term with c nearest h rho z²/Z and a=h+1-2c, b prescribed. Stirling gives the claimed leading coefficient up to O(log h), while the generating function evaluated at z bounds above with the same leading coefficient. The complete entropy rate is 2.27652720... nats per h, larger than the restricted no-C entropy 2.074396....

As each positive integer seed determines one N-step parity word, the fraction of physically funded subunit frontier words obeys

    exp(-1.9888451275... h + O(log(h+1))).

This is a sharpening by pricing the whole grammar bank, not just the no-C subset. Also, conditioned on (h,b), each such word has an explicit description of at most h log_2(4/3)+O(log(h+1)) bits (encode its starting integer, then simulate). Compared with the log of the full candidate bank, its description length is asymptotically at most 12.64% of the bank's entropy. This is an information statement, not computational-time irreducibility or a proof of Turing completeness.

## Two-sided run fence: genuine integrality excludes the sorted carry extremum

Let a maximal run of t B blocks have b_- B's before it, b_+ after it, and remaining A/C weight w_+ (an A counts one, C counts two) after it. Let u,v be the actual positive integers immediately before and after this run. Since

    v+10=(9/8)^t (u+10),

integrality implies 8^t divides u+10 and v+10>=9^t. This is a literal congruence, not an estimate about the random order of grammar words.

At every valid positive integer block input, A and C satisfy F(x)+10<=x+10: respectively x is 2 mod 4 (x>=2) or 12 mod 16 (x>=12). B multiplies x+10 by 9/8. Therefore

    8^t <= u+10 <= (K_h+10)(9/8)^b_-.

Independently every suffix block has positive additive constant, so the final endpoint is at least v(3/4)^w_+ (9/8)^b_+. Thus

    9^t <= v+10 <= K_h(4/3)^w_+ (8/9)^b_+ +10.

These are explicit front and back fences for every actual B-run, even when there are returns between the blocks. Uniformly, b_-<=b= rho h+O(1) and w_+<=h+1. Consequently an interior B-run has t<= (2ln(4/3)/ln9) h+O(log h)=0.261859...h+O(log h); a trailing B-run has t<= ln(4/3)/ln9 * h+O(log h)=0.130929...h+O(log h). The extremal sorted carry word ends with B^b, b~2.44247h, so it is **not physically funded** at the subunit frontier for all sufficiently large h. The affine maximum is still a valid numerical upper bound, but its extremizer cannot realize the bounded-endpoint integral segment. At least ten B-runs are required asymptotically at the frontier (b/t_max>9). This does not force a contradiction: the number of A/C separators grows with h.

The same run-integrality idea applies to A and C with shifted coordinates x-2 and 7x-20 respectively. A^t needs 4^t|(u-2); the exact fixed point u=2 must be treated separately. C^t needs 16^t|(7u-20); there is no integral fixed point. These constraints can now be combined with a marked residue DP instead of treating the alphabet as an arbitrary order of affine maps.

No assertion about frequency of visits to the subunit frontier in a real orbit follows. In particular, the description bound does not entail an algorithm that decides convergence or the halting problem.
