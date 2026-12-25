# A quadratic fourth-trace gap from the skew-paired shore mode

This strengthens [the \(n^{3/2}\) restricted-row bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798242522260129). For an even near-regular tournament of order \(n=4k\),
\[
\operatorname{tr}S^4\ \ge\ n^3+n+(3-\sqrt7)n^2-O(n).
\]
The main point is that the shore vector's high Rayleigh quotient forces a second orthogonal witness, namely its image under the original skew matrix. No matching construction is asserted.

## The forced pair

Use the [named square ledger](https://github.com/eliottcassidy2000/math/commit/4f579180c10767a47c9b03cde0ca6b26830934d6):
\[
G=SS^T=(n-1)I-J+ss^T+4W,\qquad s=S\mathbf 1,\qquad
D=(\operatorname{tr}S^4-n^3-n)/32.
\]
Here \(W\) is symmetric with zero diagonal, \(c\) is the sum of the same-shore entries of \(S^2/4\) over unordered pairs, and \(t\) is the weighted degree vector of \(W\). The exact identities are
\[
\sum_i t_i=2k,\quad\|t\|^2=2k^2-c,\quad
\|W\|_F^2=2(D+k+c),\quad |c|\le D,\quad Ss=\mathbf1-4t .
\]
Therefore \(\|Ss\|^2=2n^2-3n-16c\).

Put \(h=s/\sqrt n\), \(g=Sh/\|Sh\|\). The denominator cannot vanish since \(\mathbf1^T Ss=-n\). Skew symmetry makes \(g\perp h\). More importantly \(S\) commutes with \(G\), so
\[
g^TGg=\frac{h^TG^2h}{h^TGh}\ \ge\ h^TGh
=2n-3-16c/n.
\]
The inequality is Cauchy–Schwarz for the positive symmetric matrix \(G\). On \(h\), the base \((n-1)I-J+ss^T\) contributes \(2n-1\); on \(g\), it contributes at most \(n-1\). Thus
\[
h^TWh=-\tfrac12-4c/n,\qquad
g^TWg\ge(n-2)/4-4c/n .
\]
The latter is positive in the only relevant regime \(D\le n^2/32\); above that regime the desired bound is immediate. Orthogonality gives
\[
2(D+k+c)=\|W\|_F^2
\ge(\tfrac12+4c/n)^2+((n-2)/4-4c/n)^2 .
\]
In particular an \(o(n^2)\) defect is impossible without any heavy-site argument.

## Exact coefficient to first order

Divide by \(n^2\), writing \(d=D/n^2\), \(e=c/n^2\). Uniformly in the stated regime,
\[
2(d+e)\ge 16e^2+(\tfrac14-4e)^2-O(1/n).
\]
Subtract \(2e\) from the right-hand side. The resulting polynomial \(32e^2-4e+1/16\) is decreasing for \(e\le1/32\), so \(e\le d\) lets us substitute \(d\). We obtain \(32d^2-6d+1/16\le O(1/n)\). Its lower root is \((3-\sqrt7)/32\), simple and inside the working regime. Multiplication by \(32n^2\) proves the claim.

This is the spectral counterpart of retaining a named component twice with its orientation: the [Farey cell recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) motivates using one exact restricted read before adding its residual; the [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) keeps the omitted register separate; and the [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) suggest checking a physical constraint rather than optimizing only its unsigned shadow. This concerns spectral energy, not Hamilton optimality.
