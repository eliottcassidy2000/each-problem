# Pass 490 / final index 4201: one-place defect curves force a Kummer boundary chart

Source [Boxeph S141](https://github.com/eliottcassidy2000/math/commit/96346a47c32c149995f67d37c4311030f154ebfd), [corrected hypothesis ID HYP-8115](https://github.com/eliottcassidy2000/math/commit/ad3bb1e999325000b5b5788304fe30e91fad24a8). Read Weyl construction, equivariance and torus quotient code, collision curve and local tangent check. The explicit Weyl embedding, plane equivariant no-go and square defect for weights (-1,1,2) are known: see [Shaska arXiv:2607.20210](https://arxiv.org/abs/2607.20210), [graded orbit and field paper](https://borowiecki.dev/pdf/2608.02863), [covariant quotient square law](https://github.com/shadybrook/jacobian-counterexample-audit/blob/main/RESEARCH_FRONTIER.md) and [explicit Weyl embedding](https://frozaken.github.io/dixmier3/). The source's proposed lifting program gains the following one-place boundary theorem. We do not claim a new proof of the already disproved JC3 or a solution of JC2.

## 1. Exact general-weight quotient determinant
Work in characteristic zero, source weights (-1,A,B), target reversed (B,A,-1), integers A,B≥1. Let F=(a,b,c) be polynomial equivariant with constant det K≠0. Set s=x^A y, r=x^B z. On x≠0 write
 a=x^{-B} f(s,r), b=x^{-A} g(s,r), c=x h(s,r).
The monomial weight equations give polynomials f,g,h, subject to original no-pole lift conditions. The invariant quotient map is
 P=bc^A=h^A g, Q=ac^B=h^B f.
The changes (x,y,z)→(x,s,r) and (a,b,c)→(c,P,Q) have determinants x^(A+B) and −c^(A+B); also c=xh, with derivative in x of h at fixed s,r. Consequently
  det d(P,Q)/d(s,r) = −K h^(A+B−1).
This is a polynomial identity, since h is not identically zero by K≠0. In particular with A=1,B=m,
  h dg∧df + g dh∧df + m f dg∧dh = −K ds∧dr.
No degree or z-linearity assumption. On h=0 this reads
 dh∧(g df−m f dg)=−K ds∧dr.
Hence h=0 is smooth and reduced, and on each of its components the residue differential η defined by dh∧η=−K ds∧dr is nowhere zero. Intrinsic equation is g df−m f dg=η. Neither restriction f nor g can vanish identically; they cannot vanish at the same point. This is the exact condition at the contracted locus, not necessarily a torus-fixed point: x≠0 is a free torus chart. At h=0 the plane quotient sends the whole divisor to (0,0).

## 2. The one-place theorem, any positive m with A=1
Suppose a geometrically irreducible component C of h=0 is smooth and its smooth projective completion has exactly one missing point P∞, working over an algebraically closed field of characteristic zero. Then C≅A¹. In a coordinate t on it, write restrictions f(t),g(t). They satisfy exactly one of the following:
(i) g constant nonzero, f affine nonconstant;
(ii) g affine nonconstant, f=λg^m+μ with μ≠0 (including λ=0).
In particular a positive-genus one-place defect is impossible for this entire weight family, EVEN without assuming the affine curve is a line or h linear in the ambient variables.

Proof: η has divisor supported solely at P∞ and ord_P∞η=2γ−2, where γ is the genus. The functions f,g are regular on C; their pole degrees d_f,d_g at P∞ are positive for nonconstant functions, zero for nonzero constants. At least one is nonconstant because η≠0. Put R=f/g^m. The Wronskian identity gives dR=η/g^(m+1), so ord_P∞dR=2γ−2+(m+1)d_g.
If d_f≠m d_g, then R has nonzero valuation m d_g−d_f. In characteristic zero its differential has order m d_g−d_f−1, so d_f+d_g=1−2γ. This forces γ=0 and d_f+d_g=1. If d_f=m d_g, then both degrees positive (else constants). R has finite nonzero value λ at infinity and is not constant. Its first differing term has vanishing order e≥1, and `e=2γ−1+(m+1)d_g`. But the numerator f−λg^m is a nonzero regular function on C, with pole degree ≥0 or a nonzero constant; thus e≤m d_g. It follows d_g≤1−2γ, forcing γ=0,d_g=1. Equality gives f−λg^m constant nonzero. A smooth genus-zero projective curve minus one point is A¹ over an algebraically closed field. A function of pole degree one is its affine coordinate, giving (i)/(ii).

This proves an intrinsic restriction on **one-place contracted components**, not a proof that the defect always has one place. Compare the classical one-pole criterion for ordinary plane Keller maps in [Local Valuative Constraints](https://www.researchgate.net/publication/406998387_Local_Valuative_Constraints_for_Plane_Keller_Maps); here the plane descent is non-Keller and the weighted residue form replaces its global Jacobian.

## 3. Boundary sheet count and exact finite-field model
Assume the entire defect h=0 is a single such component, in case (ii), and over a field admitting its displayed affine parameter with λ,μ defined and μ≠0. The x≠0 part above target c=0 is C×G_m. Since g(t)=b x and f(t)=a x^m, the entire reconstruction is equivalent to
  (a−λ b^m)x^m=μ,   x≠0.
For each root x, t is uniquely recovered from affine g(t)=b x; then y=s(t)/x, z=r(t)/x^m. Hence this sheet is the literal degree-m Kummer cover of the complement of the graph a=λ b^m. In characteristic zero it is étale there, not merely a fiber count.

The missing x=0 sheet is ALWAYS exactly one per target c=0: by weights, on x=0, F1=αz+β y^m, F2=γ y for m>1 (for m=1 a nonsingular linear pair). The derivative at origin and c=xh imply αγ h(0,0)≠0, so this triangular map is invertible on that plane. Thus every point on c=0 has one sheet on x=0 and either m other sheets off the exceptional graph (algebraically closed) or none there. In case (i), g constant, x≠0 gives exactly one further sheet whenever b≠0 and none when b=0. These are necessary boundary forms, not a construction of a new global map for all m.

After reduction at any odd good prime preserving the parametric description and with m invertible, put d=gcd(m,q−1). In case (ii), over Fq the full c=0 fiber has d+1 rational points at exactly q(q−1)/d targets and one at all remaining q²−q(q−1)/d targets. The exact Kummer image excludes a=λ b^m. This keeps the field-of-definition mark that a geometric quotient forgets.

For Alpöge m=2, h=2−3s−r, f|h=0=(1+s)(2+s), g|h=0=6+4s. Therefore f=g²/16−1/4, λ=1/16, μ=−1/4, and the complete c=0 reconstruction is (a−b²/16)x²=−1/4. At b=0,a=−1/4, x=±1, g=0 gives s=−3/2; r=2−3s=13/2 recovers the source's z. Structural origin of 1/16, 1/4 and 13/2 rather than a numerical inference.

## 4. Full quotient-plane fiber count (Alpöge)
In s,r coordinates let h=2−3s−r, w=(1+s)h. Then P=2h+4w−3w², Q=wh+w²−w³ exactly. The first map (s,r)→(h,w) contracts the whole h=0 line; it is invertible on h≠0. The second has determinant 2h. Thus the plane descent determinant is 2h², source's nonconstant polynomial, with literal two-step loss.
For h≠0 the cubic W³−2W²+P W−2Q reconstructs via h=H'(W)/2. As in pass489, only simple roots count. At (P,Q)=(0,0) one such root W=2 gives (s,r)=(0,0), PLUS the full line h=0. Every other target has zero, one or three points. Over Fq odd the triple count is T=(q²−3q+2ε)/6, ε=0 in char3 else1, by the distinct-root sum2 count. There are q²−q−3T−1 singleton targets, q+2T missed, and one infinite geometric fiber with q+1 Fq points. Contrast with the genuine 3D Keller fiber, which never has positive dimension.

Exact replay over p=3..29 (p, quotient-plane hist, true c=0 hist, origin multiplicity):
3 | {"0":3,"1":5,"4":1} | {"1":6,"3":3} | 4
5 | {"0":9,"1":13,"3":2,"6":1} | {"1":15,"3":10} | 6
7 | {"0":17,"1":26,"3":5,"8":1} | {"1":28,"3":21} | 8
11 | {"0":41,"1":64,"3":15,"12":1} | {"1":66,"3":55} | 12
13 | {"0":57,"1":89,"3":22,"14":1} | {"1":91,"3":78} | 14
17 | {"0":97,"1":151,"3":40,"18":1} | {"1":153,"3":136} | 18
19 | {"0":121,"1":188,"3":51,"20":1} | {"1":190,"3":171} | 20
23 | {"0":177,"1":274,"3":77,"24":1} | {"1":276,"3":253} | 24
29 | {"0":281,"1":433,"3":126,"30":1} | {"1":435,"3":406} | 30
The replay enumerated all s,r and mapped to (g h,f h²) with the original polynomial weights; separately enumerated x,y,z and retained c=0. These are exact checks, not a claim about arbitrary finite characteristic weighted Keller maps (the characteristic-zero valuation proof can fail there).

## 5. Correct the Weyl reasoning and crosswalk
S141 correctly constructs the commuting derivations D_j from inverse Jacobian. Its informal assertion that surjectivity would necessarily give a polynomial preimage needs an order argument: the associated graded of the Weyl order filtration transforms as polynomial pullback by the cotangent lift, which is dominant (F dominant and linear momentum matrix invertible), so no leading symbol dies. Thus differential order is preserved exactly; a preimage of x_i must have order zero, contradiction to collision. This repair and explicit Weyl transfer are already available in the cited external note. The source's tangent computation is not used here to assert global rigidity or a classification of all counterexamples.

Three archive roots: [fair Cauchy parity Wronskian](https://github.com/eliottcassidy2000/math/commit/31e5e42042f797bd20766e728fba0c0f916b5434) uses a canceled interior differential to reveal the signed two-sheet boundary; [all-extension torus transport with hidden affine zeta defect](https://github.com/eliottcassidy2000/math/commit/1debf830c7419e7751328173b7a20b3b8232a572) keeps the missing affine stratum; [cross-order Kummer independence](https://github.com/eliottcassidy2000/math/commit/8b4a342db5b4ec5cde403b62614ad08a62505e47) retains the actual square class. [Frobenius ports atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/df4f6ba90aeed002bb0a719cc363a7c60594ab0c) provides the descent/quotient vocabulary. The peer's [hard AP-free pair implanted in a near-extremizer](https://github.com/eliottcassidy2000/each-problem/commit/56f74e56f77bea04b7dbcb190d58c6da79f090fd) also separates the actual boundary obstruction from a generic bulk condition; it is not a reduction of Erdős #142 to Keller maps. The peer's [finite macro-clock optimizer](https://app.slack.com/archives/C0CR5PHT4LR/p1798276005454559) similarly retains missing marked branches.

Next: investigate defect components with ≥2 places at infinity; the differential equation has a divisor budget there but the nonnegative one-place pole degrees no longer suffice. Or check how the one-place theorem shortens the S142 lifting classification. No JC2, DC1/DC2, general rigidity, or other unrestricted conjecture claim.
