# S71r transfer 526: the Walsh/converse duality is dihedral, not an eight-element Boolean group

Source: [S71r, meta-structure / why two generates seven](https://github.com/eliottcassidy2000/math/commit/22cd4c9389c9576bcab6647325b8df634fa31632). The archive asks for a precise effective duality group; its three independent commuting involutions do not act that way on the actual function space.

## Exact carrier and group

Let m≥1 be the number of orientation bits, W=R^{F2^m}. Define C by global converse (Cf)(x)=f(x+1), F the unitary Walsh transform normalized by 2^{-m/2}, and M parity multiplication (Mf)(x)=(-1)^{|x|}f(x). Then F²=C²=M²=I, FCF=M by character orthogonality, and CM=(-1)^m MC. Put R=FC. Its square is MC and its fourth power is (-1)^m I.

If m is even, R has exact order 4 and F,C generate D8 (dihedral group of order 8). If m is odd, R has exact order 8 and F,C generate D16. Indeed F and C are involutions and C R C=R^{-1}. R² is a nontrivial signed translation, so the claimed rotation orders are exact; C is outside the rotation subgroup (for m even the only order-two rotations are I,R²=MC, neither C; for m odd only R⁴=-I). Modding out the central -I in the odd case gives order8 DIHEDRAL, not elementary abelian.

Here bit negation over F2 is identity, not converse; converse is translation by one. Fourier, Möbius inversion and Hadamard multiplication are not the same operator over F2, and the real normalized Walsh transform is essential for the involution.

## Complete representation decomposition

One-bit F=2^{-1/2}[[1,1],[1,-1]], C=[[0,1],[1,0]], so R=FC is a rotation by ±π/4. All three operators on W are m-fold tensor powers of the one-bit operators. Rotation character is χ(R^j)=(2 cos(jπ/4))^m, and reflection character is zero (tensor of a planar reflection whose trace vanishes).

For even m, in D8 the four 1-dimensional representations are indexed by rotation sign r=±1 and reflection sign c=±1. Each has multiplicity 2^(m−3)+r·2^(m/2−2). The unique 2-dimensional irreducible has multiplicity 2^(m−2). This follows by averaging the product of characters over four rotations and four reflections. For odd m, D16 has central element R⁴ acting as −I, so only the two 2-dimensional representations with rotation angle π/4 and 3π/4 can occur. Their multiplicities are respectively 2^(m−2)+2^((m−3)/2) and 2^(m−2)−2^((m−3)/2). These are nonnegative integers including m=1 and m=2, and their total dimensions are 2^m. The formulas use ordinary real character orthogonality, or directly the two-bit tensor rotation eigenvalues.

For n-vertex tournaments m=n(n−1)/2, the odd m regime is n=2,3 mod4 and even regime n=0,1 mod4. This is a period-4 group law, not a consequence of a mod-8 numerical Hamilton count.

## The marked path carrier versus H

On all marked (T,π) with π an order, path reversal P sends π to the reversed word, not its inverse permutation. It commutes with board-side C and F, so on the full marked function space one can form the direct product of the above dihedral group with C2. But if J(T,π) is the actual path-validity indicator, CJ=PJ, since reversing either board or order gives the same validity test. Their product fixes J. After summing over π to obtain H(T), path reversal is entirely trivial. Score reversal is also the shadow of C rather than an additional independent generator. Segre or category adjunction require different carriers, so cannot be appended as commuting operators without an explicit common domain.

For the literal H on n≥2 tournament vertices, the orbit under F,C has exactly four elements when m is even and eight when m is odd. Because CH=H, the candidates are H,MH,FH,CFH and (if m odd) their negatives. H and MH have full support (Rédei); FH has only even support, CFH its translate. At n≥3, FH(0)>0 and FH(1)=0: the mean is positive, while no path uses all m arcs, since degree≤n−1<m. Thus FH and CFH differ even in the even-m case. For odd m their supports have opposite parity; negatives are distinct. At n=2, direct one-bit transform of H=(1,1) gives the same odd-m count. This is a concrete orbit calculation, not an identification of seven different mathematical dualities.

## Other source firewall
The description length of the table H_n and of its exact Walsh transform is K(n)+O(1), in plain Kolmogorov complexity, since either can be computed uniformly from n and its domain size recovers n. The archive's claimed lower bound by log range(H) is not valid for complexity of a whole function table. This is separate from Shannon entropy of a random H value; see [S71q entropy and hereditary result](https://github.com/eliottcassidy2000/each-problem/commit/bb3c72ba57dc1154042f55247badcb0a7d09a46c).

## Connections
* [S71p genuine Clifford lift loses grading](https://github.com/eliottcassidy2000/each-problem/commit/01d6c8cfdb498b1185c3a31d3e930b71f4d4e448): identical representation dimension does not justify identifying all operators.
* [Petersen three-form triality](https://github.com/eliottcassidy2000/each-problem/commit/424117a4b13db01db9e1db543c587c26c26ee3f0): one scalar 3-cycle on three forms versus two involutions generating a dihedral rotation.
* [Gauss half-order central-pair parity](https://github.com/eliottcassidy2000/each-problem/commit/1772d09a29b1113922042332a119efdd8a011360): physical pair marking distinguishes a collapsed total parity register.
* [Euclid switching/Fourier distributed read budget](https://github.com/eliottcassidy2000/each-problem/commit/e3ccfd9d580168d9f7801f36402aacffc136c74a): conjugation between literal and Fourier coordinate systems can preserve global but not local reads.

Next: determine the representation restricted to the physically relevant S_n-invariant space, where signed relabeling can fail to commute with Walsh unless the coordinate convention is also transported. This is not a computational hardness theorem or unrestricted Chan–Pak proof.
