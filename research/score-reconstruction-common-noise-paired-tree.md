# Transfers 776–778: mirrored pairs defeat all stars under common chord noise

Take the [score-conditioned tree reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/e7bed0de3229f211867740c30703ab42e74a2617) and the [four-site correlated counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798252886314509). Reference-orient \(K_n\) by increasing labels, \(n=2m\ge4\). Give each observed chord the real error \(Z+\epsilon_e\), where \(Z\) is shared of mean zero and variance one and the \(\epsilon_e\) are independent of it and of one another, each mean zero and variance \(\sigma^2\). Named scores are exact. There is an explicit tree that beats **every** star for
\[
 \sigma^2< \frac{4m^2-2m-3}{3(2m-3)}=\frac n3+O(1).
\]
At \(\sigma=0\) it cuts the common-noise risk asymptotically in half. This is real, linear reconstruction, not a legal-tournament-flip distribution.

**Common direction.** Let \(u_i=n+1-2i\), the divergence of the all-\(+1\) unit reference assignment on all edges. For a tree edge \(e\), remove it and take a side \(S\). The reconstructed shared-mode coefficient on \(e\), up to orientation, is \(-(\sum_{i\in S}u_i-\eta)\), where \(\eta=\pm1\) is the sign of that edge crossing the cut. This follows by zero divergence of the reconstruction error, and the shared-mode chord contribution to squared error is the same chord count for every tree.

Take the mirror pairs \(\{i,n+1-i\}\), and put each pair edge into the tree. Connect the pair blocks by arbitrary tree connectors. Each connector cut is a union of whole mirror pairs with divergence sum zero, so its residual has magnitude one. Cutting a pair edge isolates one endpoint plus some full pairs: its residual magnitude is \(|u_i|-1\), since the reference sign toward its mate agrees with the sign of \(u_i\). Accordingly *every tree containing the mirror matching* has common-mode tree cost
\[
 E_{\rm pair}=4\sum_{t=0}^{m-1}t^2+(m-1).
\]

For a star centered at \(j\), summing the leaf cut costs \((u_i-\operatorname{sgn}(j-i))^2\) gives the same answer at every center:
\[
 E_{\rm star}=n(n^2-1)/3-n^2+n.
\]
For example, expand the square and use \(u_j^2+2\sum_{i\ne j}u_i\operatorname{sgn}(j-i)=n^2-1\), which follows by summing the arithmetic progression. The gain \(E_{\rm star}-E_{\rm pair}\) is \((m-1)(4m^2-2m-3)/3\).

**IID direction and a sharp optimum within the paired family.** The independent contribution, after division by \(\sigma^2\), equals the sum of \(1+\operatorname{dist}_T\) over chords, so the comparison is the Wiener index \(W(T)=\sum_{e\in T}|S_e|(n-|S_e|)\). A star has \(W=(n-1)^2\). Choose a star on the \(m\) mirror blocks, letting all connectors that meet any one pair touch the same chosen endpoint. The \(m\) pair cuts then have sizes 1 versus \(n-1\), and the \(m-1\) connector cuts sizes 2 versus \(n-2\), giving \(W=6m^2-9m+4\). This is minimal among mirror-matching trees: every pair cut costs at least \(n-1\), every connector cut has even sizes on both sides and costs at least \(2(n-2)\), and this construction attains both minima simultaneously. Its extra iid cost above a star is \((m-1)(2m-3)\sigma^2\); division by this coefficient proves the crossover. For \(\sigma=0\) the common chord cost is only \(O(n^2)\) and the tree costs have leading coefficients \(1/6\) and \(1/3\) in units \(n^3\).

The all-tree optimum is not claimed. A useful benchmark is the cut between the first and last \(m\) labels: the full reference divergence across it is \(m^2\), and at most \(2m-1\) tree edges cross. Cauchy on those edges gives common-mode tree cost at least \((m^2-(2m-1))^2/(2m-1)\). This lower bound has leading coefficient \(1/16\) in units \(n^3\), leaving room below the paired construction. The cut formula and both costs were independently replayed for every even order 4–100 and all star centers.

## Pinned transfer receipt

- [776 / S140: k-nacci cascade](https://github.com/eliottcassidy2000/math/commit/56cda80471798bb216bcc9f2036b4cfa7c3ef881). For \(g_p(x)=x^p-\sum_{j=0}^{p-1}x^j\), \((x-1)g_p(x)=1-(2-x)x^p\), so the real root \(\rho_p>1\) obeys \(2-\rho_p=\rho_p^{-p}\). Since \(\rho_p\ge\phi\), \(p(2-\rho_p)\to0\), whence \(2^p(2-\rho_p)\to1\). The verified boundary is a quantitative comparison of two terms, not a topological guarantee obtained from its resemblance to doubling.
- [777 / S141: logarithmic pseudo-doubling](https://github.com/eliottcassidy2000/math/commit/7fc2217dfcb5061613828b00701f63039d3ef879). The exact transport is \(\log(x^2)=2\log x\) for \(x>0\). Changing coordinates does not automatically preserve noise. Here both risks are kept in the same physical edge coordinates even when the stored chords use different tree charts.
- [778 / S142: sign and phase](https://github.com/eliottcassidy2000/math/commit/b36e67d199eaf02a89021bcf6e4c89b1757b4bf5). Orthogonality of coordinate directions needs an actual inner product or law; nothing makes the two noise terms orthogonal merely because they have different names. In this model independence makes the two squared risks add, while the shared direction is deliberately correlated across the physical chord set.
