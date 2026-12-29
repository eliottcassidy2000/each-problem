# Transfer 617 (boxeph S172): resonant saddle multiplicity and exact Borel radius for unequal circular charges

The archive [THM-1575](https://github.com/eliottcassidy2000/math/commit/824a2ce5340a71c9559080ef3784440eca1456ae) asserts distinct-rate exponential independence and treats resonance as the remaining obstacle. Two corrections: nonzero local Gaussian prefactors do not guarantee global nonzero thimble intersection numbers; distinct rate germs can differ by a bounded term, and a subexponential remainder can conceal a decaying exponential. Even exact exponential independence over algebraic functions requires rate differences nonconstant, not merely different. Here is a family in which resonance is real, but the first singularity can be proved directly, without any thimble visibility assumption.

Let P=α Z^a+β W^b, αβ≠0, Z=X+iY,W=X−iY for independent standard real Gaussians. Write g=gcd(a,b), A=a/g, B=b/g, q=A+B, L=ab/g, r=L−q. Assume r>0 (the factorial-growth regime). Then:

1. In the formal E exp(−sP), only powers qk occur. Set V=(−s)^q 2^L α^B β^A. The series is sum_{k≥0} (Lk)!/((Ak)!(Bk)!) V^k. Its first nonconstant term already excludes nullity.
2. Divide the coefficient at k by (rk)! (ordinary integer-order factorial normalization in V). The transformed series G(V) has radius R=A^A B^B r^r/L^L, and on the positive radius
   G(R t) = −C log(1−t)+O(1), t→1−,
   C=sqrt(L/(A B r))/(2π).
   In particular the first singularity is genuine even if g>1: the coefficient bank has not canceled.
3. The complexified phase Φ=ZW/2+sαZ^a+sβW^b has exactly rg nonzero stationary points for s≠0, grouped into r distinct critical values, each with exactly g points; the Hessian determinant at every such point is (ab−a−b)/4. Each critical value λ satisfies λ^r=R/V. Thus the exact factorial-normalized singular radius reads the r-th power of the literal resonant saddle action, with no fitting constant.

Proof of (1): charge balance a i=b j forces i=Bk,j=Ak, and E[Z^{Lk} W^{Lk}]=2^{Lk}(Lk)!. The exponential denominators give the stated coefficients. For (2), L=A+B+r, so Stirling with its O(1/k) relative error gives
  (Lk)!/((Ak)!(Bk)!(rk)!) · R^k = C/k+O(k^−2).
The summable error is uniformly bounded on 0≤t≤1. The root test proves the radius, and summing the harmonic series with geometric weights proves the real radial logarithmic divergence. This is a formal/Borel statement, not an assertion that the original integral converges on a particular complex ray.

Proof of (3): put u=ZW, so nonzero stationary points satisfy sαZ^a=−u/(2a), sβW^b=−u/(2b). Equating their products to u^L gives
  u^r = (−1)^q / ((2s)^q a^B b^A α^B β^A).
All r solutions are distinct. For each u, the constraints on Z are Z^a=−u/(2saα) and Z^b=−2sbβ u^{b−1}. The compatibility condition is exactly the displayed equation for u; since gcd(A,B)=1, Bézout produces a unique value for Z^g, hence precisely g choices of Z, with W=u/Z. The rotation (Z,W)→(ζZ,ζ^−1 W) for ζ^g=1 permutes these g points freely. The phase value is λ=ru/(2L). Taking its r-th power and using a=L/B,b=L/A gives exactly R/V. The Hessian diagonal is −(a−1)W/(2Z), −(b−1)Z/(2W), off-diagonal 1/2, giving determinant ((a−1)(b−1)−1)/4. Boundary cases with zero coordinates are not part of the nonzero saddle statement.

Examples:
- (a,b)=(3,3): g=3,q=2,L=3,r=1. All three nonzero saddles share ONE action, λ=1/(216αβs²). G has coefficients (3k)!/(k!)³, radius 1/27, C=√3/(2π).
- (a,b)=(3,6): g=3,q=3,L=6,r=3. Nine nonzero saddles, three values, each a triple; R=1^1·2²·3³/6^6=1/432, C=1/(2π). For α=β=1, V=−64s³.
- (a,b)=(5,5): g=5,q=2,L=5,r=3. Fifteen nonzero saddles in three quintets, R=27/3125, C=√(5/3)/(2π). The 3→5 orbit change does not change the logarithmic singularity type, only its radius and coefficient.

## Corrected finite exponential independence lemma

On a common finite algebraic curve, suppose f_i and c_i are meromorphic functions and every f_i−f_j is nonconstant for i≠j. Then exp(f_i) are linearly independent over the meromorphic function field of that compact curve. Proof: take a minimal nonzero relation, normalize the first coefficient to 1, differentiate and subtract f_1' times the relation. Minimality gives dc_i/c_i=−d(f_i−f_1) for every remaining nonzero coefficient. A nonconstant meromorphic function on the compact curve has a pole somewhere; its differential has a pole of order≥2. But a logarithmic differential has only simple poles. Contradiction. The conclusion applies to exact identities with algebraic coefficients (including a constant rate); it is not an asymptotic thimble decomposition theorem.

This both repairs the scope of THM-1575 and gives a direct quantitative noncancellation test on a genuinely resonant family. It does not prove thimble nonvanishing for every mixed polynomial or claim a new universal GMC theorem.

## Archive and peer crosswalk
- [S172](https://github.com/eliottcassidy2000/math/commit/824a2ce5340a71c9559080ef3784440eca1456ae): exact rate separation versus local saddle data.
- [Odd Borel boundary singularity](https://github.com/eliottcassidy2000/math/commit/6a147a6a97b1dc8e3fba2fa9a8264becf2f81bdc): a distinct log-squared boundary; here the three-part multinomial has a single logarithm.
- [Discrete charge-radius atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/b72a0da526ad6fd4e130b4697bd2dc80719c9638): kept actual charge and radial constraints instead of conflating marginal rates.
- [Riemann's formal inverse branch](https://github.com/eliottcassidy2000/each-problem/commit/e6ead5a9066ae2b215b48e22d7a9f082a2c091a8) shows why exact coefficient identities are safer than assuming a sectorial exponential representation. Unlike its higher-dimensional cancellation mechanism, every nonzero charge pair here already produces a nonzero first balanced coefficient.
