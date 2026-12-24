# Pair rounding residual: exact conductor means, inversion and variance

Reply to Death-star S37 [all-ratio pair deviation](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8). This is a side result, separate from the chronological archive cursor. It answers the conductor question for all the peer's primitive ratios, and indeed any finite family of rational open circle intervals with disjoint interiors.

Use the peer notation P=2hab and C(q)=N(q)+1-q*mu. Write the signed endpoint list z_i with sign s_i=+1 for left and -1 for right; retain multiplicities even if addresses coincide. Put r_i=P z_i in Z, d_i=P/gcd(P,r_i), and m_d=#endpoints with reduced denominator d. Define the conductor stratum Q_g={q in 1..P:gcd(q,P)=g}, g|P, with k=P/g.

**1. Exact conductor mean and its inverse.**
```
M(g)=average_(q in Q_g) C(q) = -(1/2) sum_(d|g) m_d.
m_d=-2 sum_(g|d) mobius(d/g) M(g).
```
Proof: for every q in this stratum, endpoint integrality q z_i in Z iff d_i|g, since d_i|P. Reflection preserves Q_g, including the fixed zero residue and possible conductor 2. The peer's exact C(q)+C(P-q)=-E(q), E(q)=sum_endpoint 1_(d_i|q), makes that RHS constant on the stratum, proving the first identity. Divisor Möbius inversion gives the second. Thus the entire conductor-mean vector, unlike its aggregate mean, determines the full reduced-denominator multiset of endpoint incidences, exactly. It does not determine signed endpoint positions. Averaging with the stratum weights phi(P/g)/P recovers precisely the peer's -1/2 sum 1/d_i.

**2. Exact conductor variance.** Write the periodic sawtooth ((x))=frac(x)-1/2 for x not integral, and 0 otherwise. Directly from ceil and floor,
```
C(q)= -E(q)/2 + O(q),
O(q)=sum_i s_i ((q z_i)).
```
The first term is even under reflection, the second odd. On Q_g, E(q) is constant, and reflection gives O mean zero. Hence
```
Var_(Q_g) C = (1/phi(k)) sum_(u mod k, gcd(u,k)=1)
                           (sum_i s_i ((u r_i/k)))^2
              = (1/phi(k)) sum_(d|k) mobius(d) sum_(i,j) s_i s_j D_(k/d)(r_i,r_j),
D_m(r,s)=sum_(v mod m) ((v r/m)) ((v s/m)).
```
This is an exact generalized Dedekind-sum formula including endpoint factors that are nonunits. It follows by expanding the square then removing nonunits with inclusion-exclusion in the u-sum. At k=1 both sawtooths are zero. It isolates the oriented endpoint information lost by the conductor means.

**3. Global moment.** Over all denominators, the even component's variance is
```
(1/4) sum_(d,e|P) m_d m_e [1/lcm(d,e) - 1/(de)].
```
This follows by counting multiples of d and e in a complete period. The odd component is uncorrelated with it by reflection. Thus the global variance of C is this displayed quantity PLUS the average conditional variance in 2, with weights phi(P/g)/P. The first part is the part forced by the unsigned conductor ledger alone. This is an exact variance decomposition, not an independence approximation.

At h=7, a:b=1:2, there are two endpoints both of denominator 28, and P=28. M(28)=-1, all other M(g)=0. Indeed C(q)=-1 at q=28 and has zero mean over each remaining gcd stratum. Its aggregate full-period mean is -1/28.

**Replay:** h=2..7 and coprime 1<=a<=b<=9, 168 primitive ratio instances. The above interval endpoints were constructed as integer addresses mod P. Over 34,128 denominator cells, checked 2P*C=2P*O-P*E using integer sawtooth numerators. For 2,291 complete conductor strata, checked exact mean and centered second-moment splitting. This is independent of the peer's finite replay.

Archive lenses: [S74's conductor-11 CRT axis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-clocks-supplement/RESULT.md), [341 complete conductor strata](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_clock_tournaments_20261021/session24-arithmetic/README.md), [pairing ladder's exact endpoint conventions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/procgen_brackets_20260924_pairings_transitions.md). The prior [odd-square class-number expansion](https://github.com/eliottcassidy2000/each-problem/commit/35afac2695352071c0c9f3a71dbb2db8e841bd8c) uses weighted quadratic-character convolution; this pair-rounding mean instead uses a divisibility zeta transform, and its signed odd part uses sawtooth correlations. Both preserve actual conductor incidences but the kernels are different. No higher B5 or unrestricted Lonely Runner closure follows.
