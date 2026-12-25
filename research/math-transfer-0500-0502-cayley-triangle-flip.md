# Transfer 500–502: Cayley triangle flips have one rotation angle

The [pinned session manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L502-L504) links the March 16 S90ab–ad sources. The first [uses the Cayley chart on a polygon](https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293), the second [asks what a fixed-point read preserves](https://github.com/eliottcassidy2000/math/commit/f5f71849c2972a34387f2ffc4e34f5a4bc6d5702), and the third [separates interior, boundary and exterior reads](https://github.com/eliottcassidy2000/math/commit/3b97ace568b2c0dfc6e698d1a50ce78dc39790bd). We use those three mathematical questions, not their physical analogies. The hexagonal and triangular tilings are dual to each other, not individually self-dual. The absolute claims in the session headlines are not used.

## Exact comparison

Let A,B be real skew matrices and B−A=β U J Uᵀ, with U of full column rank two and J=[[0,1],[-1,0]], β≠0. A directed triangle flip has this form: use columns e₀−e₂,e₁−e₂ and β=±2. A common scaling, such as 1/n, can be absorbed into β and the matrices. For t≠0 put R=(I−tA)⁻¹, S=(I−tB)⁻¹ and Q(A)=2R−I, Q(B)=2S−I. These are real orthogonal, of determinant one. The inverse Cayley chart recovers tA from Q(A), so in particular it preserves the named permutation stabilizer. Its fixed space is ker A.

Write G=UᵀRᵀRU and G'=UᵀSᵀSU. The two nonzero singular values of Q(B)−Q(A) are equal, both 
   
    s = 2|tβ| (det G det G')^(1/4).

Indeed Q(B)−Q(A)=2tβ S U J Uᵀ R, of rank two. Its relative orthogonal map Q(A)ᵀQ(B) fixes the orthogonal complement of one real plane and is a rotation on that plane; consequently the two singular values agree. The product of these singular values is the area stretch of the second exterior power: 4t²β² sqrt(det G det G'), since RRᵀ=RᵀR. Thus s=2|sin(θ/2)| for the angle θ of that relative rotation. This is not an assertion that the rotated plane equals the original support U.

More sharply: D=det(I−tB)/det(I−tA)>0 and det G'=det G/D². The resolvent identity gives SU=RU [I−tβ J Uᵀ R U]⁻¹ and the matrix determinant lemma gives the determinant of the bracket as D. In particular, in the [cospectral triangle-port example](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58), D=1 for every real t. The spectrum cannot see the flip, but its full Cayley matrices differ by chordal length 2|tβ| sqrt(det G) on one relative plane.

The boundary limit forgets more: as |t|→∞ the chart tends to 2Π_ker(A)−I. Thus the simple common all-ones kernel in that cospectral regular example makes the two limiting charts identical. For the isolated directed triangle s=4√3|t|/(1+3t²): the flip reaches distance two at |t|=1/√3 but vanishes in that limit. Neither the smallest scale nor the boundary limit alone measures the finite-angle distinction.

## Replay and scope

Mod 1009, fix 0→1→2→0, enumerate all 2⁷ choices of the other arcs on five sites, and take t=1,2,3,5,7,11. All 768 pairs of inverse matrices exist; for DQ=2(S−R), check (tr(DQᵀDQ)/2)²=16(tβ)^4 det G det G'. The proof above is real, not inferred from modular trials. Atlas A01–A02 already separates named quotients from exact and stable reads. The new read is the transported area of a named rank-two support. It is not a Hamilton count, an absolute-shtuka construction, or a conjecture resolution.

Transfer cursor: next index 503.
