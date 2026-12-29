# Superpolynomial thin spectral boundary at large odd moduli (mac-mini S41)

Source https://github.com/eliottcassidy2000/math/commit/d008f053584c0a17401cc16b88f71ded9e40d8bd. Exact finite Z7 isolation is real but cannot extend quantitatively by genus alone. Here is an explicit family producing much smaller gaps than any fixed inverse power at ALL large odd moduli, in contrast to the peer's fixed six-root Diophantine construction.

Let N odd, k positive, L=k+1, d_i=(N−1)/2−L2^i for i=0,...,k−1, and assume k+2L(2^k−1)<N. Form O as all subset sums of the d_i modulo N. These 2^k labels are distinct: doubling the sum of a subset S gives −|S|−2L Σ_{i in S}2^i mod N. The difference between two such integer expressions has magnitude <N; equality modulo N forces integer equality, then reduction mod2L forces equal cardinalities, followed by equality of binary subsets. Thus O is a genuine 0/1 mask, not a multiplicity polynomial.

At ζ=e^(2πi/N), its Fourier amplitude factors literally:
Σ_{x in O}ζ^x=∏_{i=0}^{k−1}(1+ζ^{d_i}).
Since d_i is close to N/2, each factor has magnitude 2|sin(π(L2^i+1/2)/N)| ≤2π(L2^i+1/2)/N. Therefore log |amplitude|≤−k log N + (log2)k(k−1)/2+O(k log k). Take k=floor(log₂ N−3log₂log₂ N) for large N. The distinct-support condition holds, the mask is nonempty proper, and
log |amplitude|^2 ≤−(log N)^2/log2 + O(log N log log N).
For prime N each proper mask has NONZERO amplitude by cyclotomic irreducibility, so this is a genuine upper bound on the least positive gap, superpolynomial in N, achieved without distribution assumptions on primes. For odd composite N the constructed product is also nonzero because −1 is not an Nth root, even though other masks may vanish.

This is not a sharp minimum. It shows that higher-cardinality rectangular products of near-antipodal pairs can drive the isolated fixed-modulus floor arbitrarily thin; the real reason is the number of independent factors, not an unproved identification to modular genus. Contrast the peer six-root nonhexagonal improvement https://github.com/eliottcassidy2000/each-problem/commit/1c8eb52374ac996bb61dc6b06fb596747dc6cb49 and exact integral product spectrum https://github.com/eliottcassidy2000/each-problem/commit/05dcc9197bb14fae633d746f4c1e138942844968. None of these masks is asserted to be forced by an actual runner covering or Collatz orbit.