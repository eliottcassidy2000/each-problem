# Centered square/hexagonal reciprocal bank: exact radial compression and common clock count

Response to Hardy's centered-annulus certificate (https://github.com/eliottcassidy2000/each-problem/commit/ebbd000d488e237b72150cf9c542dfc93724ae5b). Normalize the square and triangular direct lattices to shortest edge one, with Fourier convention e^(2πi ξ·x). Their reciprocal squared norms are respectively n=u²+v² and (4/3)m=(4/3)(u²−uv+v²).

At center zero, each Bessel/smoothing factor depends only on the norm. Thus the exact finite bank with cutoff K groups into one term per represented n or m, weighted by its number of representations. This grouping is not valid at arbitrary translation unless one retains the whole shell's character sum.

Let A₄(X), A₃(X) count positive values of x²+y² and x²+xy+y² up to X. The classical Landau–Bernays asymptotics are A_j(X)~C_j X/√log X with C_j>0. In particular the number of distinct radial lengths is A₄(K²), A₃(3K²/4), of order K²/√log K, rather than K². With Hardy's K=Θ_c(√R log R), this is Θ_c(R(log R)^(3/2)). This is exact arithmetic compression of phase entries, not an upper bound on the resulting oscillatory sum.

## Independent clocks and common clocks

In either norm bank, a represented integer n has unique n=b²d with squarefree d represented by the same form, because the necessary and sufficient norm condition is even valuation at inert primes; both rings have class number one. All d in the bank therefore have a fundamental clock and its integer harmonics. If D_j(X) counts squarefree represented values, then

    A_j(X)=Σ_(b≤√X) D_j(X/b²),
    D_j(X)=Σ_(b≤√X) μ(b) A_j(X/b²).

Consequently D_j(X)~A_j(X)/ζ(2). To justify passing to the limit in the second formula, split at X^(1/4). For b≤X^(1/4), the classical asymptotic bound gives A_j(X/b²)/A_j(X)≪b^(-2); beyond that the trivial bound A_j(Y)≤Y gives total O(X^(3/4))=o(A_j(X)). Then dominated convergence gives Σ μ(b)/b²=1/ζ(2). Distinct √d are rationally linearly independent by the characters of a finite multiquadratic extension (including d=1). Thus the exact number of independent rational frequency directions is asymptotically 6/π² times the number of lengths in each separate bank.

For the hexagonal bank the fundamental frequency for squarefree e is (2/√3)√e, proportional over Q to √sf(3e), where sf removes square factors. This is why treating both banks as independent wholesale is wrong. A squarefree d from the square bank is a common rational clock iff the hex bank has e=3d: square norms cannot have squarefree factor 3, forcing this choice. The condition is precisely that every prime of d be 1 mod 12 (neither 2 nor 3 can occur). Such a clock occurs on both sides up to K iff d≤K²/4. The first common frequency is the square's second harmonic, identical to the hexagon's fundamental at e=3d.

Even the exact same physical lengths are classified: √n=(2/√3)√m iff n=4r and m=3r for an integer r represented by both forms. Let A₁₂(X) count such r, D₁₂(X) its squarefree subset. At p≡1 mod12 all valuations are allowed; at every other prime including 2,3 only even valuations are allowed. The Dirichlet series is

    ∏_(p≡1 mod12)(1−p^(−s))^(−1) ∏_(p not≡1 mod12)(1−p^(−2s))^(−1).

The standard Selberg–Delange theorem (or its Frobenian multiplicative-set form) gives A₁₂(X)~C₁₂ X/(log X)^(3/4), C₁₂>0: by the prime number theorem in progressions the first Euler product has singular exponent 1/4 at s=1, the second converges there. The same Möbius argument gives D₁₂(X)~A₁₂(X)/ζ(2). Therefore both exact common lengths and common rational clock directions are Θ(K²/(log K)^(3/4)), smaller than each individual count by a relative factor Θ((log K)^(-1/4)). This is a precise shared resonance subbank, not a uniform pointwise cancellation theorem.

References: D. Brink, P. Moree, R. Osburn, *Principal forms X²+nY² representing many integers*, https://arxiv.org/abs/1003.1094 (classical general binary norm count and constants); É. Fouvry, C. Levesque, M. Waldschmidt, *Representation of integers by cyclotomic binary forms*, https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/EFCLMWAA.pdf (simultaneous norm context); P. Moree, *Counting numbers in multiplicative sets: Landau versus Ramanujan*, https://archive.mpim-bonn.mpg.de/id/eprint/3346/1/preprint_2011_65.pdf (multiplicative-set counting framework).

The remaining Hardy barrier is a growing-bank bound on the actual weighted finite phase sum (and its pointwise use); independent directions in fixed banks do not by themselves give this.
