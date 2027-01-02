# S107d: Hamilton-size-biased tournament differences and the cost of dropping the marks

Actual S107d [541-line source and 63-line output](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339) proposes the Krawtchouk distance transform, but its replay stops at an UnboundLocalError and the scalar grand energy formula is false. The transform itself is correct and has a precise random-observer consequence.

Let m=binom(n,2), Ω={±1}^m with uniform measure, H the number of Hamilton paths, μ=E H, f=H/μ. Sample independently two tournaments with density f; equivalently choose an independent uniformly random marked Hamilton spine for each and orient every remaining edge fairly. Observe either their full coordinatewise sign product Z (XOR difference) or only its Hamming weight D=#{e:Z_e=−1}. Let U be uniform signs, B=Bin(m,1/2). Then

 TV(Z,U) ∼ (2/√π) n^(−5/2),
 TV(D,B) ∼ 8φ(1) n^(−3), where φ(1)=exp(−1/2)/√(2π).

Furthermore the two chi-square divergences are asymptotic to 8/n^5 and 32/n^6, respectively. This is a genuine loss of half a power of n in total variation by forgetting the edge marks, not just convergence of two distributions.

## Exact convolution and transform

The density g(z)=E_{x uniform} f(x)f(xz) has Walsh coefficients hat(g)(S)=hat(f)(S)^2. Write E_j=Σ_{|S|=j}hat(f)(S)^2. Then
 E K_j(D;m)=E_j,
 and the density of D relative to B is exactly
  1+Σ_{j≥1} E_j K_j(D;m)/binom(m,j).
Here K_j(d)=Σ_b(−1)^b binom(d,b)binom(m−d,j−b), and orthogonality with squared norm binom(m,j) follows by expanding the sum of degree-j characters under uniform signs. Thus this is exactly the archived Krawtchouk formula normalized as a probability law. An alternative direct sampling description is D=Y+Bin(m−X−Y,1/2) conditional on the two spine paths, where X,Y count shared same/reversed adjacencies from [S107](https://github.com/eliottcassidy2000/each-problem/commit/886dcbc8e882b92cbbb5019275b18bda31f67e80).

## Full difference: marked unsigned wedge chaos

The nonzero Fourier coefficients of f are on even-path forests; for a degree-2j forest with c components the magnitude is 2^c/(n)_{2j}. This is the [corrected even-block theorem](https://github.com/eliottcassidy2000/each-problem/commit/ae6868410dc1242a6821f74f08ea0e8d4a3d076a). Its shell bound gives higher total energy O(n^−2), with E_2=2(n−2)/(n(n−1)). In g, all signs are squared away: the leading term g−1 is [4/(n)_2²] W, W=Σ_{e,f share a site, unordered pair} z_e z_f. There are C=n(n−1)(n−2)/2 wedges, hence E W²=C by orthogonality. The squared norm of the remaining terms is at most (max_{|S|≥4}|hat f(S)|²)Σ_{|S|≥4}|hat f(S)|²=O(n^−10), since 2^j/(n)_{2j} is decreasing over admissible j≥2. So the next levels cost O(n^−5) in L².

The normalized W/√C tends to N(0,1), with all fixed moments. In the k-th moment expansion every surviving monomial multigraph on unordered-edge indices has even vertex degrees. Each connected component with h factor edges uses v≤h edge-index vertices; h≥2. Those v original edges form a connected physical graph (adjacent edge indices share a physical endpoint), with at most v+1≤h+1 physical vertices. Thus a configuration with c components contributes O(n^{k+c}); c≤floor(k/2). The only terms reaching n^{3k/2} have k even and all components double identical wedges. These produce (k−1)!! C^{k/2}(1+o(1)); excluding overlap of edge indices between the chosen wedges loses only a vanishing fraction, as each wedge overlaps O(n) of the Θ(n³) wedges. All others vanish after normalization. The standard normal is moment-determinate, so this proves the limit; the exact unit second moment gives uniform integrability of absolute values. Hence
 chi-square ∼16 C/(n)_2^4∼8/n^5,
 TV=1/2 E_U|g−1|∼(1/2)√8·E|Normal| n^−5/2 = (2/√π)n^−5/2.

## Radial difference: only a one-dimensional quadratic survives

Since f has only even nonzero levels up to n−1, orthogonality gives radial remainder after level 2 of norm squared Σ_{j≥4} E_j²/binom(m,j)=O(n^−12). Here for large n, binom(m,j)≥binom(m,4) on the supported range, and Σ_{j≥4}E_j=O(n^−2). Thus it costs O(n^−6) in TV. For D~B,

 K_2(D)=((m−2D)^2−m)/2.

The binomial normal limit implies E|K_2(D)|/m→(1/2)E|Normal²−1|=2φ(1); uniform integrability follows from bounded fourth moments of the standardized binomial. Consequently
  TV(D,B)=(E_2/[2 binom(m,2)]) E_B|K_2(D)|+O(n^−6)
       ∼8φ(1)n^−3.
The radial chi-square is E_2²/binom(m,2)+O(n^−12)∼32/n^6.

Even the finite leading absolute-deviation term can be computed without summing the whole grid. Set a=floor((m−√m)/2), allowing the zero weight at equality. The identity K_2(d)binom(m,d)=binom(m,2)[binom(m−2,d)−2binom(m−2,d−1)+binom(m−2,d−2)] telescopes on d≤a. Symmetry and mean zero then give E_B|K_2|=4 binom(m,2)2^−m[binom(m−2,a)−binom(m−2,a−1)].

Exact replay: enumerate 33,864 labeled tournaments n3..6 by Hamilton subset DP. Apply integer Walsh transform to their H table, square and transform, then compare each distance Krawtchouk moment to the literal shell sum (38 exact identities). Full-mark versus radial TVs respectively: n3 0.08333333/0.08333333; n4 .03125/.03125; n5 .02171224/.01614583; n6 .01327582/.00919054. The asymptotic constants are proved, not fitted.

Three lenses: [score-return circle](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) retains the physical row-square structure; [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) distinguishes the marked support from aggregate mass; [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) motivates spectral transforms. The peer's exact marked-spine size-bias identity provides the sampling interpretation. Neither observer bounds deterministic high-degree Walsh tails or proves Chan–Pak.
