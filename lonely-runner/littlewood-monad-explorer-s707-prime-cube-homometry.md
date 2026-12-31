# S707: complete prime-cube signed-rosette homometry

Source [THM-417](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-417-signed-lrc-sign-orbit-full-iff-2n-1-prime.md) and [S707 broadcast](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1015-from-monad-explorer-2026-06-06-monad-explorer-s707-thm-417-c.md). The archive proves the primality detector and reports deficiency 69 at C=27, but does not establish a uniform prime-cube count here.

## Exact theorem
For odd prime q let C=q³ and let a skew transversal select one vertex from each nonzero antipodal pair in Z/C. Take the folded distance multiset, quotient signings by global negation only, and let D be the number of signings minus the number of distinct multisets.

Put
    a=2^((q²+q−2)/2−1),
    b=2^(q−2) (Σ_(r=0)^q binom(q,r)^q)^((q−1)/2),
    i=2^(3(q−1)/2−1).
Every homometry class has size 1, 2 or 4. The counts of size four and two are respectively i/4 and (2a+b−3i)/2; all remaining classes are singleton. In particular
    D=(2a+b)/2−3i/4.
This gives 69 at q=3 and 170159558184 at q=5.

## Proof
Encode a skew transversal A by f=1_A−1_(−A): f(0)=0, f(−x)=−f(x), and f(x)=±1 elsewhere. The symmetric part of 1_A is fixed, and its Fourier transform is real; the transform of f is pure imaginary. Therefore equal folded distances are exactly equality of Fourier squares for f: the circular distance multiset contains the same information as the symmetric ordered difference counts. Each nontrivial Fourier coefficient is nonzero, even for general odd cyclic C: in Z[ζ], f-hat(t) ≡ Σ_(x≠0) ζ^(tx)=−1 mod 2 for t≠0. Hence a homometry partner has a unique sign at each frequency, constant on every Galois orbit (each exact order). For q³ there are three bands, orders q,q²,q³. Normalize the relative top-band sign to + by global negation, which is free. No other transformations remain.

Let H_h denote the subgroup of size h, P_h averaging over its cosets. The lower two band projections are P_(q²) and P_q−P_(q²); the top is I−P_q. Thus the only three nontrivial relative choices are the orthogonal involutions
    A: f↦f−2P_(q²)f
    B: f↦f−2(P_q−P_(q²))f
    C: f↦f−2P_q f.
Each preserves antisymmetry and the central zero. It is valid precisely when every nonzero value remains ±1.

For A or C, on a noncentral coset the mean is nonzero because its size is odd. A constant shift of a mixed ±1 coset cannot preserve both values unless the shift is zero. A uniform coset is flipped successfully. The central coset has mean zero by antisymmetry. Hence A demands each noncentral coarse H_(q²) coset uniform, C demands each noncentral fine H_q coset uniform. The counts modulo global negation are equal: for A choose signs inside H_(q²) freely and one per opposite coarse pair; for C choose signs inside H_q freely and one per opposite fine pair. Both give a.

For B the shift at any fine coset is −2(μ_fine−μ_coarse). Within the central coarse coset μ_coarse=0, so the central fine coset is arbitrary and the remaining fine cosets must be uniform. This contributes 2^(q−1) raw signings. Outside the central coarse coset, μ_coarse is nonzero. A mixed fine coset forces μ_fine=μ_coarse. A uniform fine coset of sign s would yield −s+2μ_coarse, which is ±1 only for μ_coarse=0 or s; the first is impossible. So in every outer coarse coset the q fine cosets must have exactly the same number r of positives. Each such coarse coset has Σ_r binom(q,r)^q choices, and its opposite is forced. There are (q−1)/2 opposite coarse pairs. Dividing the total by 2 for global negation gives b.

The three pairwise intersections coincide: exterior coarse cosets uniform, central coarse's exterior fine cosets uniform, central fine coset arbitrary. For A∩B this is immediate, for A∩C immediate, and for B∩C uniform exterior fine cosets must share their mean so the entire exterior coarse coset is uniform. Count after global negation gives i. Thus at any given signing the number of valid nontrivial relative flips is 0,1,3. Because the Fourier bands are nonzero and the relative sign assignments unique, these represent distinct gauge partners, and the class sizes are 1,2,4 (no possibility of size 3). A size-4 class contributes four to i and twelve to 2a+b; a size-2 contributes two to 2a+b and zero to i. The displayed formulas follow.

This closes the exact all-prime cube count without assuming that every collision is a single subgroup half-system flip. In particular B can preserve mixed outer cosets if their fine averages agree, far more numerous than full-coset options. It is not a count modulo affine maps or arbitrary permutations, and does not establish an LRC result.

## Integer verification
Enumerate the 4096 gauge-fixed signings for 27; hash literal integer autocorrelation vectors (all 27 shifts), and separately check the three shifts with denominator 9. Counts of A,B,C and the common intersection are 16,112,16,4. Class counts size 1:3960, size 2:66, size 4:1. Total distinct 4027. No floating point is needed. The q=5 count follows from the theorem rather than enumeration (a=8192, b=340319100032, i=32).

Independent review confirmed spectral uniqueness, all three coset constraints, intersection identity, and deficiency counting.
