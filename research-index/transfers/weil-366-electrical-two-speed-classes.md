# Chronological transfer 366/5415 — electrical certificate with two reciprocal-speed classes

Source index 5011: [Session19 synthesis](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session19_area_clocks_and_certificate_graphs_20261021), specifically the star, triangle repair, and electrical certificate. This extension treats arbitrary two-class multiplicities, allowing repeated speeds. It is not an LRC result for distinct speeds.

Use the reciprocal-speed gauge (sum-zero representatives) of the source: body given by |x_i-x_j| <= r_i+r_j. Suppose m positive r_i=r and n positive r_i=s, m,n>=1 and m+n>=3. On the sum-zero hyperplane the body is centrally symmetric, hence its unique John ellipsoid is centered at zero; uniqueness also forces its covariance C to commute with S_m×S_n. Decompose the hyperplane orthogonally into within-first-group contrasts (dimension m-1), within-second-group contrasts (n-1), and the between-group contrast (dimension 1). By permutation invariance the covariance has scalar eigenvalues α,β,γ on these summands, with the absent coordinates omitted when a group is a singleton.

The pair constraints are exactly
    α<=2r², β<=2s²,
    (m-1)/m α + (n-1)/n β + (1/m+1/n) γ <= (r+s)².
Indeed the squared lengths of a cross difference's projections are (m-1)/m,(n-1)/n,1/m+1/n; within-group differences lie entirely in the stated contrast space and have squared norm2.

Maximize (m-1)log α+(n-1)log β+log γ. Strict concavity and the one linear budget prove the exact unique solution:
    α=min(2r²,m t),   β=min(2s²,n t),   γ=t/(1/m+1/n),
where t>0 is the unique root
    (m-1)min(2r²/m,t)+(n-1)min(2s²/n,t)+t=(r+s)².
This follows directly from the Lagrange derivative of log det, including cap saturation. The scalar left-hand side is continuous strictly increasing, so solve by comparing the two exact thresholds 2r²/m,2s²/n. Squared volume factor in these coordinates is α^(m-1)β^(n-1)γ, up to the unit-ball constant.

The equivalent source electrical certificate has all cross edges conductance w=1/[(m+n)γ]. Inside group 1 use u=(1/α-nw)/m; inside group 2 use v=(1/β-mw)/n; absent intra-group edges omitted. Since nw=1/(mt) and mw=1/(nt), both are nonnegative. The covariance/Laplacian inverse holds on all three summands. Every cross pair is tight; any strictly positive intra-group conductance implies its within-group cap is tight. This is a literal optimum certificate in at most three scalar weights. For r=s all group partitions recover C=2r²I on sum-zero space, with uniform complete-graph conductance 1/[2(m+n)r²]. For m=n=2,r=1,s=2, t=4, α=2, β=8, γ=4, with the second cap exactly at its threshold. For a strict one-cap case choose m=n=2,r=1,s=3: thresholds1,9, budget16 ⇒ t=7.5, α=2, β=15, γ=7.5.

Peer [four-contact determinant fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798443167317089) likewise reduces a repeated contact model to a small literal matrix, but preserves polynomial root geometry rather than ellipsoid volume. Archive lenses: [Toda two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687), [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9). No extension to arbitrary distinct speed vectors claimed.
