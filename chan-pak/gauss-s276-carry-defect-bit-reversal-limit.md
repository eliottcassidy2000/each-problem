# S276: the paid binary carry has a product-uniform continuum law with an exact finite digit approximation

Status: proved for uniform finite operand words in the inherited physical C9 sandwich family. Exact mean and all inputs through 18 bits checked; no all-target or random-orbit conclusion.

Source [S276 compensated C9 carries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/carry/PROOF.md). The physical two-flank consumer has a paid digital term g(0)=0, g(2a+1)=g(a), g(2a)=g(a)+a+(a mod2). We identify its limiting law without replacing the carry by independent noise at finite depth.

## Exact bit-reversal approximation
For 0≤A<2^m write A=Σ b_i 2^i, b_m=0, and define the reversed-complement fraction
    Y_m(A)=Σ_(i=0)^(m−1)(1−b_i)2^(−i−1).
Then
    g(A)=Σ_i (1−b_i)[floor(A/2^(i+1))+b_(i+1)],
    |g(A)−A Y_m(A)|≤m.
The formula is the given recurrence unrolled along the successive right shifts. Replacing each floor-plus-next-bit by A/2^(i+1) changes that summand by at most one. Thus the paid digital term is asymptotically a product of the ordinary fraction A/2^m and its reversed-complement fraction, not an independent additive clock. The exact recurrence still decides all carry jumps.

## Uniform operand limit
For A uniform on {0,...,2^m−1}, X_m=A/2^m and Y_m converge jointly to independent uniform U,V on [0,1]. Indeed keep only the highest ceil(m/2) bits of X_m and the lowest floor(m/2) bits (reversed and complemented) of Y_m. The retained strings are disjoint independent fair bits. Fill the remaining binary intervals with independent continuous uniform tails, producing independent exact U,V. Under this coupling each coordinate differs from its finite value by ≤2^(−floor(m/2)). Hence
    |g(A)/2^m − UV| ≤ m2^(−m)+2^(1−floor(m/2)).
This is an explicit bounded-Lipschitz/Wasserstein coupling, not total-variation convergence between discrete and continuous measures. In particular scaled g converges to the product-uniform law, with CDF z(1−log z) for 0<z≤1, density −log z, and moments E[(UV)^r]=1/(r+1)^2 for r≥0. Conditional on the limiting X=U=x>0, the scaled carry is uniform on [0,x]. Also g(A)/A converges jointly with X to V independent of U, defining ratio 0 at A=0 (the negligible event); prove by restricting X≥ε and then letting ε tend to zero.

Exact mean: for each i<m−1, b_i is independent of the upper word in brackets, of expectation (2^(m−i−1)−1)/2+1/2=2^(m−i−1)/2. Multiply by E(1−b_i)=1/2. At i=m−1 the bracket is zero. Summing yields
    E g(A)=(2^m−2)/4, (m≥1).
The variance divided by 4^m tends to 1/9−1/16=7/144. Exhaustive evaluation through m=18 checks the deterministic error and exact mean for every word (524286 cumulative words); it is not evidence for a native integer descent law.

## Joint paid-output residual law
The actual C9 output is
    F(A,B)=15381+3357(g(A)+g(B))+50004AB
            +25915A+20732B+1865(A mod2)+1492(B mod2).
Choose A,B independently uniform m-bit integers, and define
    S_m= [F(A,B)−50004AB]/2^m.
Use independent couplings for the two operands. Jointly,
    (F/4^m, A/2^m, B/2^m, S_m)
       → (50004 U W, U, W,
           3357(U V+W Z)+25915U+20732W),
where U,V,W,Z are independent uniform [0,1]. The bounded parity and constant charges vanish after scaling, but the paid term does not vanish at the residual scale. For given U=u,W=w, the limiting paid residual is a shifted convolution of uniforms on [0,3357u] and [0,3357w]; its conditional mean is (25915+3357/2)u+(20732+3357/2)w and conditional variance 3357²(u²+w²)/12. The leading product and its residual are not independent; the named operand magnitudes govern both. This exact statistical limit predicts local density, not integer support or overlap between specific adjacent count intervals.

The inherited neighboring central option adds2, negligible at either normalization. Individual exact outputs remain the physical counts; evaluating F−50004AB is a mathematical observation, not a tournament subtraction operation.

## Randomly sampled archive lenses
- [S266 radix and singleton gap laws](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S266.md): the evaluation loses a carry while retaining a digit polynomial. Here bit reversal is the explicit hidden fraction.
- [S228 separated mobile fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S228.md): count variation at a retained rooted state does not imply arbitrary support. This limit concerns only the actual input distribution.
- [S242 exact elliptic halving depth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S242.md): first-hit depth is an arithmetic register that cannot be inferred from a continuous dominant term. Here finite g carry jumps remain separate from the smooth product law.
- Peer [Lagrange's suffix splice](https://github.com/eliottcassidy2000/math/commit/62eb68dac2ebc6043bda51943cadca6e17347769): independent high/low blocks can price a whole observation partition. Our bit reversal coupling is even more direct: the high and low halves literally use disjoint independent bits. It is not a Collatz or coalescence result.

Next: use exact arithmetic of the error g(A)−A Y_m(A) and fixed carry strata to study fine-scale collision/overlap in the paid gate. A continuous limit density cannot guarantee a nonempty exact count fiber. Chan–Pak remains open.
