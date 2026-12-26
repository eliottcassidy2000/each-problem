# Erdős #142: exact cheap-cover exponent for a translated ternary parent

The [extremizer-scale mean blocker law](https://github.com/eliottcassidy2000/each-problem/commit/ac9359dc09234290a62b71f2ad1495a9e0644012) leaves the lower tail open. This is a sharp literal control family for the same observable, not an example at extremal density.

Let \(N=3^m\), \(T_m=\{\sum_{j<m}a_j3^j:a_j\in\{0,1\}\}\) and \(A_m=(N-1)/2+T_m\subset[0,N)\). The set is 3-AP-free: coordinatewise both sides of \(a+c=2b\) have no carry and force equality. An exterior candidate with shifted coordinate \(x'=x-(N-1)/2\) in \([(N+1)/2,N-1]\) has a blocker for every representation \(x'=2b-a\) with \(a,b\in T_m\). In this interval every candidate has at least one blocker, and exactly \(2^m-1\) have **one blocker edge**. On the high subband \(2N/3\le x'\le N-1\), the blocker edges form a matching, and for any fixed integer \(K\ge1\) the exact order of the population with cover cost at most \(K\) is
\[
 \Theta_K\left(2^m\,m^{\lfloor\log_2 K\rfloor}\right).
\]
In particular the fraction with any fixed cheap-cover budget tends to zero exponentially in the digit depth. The result is about fixed-cost single-candidate repair, not location of a cheap batch in a near-extremizer.

**Two-state literal carry.** The digit \(2b_j-a_j\) ranges over \(-1,0,1,2\), exactly once each. Read the digits of \(x'\) from least to most significant; the incoming and outgoing carries lie in \(\{0,-1\}\) and satisfy \(2b_j-a_j+c_j=x'_j+3c_{j+1}\). In order \(0,-1\), the transitions by digit are
\[
 T_0=\begin{pmatrix}1&0\\1&0\end{pmatrix},\quad
 T_1=\begin{pmatrix}1&0\\1&1\end{pmatrix},\quad
 T_2=\begin{pmatrix}1&1\\0&1\end{pmatrix}.
\]
Both initial and terminal carry must be zero. The all-zero carry path always exists. Any nonterminal run of \(\ell\) consecutive twos gives \(\ell+1\) options: stay at zero, or launch the negative carry at any of the \(\ell\) positions and reset at the next non-two. These choices across runs are independent as a lower bound. A negative carry launched in the final run cannot reset. Consequently there is a unique blocker edge iff the word is a binary-digit prefix (0/1) followed by a single terminal run of twos, possibly empty. In the exterior interval above, the run is nonempty, and summing \(2^{m-s}\) over lengths \(s=1,\ldots,m\) gives the exact count.

**Sharp fixed-cost tail in the high band.** Each vertex has at most one forward edge and at most one backward edge, so a shared vertex would produce a chain \(a\to b\to c\). That has \(c=(a+3x')/4\ge N/2\), impossible as \(c\le(N-1)/2\). Thus the cover cost equals the number of represented pairs. If this is at most \(K\), the number of nonterminal runs of twos is at most \(r=\lfloor\log_2K\rfloor\), each of length at most \(K-1\). Given the terminal run length, the other run locations cost \(O_K(m^r)\); the remaining binary choices cost at most \(2^{m-s}\) for terminal length \(s\). Summing over \(s\ge1\) proves the upper bound. For the lower bound fix the top digit to two, partition lower positions into disjoint adjacent two-digit slots, choose exactly \(r\) slots to be \(20\) in reading order, and fill every remaining slot with arbitrary binary digits. These nonterminal twos must reset on the immediately following zero. The final two must stay on zero, giving exactly \(2^r\) literal representations. The number of words in this construction is \(\Omega_K(m^r2^m)\). All named edges and matches are actual integer completions, not modular surrogates.

This extends the [binary-digit near-AP obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b52538c88b23ae478986fabdab6c23d3ba230bd4) in a different direction: literal launch and reset states price a lower tail rather than matching coarse occupancies. It provides no estimate for the tails of actual maximizers and neither signed mean follows.
