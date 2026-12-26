# Exact dyadic selector from a disjoint-triangle seed

The [six-site inventory twins](https://app.slack.com/archives/C0CR5PHT4LR/p1798249294075229) extend to an isometry, not just an isolated bit. For \(m\ge1\), choose \(n=2^j+3\ge6m\), \(j\ge3\). Let \(T_r\), \(0\le r\le m\), be the ordinal sum of \(m-r\) copies of mask 57 and \(r\) copies of mask 81, then append singleton sinks to reach \(n\). The mask convention is lexicographic upper triangle, least significant bit first, 1 means forward. These boards have identical counts of individual directed cycles of every odd length. For \(r\ne s\),
\[
 v_2(D_n(T_r)-D_n(T_s))=n-j+2+v_2(r-s)
\]
for the signed-path register of the [tanh packing formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798249267659829). Thus when \(m\ge 2^e-1\), the normalized register \(2^{-(n-j)}D_n\), divided by four **after subtracting the common value at \(r=0\)**, visits all residues modulo \(2^e\) despite a fixed individual odd-cycle inventory. This is a signed-register modular result, not integer Hamilton-count coverage.

**Literal local replay.** Lists below use a least-vertex-first directed word to identify a cycle uniquely.
- Mask 57 triangles: 012, 042, 043, 052, 053; pentagons: 04312, 05312, 05412, 05432. No two triangles are disjoint.
- Mask 81 triangles: 013, 052, 053, 054, 132; pentagons: 05132, 05213, 05413, 05432. Exactly one disjoint pair, 054 with 132.

No cycle crosses an ordinal-sum block boundary. With \(x\) marking the number of cycles and \(y\) their total support, the two pack polynomials are \(P=1+5xy^3+4xy^5\) and \(P+Z\) with \(Z=x^2y^6\). Packing polynomials multiply across the blocks. For \(r>s\), their difference is
\[
 P^{m-r}(P+Z)^s
 \sum_{i=1}^{r-s}\binom{r-s}{i}P^{r-s-i}Z^i .
\]
For \(i=1\) only the \(Z\) term with no additional cycles can reach the claimed valuation. Its coefficient is \(r-s\); its signed weight is \(2^6 U_{n-4}\), where \(U_a=a![z^a]\tanh z\). The tangent coefficient has exact valuation \(v_2(U_a)=a-v_2(a+1)\) for positive odd \(a\) (the Bernoulli tangent-number formula). Since \(n-3=2^j\), the leading weight has valuation \(n-j+2\).

For any packed term of count \(q\) and support \(\ell\), the tangent transformation \(x^qy^\ell\mapsto 2^\ell U_{n-\ell+q}\) has valuation \(n+q-v_2(n-\ell+q+1)\ge n-j+q\). Extra cycles on the \(i=1\) term raise the valuation by at least one. For \(i\ge2\), \(q\ge2i\) and \(\binom{r-s}{i}=(r-s)\binom{r-s-1}{i-1}/i\) has valuation at least \(v_2(r-s)-v_2(i)\). Hence all such terms have valuation at least \(n-j+v_2(r-s)+2i-v_2(i)\ge n-j+v_2(r-s)+3\). They cannot cancel the first term. The residue-surjectivity assertion follows because distinct \(r\) modulo \(2^e\) give distinct adjusted output residues modulo \(2^e\).

The distinction from a score or strongly connected construction is essential: the boards are ordinal sums, and only their individual odd-cycle counts are held fixed.
