# All affine planar slices of the supplied three-dimensional counterexample

Pinned source: https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md#1-starting-identities . The displayed map F=(a,b,c) has r=1+xy and
a=r³z+y²r(4+3xy), b=y+3xr²z+3xy²(4+3xy), c=2x−3x²y−x³z.
Ramanujan independently excluded all nonvertical planes in his collision-plane discussion: https://app.slack.com/archives/C0CR5PHT4LR/p1798573653482299 . The following uniform vertical-plane argument extends that result to every affine plane regardless of which collision it passes through.

**Theorem.** Over C, if an affine source plane P followed by an affine-linear projection to C² has nonzero constant Jacobian, then P={x=0}. On this plane every such projection is an automorphism.

Proof for vertical P: parameterize its projected base line in (x,y) by s and leave z free. F=W(s)+zV(s), where V=(r³,3xr²,−x³). The z coefficient of the projected Jacobian is the fixed linear combination of the three components of V' wedge V specified by the three 2×2 minors of the two-output linear projection. In the rational-function field put t=x/r, so V=r³(1,3t,−t³) and
V' wedge V=r⁶t' (−3,3t²,6t³)
in order ab,ac,bc. The function t is nonconstant unless x=0 identically on P. Indeed if x varies it may parameterize the line and r=1+x(mx+k) has constant coefficient one, making r proportional to x impossible. If x is constant nonzero, y varies, hence r varies. Thus t'≠0 in characteristic zero and 1,t²,t³ are linearly independent over C. A rank-two projection has a nonzero minor and its z coefficient cannot vanish. On x=0 the map becomes (z+4y²,y,0). The restriction of the projection's linear part to c=0 must be invertible for a nonzero determinant; the shear (y,z)→(z+4y²,y) followed by that invertible affine map is an automorphism.

For nonvertical P write z=d+ℓ(x,y) with ℓ linear homogeneous. If ℓ≠0, put R=x³ℓ; otherwise R=x²(dx+3y). The highest homogeneous parts of a,b,c are y³R,3y²R,−R respectively (all nonzero). The leading Jacobian of y^iR and y^jR is (j−i)y^(i+j−1)RR_x. As R_x≠0, the three highest terms in the projected minors are nonzero with distinct positive total degrees, corresponding to i+j=5,3,2. The greatest term with nonzero projection minor cannot cancel. This completes the proof.

The same argument proves no affine target plane contains F(P) except P={x=0}: on vertical P not x=0, the vectors V(s)=r³(1,3t,−t³) span C³; on nonvertical P the three leading coordinate degrees differ. Hence no hidden affine slice through different collision points can resolve the planar conjecture by projection of this map. No claim about nonlinear source or target changes, nor other counterexamples in dimension three. The exact argument isolates the geometric rank obstruction, rather than the abstract 3→5 analogy alone.
