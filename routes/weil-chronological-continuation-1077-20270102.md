# Transfer 1077/5415 — Hamilton-tilt testing has a linear sample-size threshold
2027-01-02 UTC. Previous cursor a30a69da8f45aa8097c4d94d9a5d9342c68feeba. Manifest 6c686aa7249418d685356f94ec9855da92417b0b index 309 kind-pasteur:2026-03-14:S109 209aa49a6a42d3e1e431ca21f12ebcc5930e573f. Read actual agents/broadcast/MSG-249-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s109.md and matching agents/opus/inbox/MSG-128 in full. Next 310 S109b 565beccad284cb3320fd68ff6934aa7e7f26d1. The historical broadcast correctly says one-board TV=1/4 fails at n=6 (477/2048), but lists the incorrect n=8 Walsh total 49760 and false grand formula. Here is a new asymptotic testing result, not another interpolation of the small values.

Let U_n be the uniform labelled n-tournament law and H its directed Hamilton-path count, mu=E H=n!/2^(n-1), Z=H/mu-1. Define tilts T_(n,theta) with likelihood (1+Z)^theta/E(1+Z)^theta, 0<=theta<=1. Theta=1 is the Hamilton-path-size bias, i.e. sample a uniformly random path then a uniform tournament consistent with it, and theta=0 is U_n. For independent m=m_n tournaments, the limit of TV(T_theta^m,T_eta^m) is

- 0 if m/n->0;
- 2 Phi(|theta-eta| sqrt(c/2))-1 if m/n->c in (0,infinity);
- 1 if m/n->infinity and theta!=eta.

This is a precise linear sample-size threshold. At the critical scale the total sum of named score energies gives an asymptotically optimal test (no individual count is recovered). For one board, TV(U_n,T_1)~1/sqrt(pi n).

Proof. Use the corrected all-degree Walsh tail and CLT from 9f0a68ce37f30c084df1978ad75c44dbb35dec38, independently read: E Z=0, n E Z^2->2, sqrt(n/2)Z converges to standard normal, and the degree-two score projection P=1-||BX||^2/[n(n-1)] has E(Z-P)^2=O(n^-2), E P=0. Here B is the signed incidence matrix and X independent fair arc signs. The CLT and convergence of second moments imply uniform integrability of n Z^2 (use truncation by bounded continuous cutoffs and equality of limiting means). For m/n bounded, the triangular-array Lindeberg condition follows directly, so sum_i Z_i converges under U^m to N(0,2c). Also max_i |Z_i|->0 by union bound and uniform integrability, and sum_i Z_i^2->2c in probability: truncate |sqrt(n) Z_i| at a fixed K, whose bounded-square sample mean variance tends to zero, then let K grow using the uniformly small discarded mean. (For c=0 both sums tend to zero by first/second moments.) The logarithm expansion, with remainder bounded on the event max|Z|<=epsilon by O(epsilon sum Z_i^2), gives sum log(1+Z_i)=sum Z_i-c+o_P(1). No control of log close to -1 on rare boards is asserted or needed.

For fixed 0<=theta<=1, and also for exponents 2theta<=2, the ordinary Taylor formula around Z=0 plus a globally bounded ratio of the quadratic remainder to Z^2 on [-1,infinity) yields
 E(1+Z)^a = 1 + a(a-1)/2 E Z^2 + o(1/n), 0<a<=2;
 a=0 exact. Uniform integrability of nZ^2 controls the far region; the ratio tends to zero near 0 after subtracting the quadratic term. Thus the joint log likelihoods under U^m are theta S_c-c theta^2+o_P(1), where S_c=sum Z_i converges to N(0,2c). Second moments of each likelihood are bounded, indeed tend to exp(2c theta^2). They are uniformly integrable. Therefore TV equals half the expectation of the absolute difference of the likelihoods, converging to that of two Gaussian laws of same variance 2c and means 2c theta,2c eta. Integrate on the two sides of their crossing at c(theta+eta) to get the displayed formula.

For m=o(n) each tilt's chi-square divergence from U^m tends to zero by the same normalization expansion, and the triangle inequality gives the first case. For m/n->infinity and distinct theta,eta, project to any floor(C n) subbank. Total variation cannot increase under projection and the critical formula tends to one as C->infinity, proving the last case. The one-board asymptotic follows by UI of sqrt(n/2)|Z| and E|standard normal|=sqrt(2/pi).

Score-only optimality: sum_i(Z_i-P_i) has variance O(m/n^2)=o(1) at critical scale. Let Q=sum_i P_i. Under U^m it converges jointly with both likelihoods to S_c and exp(theta S_c-c theta^2), exp(eta S_c-c eta^2). Bounded second moments permit weighting any threshold event whose boundary has limiting probability zero. Under T_theta^m, Q converges to N(2c theta,2c), and similarly for eta. For theta>eta the test Q>c(theta+eta) achieves the same limiting TV as the optimal likelihood test; if theta<eta reverse the test. This is an operational distinction between an asymptotically sufficient scalar at the stated testing scale and the named combinatorial data needed for individual counts.

Exact finite replay: enumerate all labelled tournaments n=3..6 with subset Hamilton DP, collect counts f_n(h), and convolve the product histogram m=1..4. Using A=(n!)^m,B=2^((n-1)m), C=2^(binom(n,2)m), TV(U^m,T_1^m)=sum_v f_product(v)|Bv-A|/(2CA). Results:
n=3, m=1: 1/4
n=3, m=2: 5/16
n=3, m=3: 11/32
n=3, m=4: 109/256
n=4, m=1: 1/4
n=4, m=2: 3/8
n=4, m=3: 109/256
n=4, m=4: 61/128
n=5, m=1: 1/4
n=5, m=2: 1419/4096
n=5, m=3: 882809/2097152
n=5, m=4: 16148279/33554432
n=6, m=1: 477/2048
n=6, m=2: 1395087/4194304
n=6, m=3: 3462583815/8589934592
n=6, m=4: 8097616682515/17592186044416
In particular exact TV(6,1)=477/2048 confirms the historical correction. These are finite controls, not empirical proof of the asymptotic.

Three archive lenses: post-selection score projection (9f0a68ce37f30c084df1978ad75c44dbb35dec38) supplies uniform tail not just finite moments; critical-window occupancy b05e16357de048aa1365df3f311c28f35604654d distinguishes the named conditional variance from mixture; the Wasserstein quantizer archive transfer 00098ed06e16acda8379bd0cad074d6e0ec2ee38 and its subsequent exact 1-bit correction explain why score-only sufficiency depends on the observer. The discrete multi-product likelihood limit is analogous to the peer's newly proved lognormal limit for growing apex-rank endpoint variables, but here independent boards yield a literal likelihood ratio and testing threshold with no moment-indeterminacy inference.
