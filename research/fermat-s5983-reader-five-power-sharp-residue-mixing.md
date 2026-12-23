# S5983: sharp residue mixing of the five-power physical +2 reader

Source [reader proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_backward_source_20261117/reader/PROOF.md). Retain a physical source h=5^a (a>=1), P₂=p>=2h, an eligible cut j with q=2^j and qp≡2 mod h, and M=(qp−2)/h. The source gives one literal +2 pair for every even reverse suffix rho in [0,q), A=M−rho>0, with exact starting count N=2hA²+4A+rp+h(1−U(A)−U(r)), r=rev_j(rho). At j>=2 every suffix is valid, and N strictly decreases in rho. The source proves eventual modular steering; we give a sharper quantitative law.

**Theorem.** Put d=4*5^(a−1), beta=sqrt(cos(pi/5)) and delta=−log₂ beta>0. At any eligible height the law of N mod h under a uniform permissible suffix has total variation from uniform bounded by C_h beta^j. This exponential rate is sharp over eligible heights. More strongly, in any interval of the suffix order with length at most q/2, the discrepancy from uniform residue counts is O_h(q^(1−delta)). Hence for fixed physical h,p, the number of +2 pair starts <=X in any prescribed class modulo h counted with reader multiplicities is 1/h of the total plus O_{h,p}(X^((1−delta)/2)). This supplies the modular conditioning requested by Hardy's fixed-port capacity question, on the present backward-reader bank rather than by assuming transfer to his distinct tail bank.

## Phase bank and eigenvalues

Write r=Σ b_k 2^k with the top bit b_{j−1}=0, and all lower bits independent fair. Since N≡4M−4rho+pr mod h, coefficient c_k=p2^k−4*2^(j−1−k). Eligibility gives c_k≡2(t−t^{-1}) with t=2^(k−j) modulo h. This is a periodic ordered register of period d, since 2 generates the units at every power of 5 (as in the source). A full period has all unit values t exactly once.

For Fourier frequency f modulo h, absolute eigenvalue of a fair bit with coefficient c is |cos(pi f c/h)|. Let B(f) be the product over a full period. For conductor 5 (f=5^(a−1)u, 5∤u), the four base t classes yield coefficients 0,0,2,−2 mod5. Thus the largest conductor-5 eigenvalue is exactly cos(pi/5)^(2*5^(a−1)) = beta^d; attained for u=2,3.

For conductor 5^b, b>=2, consider only t≡±1 mod5. On each of these two classes the map t→2(t−t^{-1}) is a bijection onto 5Z/5^b: its derivative 2(1+t^{-2}) is a unit, so the bijection follows by one-digit binomial lifting. Each image occurs 5^(a−b) times per period in mod 5^a. With m=5^(b−1), the product over either class at primitive conductor 5^b equals (2^(1−m))^(5^(a−b)), since for odd m, product over residues v |cos(pi v/m)|=2^(1−m) by evaluating X^m−1 at −1. Ignoring all other factors gives

    B(f) <= 2^[−2(5^(b−1)−1)5^(a−b)]
         <= 2^[−(8/5)5^(a−1)] < beta^d.

Therefore max nontrivial full-period mode is exactly beta^d, even though all higher 5-adic conductors are present. Notably the slowest mode has the *smallest* nontrivial conductor.

A consecutive run of n free bits contains floor(n/d) periods; leftover factors have modulus <=1. Thus every nontrivial Fourier coefficient has modulus <= beta^(n−d). Fourier inversion gives total variation <= (h−1)beta^(n−d)/2. For actual j−1 free bits this proves the claimed upper rate. Along the eligible arithmetic progression j increases by multiples of d; the leftover product at a conductor-5 maximizing frequency is fixed, nonzero (odd moduli admit no zero cosine), and the full-period product is exactly beta^d. Total variation is at least half the magnitude of this mode, proving sharpness.

## Actual partial height cutoffs

Index suffixes by x=rho/2 with 0<=x<2^(j−1). Decompose any interval in x into aligned dyadic blocks, at most two per block size 2^n. A block fixes all but n consecutive free bits, which are a contiguous portion of the same c_k register, in reverse order. Fixed bits add a translation only. Its residue-count discrepancy is O_h(2^n beta^n). Since 2beta>1, summing at most two blocks per scale gives O_h((2beta)^j)=O_h(q^(1−delta)). In particular the cutoff N<=X is such an interval by the source monotonicity. The source uniform bounds N between positive multiples of q²p²/h for j>=2 imply relevant q=O_{h,p}(sqrt X). Sum the geometric discrepancy over the eligible heights j; finitely many small heights contribute O(1). This proves the cumulative estimate. Counts here are reader multiplicities, no unsupported distinct-output claim.

## Exact small-source consequence

For h=5,p=32 (the literal four-vertex source), eligible j=4n. In the free-bit bank there are exactly 2n zero coefficients and 2n−1 coefficients ±2. Complementing the negative bits converts the residue law, up to translation, to 2 times Bin(2n−1,1/2) modulo5. Thus all five residues first occur at n=3 (j=12), not at the large general repeat bound. At j=4 and8 only 2 and4 residue classes respectively occur.

Numerical Fourier product controls at h=5,25,125,625 confirm the exact dominant conductors; closed form, not floating point, proves the theorem. The prime power decay is a marked modular read of a physical graph, not a modular replacement for the absolute square-band test. Three source hooks: the 65-vertex 197/3728 crossover, reverse suffix parity corrections, and the native 72,028,651/72,028,653 linked order-12 source pair. Hadamard's two-orbit three-run sharp floor and Riemann's centered phase carry likewise retain a marked interleaving rather than just aggregate counts.
