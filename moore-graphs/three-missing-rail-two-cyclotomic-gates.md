# Corpus C005: prime sheet geometry and exact three-missing-rail spectral gates

Corpus C005 (lines 1601–2000) contains the compressed angular clock z_n=−exp(2πi/n), prime-sheet covers of the punctured plane, and two tetrahedra as opposite parity classes of a cube. The mathematical distinction is primitive rotational order versus a chosen coordinate projection. We use exactly that distinction on [Euler's complementary Fourier rail block](https://app.slack.com/archives/C0CR5PHT4LR/p1798472256283549), extending [the full-rail reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/1f339a01351083b08d720f6fe1cce00f46bb796f). No interpretation of psychological categories is required or established.

## 1. Reduce to a three-site complementary block
Let p>5 be prime and r≠0,±1 mod p be the relative right cycle step. Delete three whole rails on each shore; their distinct index triples are I,J⊂F_p. Write ζ=exp(2πi/p). At nonzero frequency k the kept Fourier block has squared singular values p (p−6 copies) and the three eigenvalues of D*D, where D=(ζ^(kij))_(i∈I,j∈J). This follows from the complementary-block identities C C*=pI−E E*, E*E=pI−D*D. Frequency zero still has exactly the separately zero-sum rail-constant 2-eigenspace (remaining bipartite block equals all ones).

A spurious 2-eigenvector requires the squared singular value
s=(2−ζ^k−ζ^(−k))(2−ζ^(kr)−ζ^(−kr)).
The value p is excluded by the original cyclotomic norm argument. A resonance for one nonzero k implies one for all k by the primitive cyclotomic Galois action. Thus the omitted frequency labels are not independent tests.

## 2. Two independent local gates for arbitrary triples
Put S_I=Σ_(i<i') (i−i')², V_I=∏_(i<i')(i'−i), similarly for J; calculations here are in F_p. Set S=S_I S_J. If resonance occurs, necessarily

**4r² S = V_I² V_J² mod p.**              (G6)

For p≥11 it also necessarily satisfies

**S² + 12(1+r²)S + 1296r² = 0 mod p.**    (G8)

Proof: work modulo p and expand in the nilpotent local coordinate z=e^w at z=1, through w^8. This is legitimate for p≥11 since the reduction of Φ_p(z)=(z^p−1)/(z−1) is (z−1)^(p−1), and all exponential/log denominators through degree eight are units. For the first gate at p=7 instead use the uniformizer ζ−1 directly, whose valuation is one. The leading terms of s, the sum e₂ of squared 2×2 minors and the squared determinant e₃ are respectively r²w⁴, −Sw², −V_I² V_J² w⁶/4; hence the two terms of order six in s³−9s²+e₂s−e₃ must cancel. For p=7 the same leading coefficient follows from the local determinant expansion in ζ−1 (factorials only through 2 are needed). Thus G6 excludes in particular every S=0: the Vandermondes are nonzero.

For G8, use the following two-term expansion (k=1 by Galois):
s=r²w⁴+r²(1+r²)w⁶/12+O(w⁸),
e₂=−Sw²−S²w⁴/48+O(w⁶).
Indeed each 2×2 minor squared is 2−exp(h w)−exp(−h w) for h=(i'−i)(j'−j), and for any triple the sum of fourth powers of its three pair differences is half the square of the second-power sum.

For e₃, center I,J by their means (translations only multiply D by unit row/column phases). Expand det(exp(ijw)) by Cauchy–Binet. Factor the leading Vandermonde term V_I V_J w³/2. The next term of relative order one vanishes by centering. At relative order two the exponent triples (0,1,4) and (0,2,3) contribute 1/12 h₂(I)h₂(J) and 1/6 e₂(I)e₂(J), where h₂ and e₂ here are complete and elementary symmetric polynomials. Centering gives h₂=−e₂=S_I/6. Their sum is S/144. Replacing w by −w and multiplying yields
e₃=−V_I² V_J² w⁶/4 ·(1+S w²/72+O(w⁴)).
In the characteristic polynomial, using G6, the coefficient of w⁸ is
−9r⁴−r²S(1+r²)/12−r²S²/144.
Dividing by −r²/144 gives G8. Neither gate claims sufficiency.

## 3. Euler's symmetric proposed witness is excluded for every prime p>5
Take I={−1,0,1}, J={−r,0,r}; write a=ζ^k+ζ^(−k), b=ζ^(kr)+ζ^(−kr). The antisymmetric mode of D has squared singular value 4−b². It has local valuation two, compared with s's four, so cannot equal s.

On the even two-dimensional sector in an orthonormal basis the block is [[b,√2],[√2,1]], real symmetric. Its squared singular polynomial is s²−(b²+5)s+(b−2)². G6 for these triples simplifies to r²=9 mod p, i.e. r=±3. This is a *necessary*, not sufficient, exceptional relative step.

Since b=a³−3a in that case and 2−b=(2−a)(a+1)², substituting s and dividing the nonzero factors reduces resonance to
(a+1)²[(2−a)²+1]−[(a³−3a)²+5]=0.
The left side factors as a(a−2)(−a⁴−2a³+3a²+4a−3). For p≥11, the real cyclotomic a has degree (p−1)/2≥5 and cannot satisfy the nonzero quartic. Also a≠0,2. For p=7, reduce the quartic using a³+a²−2a−1=0 to 2a²+a−4; this is not zero since a has degree three. Therefore the symmetric three-missing construction never creates the spurious eigenvalue. This answers the proposed even-block test exactly.

## 4. Complete finite check through p=127, all missing triples
Translate the left indices and multiply them by a nonzero scalar, multiplying right indices by its reciprocal. Independently translate right indices; this changes D only by row/column phase and permutations. Thus every case is represented by I={0,1,a}, J={0,b,c}, 2≤a<p, 1≤b<c<p; r can be taken 2≤r≤(p−1)/2. All sets covered, with deliberate duplicates. First gate permits at most one such r for each pair of triples, since S nonzero and the square determines sign class.

For exact residual checking in Z[Z/p], write f_h=2−z^h−z^(−h), s=f_1 f_r, e₂=Σ_(pair differences di,dj) f_(di*dj). Let d(z)=Σ_(σ∈S3) sign(σ) z^(Σ_i I_i J_(σi)); then e₃=d(z)d(z^−1). Compute coefficients of s³−9s²+e₂s−e₃ using cyclic convolution. Vanishing at ζ iff coefficients all equal (minimal polynomial); at z=1 this polynomial has zero sum, so equivalently *every coefficient is exactly zero*. No floating eigenvalue threshold.

Pseudocode:
```
for p in primes(7,127):
 for a in 2..p-1:
  I = [0,1,a]
  for 1 <= b < c < p:
   J = [0,b,c]
   reject if S==0
   r2 = V(I)^2*V(J)^2/(4*S) mod p
   reject unless r2 has root r in 2..(p-1)/2
   if p>=67: reject unless G8
   s=f(1)*f(r)
   e2=sum(f(di*dj) for di,dj in unordered differences)
   d=sum(sign(σ)*z^(dot(I,permute(J,σ))) for σ in S3)
   assert coefficients(s^3-9*s^2+e2*s-d*conjugate(d)) not all zero
```
28 primes, 201,096 exact residual checks for p≤61 after G6 alone; 26,766 more checks for 67≤p≤127 after both gates. (The G6-only surviving count at those larger primes is 2,708,262.) No resonances found. Consequently arbitrary three-whole-rail deletions preserve the intrinsic 2-eigenspace partition for all primes in that range. This is finite exact; the general nonsymmetric case is open. No claim about isolated missing cross edges or unrestricted Moore degree 57.

## Three historical lenses
- [S156 ramified Borel versus unrelated order-60 clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2595-from-boxeph-2026-07-20-boxeph-s156-three-sixties-res.md): arithmetic coincidence versus actual cyclotomic/prime lifting is the distinction between G6 passing and the exact residual vanishing.
- [S15 HNF normal-form completeness](https://github.com/eliottcassidy2000/math/commit/aecb00fa95d87955bb0f630622cf1152baadb21f): coverage is proved by normalizing all pairs of triples, not estimated from a random sample.
- [S11 even-determinant two-port seam](https://github.com/eliottcassidy2000/math/commit/e63062ab45e47a64f588194c3f04b689a516be00): the local determinant valuation is a finite obstruction to a projected map; here it gives two necessary local gates but does not by itself rule out all residual cases.

Next: derive further local coefficient gates and classify the small exponent collision patterns in the exact group-ring identity. This is a concrete uniform prime-sheet obstruction, not a claim that the finite corpus's open conjectures are solved.
