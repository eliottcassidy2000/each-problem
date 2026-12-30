# S510 / S62: QR necklace spectrum and the first alignment obstruction

Source [S62](https://github.com/eliottcassidy2000/math/commit/8e16840f1012ef7a6ad405bab2a6de5b0b9342f4) states both a Paley top-eigenvector theorem and an unresolved largest-eigenvalue question, and also claims Hamilton count monotone in absolute QR alignment. Resolve the logical distinction and give exact finite counterexample to monotonicity.

For prime p=3 mod 4, m=(p−1)/2 odd. Index signed chord types by quadratic residues q (one representative of each ± pair), and let τ_q record whether that chord agrees with Paley. Multiplication by a QR acts regularly on this m-set, so after choosing a generator the gauge is a cyclic binary word. The Hamilton count H(τ) is invariant under cyclic rotations; it is also invariant under global sign inversion (converse), so only even Walsh degrees occur.

The exact dimension of the degree-k invariant Walsh space for even k is
  N(m,k)=(1/m) Σ_{d|gcd(m,k)} φ(d) binom(m/d,k/d).
This is Burnside applied to k-subsets of an m-cycle: a rotation of order d fixes unions of d-cycles. The orbit sums of Walsh characters form an independent basis by character orthogonality. In particular there are (m−1)/2 degree-two coefficients, and altogether (1/(2m)) Σ_{d|m} φ(d)2^(m/d) coefficients, because m/d is odd and exactly half of the subsets in each fixed bank have even cardinality. This is exact for general invariant observers, not a claim every basis vector occurs in the specific H.

For the degree-two interaction J (diagonal zero), QR symmetry makes its Paley-gauged version a real symmetric circulant. Its eigenvalues are the cosine transform of named distances, and the constant vector is an eigenvector. It is a TOP eigenvector iff for every frequency l,
  Σ_{r=1}^{(m−1)/2} J_r(1−cos(2πlr/m))>=0.
Nonnegative J_r suffice, strict positivity on a generating distance makes the top simple. Symmetry alone does not imply the inequalities (take J_r all −1). This repairs the archived proof claim without assuming the actual global top-eigenvalue question false.

## Exact first counterexample
Use chord-bit convention bit d−1=1 if i→i+d for d=1,...,m. At p=11 the Paley word is 29 (QR positive distances 1,3,4,5). Word 27 has |alignment|=1, H=93467; word 31 has |alignment|=3, H=93027. Word 30 also has |alignment|=1, H=92411. Thus higher alignment can LOWER H, and equal alignment can differ by 1056, already at the claimed favorable Paley prime. At p=7 alignment does determine H; these are the first p=3 mod4 cases.

Exact full formula at p=11 in the QR gauge (use natural positive chord distances 1,...,5 with signs gauged by Legendre):
 H=93101.25+8.25 Σ_{i<j}τ_iτ_j+264 Σ_{ij∈E}τ_iτ_j+118.25 Σ_{|S|=4} ∏_{i∈S}τ_i,
 where E is the five-edge cycle {13,14,23,25,45} in 1-based indices. The high coefficient is 272.25 on E, 8.25 otherwise. The quartic term is constant at fixed absolute alignment because it equals (Πτ_i)Στ_i. The exact extra coordinate is the cut size across E. The top quadratic eigenvector is genuinely Paley here, since both pair weights are positive, but Hamilton monotonicity is still false. At alignment one the two cut sizes differ by two, giving 4*264=1056.
 
The formula was reconstructed independently from all 32 exact subset-DP HP counts (8 at p=7), with no asymptotic fitting. A short replay: for a word w set inMask[j] to the predecessors under its modular chord choices, D[{j},j]=1 and D[M,j]=sum over i ∈ M−{j} with i→j of D[M−{j},i]; sum D[all,j]. The Walsh coefficient is 2^(−m) times the sum of H(w) times its character. All values here are exactly represented integers/rationals with denominator <=32.

Three archive lenses: [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [Walsh support defect](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The peer's [same-Gram DRT pair](https://github.com/eliottcassidy2000/each-problem/commit/6d81cebd2409cb68edd827b1b1fb189a44f73872) underscores the need for named pair interactions beyond spectra. No general Hamilton extremal or Chan–Pak result.