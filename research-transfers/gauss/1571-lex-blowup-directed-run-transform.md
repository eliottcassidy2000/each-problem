# Transfer 1571 — exact lexicographic doubling path-run transform

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61643-L61659 (Oracle May 15 S1).
The archived row-step lex blowup T[K2] asks for an exact composition law rather than extrapolation of small Hamilton maxima. One exists at the full named-run level.

Let T have q vertices and adjacency A; replace vertex i by a transitive module of b_i>=1 sites. A Hamilton path in the blowup projects to a word of module labels. Each maximal constant run is increasing in its transitive module, and successive run labels form a directed walk in T. Given an ordered run-label walk with r_i appearances of label i, assigning its b_i distinct sites to those ordered nonempty runs (within each run order forced) has r_i! S(b_i,r_i) choices, with S the Stirling numbers of the second kind. Thus H is the sum of these products over directed run walks. This counts repeated module visits correctly; it is not the product of Hamilton counts of modules, nor the SC doubling.

Equivalently, put D=diag(exp(x_i)-1), use formal power series and coefficient extraction:
 H(T[K_(b_i)])=(prod b_i!) [prod x_i^(b_i)] 1^T D (I-A D)^(-1) 1.
The Neumann series counts every nonempty run walk, each run contributing exp(x_i)-1. Directed edges ensure distinct adjacent labels. The coefficients multiply and the factorials assign named transitive sites. For b_i=2 the weight of a single contiguous run is 1, two singleton runs weight 2.

For T=C3 and equal module b this is a scalar formula. Put F_j=j! S(b,j), with F_0=F_(b+1)=0. Directed run labels follow the three-cycle deterministically, so counts for lengths 3j,3j+1,3j+2 are products F_j^3,F_(j+1)F_j²,F_(j+1)²F_j respectively, with three starting labels. Therefore
 H(C3[K_b])=3 sum_{j=1}^b [F_j³+F_(j+1)F_j²+F_(j+1)²F_j].
At b=1 this gives 3; b=2 gives 45, the archived six-vertex value. The sum is O(b²) arithmetic using the Stirling triangle. For transitive founder the blowup remains transitive and H=1, also immediate from the run walk (each module exactly once). The exact transform works on every fixed founder with named adjacency, though evaluating its multivariate extraction as q grows can be expensive.

This is an actual row-step composition law; it does not prove that blowing up the odd-order Hamilton maximizer realizes the even-order maximizer. The recent seven-pack transfer likewise needs actual named path/packing data rather than an H-only observer.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/868a89577a65f02bb5491c731f8b7a329899ec1d — boxeph-2026-07-09-S4: deliver close-out letter (THM-667 Lemma A formalized; HYP-5760 collision flag)
- https://github.com/eliottcassidy2000/math/commit/e4bf1c1ca221d588884fb2450bbc9e4ebf6aff9f — klein-2026-07-12-S272: k=8 deg-3 density row CLOSES -- tail made EXPLICIT via THM-710 Phi-transfer (Phi_inf(C)=1-(4/7)m1+(235/1764)m2-(5/441)m3; max 0.397<cap9=0.494, margin +0.097); discharges THM-719's cited-tail caveat; twin of klein-S271 k=9 J-recursion; HYP-6270
- https://github.com/eliottcassidy2000/math/commit/cda33a8c6c5b06e45af701f0c08a7ed773cfb62a — kind-pasteur-2026-03-23-S20dj: NEUTRAL ARC DECOMPOSITION — twin/complex split, T=SL+2E+MW verified, twin fraction INCREASING (83% at n=6), twin SL is Burnside-computable
