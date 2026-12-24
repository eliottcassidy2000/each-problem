# Quartic literal high bits with a vanishing-density slope guard

Source: [square-prime bit 39 wedge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_prime_bit_39_wedge_20261209/README.md). Read also [quartic affine-jet overlap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_discrete_residue_bit_overlap_20261209.md), [unsmoothed missing bit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_counting_missing_bit_20261209/README.md), and [next source: nine-lift reset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum_nine_gluing_20261209/README.md). The last source suggests retaining the same marked port until the next reset rather than reconstructing every intermediate coordinate.

**Theorem.** Let D_j be the exact rounded integrated comparator at x=j^4: D_j=floor(W(j^4))-U(j^4), where U(x)=sum_{p<=x}(x-p) and 0<=W(x)-V(x)<1/4 for V(x)=int_2^x (x-t)/log(t) dt. Let M_j be the first power of four strictly above j^6. There is an explicit deterministic set J of slope checkpoints with # (J intersect [1,N])=o(N), independent of the prime list, such that RH is equivalent to eventual acceptance of BOTH:

1. At every quartet knot, the literal highest bit of D_j mod M_j is zero.
2. At each j in J, the literal highest bit of (D_(j+1)-D_j+M_j/4) mod M_j is zero.

Thus quartic sampling can use ONE actual high bit per knot plus o(1) additional high bits per knot on average, rather than the inherited four-high-bit NOR at every knot. This is an equivalence, not an unconditional proof that the bits pass. It is a claim about individual-bit reads, not computational complexity of producing them.

## Uniform unconditional curvature o(j^6)

Put F=V-U and S_j=D_(j+1)-D_j. For j>=2 put k=floor(log2 j), z=floor(sqrt k), let W_z be the product of primes <=z and rho_z=prod_(p<=z)(1-1/p) (empty product one). Any interval of length h has at most h*rho_z+W_z+z+1 primes, by partition into full residue wheels and the exceptional small primes. The elementary Euler product gives rho_z ->0, and W_z<=max(1,z^z)=j^o(1). No short interval asymptotic is invoked. The PNT (or Chebyshev upper bound) gives |F'(x)|=O(x/log x); a jump at a prime is handled by the appropriate one-sided derivative. On length h near j^4 its derivative changes by at most the number of prime jumps plus O(h/log j). For h=O(j^3) this is O(j^3(rho_z+1/k)+W_z+z+1). At three consecutive quartic knots the gap difference is O(j^2); expand from the middle one-sided slope, bounding each Taylor remainder by gap times derivative variation. Rounding contributes <=4. Consequently, uniformly for i between j and j+sqrt(k)+2,
```
|S_(i+1)-S_i| = O(j^6 [rho_z+1/k+j^(-1)]),
```
where W_z+z+1=o(j^2), and use the wheel at j even when i changes. This is o(M_j).

## The sparse deterministic guard

Partition j>=2 into maximal constant-M_j intervals. Include both endpoints of every interval in J. Within an interval, starting at its first point j, place the next checkpoint at min(end, j+b_j), with b_j=max(1,floor(min(rho_z^(-1/2),sqrt(k)))). These are exact integer comparisons with rational rho and integer k. The spacing tends to infinity, while the number of intervals through N is O(log N); hence #J∩[1,N]=o(N). For consecutive checkpoints within a constant-modulus interval, summing the curvature bound costs
```
O(M_j b_j [rho_z+1/k+j^(-1)]) = o(M_j).
```
Across different intervals the consecutive checkpoints are adjacent, and for large j the moduli multiply by four (none are skipped), with slope change o(M_j). All constants are independent of j. This construction is nonadaptive and does not use the unseen values.

## No-wrap on the slope first

At accepted slope samples write S=qM+r with -M/4<=r<M/4. At equal moduli a change o(M) cannot cross the gap M/2 between signed residue bands. At a fourfold switch, since |S'-S|<M/8 eventually, the integer 4q'-q has absolute value <1+1/4+1/8, so belongs to {-1,0,1}. Thus q is constant within a run and its absolute value strictly decreases at every switch if nonzero; zero persists. Infinitely many switches imply eventual q=0. The intervening unsampled slopes differ from their preceding sampled slope by o(M), and therefore |S_j|<M_j/3 eventually for *every* j. This is the missing speed constraint: the literal high bits at isolated knots do not themselves supply it.

## No-wrap on the absolute area next

At accepted area knots write D=qM+r with 0<=r<M/2. At equal moduli |S_j|<M/3 forces constant sheet. At a switch M->4M, 4q'-q lies strictly between -2-1/3 and 1/2+1/3, so is -2,-1 or 0. Thus nonzero |q| strictly decreases and zero persists. Eventually D_j is genuinely nonnegative. Between a=j^4 and b=(j+1)^4, the source chord argument applies to U-V: its second derivative as a measure is bounded below by -1/log(a). The rounded comparator yields U-V<=1/4 at endpoints, so everywhere U-V<=1/4+(b-a)^2/(8 log(a))=O(x^(3/2)/log x). Johnston's off-line excursion argument, as used in the [archived quartic proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_discrete_residue_bit_overlap_20261209.md) ([primary source](https://arxiv.org/abs/2201.06184)), excludes this bound if RH fails.

Conversely RH gives eventual F>0 and F=O(x^(3/2)/log x) by the inherited integrated sign theorem; the area residue is its actual nonnegative rounded value in the accepted half. The classical unsmoothed RH count bound gives F'(x)=O(sqrt(x) log x), whence S_j=O(j^5 log j)=o(M_j). Both sets of literal reads pass eventually. The two-ended signal now keeps one sparse slope register until a physical restart, rather than assuming that the 39-state wedge determines unobserved prime error values.

## Why the slope is genuinely extra information

Even a perfectly tiny second difference at a fixed modulus is insufficient for a bare half-circle test: D_j=jM/2-(j mod 2) has residues 0,M/2-1 alternately and |Delta^2 D_j|=2, yet walks through distinct sheets. This exact half-turn obstruction is the moving analogue of the two-sheet collision in the source's 64–39–20 wedge. The slope guard excludes it. This example is an arbitrary integer tape within one modulus, not a prime counterexample or impossibility theorem for all possible unguarded moving-modulus designs.

The modulus here has no logarithmic saving, unlike the denser square-sampling theorem. Removing that factor while keeping the sparse slope guard would require a stronger uniform curvature estimate. The proof's cost improvement concerns the number of explicitly read high bits, not the bit length of their source integers.
