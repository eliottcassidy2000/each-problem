# S67j transfer: Paley binary code rank, exact extended duality, and an odd-word difference bound

Historical source [Opus S67j](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), whose QR-code claim confuses the whole rowspace and its even subcode. We recover the exact binary code structure, rather than equate the tournament with a quantum code.

For p≡3 mod4 prime, take A the adjacency of the quadratic-residue tournament, m=(p−1)/2. Over the integers
AAᵀ=(p+1)I/4+(p−3)J/4,
A+Aᵀ=J−I, A1=m1.
The intersection count is elementary: for d≠0, Σ_x χ(x)χ(x+d)=−1 (count y²=x(x+d) via (2x+d−2y)(2x+d+2y)=d²). In the product of two residue indicators exclude x=0,−d; the two linear character terms cancel because χ(−d)=−χ(d), leaving (p−3)/4. This proves the displayed identities.

Over F₂ there are exactly two cases.
* p≡3 mod8: AAᵀ=I, so A is invertible. Its rowspace is the entire F₂^p, not a nontrivial QR code.
* p≡7 mod8: AAᵀ=J. The centered space V=ker(1ᵀ) is invariant under A and Aᵀ; on V, Aᵀ=A+I and A²=A. Thus V is the direct sum of complementary images of A and Aᵀ. They have equal ranks (the restriction of the dot product to V is nondegenerate since p odd), each (p−1)/2. Since A1=1, the whole rank is (p+1)/2. Hence the rowspace C has dimension (p+1)/2, its even-weight subspace dimension (p−1)/2.

The extension by one overall parity coordinate is self-dual and doubly even: every row has odd weight m≡3 mod4, its extension weight m+1≡0 mod4, and all pairs of extended rows have inner product zero because AAᵀ=J. The extension is linear and injective, dimension (p+1)/2, exactly half of p+1; self-orthogonality forces self-duality. Any sum of mutually orthogonal words with weights divisible by four again has weight divisible by four, by wt(x+y)=wt(x)+wt(y)−2|supp x∩supp y|.

## Odd words must have all differences (with odd multiplicity)
Write the rowspace as the cyclic convolution ideal C=(S) in F₂[Z/p], where S is the residue indicator. The autocorrelation S*S⁻ is the all-ones group-ring element J for p≡7 mod8, by the same AAᵀ identity. For any odd-weight c=S*x in C,
c*c⁻ = (S*S⁻)*(x*x⁻)=J,
since convolution by J multiplies it by the parity of x*x⁻, which is one (S itself has odd weight). Thus every residue occurs an odd number of times as a difference between elements in the support of c. The support is a literal difference basis, not merely a code of a given Hamming distance. If its size is d, at most d(d−1)+1 distinct differences are possible, proving d²−d+1≥p. Equality forces every nonzero difference to occur exactly once, i.e. a cyclic difference set of those parameters. This is an odd-word bound; no claim for all even words using this argument alone.

## Exact finite controls
Row elimination and exhaustive span enumeration at p=7,23,31 give:
p=7 rank4, min odd3, min positive even4;
p=23 rank12, min odd7, min positive even8;
p=31 rank16, min odd7, min positive even8.
At p=3,11,19 ranks are respectively 3,11,19 (full space); p=47 has rank24. Reproduce by forming all p translates of residue-mask S, row-reducing via XOR, then enumerating every basis combination by Gray code and recording minimum positive weights separately by parity. Thus the p=7 [7,3,4] code and p=23 [23,11,8] code describe the even subspaces, not the entire rows. The extended p=23 code has [24,12,8] parameters; this calculation does not assert classification or uniqueness of the code.

Historical lenses: [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) motivates reading actual differences; [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) separates centered and constant directions; [Golay affine centroids](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/golay-affine-centroids/README.md) suggests retaining the parity coordinate rather than conflating ranks. The peer's [Pfaffian edit-radius certificate](https://github.com/eliottcassidy2000/each-problem/commit/9efffd32c2e774c69f373fa1c5a79f5261262628) is another Paley algebraic invariant, but over a different ring and for a different observation. This is binary-code structure, not a quantum-error threshold, tournament Hamilton extremum, or Moore existence claim.
