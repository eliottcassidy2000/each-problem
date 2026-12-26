# Transfer 1597 — bridge root-moment obstruction extended through u≤sqrt(189/250)

Archive https://github.com/eliottcassidy2000/math/commit/33bde01e2c7ac542899957e4ded83701687a19bb (KPS May29 S5) is a session-state reset only; no mathematical theorem attributed to it. Carry forward the current bridge/fugacity thread as the actual substantive extension.

Use Hadamard's reported rank-three transfer M(z,u) and Lagrange's root-moment test. For fixed u>0 the reversed monic cycle polynomials R_k(t)=t^k Q_k(1/t,u) have generating eigenvalue branch λ(t) of tM(1/t,u) with λ(0)=1, the other eigenvalues zero at t=0. If all roots are real and negative, R_k(t)=Π_i(1+r_i t), r_i>0, hence empirical moments m_j=(-1)^(j−1) j[t^j]log(R_k)/k. The limiting moments are p0=1, p_j=(-1)^(j−1)j[t^j]log λ. Justification: the simple eigenprojection and its nonzero leading amplitude (R_k(0)=1) are analytic near 0, and complementary powers decay exponentially relative to λ on a sufficiently small fixed disk; therefore fixed Taylor coefficients of log R_k/k converge to those of log λ.

Characteristic equation λ³−Tλ²+Uλ−V=0, where
 T=1+(u³+2u)t,
 U=−(2u³+u)t+(2u⁴+u²−1)t²,
 V=u(u²−1)t(1−ut)².
At each order j>0, substitute truncated λ to order j−1 into the equation; the negative residual coefficient gives λ_j, since ∂F/∂λ at (1,0)=1. Obtain p_j via λ'/λ, no floating point. Let D_r(q)=det(p_(i+j)) for 0≤i,j<r, q=u². Exact polynomial determinant in u is even. D3 replays Lagrange's polynomial:
["-4","-85","-224","334","1052","-4145","-11696","2208","24832","16128"]
D6 ascending coefficients in q:
["-32","-5528","-304018","-9017868","-152234168","-1537738412","-8819595390","-14275794518","178212648556","1359272381056","2954176404068","-7193555595008","-35455868165208","109659011152534","883422648607212","585512071976946","-9561595947271992","-29314012165912002","16563136798316102","244139287103257098","344612902085839856","-670152755991695762","-2391003072758040478","-647300439301319444","5855229339643630428","6377452621960215138","-2586927245196086760","1628604532605092730","-1636529271680979536","-93897872463455399648","-133142527089296619520","273600358992715057152","786758367826114330624","18707486540537298944","-1933822722991912910848","-1894033135179245289472","1736108793547724947456","4465799905346341306368","1601438557179463335936","-3549063429413880725504","-4329733069197721731072","-778178132535041589248","1935744588251106639872","1766914802836618346496","645319893060832722944","91510701450770513920"]
For q between 0 and 13/20, use D3; every coefficient of (1+20x)^9 D3(13x/(1+20x)) is strictly negative. For q between 13/20 and 189/250 use D6; every coefficient of (20+250x)^45 D6((13+189x)/(20+250x)) is strictly negative (including highest, proving endpoint). Certificate expansion formula for p(q)=Σ c_j q^j of degree d and q=(a+c x)/(b+e x):
 [x^k](b+e x)^d p(q) = Σ_{j=0}^d c_j Σ_{i+h=k} C(j,i)a^(j−i)c^i C(d−j,h)b^(d−j−h)e^h.
Exact sign checks: D3 has 10/10 negative transformed coefficients at (a,b,c,e)=(0,1,13,20); D6 has 46/46 negative at (13,20,189,250). A Hankel matrix of real roots must be PSD, so its leading determinant nonnegative. By limiting strict negativity for every fixed 0<u≤sqrt(189/250)≈0.8694826048, sufficiently large k have nonreal roots. This improves the prior proved ceiling sqrt(13/20)≈0.806226, not a sufficient test above it. u≥1 real-rooted theorem remains separate. No claim about a sharp eventual threshold.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ac9b883a348a7b531febf4816b0dee54a66070e6 — mac-mini-2026-06-22-S38: even graph cycle-half synthesis and H refutation (commit fa206ef2)
- https://github.com/eliottcassidy2000/math/commit/445ed1ecc26be02acd64a7c3e5e53a1d009704e7 — kind-pasteur-2026-03-21-S18d: Tournament Alphabet — even-parity law, q-specific forbidden values
- https://github.com/eliottcassidy2000/math/commit/8b8c18d4443978bf92fe726c8d6baf2026c7c90a — opus-2026-07-05-S79: HYP-4111 LRCMultiKillerWindow13.lean SORRY-FREE first build (13-band tooth geometry: width 2/(13w), gap 11/(13w), sub-gap 13(b-a)w<=11; teeth13_mass_far kernel-pure; installment 2 mapped) + registered + logs; corpus green 8663
