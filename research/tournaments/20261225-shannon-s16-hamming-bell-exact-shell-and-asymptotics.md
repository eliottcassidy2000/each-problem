# S16 perpendicular bell law: every order, exact conditioned mean and Gaussian scale

Source [kind-pasteur S16](https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361), which observed the symmetric bell curve of mean Hamilton count versus Hamming distance from the transitive board at n=5. This is a literal labeled shell statement, not an isomorphism-weighted mean or claim about every member of the shell. Compare [Eulerian root-of-unity L-values](https://github.com/eliottcassidy2000/each-problem/commit/c7e8eccefa92e7188485b5553e6b86a9f16a6ae0), which evaluate the Eulerian factor at complex phases rather than conditioning on physical arc stock.

Let M=n(n−1)/2, N=n−1, and let h_n(k) be E[H(T)] under a uniformly selected k-set of backwards arcs relative to the transitive labels. A permutation with d descents requires exactly d backwards arcs and N−d forward arcs. Its other M−N arcs are unconstrained. Consequently, with the Eulerian polynomial A_n(y)=Σ_perm y^des(perm),

 Σ_k binom(M,k)h_n(k)y^k=(1+y)^(M−N)A_n(y).

Eulerian polynomials have simple negative roots by the recurrence A_(n+1)=(1+ny)A_n+y(1−y)A'_n and sign interlacing at the negative roots, starting from A_2=1+y. Multiplying by (1+y)^(M−N) preserves real-rootedness. Newton's inequalities applied to this polynomial of degree M prove **h_n(k) strictly log-concave for n≥3** (equality would require all roots equal, impossible already for A_3 and by interlacing thereafter). Reversal of all arcs sends k to M−k and preserves H, hence the profile strictly increases up to the central one/two maxima and strictly decreases afterwards. The old n=5 check now holds at every order.

## Fixed-fraction rail, with exact finite-population correction

Set p=k/M, q=p/(1−p), a=−log q, λ=(1−q)/a, μ=1/a−q/(1−q), with continuous values λ=1, μ=1/2 at p=1/2. Let L=2(1−p)λ = (1−2p)/atanh(1−2p). Then uniformly for p in a closed subinterval of (0,1),

 **h_n(k)/(n!·2^(−N)) = L^n · λ/(2p) · exp[−(μ−p)^2/(p(1−p))] · (1+o(1)).**

Proof: introduce the Eulerian tilted distribution Pr_q(D=d)=A(n,d)q^d/A_n(q). Each fixed path contributes hypergeometric probability (k)_d(M−k)_(N−d)/(M)_N. Relative to the independent-arc probability p^d(1−p)^(N−d), its log is, by the falling-factor expansion,

 −d(d−1)/(2k)−(N−d)(N−d−1)/(2(M−k))+N(N−1)/(2M)+O(n^(−1)),

uniform in 0≤d≤N and p bounded away from 0,1. This tends to −(D/n−p)^2/(p(1−p)). The Eulerian EGF Σ_n A_n(q)t^n/n! = (1−q)/(exp((q−1)t)−q) has a unique nearest simple pole t=a/(1−q), with all other poles at (a+2πij)/(1−q), j nonzero. Its residue is −1/q. Thus uniformly on compact positive q intervals, including removable q=1,

 A_n(q)/n! = λ^(n+1)/q ·(1+O(ρ^n)), ρ<1.

At q=1 the EGF is 1/(1−t), and uniformity follows by the same pole separation (all other poles escape as q→1); subtract the principal part and use Cauchy's coefficient bound on a uniformly larger circle in the variable tλ. Differentiating the analytic principal-part estimate on a local complex neighborhood gives E_q D=n μ+O(1), Var_q D=O(n). Alternatively concentration follows from the tilted ratio of generating functions and differentiability of log λ. Bounded convergence for the falling-factor correction then gives exp[−(μ−p)^2/(p(1−p))]. The independent part is 2^N (1−p)^N A_n(q)/n! = L^n λ/(2p)(1+o(1)). This identifies the exact cost of conditioning, not just the binomial ensemble's exponent.

## Gaussian shell width

For integer k=M/2+x n^(3/2)+O(1) at fixed real x, p−1/2=2x/√n+O(n^(−3/2)). With t=1−2p, log(t/atanh t)=−t²/3+O(t⁴). The prefactors tend to 1, so

 **h_n(k)/(n!2^(−N)) → exp(−16x²/3).**

The width is n^(3/2), larger than the ordinary uniform shell fluctuation width √M~n. Equivalently in p−1/2=u/√n the exponent is −4u²/3. This echoes the 4/3 scale from other work numerically, not by an identification of geometric stretch with this entropy cost. At any fixed p≠1/2 the relative mean decays exponentially at the indicated rate. No extremal Hamilton count claim follows from a mean.

## Numerical check (not the proof)

Use ordinary Eulerian probabilities P_n(d)=[(d+1)P_(n−1,d)+(n−d)P_(n−1,d−1)]/n and exact hypergeometric formula evaluated in log space. At n=500 the ratio observed/prefactor-prediction is 1.003291 at p=.2, 1.002014 at .3, 1.001484 at .4. For x=.25,.5,.75 the normalized means are .716659,.261810,.048302 versus limits .716531,.263597,.049787. Full replay values: [{"n":20,"p":0.2,"logR":-2.722705197632432,"pred":-2.8052130052115922,"ratio":1.0860071524927677},{"n":20,"p":0.3,"logR":-1.062822649057416,"pred":-1.1126504934153127,"ratio":1.0510901297030668},{"n":20,"p":0.4,"logR":-0.22608788578944727,"pred":-0.26247109277445124,"ratio":1.037053176377276},{"n":20,"x":0.25,"R":0.7287893974764904,"lim":0.7165313105737893},{"n":20,"x":0.5,"R":0.2110558203612688,"lim":0.26359713811572677},{"n":20,"x":0.75,"R":0.015780788651723922,"lim":0.049787068367863944},{"n":50,"p":0.2,"logR":-7.101602010988613,"pred":-7.134594100741378,"ratio":1.0335423636333452},{"n":50,"p":0.29959183673469386,"logR":-2.8282754663086873,"pred":-2.8483906393314338,"ratio":1.0203188464655526},{"n":50,"p":0.4,"logR":-0.6548337573530238,"pred":-0.6695793774627052,"ratio":1.0148548731064373},{"n":50,"x":0.25,"R":0.7171400249074624,"lim":0.7165313105737893},{"n":50,"x":0.5,"R":0.24627383266578223,"lim":0.26359713811572677},{"n":50,"x":0.75,"R":0.034859228102773136,"lim":0.049787068367863944},{"n":100,"p":0.2,"logR":-14.333764933957038,"pred":-14.350229259957688,"ratio":1.0166006099296692},{"n":100,"p":0.3,"logR":-5.697842989349492,"pred":-5.707896119056392,"ratio":1.0101038321790927},{"n":100,"p":0.4,"logR":-1.340696240600337,"pred":-1.3480931852764622,"ratio":1.0074243696500316},{"n":100,"x":0.25,"R":0.7171184441400015,"lim":0.7165313105737893},{"n":100,"x":0.5,"R":0.2544744775179927,"lim":0.26359713811572677},{"n":100,"x":0.75,"R":0.042385437496342486,"lim":0.049787068367863944},{"n":200,"p":0.2,"logR":-28.773277941096936,"pred":-28.781499578390306,"ratio":1.00825552776799},{"n":200,"p":0.3,"logR":-11.446924759585501,"pred":-11.451953151107743,"ratio":1.0050410550998035},{"n":200,"p":0.4,"logR":-2.7014170115969764,"pred":-2.7051208009039756,"ratio":1.0037106568105922},{"n":200,"x":0.25,"R":0.7168901932501753,"lim":0.7165313105737893},{"n":200,"x":0.5,"R":0.2591683731922712,"lim":0.26359713811572677},{"n":200,"x":0.75,"R":0.046108246671454536,"lim":0.049787068367863944},{"n":500,"p":0.2,"logR":-72.07202472569173,"pred":-72.07531053368817,"ratio":1.0032912121809454},{"n":500,"p":0.3,"logR":-28.682112599099618,"pred":-28.684124247261792,"ratio":1.0020136728837865},{"n":500,"p":0.4,"logR":-6.774720946249152,"pred":-6.7762036477865175,"ratio":1.001483801282754},{"n":500,"x":0.25,"R":0.7166585054811798,"lim":0.7165313105737893},{"n":500,"x":0.5,"R":0.2618103754896992,"lim":0.26359713811572677},{"n":500,"x":0.75,"R":0.04830217801158885,"lim":0.049787068367863944}].

Fresh archive lenses: [shadow cache compressed observer](https://github.com/eliottcassidy2000/math/commit/374a315f820c9677d45ee01b49d40624182edd06) separates a statistical proxy from physical support; [Mordell-Tornheim tail constant](https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184) motivates extracting a literal finite-size correction rather than empirical fitting; [trace tower closure](https://github.com/eliottcassidy2000/math/commit/cb0e6949fb2537c1b81d6ae19481a181292d9c03) suggests checking the generating-function operator before taking limits. The root and carrier identities here are unrelated to those other theorems. For Chan–Pak these shell means cannot certify an individual Hamilton count or fill missing odd values.
