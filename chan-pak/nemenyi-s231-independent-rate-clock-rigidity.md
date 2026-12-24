# Unequal-rate and dissociated multi-clock rigidity (S231)

Source [two homogeneous clocks proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/source/ROUND2/PROOF.md). Its equal-speed theorem leaves distinct growing rates open. We close the entire two-rate case, even for coefficient a=1 and arbitrary fixed contexts, and extend to every dissociated list of rates. This is an ansatz obstruction, not a Chan–Pak gap.

Let a,c>0, b arbitrary fixed, g(v)=v+(v mod2)-f(v) with inherited f pair-weight recurrence. Readout F(v)=a g(v)-b(v mod2)+c(v+1). Let v be binary word U beta^(r s) W gamma^(t s) S with r,t positive integers, r != t, fixed U,W,S and bits beta,gamma. If for all positive integers s
F(v)=L 2^((r+t)s)+D with L>0,
then beta=gamma and W is entirely that same letter. In particular the two growing clocks merge. L need not be a power of two. This is strictly stronger than the source's equal-speed result's exceptional a=1 palindrome behavior.

Proof: absorb suffix S as in source: readout before S is A g(v)+K v+D0 with A=a and K=c2^|S|+a(2^|S|-1-rev(S))>0, final bit gamma fixed. Write z=2^(r s), w=2^(t s), P=value(U), M=2^|W|, u=value(W), R=rev_|W|(u), C=M-1-R. Streaming gives exact coefficient table for zw,z,w (constant omitted):

11: K M(P+1), A C(P+1), -K(M-1-u)
00: (A+K)MP, -APR, (A+K)u
10: (A+K)M(P+1), -A(R+1)(P+1), -(A+K)(M-u)
01: KMP, AP(1+C), K(u+1).

Indeed append ones maps v->z(v+1)-1, g stays; append zeros maps v->zv, g->g+(z-1)v+(v mod2); a fixed intervening word W makes g increase by Cv plus constant (parity just before W is fixed). The unequal speeds make 1,z,w,zw four distinct integer powers of 2^s, so both single-variable coefficients must vanish separately. Both mixed rows have a strictly nonzero coefficient. In 11, C=0 iff W all ones, and the w coefficient then vanishes. In 00, u=0 iff W all zeros, and the z coefficient then vanishes. If P=0 in 00 the leading coefficient vanishes, contrary to L>0; no degenerate exception. QED.

## Arbitrarily many clocks

Take j>=2 variable runs of lengths r_i s, fixed bit at each, with fixed spacers. Suppose positive rates r_i have all distinct subset sums (e.g. 1,2,4,..., or any strictly superincreasing sequence). Let F(v_s)=L 2^(s sum r_i)+D, L>0. Then all variable bits and every interior spacer are the same letter, so all j clocks merge into one.

Proof: replace each variable run by a formal variable z_i=2^length. The streaming affine rules (fixed final parity of each nonempty run) show the readout multilinear in z_i. Distinct subset sums imply linear independence of all monomials after substituting z_i=2^(r_i s). Hence the entire multivariate polynomial is L product z_i+D. For each adjacent pair, fix every other length to one (z_i=2), which is an actual fixed context, not an empty run. The remaining polynomial has nonzero product coefficient and no separate variable terms. Apply the two-variable coefficient table, forcing those two bits and their intervening spacer identical. Do this for each neighbor pair. All merge. QED.

If rates have subset-sum collisions, cancellation can occur between distinct monomials. Equal-speed example from S231, 1^s00 1^s at a=1, remains a positive control. The three-clock collision case 1,2,3 is NOT covered. This gives the next precise target: search non-dissociated rates whose coefficient cancellations survive an actual physical bank.

Independent exact check: P=0..11, all W of widths 0..5, four bit pairs, tested coefficient table against direct f/g recurrence for (s,t)=(1,2),(2,1),(2,3) relative to (1,1): 9,072 checks. Fixed suffix is already analytically absorbed. Historical roots S191 one-run classification, S220 selector obstruction, S231 mirrored fan cancellation; Hardy's physical changing-clock residue cylinders and Fermat's absolute inverse suffix illustrate why retaining the separate rate matters. No new unrestricted spectrum claim.
