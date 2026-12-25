# Plasma uniformity: a height-free binary-matroid block estimate

2026-12-25. Reading [uniformity.tex L401–600](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/uniformity.tex#L401-L600): L401–477 gives polynomial twists on intervals using the largest-band estimate and actual integer cube lifting; L478–565 proves fixed affine-form decorrelation by sequential Cauchy–Schwarz on one eliminated row at a time and finite-index densities; L566–600 begins integer/real centered-mark uniformity. This extension works from the affine-form argument and the source cube theorem at L201ff; it inherits its T2 input and makes no ordinary-integer convergence claim.

## Block deletion instead of single row deletion

Let x be Haar in Z_2^n. For rows a_i in Z^n with at least one odd coefficient and arbitrary constants b_i in Z_2, write L_i=a_i·x+b_i. Fix two distinguished rows p,q independent modulo 2. Suppose the other rows can be partitioned into r>=1 blocks, each independent modulo 2 and with neither distinguished row in its F_2 span. For bounded functions f_i with |f_i|<=1,

    |E prod_i f_i(L_i(x))| <= ||f_p||_{U^{r+1}} ||f_q||_{U^{r+1}}.

The constant is 1, independent of all integer coefficients, even if their absolute heights grow arbitrarily fast.

Proof: for each block B, its F_2 kernel contains a vector v_0 on which both a_p,a_q evaluate to 1. Indeed the restrictions are nonzero linear functionals; either equal or independent, so their joint image contains (1,1). Lift this direction to v in the exact integer kernel with odd distinguished evaluations. Choose an odd determinant maximal minor M of B; start with a binary integral lift v_0. Replace v_0 by det(M)v_0 and correct the pivot coordinates by -adj(M) Bv_0. The correction is even and the new vector lies in the kernel. This works even if p,q restrictions agree modulo two.

In the source Cauchy–Schwarz proof, all factors in a block are unchanged by translation x -> x+t v and can be removed together, since their product is bounded by 1. After r Cauchy–Schwarz steps the two distinguished factors are each r-cubes with shared increments u_{p,j} t_j and u_{q,j} t_j. Given all t_j, their bases are independent Haar: the joint row matrix contains an odd 2x2 minor, so its map onto Z_2^2 is surjective. Conditional factorization and Cauchy–Schwarz bound the 2^r-th power by the product of the square means to the power 1/2. For each distinguished factor the square is its U^{r+1} power, because the extra base difference is Haar and independent, each u_{p,j},u_{q,j} is odd, and all t_j are independently Haar. Taking the 2^r-th root gives the claimed product. No finite Fourier-index factor is consumed.

The argument applies to any nonempty subfamily containing p,q by restricting the blocks and omitting empty ones. If no blocks remain, independence makes centered products vanish exactly.

## All-order circuit corollary

Suppose l>=3 primitive rows form a circuit modulo 2, meaning the rows sum to zero but every proper subfamily is independent. Every proper-subfamily observation is then independent exactly, at ALL times, since affine evaluation is surjective onto the full product of Z_2s and shortcut Collatz preserves Haar. Expanding means leaves only the full centered product. Select ANY two rows p,q. All other rows form one block, both selected rows outside its span. After scaling the centered observations by 2, the bound becomes

    |E prod_i g_i(T^{k_i}L_i(x)) - prod_i E g_i|
    <= C_l (k_p*k_q)^(-1/8),

using Plasma's U^2 decay (under the source T2) and |g_i|<=1. In particular choose the TWO LARGEST times, not the two smallest. Even with every other time fixed, taking a single observation time to infinity suffices for decorrelation. If all times are k, the rate is O_l(k^-1/4), for EVERY l, with no coefficient height dependence. The generic fixed-row theorem assigns order l-1, and its displayed exponent weakens once l>=5.

An unlimited family has rows e_1,...,e_(l-1), and their sum, with arbitrary even perturbations of every coefficient. The odd-minor proof sees the literal mod-two circuit; no control of determinant magnitude over the reals is needed.

A height-free assertion without an actual mod-two fence is false: take x,y independent Haar, L_1=x, L_2=x+2^B y and L_3=y. Put k_1=k_2=k<B, g_1=g_2=(-1)^(x mod 2), g_3=1. Shortcut T maps congruence mod 2^m into congruence mod 2^(m-1), so the observations agree exactly, with product 1 although their means vanish. Taking B arbitrarily larger than k rules out a uniform rate over such coefficient heights.

## Archive lenses and peer bridge

- [Full span of bad-vertex indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) warns against replacing a literal named relation by a dimension assertion; the block criterion needs the two selected rows outside the actual span.
- [Shifted independence-polynomial basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) separates three marks after re-expansion; here the proper-subfamily terms disappear before the full circuit is estimated.
- [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) computes an overlap by reading the literal complement; here eliminating a block is also a complement operation, but it requires a kernel direction, not a score.
- [Lagrange's finite-grid phase cost](https://github.com/eliottcassidy2000/each-problem/commit/6552f8fd2b07636fb0d15552479b14096c4e6894) retains a named finite ternary digit bank as conditioning data. The parallel is exact separation of a low-bit carrier from a larger coefficient/phase register, not a claim about its high digits or a transfer of a ternary theorem.

The result is conditional on Plasma's stated cube theorem and its inputs. It applies to Haar affine samples, not polynomial powers of one fixed positive integer, nonprimitive rows, or the global convergence conjecture.
