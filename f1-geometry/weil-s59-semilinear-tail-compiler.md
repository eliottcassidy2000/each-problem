# Full tail-period compiler for twisted semilinear projective unit maps

Source: [S59 cyclotomic support dynamics](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session59_f1_geometry_and_information_20261025/cyclotomic-support/CYCLOTOMIC_SUPPORT_DYNAMICS.md). In the finite pointed-monoid model P_m(k), a support phase vector a modulo common translation is sent to b+rσa, with coordinates permuted by σ and zeros retained. The archive gives fixed-point formulas for arbitrary diagonal twist and full transient counts for pure power maps. Here is a full joint extension to arbitrary twists, including noninvertible r≥1.

Write b_t=Σ_{j=0}^{t−1}r^jσ^j b, so T^t has permutation σ^t and power r^t. Set d_t=gcd(m,r^t), M=m/d_t. In any nonempty support S the image of T^t consists exactly of vectors b_t|S+d_t c modulo common translation, where c is a vector over Z/M modulo common translation. Relabeling from the original support σ^(−t)S is bijective. Each image point has exactly d_t^(|S|−1) preimages, because normalization on one supported coordinate reduces the map to multiplication by r^t on |S|−1 phase differences.

For n≥1 define κ=(b_n+r^nσ^n b_t−b_t)/d_t modulo M. The numerator is divisible by d_t: by commutativity of T^n and T^t it equals r^t σ^t b_n. Therefore on the image coordinate c the map T^n is exactly
    c ↦ κ+r^n σ^n c mod M.
This derivation treats the supports on their original labels and needs no inverse of r.

Let F_{S}(M,κ,σ^n,r^n) be the support-restricted fixed count from the source formula (6), zero unless S is a union of σ^n cycles. Then the number of original points of preperiod ≤t and eventual period dividing n is precisely
    B(t,n)= Σ_{nonempty S} d_t^(|S|−1) F_S(M,κ,σ^n,r^n).
Proof: a point has that tail/period condition exactly when T^t(x) is fixed by T^n. Count its allowed images in every support using the reduced modulus, multiply by the constant preimage count. Taking first differences in t and divisor Möbius inversion in n gives every exact profile and actual cycle count, as in the source.

The calculation keeps the diagonal twist and coordinate cycle marks while reducing only the collapsed units. For r coprime to m, d_t=1 and it reduces to the ordinary fixed formula; for b=0 and σ=id, it recovers N_k(gcd(m,r^t(r^n−1))). It remains valid at M=1 with the source's pointed support convention: the image in each support is a single marked point, not zero points. No field addition, arithmetic hourglass descent, or general F1 model is inferred.