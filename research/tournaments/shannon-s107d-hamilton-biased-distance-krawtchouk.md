# S107d: the Krawtchouk approach gives an actual distance law

Source: [S107d script and aborted output](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339). Krawtchouk transform was the correct approach, but the run stopped at an unbound local variable and the archived energy formula is false for n=8, degree six. Use [corrected even-block energy](https://github.com/eliottcassidy2000/each-problem/commit/a27e0548af50c2817dacc4ac64dd0b32e3dc3b05) and [signed permutation overlap PGF](https://github.com/eliottcassidy2000/each-problem/commit/e80f914089f7ef851f51c9c61e24b28746a3c588).

Define M=binom(n,2), f(T)=H(T)/μ, μ=n!/2^(n−1). Let P be the Hamilton-count-size-biased distribution P(T)=2^(-M)f(T) on labeled tournaments. Draw T,T' independently from P and let D count differing arcs. Let B~Bin(M,1/2). With E_j the normalized squared Walsh energies of f, exactly
 P(D=d)/P(B=d)=Σ_(j≥0) E_j K_j(d;M)/binom(M,j).
Here K_j(d;M)=[s^j](1−s)^d(1+s)^(M−d). To verify this, under the uniform pair of tournaments the difference mask is uniform, and the autocorrelation weight at mask x is Σ_S fhat(S)^2 χ_S(x) by Walsh orthogonality. Average over masks of weight d; for any fixed S of size j the result is K_j(d;M)/binom(M,j) by the elementary hypergeometric count. The converse transformation H(T)=H(T^op) removes every odd j. This is the normalized physical distance law that the source's double sum measured.

There is a second derivation that exhibits the named overlap. Sampling from P means planting a uniform permutation's directed Hamilton path and independently choosing every other arc. Given two such permutations with common same/opposite arcs S,O, D=O+Bin(M−S−O,1/2); all edges except common constraints supply independent fair mismatches. Therefore
 E[z^D]=((1+z)/2)^M G_n(2/(1+z),2z/(1+z)),
 where the joint G_n of (S,O) is the exact signed run polynomial from S107. Equating the two polynomial expressions gives the signed-overlap transform
 G_n(1+x,1−x)=Σ_j E_j x^j.
This follows without any invalid assumption of compatible pairs: opposite common arcs get a negative sign in this evaluation, not simply deleted from the distance law.

## Sharp asymptotics for statistical distance

The Krawtchouk orthogonality E[K_j(B)K_l(B)]=1[j=l] binom(M,j) follows by multiplying the two generating polynomials and using the binomial product (1+st)^M. Thus the exact chi-square discrepancy from the ordinary binomial is
 χ²(P_D || P_B)=Σ_(j≥1) E_j²/binom(M,j).
We have E_2=2(n−2)/(n(n−1)), E_(2k)≤4^k/(k! n^k). Every j≥4 with nonzero energy has j≤n−1, so for large n, binom(M,j)≥binom(M,4). Consequently the contribution of j≥4 is O(n^-12); the leading term is asymptotic to 32/n^6.
In total variation, the higher-level likelihood-ratio remainder has L²(P_B) norm O(n^-6). Hence
 d_TV(P_D,P_B) = E_2 E|K_2(B;M)|/[2 binom(M,2)] + O(n^-6)
              ~ 8 φ(1)/n³,
 where φ is the standard normal density. Indeed K_2=((M−2B)^2−M)/2, so its expected absolute value divided by M tends to E|G²−1|/2=2φ(1) for standard Gaussian G by binomial CLT and uniform fourth moments. The identity E|G²−1|=4φ(1) follows by one Gaussian integration by parts. Thus random independent Hamilton-weighted tournaments have an extremely small **distance-histogram** signal despite nonzero individual size bias.

The exact variance is M/4+E_2/2 = M/4+(n−2)/(n(n−1)): differentiate the displayed probability generating function twice at z=1, using x=(1−z)/(1+z) and no degree-one term. The mean remains M/2. This is an actual near-binomial correction, not a statement that the marked tournaments are indistinguishable or that H determines the tournament.

Exact integer validation: all ordered labeled tournament pairs for n=2,3,4,5 (4+64+4096+1048576=1,052,740 pairs), weighted by H(T)H(T'), were enumerated; the distance mean and variance identity agree. At n=5 the unnormalized distance histogram is [75840,681600,2813760,7042560,11856000,14042880,11856000,7042560,2813760,681600,75840], total 58,982,400.

Scope: asymptotic law in a specified planted path ensemble; neither an extremal Hamilton-count theorem nor a converse or Chan–Pak coverage theorem.
