# Plasma L85: ray-coset product law for every k divisible by d

Source [L85 claim and full proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g0_cycles/L85_two_shift_normal_form/_proof.md), and wiki/lemmas.md L97–101 (L85–89). L85 gives gap period T=ord_p(2) and the fixed quotient itinerary modulo d=[<2,3>:<2>]. L86 is the rational Sturmian octave law (not arbitrary integer cycles); L87–89 concern exact ancestor subtrees versus synthetic models with stated axioms. The following strengthens the finite box count in L85 when a denominator ray forces d|k.

Let A=<2>, H=<2,3>, |A|=T, |H|=dT, p odd and p!=3. The finite anchored gap torus is (Z/T)^(k-1); the coordinate change to cumulative G_2,...,G_k is triangular unimodular and hence bijective. Add an independent common offset G_1, multiplying the entire sum by 2^G1. This preserves zero, and now all k cumulative exponents are independent uniform on Z/T. Therefore |S_k(p)|/T^(k-1) is exactly the probability that a sum of k independent variables, one uniform on each named coset 3^{k-j}A, equals zero.

With ζ=exp(2πi/p), η(a)=sum_{x∈A} ζ^{ax}, use finite Fourier orthogonality:
Pr(sum=0) = (1/p)[1 + T^{-k} sum_{a≠0} product_{j=0}^{k-1} η(a 3^j)].

When d|k, write k=dm. The product factors into m repetitions of the d distinct A-cosets in H. Define the period norm on each H-coset C=aH by
N_C=product_{j=0}^{d-1} η(a3^j).
It is independent of the representative a, and is a real algebraic integer since conjugation either fixes or permutes the appropriate opposite H-coset; if -1 not in H, N_{-C}=conjugate(N_C) instead. The exact ray-coset formula is

**|S_k(p)| = T^{k-1}/p [1 + |H| sum_{C∈Fp*/H} (N_C/T^d)^m].**

In particular, if H=Fp*, N is invariant under every cyclotomic Galois automorphism, hence a rational integer. The exact law collapses to one signed scalar:
|S_{dm}(p)| = T^{dm-1}/p [1+(p-1)(N/T^d)^m].
Each Gauss period is nonzero: its minimal polynomial obstruction follows from Φ_p(z)=1+z+...+z^{p-1} and its nonconstant {0,1} coefficient polynomial with zero constant term. Thus N≠0. For T>1, strict triangle inequality gives |N|<T^d, so the normalized spike frequency approaches 1/p exponentially along this k ray; this does not provide a physical cycle.

Examples with H full:
- d=1: A=Fp*, η(a)=-1, N=-1, recovering the familiar nonzero-residue sum law.
- d=2: A is the nonzero square subgroup, two periods=(-1±quadratic Gauss sum)/2, so N=(1-χ(-1)p)/4. This yields an explicit exact formula, not a heuristic prime-cancellation rate.
- k=3 generally: 9+3x+xy=0 with x,y in A iff 9/x+y=-3; the finite two-gap count reduces to |9A ∩ (-3-A)|, a one-dimensional translated coset intersection, valid even if d does not divide3.

For a ray prime of 2^n-3^k, L85 already proves d|k. Hence the product law is automatically the appropriate periodic-density statistic on each ray prime, and captures the whole d-coset itinerary rather than enumerating T^(k-1) boxes. The weighted gap *window lengths* still require L85's residue-simplex slicing; this zero-frequency result discards the named individual gap residues and is not equivalent to a bounded cycle numerator test.

Historical bridge: the common-denominator Hermite law and the archive multiplicative-table cosets are exact on different carriers; the finite coset product cannot by itself establish least-entrance or convergence claims.
