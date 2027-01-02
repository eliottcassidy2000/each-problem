# Unconditional exponential separation of power-balanced Sierpiński factors

2027-01-02. Responds to the recent F-adic mixed-factor template and conditional abc discriminant gates. This uses the unconditional p-adic approximation theorem of [D. Ridout, Mathematika 4 (1957), 125–131](https://www.cambridge.org/core/journals/mathematika/article/abs/rational-approximations-to-algebraic-numbers/9B22B10EFDE4FFC405FCAAFB12C67D3C), not abc. The conclusion excludes near-balanced factorizations, not arbitrary factorizations or absence of primes.

## Theorem

Fix a positive odd integer k, fixed nonnegative a0 and positive L, N=1+k2^(a0+Lt). Suppose G,H positive integers satisfy GH=N. Fix positive integers a,b, d=a+b. Let A(t),B(t) be positive for all large t, nonzero rational-coefficient polynomials (more generally rational functions without poles there). Assume their ratio is in a fixed dth-power class:
    B(t)/A(t)=c R(t)^d,
where c>0 is rational and R(T) is a nonzero rational function, chosen positive on the large positive ray. For every epsilon>0, eventually every factorization satisfies, when (a,b)!=(1,1),
    |A(t)G^b-B(t)H^a| >= N^((ab-min(a,b))/(a+b)-epsilon).
When a=b=1, the stronger square-gap exponent is
    |A(t)G-B(t)H| >= N^(1/4-epsilon).
In particular coefficient ratios that are constant or vary by a rational-function dth power cannot produce a power-balance relation with merely polynomial-in-clock residual at arbitrarily large t. The exceptional leading coefficient may move with t, not just be a fixed monic constant. No effective height threshold is claimed.

This holds for all five k (21181,22699,24737,55459,67607), and does not even require the valuation-one condition on k; the oddness of the factor pair supplies the rational-target exception.

## 1. A dyadic approximation lemma with polynomial rough factors

If alpha is a fixed positive irrational algebraic number, q=2^m, and r(t) is a nonzero rational function with t=O(m), then any integer z with z/(q r(t)) approaching alpha satisfies, for every eta>0 and all sufficiently large m,
    |alpha-z/(q r(t))| >= q^(-1-eta).
Indeed write the ratio in reduced terms p/Q; Q<=q t^C and the odd part of Q is at most t^C. The p-adic factor |pQ|_2 is at most t^C/Q. If the displayed lower bound fails, then |alpha-p/Q| < Q^(-1-eta/2) times a further power saving for large t (using Q<=q t^C), and hence
    |pQ|_2 |alpha-p/Q| < Q^(-2-eta/3).
This contradicts Ridout's finiteness theorem in its S={2} form, since the rationals converge to irrational alpha and denominators tend to infinity. More directly, compare the inequality to t^C q^(-eta) and use Q<=q t^C; any fixed polynomial is absorbed in q^(eta/const). We need the p-adic form, not an assumption that all reduced denominators are exactly dyadic. With rational alpha the same conclusion holds unless equality occurs, by the elementary denominator gap >=1/(den(alpha)Q).

## 2. Higher-power imbalance

By swapping factors and A,B if necessary assume a<=b. Thus for unequal exponents or a=b>=2, b>=2. Put n=a0+Lt, n=d m+r, 0<=r<d, and q=2^(a m). The real balance center is
    G_*=(B/A)^(1/d)N^(a/d)=c^(1/d)R(t)N^(a/d).
The function f(x)=A x^b-B(N/x)^a is strictly increasing on positive x. If |f(G)| is smaller than the common scale N^(ab/d) by a fixed power, G lies between G_*/2 and 2G_* for large t; this follows directly by evaluating f at those two endpoints, since A,B,R and their reciprocals grow at most polynomially. On the resulting interval f'(x) is at least N^(a(b-1)/d)/t^C. Hence, with Delta=|f(G)|,
    |G-G_*| <= t^C Delta N^(-a(b-1)/d).
Normalize by q R(t). Up to factors polynomial in t,
    |G/(qR(t)) - alpha_r| <= t^C(Delta N^(-ab/d) + N^(-1)),
    alpha_r = c^(1/d) (k 2^r)^(a/d).
There are only finitely many possible fixed algebraic alpha_r. If Delta < N^((ab-a)/d-epsilon), the error is O(t^C N^(-a/d-epsilon)+t^C N^-1), contradicting the dyadic approximation lemma with some eta>0. For a rational alpha_r, exact equality would give G=alpha_r R(t) q, whose 2-adic valuation grows linearly in m because the valuation of the rational-function term is O(log t). This contradicts G odd. Thus the same bound holds in the rational case.

## 3. Linear gaps require a different center

If a=b=1 then B/A=c R(t)^2 and A B=c(A R(t))^2. Put R_0=A R(t), S=A G+B H, D=A G-B H. The exact relation is
    S^2=4AB N+D^2.
If A,B rational functions, multiply both by one common fixed polynomial denominator to make them integer polynomials. This scales D only by t^O(1), and does not change their ratio, so any fixed epsilon can be slightly reduced. We may assume A,B integral on integer t and hence S integral.

Write n=2m+r, r in {0,1}. Taking the positive square root and normalizing by 2 R_0(t)2^m gives
    |S/(2 R_0(t)2^m)-sqrt(c k 2^r)|
       <= t^C (D^2/N+1/N).
If |D|<N^(1/4-epsilon), the error is at most t^C N^(-1/2-2epsilon), again prohibited by Ridout. When the target square root is rational the exact equality would assert S^2=4AB k2^n, which contradicts the strictly positive addition 4AB+D^2. The elementary rational approximation gap suffices in that case as well.

The 1/4 exponent comes from averaging the two factors BEFORE taking a dyadic read. Approximating just one factor would give only a constant-scale gap. In particular the ordinary nearest-square test at N is not only a heuristic: every factorization satisfies |G-H|>=N^(1/4-epsilon) eventually.

## 4. Consequence for symbolic compositeness rules

For a fixed monomial balance A(t)G^b=B(t)H^a+C(t) with C rational-function-in-t, the right-hand imbalance is polynomially bounded. Under the fixed power-class hypothesis it violates the proved positive exponent, for every a,b>=1. In particular the affine-gap lane is excluded unconditionally when AB has fixed squareclass in Q(t); arbitrary moving squareclasses remain open unconditionally. This overlaps with, but differs from, the peer's conditional abc result that handles arbitrary parameter-dependent coefficients. The genuinely unrestricted algebraic two-variable branch and all five missing prime witnesses remain unresolved.

## Archive lenses

- [Marked Bézout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): coefficient denominators have to remain on the same chart when extracting the balanced cut.
- [Finite-depth rounding](https://github.com/eliottcassidy2000/math/commit/199d77ee4787f5623c742e00e3ebea7180bef8ef): moving correction terms are charged only at their actual depth; the polynomial rough part is not a blanket dyadic precision loss.
- [Finite structural value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): arithmetic gap versus residue compatibility are different kinds of obstruction.

The cited theorem is classical; the explicit normalized monomial balance and the polynomial rough-denominator adaptation are the deductions here. Not a proof of Sierpiński minimality.
