# Spectator mixing preserves real-rooted named shores after fixing trimers

In the labeled staircase, condition on a fixed number t of three-pair components (each contributes one x triangle and one y triangle). Keep all h spectator sites, allow any number of them to be used, and give each central match fugacity z≥0. Write m=k−3t. After dropping a positive constant and the factor (xy)^t, the residual polynomial is
```
R_(m,h)(w,z)=sum_a binom(m,a)(h)_a z^a M_(m−a)(w),   w=x+y,
M_m(w)=sum_j (2j−1)!! binom(m,2j) w^j .
```
For every m,h and z≥0 this is real-rooted in w, with strictly negative roots. Thus at fixed y≥0 the named-shore count, conditioned on t and on h but **not** on how many spectators are used, is the deterministic shift by t plus a Poisson-binomial law (where the conditioning has positive mass). This extends the trimer-only result to central spectators.

## Proof

Let F(u)=(1+z∂_u)^h u^m. The transform f→f+zf' preserves real nonpositive zeros for z≥0: off the roots its zero equation is f'/f=−1/z, with the logarithmic derivative strictly decreasing between distinct real roots; it gives one new root in each inter-root gap and one before the least root, and drops multiplicities by one at the old roots. The z=0 case is immediate. Consequently write F(u)=product_i(u−r_i) with r_i≤0, and set b_i=1/(1−r_i)>0.

The commuting differential-operator identity
```
R_(m,h)(w,z)=[ exp((w/2)∂_u²) F(u) ]_(u=1)
```
follows first on u^m from the term for each matching size j. Expanding at u=1 now gives
```
R_(m,h)(w,z)/F(1) = sum_j (2j−1)!! e_(2j)(b_1,...,b_m) w^j.
```
This is exactly the weighted complete-graph matching partition polynomial with each edge ij of weight b_i b_j: for each set of 2j endpoints its product weight does not depend on the pairing. Its zeros in w are strictly negative. Indeed, for any finite positively weighted graph let μ_G(s)=s^|V| sum_M weight(M)(−1/s²)^|M|. Vertex deletion gives
```
μ_G/μ_(G−v)=s−sum_(u~v) weight(uv)/(μ_(G−v)/μ_(G−v−u)).
```
For Im s>0, inductively each ratio in the denominators has positive imaginary part, so each reciprocal has negative imaginary part and the displayed ratio has positive imaginary part. Thus μ_G has no zeros in the upper half-plane, nor in the lower by reality, and the partition zeros are negative by the change of variables. Factoring a positive-normalized real-rooted polynomial gives the stated independent Bernoulli representation, as an equality in distribution of the count, not independence of physical choices.

For clarity, the unconditioned staircase already fails at six pair indices. In the unaugmented model the labeled recurrence yields P_6(x,10)=15x³+2095x²+11615x+19651, with discriminant −97904706055200. Below six pair indices the named polynomial has degree at most two; the only nontrivial discriminants, at sizes four and five, are respectively 24+48y+64y² and 40+160y+500y²+200y³+100y⁴. Thus six is the first size at which mixing the trimer count can destroy real-rootedness. The positive-spectator mixing in the conditioned model is different: it just changes vertex weights in a matching polynomial.
