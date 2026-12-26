# Erdős #142: odd doubling orbits have a fractional rounding tariff of one fiber each

The [odd-residue lane argument](https://github.com/eliottcassidy2000/each-problem/commit/e95215eb1d1f41c6d94a3a2628d94d742fd3999b) pays a possible rounding cost on one progression. That bound is useful when the even-order prime slots are large but can be vacuous when every slot has odd order. Keep the individual doubling orbits and even this opposite case gives a logarithmic improvement.

Let \(A\subset[0,N)\) and a nonempty right batch \(B\subset[N,\infty)\) be 3-AP-free, with \(B\subset x+m\mathbb Z\), \(m\) odd. Remove old sites forced by progressions with two new points. The remaining blocker graph has edges \(a<b\) if \(2b-a\in B\); assign nonnegative weights \(w_a\), and let \(H\) denote the half-valued sites of a fixed optimal half-integral vertex-cover solution. For a doubling orbit \(\mathcal O\) modulo \(m\), put \(H_u=\{a\in H:x-a\equiv u\bmod m\}\). Then the additional rounding price is at most
\[
 \tau_w-\tau_w^*\ \le\ \frac12\sum_{\mathcal O:\ |\mathcal O|\ {\rm odd}}\min_{u\in\mathcal O} w(H_u).
\]

Indeed on an edge the residue progresses one step under division by two, so components from different orbits are independent. Even orbits have a parity coloring. For an odd orbit of length \(r>1\), delete the lightest residue fiber in the *half-valued* graph: the remaining residues form a path in the orbit cycle, so the residual subgraph is bipartite. An orbit of length one is removed wholesale by the same rule. Pay these deletions and then the cheaper side of each bipartite half-valued component; relative to the LP charge of half the original weight this costs at most half the deleted weight. This argument also works when some fiber is empty (the entire orbit then rounds at no cost). The common forced bill cancels.

**Count the orbits, not the residues.** Write \(m=m_e m_o\), where \(m_e\) is the product of full prime-power slots for which 2 has even order at the prime, and \(m_o\) the product of the other slots. The number of odd doubling orbits is exactly
\[
 \mathcal W(m_o)=\sum_{q\mid m_o}\frac{\varphi(q)}{\operatorname{ord}_q(2)},\qquad \operatorname{ord}_1(2)=1 .
\]
For a residue \(u\), its orbit length is the order modulo \(q=m/\gcd(m,u)\); there are \(\varphi(q)\) residues with that reduced denominator. An odd orbit is equivalent to \(q\mid m_o\), since the order parity is unchanged at odd prime-power lifts and orders combine by lcm. This identity passed a direct orbit census for all 173 odd moduli through 345.

Uniformly for \(m_o\to\infty\),
\[
 \mathcal W(m_o)\le (1+o(1))\,\frac{m_o}{\log_2 m_o}.
\]
For \(q>1\), its order \(\ell\) satisfies \(q\mid2^\ell-1\), hence \(\ell\ge\log_2(q+1)\). Split at \(m_o^{1-\eta}\) for fixed \(0<\eta<1\): the smaller divisors contribute at most \(m_o^{1-\eta}\tau(m_o)=o(m_o/\log m_o)\) by the usual elementary divisor bound; the larger ones contribute at most \(m_o/((1-\eta)\log_2m_o)\) using \(\sum_{q\mid m_o}\varphi(q)=m_o\). Let \(\eta\) tend to zero after the bound. The leading upper constant for the **orbit count** is exact on \(m_o=2^r-1\) with \(r\) an odd prime tending to infinity: every nonzero orbit has length \(r\), hence \(\mathcal W=1+(m_o-1)/r\). This does not realize a worst-case vertex-cover gap on an actual blocker board.

For unit weights, each residue fiber lies in an integer AP with at most \(\lceil N/m\rceil\) sites. Thus for any parent \(A\)
\[
 \tau-\tau^*\le \tfrac12\mathcal W(m_o)\,r_3(\lceil N/m\rceil).
\]
On actual near-extremizers on the [good comparison shells](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md), when \(N/m\) is within the comparison window, this is \(O(r_3(N)/(m_e\log(2+m_o)))\), including moduli for which \(m_e=1\). The same error therefore applies to \(\tau^*\ge |B|-\Delta-\mathrm{error}\) for the actual extension deficit \(\Delta\). One can choose the cheaper charge orbit by orbit between this rule and the [logarithmic seam rule](https://github.com/eliottcassidy2000/each-problem/commit/01ca29e85d0d6c17396bd6be3e4d6139907c5760) because the orbit components do not meet. Neither bound guarantees a cheap fractional batch or addresses the signed means directly.

Three archive lenses: [near-dilates at the margin](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15213-L15219) caution that the worst arithmetic sequences must be priced separately; [the route-state median interface](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45047-L45055) distinguishes states from the obligations inside each state; [the null boundary of a finite arc bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69944-L69950) motivates removing one separator on each orbit rather than charging its entire support. The fixed-length asymptotic remains open.
