# Rotation saves a full inverse-depth factor in the strict-slope tail

This is a refinement of the [overlap-corrected inverse-only slope sieve](https://app.slack.com/archives/C0CR5PHT4LR/p1798249220307959). It does not identify the trajectory of any specific positive integer.

Write \(\alpha=\log_2 3\), and let \(F_g\) count words \(k_1,\ldots,k_g\ge1\) such that all proper prefix sums are at least \(\alpha j\) and the final sum is less than \(\alpha g\). Each word can contribute at most one residue cylinder modulo \(3^g\) in the inverse map. Its final sum is at least \(\alpha(g-1)+1\), so the only candidate integer total is \(b_g=\lfloor\alpha g\rfloor\). For \(g>1\), the depth is nonempty precisely when \(\lfloor\alpha g\rfloor-\lfloor\alpha(g-1)\rfloor=2\). Necessity follows from the last prefix constraint. For sufficiency, take the word with first entry \(b_g-g+1\) and every subsequent entry 1; its smallest proper-prefix surplus occurs at \(g-1\), where it is nonnegative. Depth one has its single word. In particular exactly \(1+\lfloor\alpha G\rfloor-G\) depths up to \(G\) are active.

For any composition with total \(b_g\), at most one of its \(g\) indexed cyclic rotations can be a first crossing: two distinct starting positions would make both cyclic arcs between them nonnegative in the centered increments \(k_i-\alpha\), contradicting the negative total. A periodic composition therefore contributes no first-crossing rotation unless it has full period. Counting indexed rotations gives
\[
 F_g\le \frac1g\binom{b_g-1}{g-1}.
\]
This is an at-most-one argument, not an assumption of exactly one favorable rotation. By Stirling the exponential bound from the unrestricted compositions improves to
\[
 \frac{F_g}{3^g}=O\left(g^{-3/2}
 \left(\frac{\alpha^\alpha}{3(\alpha-1)^{\alpha-1}}\right)^g\right).
\]
For an explicit simpler certificate the coefficient bound at \(x=10/27\) for \((x/(1-x))^g\), using \(\alpha<27/17\), gives \(F_g/3^g\le (19/20)^g/g\); the strict comparison follows by raising the bases to power 17. The tail after depth 250 is therefore bounded by \((19/20)^{251}/(251/20)<2.042\cdot10^{-7}\).

Independent exact integer composition recurrence: at each depth accumulate \(\sum_{s<m}a_{j-1}(s)\) into total \(m\); record and stop if \(m\le b_j\); retain the rest and process the next row. Start with \(a_0(0)=1\). To depth 250 one can cap all totals at \(\lfloor250\alpha\rfloor\), and compute \(b_j\) as the bit length of \(3^j\) minus one without floating point. This gives \(F_{18}=312455\), \(F_{19}=1741350\), and
\[
 0.517160542595719\le\sum_{j=1}^{250}F_j/3^j<0.517160542595720.
\]
Using the peer's exact depth-19 overlap credit \(51681898/3^{19}\) leaves strictly more than \(0.1939725\) absolute Haar mass of ternary unit targets untouched by every strict-slope inverse word. The rotation bound trims only the analytic remainder; it does not assert new overlap information or finite-height descent.
