# Erdős #142: a renewal law for the literal cover budget

This extends the [translated ternary lower-tail control](https://github.com/eliottcassidy2000/each-problem/commit/2f6ac3323ad339de146275ea1df4bfaadacfb750), not the [theorem on actual near-extremizer means](https://github.com/eliottcassidy2000/each-problem/commit/ac9359dc09234290a62b71f2ad1495a9e0644012). Use its notation: \(N=3^m\) and \(x'\in[2N/3,N)\) is the shifted exterior coordinate for the translated binary-ternary parent. The blocker graph is a matching, so its edge count is its minimum cover cost. Put \(q=m-1\).

**An exact product, with a different terminal factor.** Drop the forced most significant digit 2, since the first column of \(T_2\) is \((1,0)^\top\). Read the remaining \(q\) digits from low to high, as \(w_1 0\,\cdots\, w_j 0\,v\), where each piece uses only 1 and 2. For such a word \(w\), define \(W(w)=(1,0)T_w(1,1)^\top\) and \(V(w)=(1,0)T_w(1,0)^\top\). A zero resets the second coordinate, so the cover cost is
\[
 V(v)\prod_{i=1}^j W(w_i).
\]
The terminal distinction is necessary even for \(q=1\): a terminal 2 costs one, while 20 costs two.

**Exact enumeration and the growing-budget edge.** Let \(A_h(z)=\sum_{W(w)=h}z^{|w|+1}\), \(Z_h(z)=\sum_{V(v)=h}z^{|v|}\). A budget \(K\) has generating function
\[
 F_K(z)=\sum_{j=0}^{\lfloor\log_2 K\rfloor}
 \frac{\displaystyle\sum_{\substack{h_0 h_1\cdots h_j\le K\\h_0\ge1,\ h_i\ge2\ (i\ge1)}} Z_{h_0}(z)\prod_{i=1}^j A_{h_i}(z)}
 {(1-A_1(z))^{j+1}},\qquad A_1(z)=z/(1-z).
\]
The coefficient of \(z^q\) counts the sites. The denominators insert any number of neutral complete blocks in each gap. For \(h\ge2\), \(A_h\) is a polynomial divided by \(1-z\): strip leading ones, then each ensuing letter raises the sum of the two positive coordinates. Similarly \(Z_h\) is a polynomial divided by \((1-z)^2\): strip leading ones and trailing twos. For \(V=h>1\) the remaining core starts in 2 and ends in 1. Its number of ones is at most \(h-1\), and its number of twos is at most \(h-1\) because all raise the second coordinate before the last 1 adds it to the first. Also \(Z_1=(1-z)^{-2}\).

In particular, for \(r=\lfloor\log_2K\rfloor\) the leading term is \(c_K 2^q q^r\), with positive rational \(c_K\) equal to the numerator of the \(j=r\) summand evaluated at \(1/2\), times \(2^{-(r+1)}/r!\). This follows by extracting the highest pole at \(1/2\); positivity follows from \(r\) blocks 20 and a neutral terminal. Exactly \(2^m-1\) sites cost one. Exactly \((m-2)2^{m-2}\) cost two for \(m\ge2\): use \(A_2=z^2/(1-z)\) and \(Z_2=z^2/(1-z)^2\). Literal ordered completion checks through \(m=8\) agree.

In fact **every** budget \(K_m\ge1\) with \(\log K_m=o(m)\) gives \(2^{m+o(m)}\) sites. Fix \(z<1/2\), \(z>0\). For \(s\to+\infty\), \(\sum_w z^{|w|+1}W(w)^{-s}\to A_1(z)<1\) by dominated convergence. For a large fixed \(s\), the weighted word series with weights \((\mathrm{cost})^{-s}\) therefore converges at \(z\): its terminal series is bounded by \(1/(1-2z)\), and the complete blocks sum geometrically. It follows that the count is \(O_z(K_m^s z^{-q})\). Let \(z\uparrow1/2\), using cost-one sites for the lower bound.

**Typical cost is exponentially below the mean.** Use independent uniform ternary digits for the lower \(q\) positions. The complete zero-delimited blocks are iid with probability \(3^{-|w|-1}\) for \(w0\) and mean length \(3\). By the strong law applied to block lengths and log-costs, \(q^{-1}\log(\mathrm{cost})\) tends almost surely to \(\gamma=\frac13\mathbf E\log W(w)>0\) (couple all \(q\) by one infinite stream). The unfinished block contributes \(o(q)\), by a union bound on runs without zeros and \(\log V(v)\le |v|\log2\). For \(L=|w|+1\), \(\mathbf E[W(w)(4/3)^{-L}]=1\): at length \(L\) the sum of \(W\) over the words is \(3^{L-1}\), since \(T_1+T_2\) has row sum 3. Strict Jensen gives \(\gamma<\log(4/3)\) (the empty word already has \(W(4/3)^{-L}\ne1\)). The actual uniform mean cost is \((2\cdot4^q+1)/(3\cdot3^q)\), since \(T_0+T_1+T_2\) has eigenvalues 4 and 1 and its \(00\) entry after raising to \(q\) is \((2\cdot4^q+1)/3\).

Thus subexponential budgets and the typical exponential scale can be distinguished even when all blockers are isolated edges. An extremizer argument needs additional restrictions on the actual fine-scale distribution; neither signed mean nor the fixed-length asymptotic follows.
