# Ballot prefactor for actual non-dropping Collatz entrances over a logarithmic window

This sharpens the [physical lower-mechanical-word count](https://github.com/eliottcassidy2000/each-problem/commit/e15019f0a0d5d81ab5bf7b8405ccf0b71a498854) using the [finite prefix bracket](https://github.com/eliottcassidy2000/each-problem/commit/b6ed5209578916b7c71983c55c514755766d3396). Define \(\rho=\log(9/8)/\log(3/2)\), \(d=3-\rho\), and \(\beta=H_2(1/d)\), with binary entropy \(H_2\). There is a fixed integer \(C\) such that, with \(n=\lfloor\log_2(Y)/d\rfloor-C\), the number of actual shifted integer entrances \(u_0\in[Y,2Y]\) satisfying \(u_j\ge u_0\) for all of the first \(n\) post-even macros is
\[
 O\big(Y^\beta(\log Y)^{-3/2}\big).
\]
This is only an upper bound, and the tested horizon is logarithmic, not infinite.

For an actual non-dropping window use base \(m=u_0\), and normalize \(w_j=(2/3)^{q_j}u_j\in[m,3m/2)\), with \(q_j\ge0\) and \(q_0=0\). The exact macro \(u'=(3^h u/2^h+1)/2\), \(h=v_2(u)\), implies \(w'=\lambda w+(2/3)^{q'}/2\). For \(m>2\) the only possible \(\lambda\) are \(9/8,3/4\): the next weaker possible multiplier \(1/2\) would give \(w'\le 3m/4+1/2<m\), and the next stronger \(27/16\) is already too large. Write \(b_j=1\) for the latter \(\lambda=3/4\). Then the normalized phase is
\[
\theta_j=j\rho-B_j+\sum_{i<j}\epsilon_i,\qquad
0\le\theta_j<1,\quad B_j=\sum_{i<j}b_i,\quad 0<\epsilon_i=-\frac{\log(1-1/(2u_{i+1}))}{\log(3/2)}=O(1/Y).
\]
[Matveev's lower bound](https://www.mathnet.ru/eng/im314) for the nonzero fixed-base linear form \(j\log(9/8)-k\log(3/2)\) gives \(\|j\rho\|\ge c j^{-D}\) with fixed \(c,D>0\). Nonvanishing is unique factorization; the nearest \(k\) is \(O(j)\). For all \(j\le n=O(\log Y)\), the accumulated phase error \(O(n/Y)\) is eventually smaller than this separation. Thus on every actual non-dropping entrance in the entire interval, \(B_j=\lfloor j\rho\rfloor\) exactly; the word is not an independently sampled phase.

Now put \(R=D_n+K\), \(D_n=3n-\lfloor n\rho\rfloor\), with fixed \(K\ge0\). Choose \(C\) large enough that \(2^R\le Y\). The prefix bracket then gives at most a constant times \(Y n^{-3/2}\Lambda^n\) forced-word entrances, using the [tilted terminal-slice argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798246115070579) and the classical [centered ballot bound, eq. (2.3)](https://arxiv.org/pdf/1507.04506). The modulus cost and the forced-word probability are used only to *upper* bound the physical non-dropping set. Since \(\log_2\Lambda=d(\beta-1)\), inserting \(n=(\log_2Y)/d+O(1)\) proves the assertion. This preserves the ballot prefactor while avoiding both phase independence and the extra \(\log\log Y\) loss from exponential-in-index elementary separation.
