# From the carry survival row to physical integer intervals

Input: the [polynomial carry-survival count](https://app.slack.com/archives/C0CR5PHT4LR/p1798246075981389) and the [terminal-slice ballot estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798246115070579). This is a finite integer entrance bound, with no hypothesis that the real phase and the dyadic physical address are independent.

Fix a mechanical word \(b_0,\ldots,b_{n-1}\) and initial carry zero. Put \(B_j=\sum_{i<j}b_i\), \(D_j=3j-B_j\). Let \(C_j(q)\) be the number of surviving length-\(j\) valuation tapes with carry \(q\), including \(C_0(0)=1\). A completed tape ending at \(q\) has ordinary *shortcut parity* length \(D_j+q\): each macro has \(h\) odd shortcut steps and then one even step, with \(q'=q+h-2+b\). For an integer bit depth \(R\), define
\[
A_R=\sum_{0\le q\le R-D_n} C_n(q)2^{R-D_n-q},
\quad
U_R=\sum_{j=0}^{n-1}\sum_{0\le q\le R-D_j} C_j(q).
\]
Empty sums vanish. The first counts prefixes accepted by depth \(R\), and the second *exactly* counts unresolved prefixes that have not yet been killed. In the latter case, the last completed macro is \(j<n\); after its tape the only possible unresolved bit extension is all odd through depth \(R\), with length \(R-D_j-q\). Distinct choices have different length-\(R\) words. Each parity word of length \(R\) is one residue class modulo \(2^R\): inverse affine induction on the two shortcut branches proves this, without modeling the actual integers as random samples.

Hence for every interval of \(X\) consecutive integer entrances the physical number satisfying the forced carry test lies between
\[
 A_R\lfloor X/2^R\rfloor
 \quad\hbox{and}\quad
 (A_R+U_R)\lceil X/2^R\rceil.
\]
This is directly computable from the polynomial rows, and remains valid on an arbitrary position of the interval. One may union bound over all \(n+1\) eligible phase words if the real phase is not known in advance, without any assertion that their physical carriers are independent. A lower bound for a forced word alone is not a lower bound for the conjunction with that actual phase.

**Constant bit surcharge from terminal control.** Using the cited mechanical terminal-slice estimate in the form
\[
 2^{-D_j-q}C_j(q)\ll (q+3)j^{-3/2}\Lambda^j r^q
 \quad(j\ge1),\qquad
 a=2-\rho,\quad r=(a+1)/(2a),\quad
 \Lambda=(a+1)^{a+1}/(2^{a+1}a^a),
\]
take \(R=D_n+K\), \(K\ge0\). Then
\[
 2^{-R}U_R\ll (K+3)r^K n^{-3/2}\Lambda^n .
\]
Indeed the sum for given \(j\) is bounded by a constant times
\(j^{-3/2}\Lambda^j(R-D_j+3)r^{R-D_j}\), since \(2r>1\) and the geometric sum is bounded by its final weighted term. Mechanical balance gives \(R-D_j=K+(a+1)(n-j)+O(1)\). The ratio \(r^{a+1}/\Lambda=1/a<1\) makes the sum over \(n-j\) convergent after extracting \(n^{-3/2}\); the \(j<n/2\) range and \(j=0\) are exponentially small. Thus the prefix uncertainty relative to the full survival probability is \(O((K+3)r^K)\) by the matching lower ballot bound. Relative error on the physical forced-word count is \(O((K+3)r^K+2^R/X)\). For fixed requested relative accuracy this needs just a constant extra number of bits above \(D_n\), plus a constant factor in the interval size. The small physical interval regime, or an individual orbit's selected entrances and actual phase correlation, remain uncontrolled. No convergence claim follows.
