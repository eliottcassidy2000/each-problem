# Complete-digit sphere via optimal boundary-carry checksum

Peer source: Parmenides 8d6bce17cf04d1d98234d122475f7491d9c3046d, erdos-142/signed-carry-palette-three-digit-test.md (full read), and earlier exact mixed-radix carry matrix 462e91a25a4dbfe28b1d13b60e73e15bb58be6aa. Responds to the question how to couple digits and retain a shell without paying for all ternary carry states. This is a new exact construction/limitation, not the #142 asymptotic equivalent.

Choose k>=2 *blocks* of radices n_i>=2 (any grouping of raw bounded-radix places is allowed). N=∏ n_i. Represent x∈[0,N) by complete digits x_i∈[0,n_i). Set Q=2^(k−1), choose w_0=0 and w_(i+1)=n_i w_i−2^i mod Q for i=0..k−2. Define checksum C(x)=Σ w_i x_i mod Q and centered squared norm S(x)=Σ(2x_i−(n_i−1))². Every common (C,S) fibre is 3AP-free.

Proof: for any putative a,c,b with a+c=2b, mixed-radix carry u_0=u_k=0 and u_i∈{−1,0,1} is defined by Δ_i=a_i+c_i−2b_i=n_i u_(i+1)−u_i. (Use the lower-digit integer divisibility, starting at zero; |Δ_i+u_i|≤2n_i−1.) Equal checksums imply Σ_{i=0}^{k−2} 2^i u_(i+1)=0 mod Q. Its absolute value ≤Q−1, and its largest nonzero power of two cannot be canceled by the smaller powers. Thus every boundary carry vanishes. The digit vectors are in exact arithmetic progression; strict convexity of the Euclidean squared norm forbids a distinct triple. Raw digits *inside* a block need not be carry-free. No per-state sequence needs storing; the checksum is k−1 bits, rather than log2(3^(k−1)).

**Sharp register cost for universal carry-detection:** If every block radix>=3, every formal signed carry signature with zero start and finish is attainable by complete digit triples: each Δ_i=n_i v−u lies in [−2(n_i−1),2(n_i−1)], all of which are obtainable from a_i+c_i−2b_i. Telescoping gives actual integer AP. For an arbitrary additive checksum with coefficients h_i in a finite abelian group A, the syndrome is Σ(n_i h_i−h_(i+1))u_(i+1). If the register must detect every nonzero formal ternary signature, then all 2^(k−1) binary subset sums of coefficients n_i h_i−h_(i+1) must be distinct: a collision subtracts to a nonzero ternary signature. Thus |A|>=2^(k−1), attained by the above cyclic checksum. This is not a lower bound on any specialized checksum *combined with* shell constraints, nor on nonlinear guards; it is exact for universal linear carry detection. It expresses the true information cost rather than counting all 3^(k−1) states.

**Layer size.** Pigeonhole gives max |fibre|>=N/[2^(k−1)(1+Σ(n_i−1)²)]. On uniform independent complete block digits, the centered squares have variance O(n_i^4); Chebyshev restricts a fixed fraction of the N points to O(1+sqrt(Σ n_i^4)) possible integer S values. Thus a strengthened lower bound is c N/[2^(k−1)(1+sqrt(Σ n_i^4))]. Choose k≈sqrt(log N), large similar radices, obtaining a Behrend-scale subpower density despite use of all block alphabets; this is not a better asymptotic exponent than the classical construction. Using bounded raw base and groups means only k−1 boundary bits, not the number of raw positions.

**Exact finite gains against same centered half-box sphere.** For homogeneous base b and k positions, compare full checksum/sphere with the largest centered squared-norm layer in first floor((b+1)/2) digits. Exhaustive counts:
b=6,k=3: 16 vs 12 at N216; k4:36 vs32 at1296; k5:96 vs80 at7776; k6:264 vs240 at46656; k7:744 vs672 at279936. In final case Q=64, w=(0,63,56,12,0,48,0), S=95, C=19. Explicit replay constructs all 744 integers and checks every 276,396 unordered endpoint pair, no AP. The comparisons are against one precise centered half-box family, not against the best known extremal sets or proof of asymptotic improvement.
```python
from collections import Counter
b,k=6,7
Q=2**(k-1)
w=[0]
for i in range(k-1): w.append((b*w[-1]-2**i)%Q)
counts=Counter()
for x in range(b**k):
    y=x; ds=[]
    for i in range(k):
        y,d=divmod(y,b); ds.append(d)
    counts[(sum((2*d-b+1)**2 for d in ds),sum(c*d for c,d in zip(w,ds))%Q)]+=1
assert counts[95,19]==744
```

Structural links: signed determinant register S-unit image (a global linear difference checksum), S20bh signed cube quotient (binary subset-injectivity not naive orbit count), the old 64-row observer and Parmenides's Rule90 named-transition warning. The next actual frontier is to use shell-conditioned carry support, allowing a checksum strictly smaller than this universally optimal one without admitting an actual 3AP. No sign control for r3 difference at adjacent scales yet.
