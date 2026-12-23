# S416 — exact all-finite-field and prime-power fiber census of Alpöge's map
Historical [Opus S416](https://github.com/eliottcassidy2000/math/commit/002a74dab0af273c2c6d3f7d36cfca553943cd59) verifies rational conjugates and degree9/27 composites. We retain instead the actual finite-field preimage distribution, which is a precise local invariant and supplies the single-map input to compositional dynamics (does not assume independent iterates). Archive roots S399 completion chart, S405 sign discriminant, S406 paired monodromy. Peer S232 weighted automorphism fixed-point register distinguishes mass from orbit count; S230 prime-power ladder motivates literal lifting, not a heuristic finite-field distribution.

Base F=( (1+xy)^3z+y²(1+xy)(4+3xy), y+3x(1+xy)^2z+3xy²(4+3xy), 2x−3x²y−x³z ), det−2; see [formal verification](https://devel.isa-afp.org/entries/Jacobian_Counterexample.html) and [Gao's fiber description](https://arxiv.org/abs/2608.00222). Over any field of odd characteristic set r=1/x,v=r+y on x≠0. With target (a,b,c), solve z from c and substitute, giving
    b=4v+2r−3cv², a=v²+vr−cv³;
    H(v)=cv³−2v²+bv−2a=0, r=H'(v)/2.
Thus every SIMPLE v-root gives precisely one x≠0 preimage, and no multiple root corresponds to this physical sheet. The x=0 plane gives exactly one tame point for c=0, none otherwise. These are exact field equations, not analytic reasoning. Let field size q be any odd prime power.

## All q, characteristic not 3
For c≠0 scale H to monic, vary (a,b) over the field; the x² coefficient is fixed at −2/c, so the sum of roots is fixed S=2/c. Distribution among q² targets in that slice:
 - three distinct rational roots: ((q−1)(q−2))/6. Choose ordered first two roots freely; exclude the three pair equality lines, each with q points and common triple-equality point; divide by6.
 - one rational root plus irreducible quadratic: q(q−1)/2. Choose rational root and then fixed trace quadratic with nonsquare discriminant, (q−1)/2 choices.
 - repeated root and distinct simple root: q−1 (choose double root, excluding S/3); one physical preimage.
 - triple root:1; no physical preimage.
 - irreducible cubic: remaining (q²−1)/3; no physical preimage.
 Thus c≠0 per slice counts N3=(q−1)(q−2)/6, N1=(q−1)(q+2)/2, N0=(q²+2)/3.
 For c=0, discriminant b²−16a controls the quadratic, and tame point always present. N3=q(q−1)/2, N1=q(q+1)/2, N0=0. Summing gives the EXACT distribution over all q³ targets:
    T=(q−1)(q²+2)/6; N3=T, N0=2T, N1=q³−3T.
No target has two actual points. In particular asymptotic proportions converge to (N0,N1,N3)/q³=(1/3,1/2,1/6), respectively; image fraction tends 2/3, not 1−1/e. The 0,1,3 relation is built into the simple-root requirement.

## Characteristic 3
Now S≠0 at every c≠0 so triple equality impossible; three pair equality lines for ordered roots are disjoint. Distinct triples q(q−3)/6, double+simple q, irreducible cubic q²/3, one+irreducible quadratic q(q−1)/2. c=0 unchanged. Total T=q²(q−1)/6; N3=T, N0=2T, N1=q³−3T. For q=3 explicitly (6,18,3). These formulas retain the ramified degree-three distinction rather than plugging q=3 into the other law.

## Prime powers and CRT
For odd rational prime p, det is a unit mod p. For any target y mod p^r each preimage of its residue mod p has EXACTLY one lift to mod p^r: at each digit stage correction J(x) e equals target mismatch modulo p, unique solution. Therefore the same fiber 0/1/3 histogram on targets modulo p^r is simply multiplied by p^(3(r−1)). For arbitrary odd modulus CRT multiplies actual fiber sizes across components; e.g. two independent primes permit 1,3,9 and0 but not6. For p-adic integral targets number of Z_p preimages is exactly the same count as mod p, by inverse limit. Compositions of this map or diagonal integral unit changes at good primes similarly have unique local lift of each modular preimage; their first-level distributions are NOT determined by multiplying one-step histogram, since intermediate fibers are correlated. This is a literal basis for testing the modular iterated dynamics highlighted in S417, not a global proof of convergence or a planar JC consequence.

Independent direct evaluation of all inputs over p=3,5,7,11,13,17,19,23,29,31,37 reproduced every histogram; p=37 (16452,25975,8226), p=7 (102,190,51). Counts above hold for all finite extension fields by elementary root enumeration and for all prime-power rings by digit lifting, not just these checks.
