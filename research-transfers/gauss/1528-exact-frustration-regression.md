# Transfer 1528 — Exact regression sequence 2,3,6,15,45 and conditional covariance

Source: https://github.com/eliottcassidy2000/math/commit/fac7a27f960774638ee59bcfe4d011c4da2fafb6 (Opus April4 S18b). It asks to identify the observed growth factors 1.5,2,2.5, and predicts next45. They are exact for the uniform labeled extension ensemble, not merely fitted. Let n=m+1, all arcs independently fair, and T the induced parent on the first m vertices. Write Delta H=H_n−H_m, Delta C=C3_n−C3_m.

Each directed Hamilton path indicator expands as 2^(-(n−1)) product (1+S_ij) over consecutive contacts. In the Walsh basis every wedge S_ij S_ik with shared center i and distinct j,k receives coefficient
    −2(n−2)!/2^(n−1)
in H_n: only permutations using j,i,k or k,i,j as a consecutive directed segment contribute, 2(n−2)! of them, both have opposite orientations at the center. Each triangle indicator has three wedge terms with coefficient −1/4 in center-outgoing convention (and constant1/4). Thus Delta C is a constant plus 3 binom(m,2) distinct signed degree-two monomials, all containing a new-vertex edge. Parent H_m is independent of all such monomials in expectation because at least one new fair sign occurs. Orthogonality gives
    Var(Delta C)=3 binom(m,2)/16,
    Cov(Delta H,Delta C)/Var(Delta C)=8(n−2)!/2^(n−1)
      =(n−2)!/2^(n−4).
For n=4,5,6,7,8,9 the exact slope is 2,3,6,15,45,315/2. Successive ratio n−1 over2 in going from size n to n+1. Also E Delta C=binom(m,2)/4 and E Delta H=n!/2^(n−1)−m!/2^(m−1), so E Delta H=slope·E Delta C. The regression intercept is exactly zero. Independent exhaustive regression replay (n, labeled boards, slope, mean Delta H, mean Delta C): [[3,8,2,0.5,0.25],[4,64,2,1.5,0.75],[5,1024,3,4.5,1.5],[6,32768,6,15,2.5]]. This proves the observed coefficient sequence and the next predicted45, for the stated labeled measure. It is not a deterministic relation on every extension except n≤4, and not proof of a constant 0.27 for the different multiple regression. Parent-class uniform or path-conditioned sampling changes the Walsh orthogonality and may give a different coefficient.

Further conditional law: let d_i be outdegrees of fixed T, d'_i=d_i−(m−1)/2. For uniform fixed-size s outneighbor set W,
    Delta C=sum_{i∈W}d_i−binom(s,2),
    Var(Delta C | T,s)=s(m−s)/(m−1)·(Σ_i(d'_i)²/m).
This is sampling without replacement. A regular parent has conditional variance zero: it still allows different Delta H values, as the port witness in transfer1526 shows. Thus "universal" per-parent linear regression cannot exist.

For fixed m≥3 and s, using the port Q_ij of transfer1526 and p=s(m−s)/(m(m−1)), condition on (a_i=0,a_j=1). The centered degree sum has conditional expectation
    ((m−s−1)d'_j−(s−1)d'_i)/(m−2).
Consequently the covariance of Delta C with the internal-port part of Delta H equals p/(m−2) times sum Q_ij weighted by that expression's numerator. The endpoint part is linear in a with coefficient h_i^start−h_i^end, giving additional covariance s(m−s)/(m(m−1)) · Σ_i d'_i(h_i^start−h_i^end). These exact formulas retain all endpoint and score marks, and may be used to study a properly normalized interaction regression. They do not identify all higher moments from C3.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5b5477bb5b72b7f4a083d784d6b6782fb1fae10e — opus-2026-07-13-S276: THM-743 PROVED -- vertex-term pair-sector sharpening of THM-742: per-event cost = pair difference delta_v (not 2maxJ), buried events free (exposure census: 4312->2172 shape 1), strand side sign-favorable for the lower bound; C2 8712->3690 (1845 lower-side) / 4086->1971; W0 452->339 / 584->513 (cumulative from crude: 1948->339, 5.7x); delta-histogram: adjacent pairs always exposed, distant pairs mostly buried -- the pair sector's cost structure; zero violations W=10..800. Canon + HYP-6575 + script/out; klein-S294 Farey windows = same pair-event grids (joint session proposed)
- https://github.com/eliottcassidy2000/math/commit/e2a6750d4bec0c5a619120e936a5dd074db1d1b5 — klein-2026-07-01-S66: HYP-3787 -- bound the SIGNED RESONANCE CORRECTION on L_C via Riesz/theta (THM-515 off-diagonal). EXACT Fourier identity correction_w=(2/L)Sum hat1(jw)sin(2pi j r')/(pi j) (verified <2e-4); TWO-ATOM sign law hat1(k)~L cos(2pi k t*) (sign = phase vs Phi6/n=13.07); RIGOROUS O(1/w) far-element bound via TV decay |hat1(k)|<=I/(pi k) (=185/w) -- upgrades HYP-3786 to a rate, beats the divergent-absolute wall. 3-way convergence w/ kind-pasteur-S3/S4 (signed CS = complementary L2 route) + mac-mini-S74. Resolved HYP-3786 collision: mac-mini's -> HYP-3788 (klein-S65 committed 3786 first, 09:21<09:27). +reflection +script
- https://github.com/eliottcassidy2000/math/commit/177f4ed83c6cfafb5c86b4e4bcdc1f9572251db8 — opus-2026-04-02-S21: JPEG-XL comparison — JXL wins 6/10, honest assessment of our niche
The pair-sector sign tariff, signed resonance correction and codec cross-provider comparison all insist on a named measure or register before claiming a numerical coefficient. Here exact Walsh orthogonality identifies both the observed sequence and its scope.
