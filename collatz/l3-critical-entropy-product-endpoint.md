# The critical entropy endpoint of the relaxed cycle-product bound

Let \(k\) be the number of distinct odd vertices on a hypothetical positive Collatz cycle, \(B\) their minimum, and \(\lambda\) the mean outgoing halving exponent. Write \(G(\lambda)=\lambda\log\lambda-(\lambda-1)\log(\lambda-1)\), with \(G(1)=0\). Assume \(G>0\). For an integer \(r\ge1\) write \(q=3^r\). If
\[
\Delta=\log k-rG(\lambda)>0,
\]
the logarithm of the cycle product is at most
\[
k f(B)-\frac{(k-1)\Delta}{\log k}\bigl[f(B)-f(B+2q)\bigr],
\qquad f(x)=\log(1+1/(3x)).
\]
In particular take \(r=\lfloor(\log k-1)/G\rfloor\) for large \(k\). For \(\lambda\) near \(\log_2 3\), this reaches the **critical** scale \(q\asymp k^{\log3/G(\lambda)}\), with only a \(\log k\) loss in the product penalty rather than losing a fixed power.

## Proof
Let \(m_u\) count vertices in the residue class \(u\bmod q\). The residue after \(r\) accelerated steps depends only on the preceding \(r\) valuations, since the starting coordinate is multiplied by \(3^r\). A uniform marked place of the cycle is stationary under rotation. Its residue entropy is at most \(rG(\lambda)\), by subadditivity and the maximum entropy of a positive integer variable of mean \(\lambda\) (compare to the geometric law by nonnegativity of relative entropy). Consequently
\[
\sum_u m_u\log m_u\ge k\Delta.
\]
If \(S=|\{u:m_u>0\}|\), then \(\sum_u m_u\log m_u\le(k-S)\,k\log k/(k-1)\), by convexity of \(x\log x\) and its chord on \([1,k]\). Let \(m\) be the number with \(a<B+2q\); their residues are all different because the values are odd. To maximize \(\sum m_u\log m_u\) for these \(m\) required nonempty residues, put all other mass in one of them. Thus \(\sum m_u\log m_u\le(k-m+1)\log(k-m+1)\). This forces \(k-m\ge k\Delta/\log k-1\).

The chord inequality gives \(k-S\ge(k-1)\Delta/\log k\) directly. Every residue class contributes at most one vertex below \(B+2q\), so all of those repeat sites pay the displayed penalty. The identity \(\log(2^n/3^k)=\sum f(a)\) then gives the necessary cycle inequality.

An equivalent exact finite refinement uses the least integer \(d\ge0\) with \((d+1)\log(d+1)\ge k\Delta\) as the number of forced tail sites. For bounded positive \(\Delta\) this is \((\Delta+o(1)) k/\log k\). If \(q/k\to\infty\), the entropy-only condition cannot force more tail sites: put \(k-d\) distinct eligible odd values in the first \(O(k)\) sites, and put the other \(d\) on one of those mod-\(q\) rails by repeatedly adding \(2q\). The single loaded lane pays all the entropy deficit. This is a counterexample only to improving the tail count using the one residue entropy inequality. It is not a stationary residue flow or an actual Collatz cycle.
