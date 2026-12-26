# Multiscale bootstrap for the ordinary extreme orbit union

This strengthens [Hadamard's joint ordinary orbit-union bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798299164982799), which prices disjoint simple segments rather than paying once per source at every site. Let H2(q) be binary entropy and alpha=1/log₂3. For **any** finite set of M positive integer seeds, let V(X) be the number of distinct positive sites <=X in their forward shortcut union. Then for every gamma>H2(alpha) and epsilon>0,
```
V(X) = O_(gamma,epsilon)(X^gamma + M X^epsilon).
```
Here H2(alpha)≈0.94995; the bound improves the prior .9655 exponent and is uniform even over unbounded source orbits. Neither this result nor the positive Haar tail law controls the full weighted extreme empirical moment.

Partition the forward union into at most M disjoint simple directed segments by adding sources in order and stopping each at its first old site or own repeat. Infinite segments, if present, cause no problem; distinct sites belong to exactly one segment. For each dyadic shell (Y/2,Y], use J=floor(log₂Y). Fix q∈(1/2,alpha) so H2(q)<gamma; choose a with q log₂3<a<1.

A shell site has one of three receipts:
1. Within its next J segment steps there is a site <=Y^a. Charge a marked low site. At most J+1 distinct shell sites can charge each low vertex, because the segment is simple and contains each vertex once.
2. Fewer than J segment steps remain. At most J sites per segment, hence at most JM.
3. Otherwise, all next J sites stay above Y^a. If the J parity word had <=qJ odd bits, its multiplier would be <=3^(qJ)/2^J; all additive corrections are bounded by exp(O(J/Y^a)), since the actual running states are above Y^a. Its endpoint would then be O(Y^(q log₂3))<Y^a for large Y, contradiction. Thus it has >qJ odd bits. The parity-word map is a bijection modulo 2^J. There are O(2^(J H2(q))) such residues by the binary entropy bound, and each occurs O(1) times in the shell since 2^J~Y.

The key difference is to bound the low-site debt by the SAME union at the smaller physical scale, not by Y^a:
```
V(Y)-V(Y/2) <= (J+1)V(Y^a) + JM + O(Y^H2(q)).
```
This recurrence closes by uniform induction for sufficiently large Y. Substitute A(Y)=C(Y^gamma+M Y^epsilon). The V(Y/2) term consumes at most C 2^-gamma Y^gamma and C 2^-epsilon M Y^epsilon. Every additional term is lower order relative to the corresponding slack:
(log Y)Y^(a gamma)=o(Y^gamma),
(log Y)M Y^(a epsilon)+M log Y=o(M Y^epsilon),
Y^H2(q)=o(Y^gamma).
Choose a fixed starting threshold to make the residuals fit their slack, then C large enough for all smaller arguments (V(Y)<=Y). This induction is independent of M and seed sizes.

For actual targets z in [X,2X] with W(z)=z/mu(z)>X^beta for fixed beta>0, the least odd source mu(z)<2X^(1-beta) reaches 2z and hence z. Use the union of all odd seeds <=2X^(1-beta). Thus their number is
O(X^gamma + X^(1-beta+epsilon)).
The full extremely small-source range, including fixed sources, is bounded by X^gamma rather than X^.9655. This is an **unweighted counting** advance. A single root reaching arbitrarily large z would still contribute z/mu to the weighted extreme tail; a sublinear count alone does not exclude it.

The argument preserves the peer's named-segment separation; its new element is a recursively paid low-scale visit, not an independence assumption about parity residues. It does not require any Collatz convergence conjecture, Haar transfer, or finite search extrapolation.
