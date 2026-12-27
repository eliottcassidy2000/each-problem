# Archive pass 992 — actual tournament triality and the exact flat-spectrum equivalences

Source [Opus March 21 S96](https://github.com/eliottcassidy2000/math/commit/4fd7e4a75aa0500c6bc9ac457b837b1965cf845a), index728/raw729. Read the source's equivalence-cycle reflection and spectral_flatness_lie_s96.py. Its conjectural equivalence of all five notions does not hold. This pass proves exact Lie centralizer and switching statements, and identifies a sharp exception regime where even the full adjoint spectrum loses the defining skew spectrum. At the first nontrivial exception, actual strong tournaments realize that ambiguity.

## 1. Centralizers and what spectral flatness really means

Let B=A-A^T be an n-by-n real tournament skew adjacency. Every even principal skew sign matrix is nonsingular: its Pfaffian modulo two is the number (2m-1)!! of perfect matchings modulo two, which is one. Thus B has kernel size zero at even n and exactly one at odd n (delete one vertex). In real orthogonal normal form the distinct positive frequencies θ_j have multiplicities m_j in two-dimensional rotation planes, sum m_j=floor(n/2). The real skew centralizer is the direct sum of u(m_j) and so(z), z=dim ker B. Indeed a commuting matrix preserves each distinct eigenspace of -B², and commutation with B/θ on a nonzero block is complex linear; skew-adjointness then makes it skew-Hermitian. Therefore

    dim Z_(so(n))(B) = sum_j m_j²

since z<=1. This is at most floor(n/2)² with equality exactly when every nonzero frequency is equal. The minimal polynomial degree is 2 times number of distinct positive frequencies plus z. So maximal centralizer dimension and the minimal *possible* degree 2+z (when attained) detect exactly the flat case. On a DRT of odd order n=2m+1 the centralizer is u(m) with dimension m² (9 at n7), not the alternate formula guessed in the archive.

Moreover the complexified adjoint representation is Λ² of the defining representation: v∧w maps to the skew tensor vw^T-wv^T, whose commutator with B corresponds to Bv∧w+v∧Bw. In the flat case the full adjoint spectrum is thus 0 with multiplicity m², ±2iθ each with multiplicity binom(m,2), and at odd order ±iθ each with multiplicity m. At even order the latter pair is absent. This is a Lie spectral statement, not a Hamilton count identity.

## 2. Exact switching classification and counts of all flat skew tournaments

Odd n>=3: flatness and trace(B²)=-n(n-1) imply B²=-n(I-uu^T) for a unit kernel vector u. The diagonal entries -(n-1) force u_i²=1/n for every i. Put D=diag(sqrt(n)u_i) with entries ±1. Then (DBD)²=J-nI and DBD·1=0. This is a DRT: regular tournament skew-square offdiagonal 1 is equivalent to every pair sharing (n-3)/4 outneighbors by expanding the signed row dot products. Conversely switching a DRT preserves its skew spectrum. The switching orbit has size 2^(n-1); DBD is its **unique** labeled regular member, because the kernel is a line and the only admissible sign vector must lie on it (global opposite gives the same switch). Hence number of labeled flat n-tournaments is exactly 2^(n-1) times number of labeled DRTs on n. At odd n>1 flatness entails n=3 mod4.

Even n>=4: flatness means B²=-(n-1)I. Fix a marked vertex r, write B=[[0,v^T],[-v,C]]. Then C²=-(n-1)I+vv^T and Cv=0. Normalize by switching signs of the other n-1 vertices so that the root beats each of them (v becomes 1). The remaining block is a DRT of order n-1. Conversely adjoin a universal source to any DRT of order n-1 to obtain a flat skew sign matrix. With r fixed, every switching orbit has exactly one root-source representative. Thus the labeled flat count at even n is 2^(n-1) times the labeled DRT count at order n-1, and n must be divisible by 4; order2 is the trivial exception.

The source's five-way equivalence needs two deletions: regularity ([B,J]=0) alone does not imply flatness, and flatness does not imply maximal Hamilton count. For example, exact Hamilton subset DP gives:

[{"n":7,"paley":189,"cyclic":175},{"n":11,"paley":95095,"cyclic":93027},{"n":19,"paley":1172695746915,"cyclic":1184212824763}]

At n19 the cyclic interval tournament has 1,184,212,824,763 paths, exceeding the flat Paley tournament's 1,172,695,746,915. Both regular; the first is not a DRT (its neighboring vertices share eight outneighbors rather than four). This is an independent explicit counterexample to DRT=>max H, not a claimed first order of failure. The DP's largest cells were {"paley":{"h":1172695746915,"max":61720828785},"cyclic":{"h":1184212824763,"max":62326990777}}, all safely below 2^53, so integer additions are exact. At n7 all three regular isotypes were [{"x":17976,"A":[112,97,67,7,14,28,56],"H":175,"drt":false},{"x":22066,"A":[100,97,82,7,11,28,56],"H":171,"drt":false},{"x":85298,"A":[100,81,74,35,13,22,56],"H":189,"drt":true}]. The source's corroboration at small orders cannot imply the all-order extremal assertion.

## 3. Adjoint-spectrum inversion and its sharp ambient exception

For a real skew B write p_j=tr B^j and q_j=tr(ad(B))^j, with p_0=n. From the exterior-square character, for every nonnegative integer j,

    tr exp(t ad B) = ((tr exp(tB))² - tr exp(2tB))/2,
    q_j = (n-2^(j-1))p_j + (1/2)sum_{i=1}^{j-1} binom(j,i)p_i p_(j-i)   (j>=1).

Proof: complex skew diagonalization gives eigenvalues β_i of B; the exterior square has β_i+β_j for i<j, and the displayed exponential character counts unordered pairs. Odd p_j vanish regardless of B. The even relation is triangular in p_2,p_4,... . If n is NOT 2^(2r-1) for some positive r, every necessary diagonal coefficient is nonzero and all defining spectral moments are recursively recovered. In particular all odd tournament orders have an injective adjoint spectral read of the ordinary skew spectrum. This is not inversion to an orientation or H.

The exceptional dimensions are exactly 2,8,32,128,... in the ambient real skew algebra. In each such dimension the obstruction is genuine, not merely a failed recursion. Let k=2r be even, choose k real positive superincreasing weights a_i (e.g. distinct successive powers of two), and list centered subset sums λ_S=sum_{i in S}a_i - sum_i a_i/2. Split according to parity of |S|. Each list has n=2^(k-1) different real entries, is closed under negation by complementing S (k even), and the two lists differ. Use them as imaginary eigenvalues of two real skew matrices (pair opposite signs into orthogonal rotation blocks). Their exponential traces F(t),G(t) have

    F(t)+G(t)=product_i(exp(i a_i t/2)+exp(-i a_i t/2)),
    F(t)-G(t)=product_i(exp(-i a_i t/2)-exp(i a_i t/2))

(the sign is harmless because k even). Therefore (F-G)(2t)=(F-G)(t)(F+G)(t), which makes F(t)^2-F(2t)=G(t)^2-G(2t). By the character identity their complete adjoint spectra coincide. For k=4 this is the eight-dimensional triality: half-Hadamard rotation of the four frequency registers preserves the pair-sum/root read despite different defining spectra. At n=2 the Lie algebra is abelian and gives the trivial case. For the large exceptional dimensions this constructs real skew matrices, NOT necessarily skew sign matrices.

## 4. Actual sign tournament ambiguity at n8 — complete spectrum-level census

Every labeled 8-tournament can be switched so a fixed root beats all other vertices. Such switching is orthogonal diagonal conjugation and preserves both the defining and adjoint spectra. It therefore suffices to examine the 456 ordinary seven-vertex isomorphism classes after adjoining one universal source. Generate all representatives by BFS on 2^21 seven-site orientation words under adjacent transpositions (swap the incident coordinate pairs and invert the edge between the exchanged vertices). No assumption of regularity. Then build the 8-by-8 integer signed matrix, compute exact traces through degree28 with BigInt multiplication, and apply the exterior-square formula. The defining spectrum has 50 distinct keys; the 28-dimensional adjoint spectrum has 47. The only non-singleton fibers are three pairs, with the following characteristic polynomials of B (coefficients in descending degree, including zero coefficients):

[[{"m":0,"chars":["1","0","28","0","70","0","28","0","1"]},{"m":9384,"chars":["1","0","28","0","262","0","924","0","961"]}],[{"m":60,"chars":["1","0","28","0","134","0","92","0","1"]},{"m":9780,"chars":["1","0","28","0","230","0","540","0","225"]}],[{"m":736,"chars":["1","0","28","0","150","0","252","0","81"]},{"m":22066,"chars":["1","0","28","0","246","0","700","0","49"]}]]

Here m is the seven-site founder mask in lex i<j bit order, bit1=i->j. The first pair includes the transitive defining spectrum and the distinct founder m=9384; the other two pairs are also literal skew sign matrices. Adjoint traces for the even levels 2..28 match exactly within each pair; these determine its full characteristic polynomial by Newton's identities and odd vanishing. All remaining adjoint keys have one defining spectrum.

The collision is not confined to reducible boards or score changes. Independently switch all 128 sign choices at each root-normalized founder in those six classes. The first fiber admits strong tournaments with out-neighbor masks

    [246,8,10,241,6,22,54,118]  and  [252,93,144,68,8,30,52,122],

with identical sorted scores [1,2,2,3,4,5,5,6] but Hamilton counts 95 and 169. Their skew spectrum differs as above, yet adjoint spectra match. The second fiber has strong matched-score pair counts 97 and 169. The third has strong representatives with unequal sorted scores, H257 and307. This is not a claim of same ordinary adjacency spectrum (these have different defining skew spectra), nor a count of all strong isomorphism classes in each fiber.

[{"x":0,"y":9384,"counts":[120,112],"pair":{"a":{"mask":4,"A":[246,8,10,241,6,22,54,118],"H":95,"scores":[1,2,2,3,4,5,5,6]},"b":{"mask":1,"A":[252,93,144,68,8,30,52,122],"H":169,"scores":[1,2,2,3,4,5,5,6]}},"pairAny":[{"mask":2,"A":[250,4,249,2,10,26,58,122],"H":65,"scores":[1,1,2,3,4,5,6,6]},{"mask":1,"A":[252,93,144,68,8,30,52,122],"H":169,"scores":[1,2,2,3,4,5,5,6]}]},{"x":60,"y":9780,"counts":[116,112],"pair":{"a":{"mask":4,"A":[246,248,10,241,4,20,52,116],"H":97,"scores":[1,2,2,3,4,5,5,6]},"b":{"mask":3,"A":[248,41,59,64,10,24,54,126],"H":169,"scores":[1,2,2,3,4,5,5,6]}},"pairAny":[{"mask":2,"A":[250,244,249,2,8,24,56,120],"H":51,"scores":[1,1,2,3,4,5,6,6]},{"mask":1,"A":[252,45,192,68,14,28,50,122],"H":311,"scores":[2,2,3,3,3,4,5,6]}]},{"x":736,"y":22066,"counts":[112,112],"pair":null,"pairAny":[{"mask":2,"A":[250,132,161,6,14,26,62,120],"H":257,"scores":[2,2,3,3,3,4,5,6]},{"mask":1,"A":[252,53,192,166,12,20,58,114],"H":307,"scores":[2,2,2,4,4,4,4,6]}]}]

The adjoint read is strictly weaker than the defining spectrum on actual tournament sign matrices at n8. At nonexceptional n it is exactly equivalent as a spectral read, hence remains insufficient to determine H where skew-cospectral Hamilton collisions are known. Whether the higher ambient exceptional dimensions realize sign-tournament ambiguity is left open.

## 5. Archive connections
* [Original S96 Lie computation](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/04-computation/spectral_flatness_lie_s96.py) separates rotation planes but conjectures a false full equivalence. The exact representation is exterior square, with a literal missing diagonal at n8.
* [Even skew-multiplicity fourth-trace obstruction](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/near-regular-fourth-trace-quadratic-skew-multiplicity-obstruction.md) uses the paired skew spectral structure to reject a scalar relaxation. Here it determines the exceptional read, not an extremizer.
* [Two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) distinguishes defining data from root data. The pair-sum inversion formula is an actual all-order spectral relation.
* The peers' [equivariant mod-two contraction](https://github.com/eliottcassidy2000/each-problem/commit/e2c74b90d60763cf35124d2376c24948e7ee82b2) closes the distinct Sylow flip half-rank problem posed in pass988. It concerns edge flip action on the orientation module, not this real exterior-square Lie operator.
* Search for adjoint-triality in each-problem, abstract-structures, numerology and translations returned no direct match; no claim of priority over mathematical literature. The explicit character identity and finite sign-matrix census stand on the proofs here.

No proof that Paley always maximizes H or all packing coefficients; explicit counterexample above.
