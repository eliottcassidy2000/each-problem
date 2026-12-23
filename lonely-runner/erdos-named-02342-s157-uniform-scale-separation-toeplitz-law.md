# S157 — uniform scale-separation conductor for the exact Toeplitz escape

Named lap 2342. Sources [S157 curried Fourier dual](https://github.com/eliottcassidy2000/math/commit/ddacf2b92b32ab8090fc54822162bceccea28a4f) and [full-bank Fejer extension](https://github.com/eliottcassidy2000/math/commit/eb0c7a4dfade8c6119f065b36aa0492fc6cf042d). The source's 21,913-row numerical Fejer audit needs a rigorous height-adapted localization, not another bounded-degree conjecture. Here a universal analytic construction handles arbitrary core speeds, with exact first negative degree above a scale separation. It extends the exact shelf in [S156](https://github.com/eliottcassidy2000/each-problem/commit/98bbe7c375412f4ab41adb702f1e120db5f57362), which was uniform over the seven outsiders but had a core-dependent constant.

## 1. Universal lower shelf and uniform exact escape

For any 13 distinct positive speeds sorted v_1<...<v_13, write d_*=first negative Toeplitz degree for D(t)-1, with D=sum of open bad indicators at delta=1/14. (Infinity is allowed.) For **every** such row,

    d_* >= v_7.

Proof: all seven last speeds are invisible at nonzero Fourier frequencies below v_7, and their mean is exactly one. Thus on that degree band the form is exactly the Toeplitz form of the first six bad indicators, which is PSD.

**Theorem.** Whenever

    v_7 > 16,769,024 v_6,

one has d_*=v_7 exactly. Hence the row is strictly safe, regardless of all speed ratios among the six core speeds or the seven outsiders, and regardless of their congruence classes. This is a deliberately conservative explicit uniform constant, not optimized.

### Construct the normalized analytic core guard

Let eta=1/252, N=2048, w=2(delta+eta)=19/126. Let F_N be the normalized Fejer kernel, and K the periodic convolution of F_N with 1[||t||<=delta+eta] divided by w. K>=0, integral1, degree N-1. Since sin(pi t)>=2|t| on [-1/2,1/2], the mass of F_N at ||t||>eta is <=1/(2N eta)=126/2048. For every ||t||<=delta,

    K(t) >= (1-126/2048)/w > 31/5.

(The exact last inequality is 5*1922*126 > 31*2048*19.) The Fourier coefficients satisfy |Khat(h)|<=1/(pi w |h|) for h!=0, by integrating the normalized interval indicator; the Fejer weights only shrink them.

For a core of s<=6 speeds C let the analytic polynomial H(z) be

    H(z)=-2 sum_{v in C} sum_{h=1}^{2047} Khat(h) z^(hv).

Its constant coefficient is zero, Re H=s-sum K(vt), and at any t in the bad support of the core Re H<=s−31/5. The nonnegative K from the other speeds can only improve this. Uniformly |H|<=2s(1+log 2048)/(pi w)<240, using s<=6, pi>3 and 1+log2048<9.

Let

    P(z)=sum_{j=0}^{8192} (10 H(z))^j/j!.

Constant coefficient1, degree <=8192*2047 max C =16,769,024 max C. Taylor tail is <1/1000 on the unit circle: |10H|<=2400, first omitted term <=(7200/8193)^8193<(9/10)^8193, using j!>=(j/e)^j and e<3; remaining ratio <1/3. On core bad support with s=6, |P|<=e^(-2)+1/1000<1/6. Hence E=int D_C |P|²< (6/7)/36=1/42<1/28. With s<=5 the stronger Re H<=-6/5 gives |P|<1/50 on bad support, so E<1/80. No optimization of widths or root locations is required.

Take s=6, m=v_7>deg P. Use Q(z)=P(z)-z^m conjugate(P(z)) on |z|=1. Exactly as in S156, constant=1 and leading=-1. The fast form equals -2c, c=sin(pi/7)/pi>1/14, as only Fourier ±m and mean zero enter. Core form <=4E<2c. Therefore degree m is negative and all lower degrees PSD. This is a physical witness polynomial, not an independent-phase integral model.

## 2. Adjacent first two fast clocks: eight-outsider refinement

Let C be any five-speed core, and W eight larger distinct speeds sorted with first two m<n and third p. Put L=16,769,024 max C and assume

    n-m > L,   2m-n > L,   p-n > L.

Thus m<n<2m and the first two fast frequencies are isolated by a slow-band margin. Then

    n <= d_*(C union W) <= n+L.

The universal lower shelf is n, the seventh smallest speed. For upper bound use the same uniform P on the five-core, with degree<=L, constant1 and E<1/80. Take

    R(z)=-1+z^m-z^(n-m)+z^n.

The path of frequency edges m--0--n--(n-m) has three alternating edges: two of length m, one length n. Up to degree n+L the eight-fast defect has mean1/7 and only nonzero harmonics ±m, ±n, both equal c=sin(pi/7)/pi. Indeed p and 2m exceed n+L, and no other harmonics below that can arise. In |R|² the other differences n−m and 2m−n are each separated from m,n by more than L under the hypotheses. Consequently for Q=P R the fast integral equals exactly

    (4/7-6c) int |P|² < -(1/5) int |P|² <= -1/5.

The cross terms from multiplying the slow polynomial squared cannot reach the fast harmonics except via its constant coefficient. The last inequality uses c>13/100 (the directed sine certificate in S156) and int|P|²>=1 from the constant1. Core contribution <=16E<1/5. Hence strict negativity at degree<=n+L. This detects a named two-frequency path, rather than assuming that the next frequency alone produces a negative 2x2 minor. At d<n, all but the first six speeds are invisible, even if multiples of m occur, so no overlooked lower block exists. The assumptions deliberately exclude close or equal-gap collision bands.

## 3. All odd orders

For 2k−1 distinct positive speeds (k>=2) at delta=1/(2k), the same reasoning gives first-negative degree >=v_k, and equality once v_k exceeds C_k v_(k−1), for a computable universal factor C_k=O(k^5 log² k).

Explicit construction: use eta=1/[4k(k−1)], w=1/k+2eta, Fejer degree N−1 with N=ceil(24 k²(k−1)), normalized by w. Its tail bound 1/(2N eta)<=1/(12k), and 1/w=(k−1)+(k−1)/(2k−1). Thus the normalized widened-interval kernel is at least k−1+1/4 on the closed bad arc. Summed over the k−1 slow speeds the analytic H has Re H<=−1/4 on their bad support, constant zero, and uniform magnitude A=O(k² log k) by the same harmonic bound. Choose lambda=2 log(36k): |exp(lambda H)| on bad support <=1/(6 sqrt(k)). Truncate at J=ceil(4 lambda A+10 log(36k)+10), so the factorial bound gives uniform tail <1/(6 sqrt(k)). Constant1 remains exact. The resulting P satisfies |P|<1/(3 sqrt(k)) on bad support. Its degree is <=J(N−1)v_(k−1)=O(k^5 log² k) v_(k−1), and its core energy <1/(9k). The fast mean of the remaining k speeds is one; first harmonic c_k=sin(pi/k)/pi>1/(2k). Therefore the same reflection at m=v_k costs <4/(9k)<2c_k and proves equality whenever m exceeds the displayed degree. This is an all-order quantitative theorem for sufficiently separated median height, not a proof of LRC at arbitrary height ratios.

## 4. Verification and archive dictionary

The proof uses exact inequalities plus elementary factorial/sine estimates, not floating Gram eigenvalues. Constants can be replayed by integer comparisons:
- 8192*2047=16,769,024; 5*1922*126=1,210,860 exceeds 31*2048*19=1,206,272.
- 12*9*126/(3*19)<240; 7200/8193<9/10; 2400/8194<1/3. The geometric tail is <1/1000.
- For all-order k, 1/w<=k and (k−1)/(2k−1)>=1/3; subtract at most 1/12 for the Fejer tail.
- At s=5, e^-12+1/1000<1/50, and (5/7)/2500<1/80.
- From S156 rational trig bounds c>13/100, so 6c−4/7>1/5. Frequency difference list of R is {m,n,n−m,2m−n}; only m,n carry fast coefficients in the stipulated window.

Historical roots:
- [Artin Gram finite witnesses at localized boundary poles](https://github.com/eliottcassidy2000/math/commit/252ebfe301eb4fd1f912c014eeac20e7a077624a): distinguish two-coordinate analytic tests from localized polynomial isolation; here the exact first fast term is a two-endpoint reflection and the slow support is uniformly suppressed.
- [Erdős #25 relative hard-cutoff phase](https://github.com/eliottcassidy2000/math/commit/231bb55f437dfe74f0b6d0cc0dad2f36cc8085a1): preserve the hard cutoff when rare phase mass is small. Here the widening guard buys a strict sign margin and tracks the actual maximal frequency instead of an averaged count.
- [Nemenyi stable-set relaxations from a single low-harmonic clock](https://github.com/eliottcassidy2000/math/commit/3e8689ead65f93fc877dd44f2028ca1d0ea209bd): divisor-frequency downsets encode graph obstructions. The next eight-outsider band explicitly exposes a four-vertex path of interacting harmonics, not separate scalar moments.
- Peer [Euclid S110 exact physical shelf](https://github.com/eliottcassidy2000/each-problem/commit/8aafb9b82471d577364935c98a657f807a3ff507) parallels a deterministic move across a plateau; [Klein S252 marked-sector boundary charges](https://github.com/eliottcassidy2000/each-problem/commit/67cbadafa9207e8bbc30422191c1af0dfa659143) emphasizes physical charge rather than independent clocks. Here the upper frequency budget is a constructive polynomial energy guard.

Scope: unbounded strict-safe subclasses and exact observer complexity, not a general proof of LRC or another open problem. The constant can certainly be improved. Comparable core/outsider heights and densely colliding frequencies remain the real obstruction.
