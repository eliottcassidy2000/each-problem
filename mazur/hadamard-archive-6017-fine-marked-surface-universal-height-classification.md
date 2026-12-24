# S6017 — Exact complex fine-marked surface hierarchy, including prime-height cutoff

Source: [Mazur overlap modular-surface ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mazur_overlap_modular_surface_ledger_20261209/README.md). It identifies the common surface-height exponent for ten rational torsion types and K3 exclusions. We extend the divisibility calculation to all finite rank-two torsion markings in the fine regular regime over C, prove sufficiency for EXACT torsion at every admissible height over some smooth projective base curve, and obtain a sharp prime-height classification. This is complex function-field geometry, not additional rational elliptic torsion or a rank conjecture.

## 1. Universal degree with both marked orders

For positive a|b use T=C_a×C_b with marked basis e1/b and e2/a and a fixed compatible primitive a-th Weil pairing. The relevant stabilizer Gamma_(a,b) in SL2(Z) has index a J_2(b), where J_2(b)=b² product_(p|b)(1-p^-2). Proof: the first vector has J_2(b) possible primitive residues modulo b; once it is specified, fixing the compatible Weil pairing means the second independent vector has a choices of its first coordinate modulo a, with the second coordinate determined. Equivalently the stabilizer of the first vector acts as the upper unipotents modulo b, transitively on these a choices. The choice of pairing specifies a connected geometric component.

Except for the small markings (a,b)=(1,1),(1,2),(1,3),(2,2),(1,4), all these moduli components are fine on the smooth locus AND regular at every cusp. Indeed for b>=5 a nonidentity origin-preserving automorphism of a complex elliptic curve cannot fix a point of order b (inversion fixes exponent two, the other possibilities fix exponent at most three). For (3,3),(2,4),(4,4) the whole marked subgroup has order greater than the maximum fixed kernel size 4 of a nontrivial origin-preserving automorphism, so it is fine. A negative unipotent can only fix exponent dividing4; for b4 and a>=2 it would have to fix E[2], forcing the unipotent width even, in which case its fixed points have exponent at most2. Thus these cases are also regular. The small exceptions are not classified by this argument.

The projective index is half the SL2 index, and all cusp fibers are I_w. The source's modular-surface discriminant-degree calculation therefore gives the universal Euler height
    c(a,b)=chi(O_univ)=a J_2(b)/24.
All the stated fine regular cases yield integers. A nonisotrivial elliptic surface with this marking pulls back the universal family by its nonconstant classifying map of degree d. Fine marking excludes nontrivial twists, and semistability makes the discriminant degrees multiply; consequently chi(O_X)=d c(a,b). This is the precise necessary divisibility, not just an inequality.

## 2. Sufficiency at every multiple, with exact generic torsion

First the universal generic torsion is EXACTLY T. In the connected geometric modular component, rational generic torsion sections are the fixed vectors of the monodromy Gamma_(a,b) on (Q/Z)². Both elementary matrices [[1,a],[0,1]] and [[1,0],[b,1]] belong to this stabilizer. Their fixed vectors must satisfy ay=0 and bx=0, so they are precisely the marked subgroup; every marked vector is fixed by definition. Thus no larger rational torsion is already present.

Given d>=1, let F=C(X_(a,b)) be the universal base function field and choose a smooth point of its base with good elliptic reduction. By Riemann–Roch choose a meromorphic function f with valuation exactly one there (allow sufficiently large poles away from that point; prescribe a first jet). The extension L=F(f^(1/d)) has degree d by Eisenstein at the chosen point, and is totally ramified there. Take the smooth projective normalization as new base. The pulled-back universal elliptic surface has chi=d c(a,b).

No torsion grows under this extension. For every n the full n-division field over F is unramified at the chosen good-reduction point: over the characteristic-zero local smooth elliptic model the n-torsion group scheme is finite etale. Any intermediate field between F and L is totally ramified at this point, with ramification index equal to its degree, by tower multiplicativity and residue field C. Hence the intersection of L with every n-division field is F. If a new torsion point were defined over L, its coordinate field would lie in this intersection, contradiction. This uses a single common branch point to protect ALL orders simultaneously, not a finite torsion cutoff.

**Therefore c(a,b)|N is necessary and sufficient for exact fine regular torsion T on some nonisotrivial complex relatively minimal elliptic surface of holomorphic Euler characteristic N.** Base curve is allowed to vary; this is not a classification at prescribed genus or over Q. When the universal base is P¹, the same construction can use f with one simple zero and one simple pole, both good-fiber points; the new base is again P¹. Then the assertion also holds on that rational-base subfamily.

## 3. All such labels at prime surface height

Since J_2(b)>=6 b²/pi², c(a,b)|N implies b<=2 pi sqrt(N/a). Thus every height gives a finite effective census. At prime N=ell>=5, c can only be1 or ell. The c=1 fine regular types are C3×C3, C2×C4, C5, C6, by the formula (or enumerate b<=6).

For c=ell we have a J_2(b)=24ell. Its 2-valuation is exactly three. Any odd prime q dividing b contributes q²-1, divisible by8, to J_2(b). Thus at most one odd prime divides b. If b includes q and q divides b to exponent>=2, q² divides J_2(b), impossible for q>=5; if q=3 then all odd factors of aJ_2(b) are 3, impossible for ell>=5. Similarly b cannot be purely dyadic, and a factor 2^k in b with k>=2 adds at least two further powers of 2. Hence b=q or 2q, with prime q>=5, and a odd. If a=q then q=ell and J_2(b)=24, forcing q=5,b=5: C5×C5 at ell5.

For a=1,b=q the equation is q²-1=24ell. Since v2(q²-1)=3, the two even factors q-1,q+1 have valuations 1 and2. After dividing by 2 and4 their positive odd parts are coprime and of the form u,2u±1, with product 3ell. If u is 1 the product<=3; if u=ell or 3ell the other factor exceeds3; thus u=3, giving ell=5 or7. The corresponding q=11 or13, respectively. For b=2q the equation becomes q²-1=8ell, giving u(2u±1)=ell, impossible for ell>=5 because then u=1 would give at most3 and u=ell gives another factor greater than1.

Therefore the complete fine regular list at prime heights is:
* N=5: the four c=1 types plus C5×C5 and C11.
* N=7: the four c=1 types plus C13.
* EVERY prime N>=11: precisely the four c=1 types.

The cutoff is exact inside this complex fine-regular surface hierarchy. Its mechanism is the fixed 2-adic modular index and two neighbor factors of q²-1, rather than a guess based on five Fermat primes. The small nonfine or irregular types are outside the assertion.

Examples at N=2 add C4×C4, C2×C6, C7,C8 to the c=1 list; at N=12 there are20 fine regular types, including C17,C20,C3×C12,C2×C14 and the original Mazur fine rows of compatible height. An exact arithmetic enumeration up to N=12 yields counts (4,8,7,10,6,14,5,14,9,10,4,20). All are over a complex function field with variable base; no claim of their occurrence over Q.

## 4. Structural dictionary

The common totally ramified good-fiber branch acts as a guard protecting all torsion levels, analogous to S6014's named unit axis fixing the endpoint, S6012's exact legal modulo inverse transfer, and S6015's necessity of keeping the actual common deck motion. S6016 showed shared widths determine whether a named divisor generates the whole finite critical group; here the modular index determines the allowed heights, and the branch guard prevents unintended enlargement of the torsion register. Riemann's simultaneous clone-bank theorem is another instance where a single shared external witness protects arbitrary depth rather than merely a finite set of tests.

This explains a distinct prime cutoff in a complex surface hierarchy and its exact cover realization. It proves neither Fermat prime finiteness, rational rank bounds, nor additional rational torsion beyond Mazur.
