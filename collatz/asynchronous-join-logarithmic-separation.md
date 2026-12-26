# When a short Collatz meeting must be synchronous

This is complementary to the [half-arc bound for consecutive first-visit dates](https://github.com/eliottcassidy2000/each-problem/commit/4d985f9c50c1597bd7e6a9e3ecf015d5abc06b80): it has a large-height requirement, but no restriction to adjacent starts, consecutive dates, or first visits.

Use the positive shifted coordinate \(u=x+1\). An odd shortcut sends \(u\) to \(3u/2\); an even shortcut sends it to \((u+1)/2\). A length-\(t\) word with \(h_t\) odd steps has endpoint \(3^{h_t}(u+Z_t)/2^t\), where
\[
 Z_t=\sum_{\substack{0\le i<t\\\text{even step at }i}} 2^i/3^{h_i}.
\]
Thus \(0\le Z_t<2^t\) for all words, and \(Z_t\le t3^A\) if the prefix surplus \(h_i-i\log_3 2\) is everywhere at least \(-A\) up to that endpoint.

Suppose two starts \(u,u+d\) meet at dates \(s,t\le L\). If their normalized carries at those dates are both at most \(B\), and \(u>2|d|\), equality of the endpoints gives
\[
 |(s-t)\log 2-(h_s-h'_t)\log 3|
 =|\log(u+Z_s)-\log(u+d+Z'_t)|
 \le 2(|d|+B)/u .
\]
For nonzero integer pairs \((s-t,h_s-h'_t)\) the expression on the left is nonzero and at least \(c(L+1)^{-C}\) for absolute \(c,C>0\), by the fixed-base case of [Matveev's linear-forms estimate](https://www.mathnet.ru/php/archive.phtml?jrnid=im&option_lang=eng&paperid=314&wshow=paper) with bases \(2,3\). If just one coefficient is nonzero the lower bound is immediate. Consequently there is an absolute \(C_1\) such that whenever
\[
 u>C_1(L+1)^C(1+|d|+B),
\]
every meeting by \(L\) must have **both equal dates and equal accumulated odd counts**. The argument applies to actual words and does not use a probability model or phase independence.

1. At arbitrary words use \(B=2^L\). In each complete integer period above this stricter height floor, the [fixed finite rival-bank survivor obstruction](https://github.com/eliottcassidy2000/each-problem/commit/128e0af43474703c26b8b13111e3905ba0ca7824) therefore yields a positive relative survivor fraction that meets none of the fixed rivals at *any pair of dates* up to \(L\). The price over the earlier obstruction is a polynomial-in-\(L\) factor in the height floor, i.e. an \(O(\log\log u)\) allowance in the logarithmic horizon. The statement remains uniform over intervals of full period at that floor, not over a named exceptional address.
2. For two near-surviving words with minimum surplus at least \(-A\) until the candidate meeting dates, use \(B=L3^A\). At the original high-window scale \(u\ge2^L\), the condition is automatic for \(A=o(L)\) and \(|d|\le 2^{(1-\varepsilon)L}\) for fixed \(\varepsilon>0\). In that band an asynchronous collision cannot hide from the equal-date test. This does not supply the existence of a near-surviving smaller rival.
3. For a bounded nonzero lag \(\ell=|s-t|\), one can avoid the logarithmic-form theorem. Ordering the dates with larger date in the denominator of the larger-date slope, the quantity \(3^k/2^\ell\) has distance at least \(2^{-\ell}\) from one for \(k\ge0\), and at least \(1/2\) for \(k<0\). Since the endpoint ratio is between \(1/2\) and \(2\) once \(u\) is sufficiently larger than \(|d|+B\), a height floor \(C_2 2^\ell(1+|d|+B)\) suffices to rule out that lag.

The result excludes unequal slopes at short physical deadlines, not later meetings or any divergent orbit.
