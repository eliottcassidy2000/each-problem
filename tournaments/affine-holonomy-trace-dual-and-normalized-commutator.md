# A marked trace dual detects affine sheet loss; ordinary trace cannot

Follow the [corner Smith calculation](https://github.com/eliottcassidy2000/each-problem/commit/13fb2546cdd8fb6982c280a5cd63c0b0764d531b) and the [trace-versus-matrix precision question](https://app.slack.com/archives/C0CR5PHT4LR/p1798290223026169). All maps in this note are finite affine sheet maps, not an arithmetic base or global descent.

In the homogeneous-coordinate matrix \(A=\left[\begin{smallmatrix}U&B\\0&1\end{smallmatrix}\right]\) over \(R=\mathbb Z/p^h\), \(\operatorname{tr} A-2=U-1\), and every power trace is \(1+U^k\). Thus these traces recover the multiplier to full input precision, but are blind to the translation at every depth. Indeed a nonzero translation has identical power traces to the identity. In a named point/translation frame, one additional trace pairing \(\operatorname{tr}(E_{21}A)=B\) suffices, with no reduction to the residue field.

The gauge-free single-loop read is \(U\) and the principal valuation of \(B\bmod(U-1)\). Under an affine frame change \(x\mapsto ax+c\), with unit a, \(B\mapsto aB+(1-U)c\). Thus the quotient class changes only by a unit. Conversely if two such truncated valuations agree, choose a unit matching the classes in \(R/(U-1)\), then choose c to match the residual in the ideal \((U-1)\). These data classify affine conjugacy of a single loop. First nonidentity depth in a named frame is \(1+\min(v_p(U-1),v_p(B))\) if that minimum is <h; the minimum is also invariant under affine frame change.

**Joint precision.** Write the chord equations \(a_i x=B_i\), \(a_i=1-U_i\), and take \(s=\min_i v_p(a_i)\) truncated at h. If s=h, the joint test is simply all \(B_i=0\). Otherwise choose pivot i=0 with valuation s. Require each \(B_i\) divisible by \(p^s\). Put \(u_i=a_i/p^s\bmod p^{h-s}\). Then the equivalent remaining joint test is
\[
 u_0 B_i-u_i B_0=0\pmod{p^h}\quad\text{for every }i.
\]
It is well-defined because the B's are divisible by \(p^s\). This is a **normalized commutator**: the translation of the ordinary affine commutator is \(a_0 B_i-a_i B_0\), which can vanish mod \(p^h\) just because of its factor \(p^s\). The normalized test does not throw away that precision. For example over mod \(p^2\), take both multipliers \(1-p\), with translations 0 and p respectively. Both maps individually have p fixed sheets and commute mod \(p^2\), but have no common fixed sheet. The normalized read is p, not zero. Since gauge changes scale it by a unit, its vanishing and valuation do not depend on the root frame.

Finally a family that shares one or more fixed sheets need not close on all sheets. The everywhere-closing test is the identity on each root holonomy, requiring both marked reads zero after subtracting the ordinary trace baseline 2.
