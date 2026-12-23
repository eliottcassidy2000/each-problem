# Nov 6 opus S84: linear energy for collision windows up to 0.4115n

Source [THM-4890 micro/macro collision balance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4890-one-apex-collision-balance.md). The old result gives the exact carry-corrected equality of prefix/suffix lengths, plus the opposite-window-end criterion. We combine this with an injective signed digit-pair register and a superincreasing subset of the common bits. This proves a linear bound on a substantially larger narrow-window sector, without asserting linear energy globally.

Let Y_n be the reduced n-bit words (first1, last0), and let two distinct equal-H words differ on a smallest contiguous window of length w. Use inherited common prefix h of length a, complemented reversed common suffix τ of length s, and internal values x,x'. The balance theorem gives a+s=n−w, and for an ordered difference window with x>x', its first and last signed differences are both +1. Write d_i=x_i−x'_i∈{-1,0,1} on the low-to-high bits, and

    X=Σ_i d_i 2^i >0, Y=Σ_i d_i 2^(w−1−i)>0.

Both X,Y are odd. The inherited window equation is hY−τX=δg+ε up to the harmless choice of signs; δg=g(x)−g(x'), and ε has at most four prescribed values depending on h,τ parity and the window endpoints. For fixed difference vector d, the carry-balance theorem allows at most two (a,s) pairs: a−s is within one of the carry-depth difference, and a+s fixed.

## 1. The paired signed digit register is injective

Two digit vectors d,d' with identical (X,Y) would have a difference polynomial of coefficients in [-2,2], vanishing at2 and at1/2. If the polynomial is nonzero, its top coefficient cannot have magnitude2: lower terms have absolute total at2 at most2(2^j−1)<2·2^j. Thus that coefficient must be ±1. But the root1/2 forces the top coefficient even (multiply by the appropriate power2 and reduce mod2). Contradiction. The pair (X,Y) determines the complete signed difference vector. If it has z zeros, there are exactly2^z ordered (x,x') pairs realizing it: choose either common bit independently at each zero.

## 2. First count without the common-bit filter

Write G=gcd(X,Y). Fix d and a common-bit assignment. Splitting the four endpoint parity options, the linear equation in h,τ has at most

    O(1 + min(2^a G/X,2^s G/Y))
    = O(1 + 2^((n−w)/2) G/sqrt(XY))

solutions; this is just the spacing of integer solutions along an affine primitive line. By injectivity above and Hölder with exponents3 and3/2,

    Σ_d 2^z G/sqrt(XY) ≤ O((2^w)^b0),
    b0=(2+log2(10))/3.

Indeed Σ_d 2^(3z) ≤10^w, and Σ_(X,Y≤Nw) (gcd(X,Y)/sqrt(XY))^(3/2)=O(Nw), Nw=2^w. For the latter, write X=G r,Y=G t with coprime r,t, let m=max(r,t), j=min(r,t), and count at most Nw/m choices of G. The inner sum of (mj)^(-3/4) over j≤m is O(m^-1/2), giving a convergent sum. This alone would extend linear narrow-window energy to γ0 n, γ0=1/(2b0−1)≈.392472.

## 3. Recover the common-bit congruence, not just the window endpoints

Keep the full signed digit vector. At each position i with d_i=0 denote the common bit by z_i, a Boolean variable. The inherited quadratic identity

    g(x)=1+x−(x mod2)−Q(x),
    Q(x)=Σ_(i<j) x_i x_j (2^(j−i−1)+[j=i+1])

gives an exact affine dependence

    δg = constant − Σ_(i:d_i=0) B_i z_i,
    B_i=L_i+R_i+d_(i−1)+d_(i+1),
    L_i=Σ_(j<i) d_j 2^(i−j−1), R_i=Σ_(j>i) d_j 2^(j−i−1).

For an interior zero, L_i,R_i are positive integers, since the signed leading endpoint +1 dominates all smaller signed bits. Successive zero positions i<j satisfy L_j≥2 L_i and R_i≥2 R_j. For gap≥2 they satisfy L_j≥4 L_i−1, R_i≥4 R_j−1: expand the intermediate signed digits and use the final zero. Therefore the ratio R_i/L_i decreases by at least4 between successive zeros.

Apart from at most seven zeros, each falls in a good left group R_i≥2L_i, R_i≥7, or the good right group L_i≥2R_i, L_i≥7. There is at most one zero strictly between the two ratio thresholds, and at most three zeros of each dominant group with dominant integer<7, by doubling. One good group contains at least (z−7)/2 zeros. Select alternating positions within that group, obtaining at least (z−7)/4 positions with gaps≥2. On the left, for selected i<j,

    B_i≥4R_j−2 > 2(1.5R_j+2) ≥2B_j,

since R_j≥7. The right group is the reflected argument. Thus the selected positive coefficients, sorted decreasing, are strictly superincreasing (each exceeds the sum of all later ones). Their subset sums are injective.

The total variation in δg as all common bits vary is O(max(X,Y)). Indeed L_i≤Y·2^(i−w)+1 and R_i≤X·2^(−i−1)+1 by splitting the defining sums of X,Y. Along zero positions L_i doubles and R_i halves, so their totals are at most2(Y+1),2(X+1). The extra adjacent terms total at most2z, also O(max(X,Y)) because L grows by a factor≥2 on successive zeros. Since the window equation requires δg≡−ε mod G, there are at most four admissible residue classes of δg modulo G. For each choice of the unselected common bits, the selected bits have distinct values in an interval of width O(max(X,Y)); consequently there are at most O(max(X,Y)/G) selected assignments meeting the congruence. Let W_d be the number of admissible common-bit assignments. We obtain the exact all-order bound

    W_d ≤ min(2^z, C 2^(3z/4) max(X,Y)/G).

This is the extra arithmetic information that an unmarked strip lattice did not retain.

## 4. Refined narrow-window linearity

Choose θ=7/10. Interpolating the minimum bound by A^θ B^(1−θ) yields

    W_d G/sqrt(XY)
      ≤ C 2^((3/4+θ/4)z) · G^θ max(X,Y)^(1−θ)/sqrt(XY).

Again use Hölder 3 and 3/2 with signed-vector injectivity. The first factor's cube sum is at most (2+2^(111/40))^w, since 3(3/4+θ/4)=111/40. The second factor to exponent q=3/2 has sum over X,Y≤Nw of O(Nw): on writing X=G r,Y=G t, with m=max(r,t), j=min(r,t), the inner factor becomes m^(q(1/2−θ)) j^(−q/2). Summing j≤m gives O(m^(1−qθ)); multiplying by Nw/m and summing m produces a convergent series because qθ=21/20>1.

Define

    b=(2+log2(2+2^(111/40)))/3 ≈1.714941,
    γ=1/(2b−1)≈.4115426.

The number of collisions with given window length w is consequently bounded by

    O(4^w + 2^((n−w)/2) 2^(bw)).

The first term uses the crude count of pairs; the second uses only the common-bit assignments actually eligible for the gcd congruence, the preceding Hölder estimate, and the at-most-two choices of (a,s). Sum geometrically over w≤γn. Since 2γ<1 and 1/2+(b−1/2)γ=1, the total is O(2^n). Width1 is immediate from the same affine-line estimate with X=Y=1.

**Theorem.** All reduced-word collision pairs whose difference window has length ≤γn contribute only linear energy. In particular a proof of O(2^n) for the remaining wide-window pairs would settle the linear-energy problem via the inherited reduction to reduced words. No bound on those wide-window pairs is claimed. This raises the narrow linear-energy zone from the elementary n/3 to an explicit fraction above0.411n using the actual common-bit congruence.

## 5. Exact controls
Exhausted all 29,524 positive-endpoint difference vectors of widths2..11 and all349,525 common-bit assignments. Checked each affine δg identity against the scalar recurrence, the good-group superincreasing choice (27,644 vectors with a nonempty selection), and the gcd fiber bound. Separately checked distinct paired register images through w=12 (88,573 vectors) and the first weighted moment estimate. On literal reduced collision histograms n=8,10,...,20, the narrow sectors at γ0≈.392472 account respectively for12,20,120,344,1520,3748,7588 ordered off-diagonal pairs; these are finite diagnostics, not a claim that the theorem's larger gamma is sharp.

## Crosswalk
- [Hurwitz triple product uniqueness (March16 S116j4)](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8): an extremal constant can encode an exact algebraic constraint. Here gamma is chosen by balancing a weighted integer-lattice exponent with a common-bit congruence, not by numerology.
- [Denominator versus value obstruction (June28 S80)](https://github.com/eliottcassidy2000/math/commit/a819623feabc44a7715a8986148c835e4a14fa70): a congruence may fail without a scalar height obstruction. Here the gcd condition is necessary and prices only admissible common-bit assignments, not sufficient equality.
- [Absolute escape-window correction (July19 S323c)](https://github.com/eliottcassidy2000/math/commit/cac58b6c33368d80ac1f37641b3f624c15359a9a): fix the actual window rather than a misleading size-relative proxy. Carry depth supplies the exact balancing address, and the unobserved common bits have a controlled residue fiber.
- [Euclid S5954 sharp ordered hexad lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798067634888159): the actual coefficient bank on named ordered digits, not just the affine scalar, is decisive. Our coefficients B_i provide a superincreasing subbank controlling what congruences the common positions can meet.

Next: strengthen anti-concentration for the wide central windows using the same affine common-bit register and its exact ordered coefficient geometry.
