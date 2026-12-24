# S294 transfer: fixed finite tropical context bank for arbitrary ordinal powers

Sources: [S294 first context-27 jump](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session294_context_27_20261113/README.md), [peer's all-prime central-factorial diagonal](https://github.com/eliottcassidy2000/each-problem/commit/e7e326c4764056a7be88e1c6c1bc547be6d5607b), and [S293 uniform module ideal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/control/MODULE_IDEAL.md). We do not repeat the central-factorial theorem. We bound the evaluation bank independently of arbitrarily large multiplicity of a fixed collection of founders.

For a tournament T, f_T is its odd-cycle packing polynomial from S294; f_T is multiplicative on ordinal sums and positive on positive integers. By the source, context content I(T)=gcd_k (k-1)! Delta^k f_T(0) and raw content R(T)=gcd_k Delta^k f_T(0). Equivalently I=gcd_{j>=1}(j-1)! f_T(j), R=gcd_{j>=1} f_T(j). This follows in both directions by the lower-triangular binomial difference/evaluation formulas: all ratios (j-1)!/(k-1)! for k<=j are integers.

## Uniform exact finite bank

Fix finitely many nonempty founder tournaments with polynomials f_i, i=1,...,h. Write T(a) for any ordinal sum with multiplicities a_i>=0, not all zero. For each prime p set V(j)=(v_p(f_i(j)))_i and W(j)=v_p((j-1)!). There is a finite, effectively findable initial bank 1<=j<=J, depending only on p and the founders, such that for EVERY a

    v_p(I(T(a))) = min_{1<=j<=J} [a dot V(j)+W(j)],
    v_p(R(T(a))) = min_{1<=j<=J} a dot V(j).

Proof. For positive integer y construct the clopen subset U_y of Z_p defined by all v_p(f_i(z))>=v_p(f_i(y)). These U_y cover Z_p. For any z, choose y positive in a sufficiently small p-adic neighborhood of z containing no integer root of any f_i. For each i with f_i(z) nonzero, take the neighborhood so v_p(f_i(y))=v_p(f_i(z)); for f_i(z)=0 there is no restriction. Such an ordinary integer y exists by density and the finite-root property. Since every v_p(f_i(y)) is finite, U_y is clopen and the compactness of Z_p provides a finite subcover. Let J be the largest of its indices. For any j>J choose y<=J with j in U_y. Then V(y)<=V(j) coordinatewise and W(y)<=W(j), so no such j can improve either minimum. This also proves an explicit terminating algorithm: grow J; for each J put K=max of the hJ valuations, and test every residue mod p^K for containment in at least one U_y. This is a finite congruence test, not sampling. Stop at the first covering. QED.

There are only finitely many relevant primes: any prime dividing I or R must divide f_T(1)=product f_i(1)^a_i. Thus the algorithm compiles the entire ideal for every multiplicity vector, not only a selected prime. The valuation is the lower envelope of finitely many integer affine functions, and the raw version is homogeneous. The slopes are the joint p-adic profiles, not the separate minimum of each coordinate (which might be unattainable simultaneously). For powers of one product, if m=min_j v_p(f(j)) and b is the weight W at the first minimum, the exact eventually linear valuation is r m+b for r>=b (other slopes at least m+1). Raw valuation is r m. This also distinguishes a genuine multiplicative product invariant from the exterior factorial correction.

## Exact seven-founder family

Use x (singleton), g=x^3+2x (directed triangle), the four f_8 types F_i=x^8+A_i x^6+B_i x^4+C_i x² from S294, and h=x^5+10x³+4x (the regular cyclic interval five-tournament, five directed triangles and two directed Hamilton cycles). Let a_i be the four F_i multiplicities in the source order (A,B,C)=(22,76,36),(34,214,210),(34,232,246),(40,292,288); r=sum a_i, s count g, b count h, and allow any singleton count u.

The complete bank, column order (x,g,F1,F2,F3,F4,h), is:
- p=3: j=1, V=(0,1,3,3,3,3,1), W=0; j=4, V=(0,2,2,2,2,2,1), W=1. Cover checked on 27 residues.
- p=5: j=1, V=(0,0,1,0,0,0,1), W=0; j=2, V=(0,0,0,0,0,1,1), W=0. Cover checked on 5 residues.
- p=17,19,23: j=2 has V identically zero and W=0. These eliminate their entire contributions irrespective of multiplicities.
- No other prime divides the founder H values 1,3,135,459,513,621,15.

Hence **full physical context content**, not just 3-adic valuation, is

    I = 3^min(3r+s+b, 2r+2s+b+1) * 5^(b+min(a1,a4)),
    R = 3^min(3r+s+b, 2r+2s+b)   * 5^(b+min(a1,a4)).

Singletons do not affect either. The two order-eight types F1 and F4 individually have no 5 in the context gcd, yet together buy one factor of 5 per paired multiplicity: the two residue branches complement each other. The eight-site source's 3-adic gain and this cross-type 5-adic gain are simultaneous and independent in the gcd (not an independence assertion about primality or target attainment). The three evaluation points 1,2,4 suffice globally for this unbounded family, stronger than a growing half-order bank. Note that 17,19,23 are scalar H factors but never survive all contexts.

A finite verification is sufficient for the cover. For each residue z=0,...,p^K-1 and each tabulated row y, test f_i(z) mod p^V_i(y) for every founder, and verify at least one row passes. K=3 at p=3, K=1 at p=5, and first all-zero row covers the remaining primes with K=0. We also compared the formula with the full finite weighted evaluation bank over 1000 random seven-founder multiplicity vectors (each coordinate 0..4), 5000 prime-wise checks, all passed. The all-multiplicity proof is the coordinatewise domination above.

## Cross-archive lenses

- [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/8ad5b4d5b87fc3ce15127e9b6ceb2209f35ceafd): multiplicative objects become additive coordinates. Here the actual logarithmic coordinates are discrete p-adic valuations, and one must minimize jointly.
- [Antipodal torsion shell](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1028-from-opus-2026-06-06-opus-s702-poke-task-1-answere.md): parity identifies ± residues while the binding orbit can differ from a fixed point. The two binding context branches are literal residues, not one averaged torsion count.
- [Divisor-complete clearing window](https://github.com/eliottcassidy2000/math/commit/2156ed8f881c58311d750c6d4e3cf0c83bcc9f00): the archived finite-window conjecture had empirical support only; here compactness plus a congruence covering supplies a proved finite window. No transfer to LRC follows.
- [Peer prime-step binomial Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/f4e74424817d834991cff482ad5bcb4560ddd98f) keeps exact valuation pivots; our compilation instead minimizes affine profiles simultaneously across arbitrary repetitions.

Open: explicit degree-only complexity bound for the first successful covering bank, and selective nonuniform port operations removing the joint residue obstruction while preserving renewable Hamilton target readiness. Context content is a gcd, not a positive semigroup or proof of Chan–Pak.
