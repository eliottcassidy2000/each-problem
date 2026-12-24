# Three polynomial samples: exact three-block law and a hidden fair-bit obstruction

Source reading receipt: [Plasma polynomial_samples.tex L1–260](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/polynomial_samples.tex#L1-L260), pinned blob 939f044ca32675356dd7c35b75369523fc349fa3. Actual material: the example n² and n²+n, staged coalescing partition with weights and 2^Z3^Z truncation ratios, deletion consistency, completed-label TV statement, mark law via contraction, observation conditioning averaged over cells (rare cells may fail), two-particle exact arcsine and tied leading-form example. Next unread line 261. We derive the following in the Brownian model unconditionally; its use for arithmetic polynomial mark frequencies is conditional on the source's stated polynomial-law theorem, not an independent proof of that theorem.

Let three polynomials of equal top weight D have a common leading form (up to allowed 2,3 factors), remain in three different groups before weight a, and enter the same group together at a. Example Q_j(n)=n²+jn for j=0,1,2, D=2, a=1. For 0<a<D put b=D−a and r=√(a/D). Initial independent positions at entry have law N(0,a). Let q be the probability a specified pair finally shares a block, and T the probability all three share a block.

The source gives q=1−(2/π)arcsin r. The exact new formula is
T=1−(6/π)arcsin(r/2).
To see this, conditional on their ordered positions at entry, all three join iff the two outer paths meet. Order is preserved after entry, and the marginal two-path law is the ordinary coalescing law by deletion consistency (also when the middle path merges first). The probability is therefore E erfc(Range/(2√b)), equivalently P(√(2b)|Z|≥Range), for a fresh independent standard normal Z. Project the three independent standard normals onto the plane perpendicular to (1,1,1). Its polar radius U is Rayleigh, its angle uniform, and it is independent of Z. The range is the maximum of the six signed pair differences, namely √(2a)U cosθ, where θ is uniform on [−π/6,π/6] after folding onto the nearest of the six equally spaced difference directions. For an isotropic standard 3D normal, |Z|/√(U²+Z²) is uniform on [0,1]. Conditional on θ, the probability is 1−√a cosθ/√(b+a cos²θ). Averaging yields
1−(6/π)∫_0^(π/6) √a cosθ / √(a+b−a sin²θ) dθ
=1−(6/π)arcsin(r/2).

By exchangeability each particular exactly-pair partition has probability q−T; the all-singleton partition has probability S=1−3q+2T. These sum to one with T. In the strong coalescence limit r→0,
S=(6/π)(arcsin r−2arcsin(r/2)) ~ (3/(4π)) r³,
and S/(1−q)^3 → 3π²/32 =0.925275... . Thus the same cubic exponent as independent pair failures does NOT imply their prefactor, and averaging random initial positions changes even the fixed-position vicious-walker constant. This is not an assertion about fixed-lag Haar Collatz translation partners.

## A mark-reading distinction

Give blocks independent Bernoulli(p) marks I_i, and set J_i=I_i−p. Then
E[J_i J_j]=q p(1−p),
E[J_1 J_2 J_3]=T p(1−p)(1−2p).
Each other partition contains a singleton whose centered expectation vanishes. If p=1/2, even all three binary mark values together cannot read T once q is fixed: their joint distribution is determined by the first, second, and third multilinear moments, and the third is zero for every T. For p≠1/2 in (0,1) the named third moment recovers T exactly. Alternatively take a uniform mark with d≥3 values: probability all three marks agree is T+3(q−T)/d+(1−3q+2T)/d², with coefficient (d−1)(d−2)/d² on T. Thus a ternary label, but not a fair binary label, detects the three-way joining register in this symmetric model.

For n²,n²+n,n²+2n, r=1/√2, q=1/2, T=1−(6/π)arcsin(1/(2√2))≈0.30984. A bad-basin mark of positive interior limiting density p would have joint all-bad density S p³+3(q−T)p²+T p; this evaluates the source's stated law and does not prove such a basin exists. The almost-every-base power statement is a different (distinct degrees) case.

## Archive and peer connections

* [Lagrange's three-window Hermite sign change](https://github.com/eliottcassidy2000/math/commit/9540fa62870f444a30ef11945e93850dcb66abe5) likewise warns that equal pair information does not fix a higher joint law. Here the missing register is a literal partition probability, not a signed Hermite coefficient.
* [HYP-9241 fixed-lag pair-independence conjecture](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/hypotheses/HYP-9241-pair-independence-product-law-for-collatz-translation-partners.md): this exact normal-initialized staged model provides a separate cubic-exponent benchmark and does not settle the conjectured same-parity chain independence.
* [Three-state tournament automata](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/07-reflections/tournament-three-state-automaton-left-middle-right-s582.md): a binary output can hide a live middle register. Here fair binary marks provably hide the all-three block.
* [Physical binary–ternary sign-bridge ports](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/session197/binary-ternary-bridge/PROOF.md): three root runs and two bridge runs are retained separately; this Brownian example similarly requires the right alphabet, not simply additional copies of a binary projection.

A next task is to obtain an equally explicit four-particle law or a three-particle law with distinct merge times, and determine which conditional mark distributions can identify those partitions. No orbit convergence claim.
