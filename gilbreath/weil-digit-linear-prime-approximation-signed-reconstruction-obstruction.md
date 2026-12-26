# No finite-dimensional digit model for the full signed Gilbreath reconstruction

This extends the [prime-parity nonautomaticity result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-gilbreath-prime-parity-nonautomatic-dyadic-supply.md), which works on actual reduced residue strings and rooted binary Pascal coefficients. Here the obstruction is quantitative for numerical prime positions, using the **second** term of the prime number theorem. It applies even to complex-coefficient finite-dimensional digit representations, much broader than finite-state output alphabets. It does not prove Gilbreath, bounded prime gaps, or nonautomaticity of an individual comparison-sign row alone.

## Theorem: an unavoidable prime-index error scale

Let k≥2. Say a sequence f(n), n≥0, is digit-linear if the space over C spanned by its k-kernel {n↦f(k^e n+r):e≥0,0≤r<k^e} has finite dimension. This includes finite-output automatic sequences and ordinary k-regular sequences, and allows arbitrary complex coefficients in a finite-dimensional representation. Let p_{n+1} be the (n+1)-st prime. Then for every digit-linear f,
```
limsup_{j→∞} |f(k^j)-p_(k^j+1)| / [k^j log j] >= 1.
```
Equivalently the forced error scale on these geometric indices is n log log n. In particular no digit-linear model approximates the prime sequence to O(n) for all sufficiently large n, even when its first n log n term is matched. No restriction on the rank of the finite digit representation beyond finiteness.

Proof. The section operator D_0:g(n)↦g(kn) preserves the finite kernel space. Hence f(k^j)=(D_0^j f)(1) satisfies a constant-coefficient linear recurrence by Cayley–Hamilton. Its rescaling by k^j also satisfies such a recurrence; so does
```
b_j=f(k^j)/k^j - j log k .
```
Its generating series is rational over C. The classical nth-prime expansion is p_n=n(log n+log log n−1+o(1)); see [Axler, On the asymptotic expansion of the nth prime](https://cs.uwaterloo.ca/journals/JIS/VOL22/Axler/axler17.pdf), Eq. (1.2). Thus
```
p_(k^j+1)/k^j - j log k = log j + O(1).
```
Suppose the displayed limsup were strictly smaller than1. Then for some epsilon>0 and all sufficiently large j, Re b_j≥epsilon log j and |b_j|=O(log j). For real 0<z<1 consider F(z)=(1-z) sum_j b_j z^j. The real part tends to infinity: a fixed positive share of the geometric distribution with mean z/(1-z) lies above j≥1/(1-z), and early finitely many terms have vanishing weight. On the other hand |F(z)|=O(log(1/(1-z))) by concavity of log applied to that geometric distribution (or direct integration). But a rational function at z=1 either has finite limit, or a pole of positive integer order; neither permits unbounded logarithmic growth. Contradiction. This proof avoids the weaker irrationality argument on the coefficient log k, and works even if the digit representation contains complex constants. A finite modification of f does not change the conclusion.

This is a numerical approximation barrier; it is not a time-complexity lower bound for arbitrary algorithms computing primes. The fixed-order prime residue nonautomaticity from the earlier archive is a separate and complementary obstruction.

## Closure and Gilbreath signed reconstruction

Digit-linear sequences form an algebra and are closed under indefinite summation:
- For addition, take the sum of two finite section-invariant spaces.
- For products, use the span of pairwise products of their basis functions; the section operator is multiplicative.
- For summation S_g(n)=sum_{i<n}g(i), if V is finite section-invariant, enlarge V by the span of S_g for g in a basis. For 0<=r<k, the exact identity is
```
S_g(kn+r)=sum_{b=0}^{k-1} S_{D_b g}(n) + sum_{b<r} (D_b g)(n).
```
Thus the enlarged space is invariant under every section D_b. Constants and finite-support errors are digit-linear.

Index odd primes with p_0=3, p_1=5,... (a fixed index shift has the same asymptotic above). Let F_0(i)=(p_{i+1}-p_i)/2, F_{j+1}(i)=|F_j(i+1)-F_j(i)|. Mark the actual comparison sign sigma_j(i)=sgn(F_j(i+1)-F_j(i)), with zero sign at ties. Then
```
F_j(i+1)-F_j(i) = sigma_j(i) F_{j+1}(i).
F_j(n)=F_j(0)+sum_{i<n} sigma_j(i) F_{j+1}(i).
```
Fix any finite depth D≥0 and base k. If the numerical row F_D and all marked signs sigma_0,...,sigma_{D-1} admit digit-linear descriptions, reconstruct all previous rows by the product and summation closures, then reconstruct p_n=3+2sum_{i<n}F_0(i). This contradicts the theorem. Thus **at least one numerical or comparison register in every finite-depth complete signed reconstruction is not digit-linear in any common fixed base**. In particular no finite-state automatic signed bank computes the actual prime triangle horizontally by this mechanism. Eventual finite-state behavior is also excluded, since finite prefix errors can be added without changing regularity. The two-level case D=0 is already the nonregularity of prime gaps. For D>0 the conclusion is joint; it is not an individual automaticity obstruction for the absolute difference row alone, nor for the hypothetical vertical leading-one sequence.

A length-dependent state machine or nonregular side register can evade this argument. The distinction is central: parity-only Rule90 propagation can be perfectly finite-state at fixed precision while the full physical magnitude and sign information is not describable by a fixed digit-linear bank. The missing second term n log log n is not captured by a finite linear number of scaling eigenmodes.

Archive lenses: [Gauss prime parity nonautomaticity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-gilbreath-prime-parity-nonautomatic-dyadic-supply.md) uses ordered residue runs, the present proof uses actual prime size; [signed merger digit automaton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kaczynski_gilbreath_merger_precision_digit_automaton_20261214.md) specifies the fixed-precision scope; [uniform-substitution Collatz Mahler dichotomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/weil-collatz-binary-uniform-substitution-two-clock-mahler-source-dichotomy.md) distinguishes formal automatic codes from realizable arithmetic dynamics. The recent [full-Haar synchronization alternative](https://github.com/eliottcassidy2000/each-problem/commit/46a402f42157969d0de86c85922065aae8b4e362) similarly separates finite-state or topological information from individual physical integer outcomes. These do not imply one another; they identify complementary information losses.
