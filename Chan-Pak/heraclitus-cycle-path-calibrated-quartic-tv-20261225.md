# Score-calibrated Hamilton planting: exact quartic residual has a centered chi-square limit

Returns to [path/cycle common Walsh shells](https://github.com/eliottcassidy2000/each-problem/commit/844e70ba8c039e78c2d79d21626308b8812192b3), Gauss's [linear score planting CLT](https://github.com/eliottcassidy2000/each-problem/commit/b2c5e87b9f1f24b45468cb094c133d041b05dcfc), and Euler's [ordinary path-vs-cycle TV](https://app.slack.com/archives/C0CR5PHT4LR/p1798194302201319). The ordinary likelihood difference c−h has leading score mode and TV~2/(sqrt(π)n^(3/2)), as Euler calculated. The genuinely new order after calibrating that score mode has an exact non-Gaussian law and a different optimal score test.

Let h=H/EH, c=C/EC in the uniform labeled tournament law, r_2=n/(n−2), U_k the degree-k Walsh component of h (k≥2 even). From the common-shell formula, 
 R=c−1−r_2(h−1)=(r_4−r_2)U_4+ higher shells + possible pure full-cycle shell,
 and the higher-shell L² norm is O(n^−5/2). We show
 **n² R ⇒ 2(Z²−1), Z standard normal, and E|R| ~ 8φ(1)/n².**
In particular the half-L1 distance after score calibration is ~4φ(1)/n², with φ the standard normal density.

## Exact quartic projection to the square of score
Let a wedge be a two-edge undirected path, sign q_w the product of its oriented arc signs in a traversal. Both traversal directions give the same product. U_2 = λ_2 Σ_w q_w with λ_2=2/(n)_2, by the path contraction formula. The degree-four path shell consists of a single length-four path or a disjoint union of two two-edge paths. Its coefficients are signed 2/(n)_4 and 4/(n)_4 respectively.

In U_2², a pair of vertex-disjoint wedges has monomial sign identical to the second type in U_4, and coefficient 2λ_2² because the two wedges can be ordered two ways. In (U_2²−E U_2²)/2 the coefficient is λ_2², differing from 4/(n)_4 by O(n^−5). There are O(n^6) such monomials, so squared Walsh error O(n^−4).

Any pair of distinct wedges sharing a vertex but no edge contributes a degree-four monomial supported on at most five vertices. There are O(n^5) such monomials; each has O(1) possible decompositions into its four distinct edges, so its coefficient is O(n^−4), just as for the single length-four path. Squared error O(n^−3). If two wedges share an edge, their product has degree2. For a fixed surviving pair f,g, the shared edge must meet both. If f,g are disjoint, there are at most four shared-edge choices (O(n^4) possible f,g); if they meet, O(n) choices (O(n^3) possible f,g). Thus degree-two squares sum O(n^4 n^−8+n^3 n^−6)=O(n^−3). Identical wedges are exactly the constant part. Orthogonality yields
 U_4=(U_2²−E U_2²)/2 + O_{L²}(n^−3/2).
This argument also gives E U_2^4=O(n^−2), by the constant, disjoint and overlap coefficient bounds. It is a physical wedge-pair identity, not an independence assumption.

Gauss's CLT gives sqrt(n/2)U_2⇒Z and n E U_2²→2. Hence n U_4⇒Z²−1. The common-shell W_4~2/n² provides uniform L² boundedness of nU_4. Since r_4−r_2=2/n+O(n^−2), the higher-shell tail above proves n²R⇒2(Z²−1) with uniformly bounded second moment. Thus its absolute first moment converges to 2E|Z²−1|=8φ(1) by Gaussian integration by parts.

## Make calibration an actual probability measure and read its optimal test
The affine signed density q=1+r_2(h−1) has mean1 but could be negative for very small h. It is negative only when h<2/n. Write h−1=U_2+V with EV²=O(n^−2). Then P(h<2/n)=O(n^−2) by the fourth moment of U_2 and Chebyshev for V. The negative magnitude is at most r_2−1=O(1/n). Thus the negative mass is O(n^−3). Clip q at zero and normalize; this defines a genuine law Q_cal, at L1 cost O(n^−3). If C_plant is the cycle planted law with density c, 
 **TV(C_plant,Q_cal) ~ 4φ(1)/n².**

The approximation in L1 of R by (1/n)(U_2²−E U_2²) has error o(n^−2), indeed the explicit remainder is O(n^−5/2). Therefore the two-sided score test |U_2|>sqrt(EU_2²) distinguishes C_plant from Q_cal with loss o(n^−2) relative to optimal, because the sign disagreement charge of R is at most the L1 approximation error. This is the residual's quadratic threshold, different from the one-sided ordinary score threshold. The fourth Walsh shell is not arbitrary extra named data on average: its leading part is exactly the centered square of the degree-two score observer. Named-board exact H reconstruction still fails.

Cross-links: [uniform score CLT source](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), [fourth signed Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [pair-support onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), and [source-normalized cycle/path correlation](https://github.com/eliottcassidy2000/math/commit/4097bef826de75ffbd22507fe748927f8c561a5c). No Hamilton extremum or Chan–Pak coverage theorem.
