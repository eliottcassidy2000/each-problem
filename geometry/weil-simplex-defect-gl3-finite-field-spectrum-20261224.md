# Complete GL3 finite-field spectrum of the seven-point sphere defect

Chronological entry 4839 opus:2026-10-21:S49 [source](https://github.com/eliottcassidy2000/math/commit/d2dd623e65271d7d997acdd1263fbad1c67f98be), THM-4742. In the original three-dimensional simplex, defect Sigma=sum |V0 Vi|² is strictly positive over ordered fields. Over finite fields we count the exact quadratic defect spectrum on invertible edge matrices, including all zero/residue values. This is a count of the necessary metric defect on nondegenerate simplex edge bases, not the additional noncoplanarity hypothesis of the sphere pencil or a seven-distinct-point theorem. Roots S49 sum-of-squares hostile, S17 residue surface ramification, the old Gauss quadratic character-sum bridge. Peer Cauchy's plus-clock Young curvature shows how a scalar geometric constraint must be read on actual configurations; Fermat's nested return Smith law motivates exact prime-power lifting.

Take odd prime p, standard dot product, X in GL3(Fp), Q(X)=sum_{ij} X_ij². Let L=|GL3(Fp)| and C=p⁵-p³. Then
    # {Q=0} = L/p + (p-1) C/p.
    # {Q=t!=0} = L/p - C/p - C chi(t).
In particular zero and every nonsquare have the SAME count; every nonzero square has exactly 2C fewer. This is stronger than equidistribution or isotropy existence.

Proof. Let ψ nontrivial additive character, χ quadratic, G=sum_x ψ(x²) with G²=χ(-1)p. The standard one-variable identity sum_x ψ(h a x²)=χ(ha)G for h,a!=0 follows by grouping squares; G² identity follows from the finite-field Gauss sum. For h!=0, insert subspace Möbius inclusion-exclusion on row span:
    S(h)=sum_{X invertible} ψ(h Q(X))
        =sum_{W<=Fp³} μ(W,Fp³) [sum_{x in W} ψ(h x·x)]³.
For codimension c the lattice Möbius factor is (-1)^c p^{c(c-1)/2}, by Gaussian-binomial inversion. A subspace of dimension d with radical r and nondegenerate quotient determinant δ contributes single-row sum p^r χ(δ)χ(h)^(d-r)G^(d-r).

We give all subspaces by rank, retaining the sign. For norm t!=0 the direct character inversion in three variables gives # vectors x·x=t = p²+p χ(-t); for t=0 it gives p². Thus p+1 isotropic lines, and the sum of χ(norm) on anisotropic lines is p χ(-1) (divide nonzero vector counts by p-1). For a nondegenerate plane W its normal line has norm a and χ(det_W)=χ(a), so the sum of χ(-det_W)=p. A degenerate plane is precisely R^perp for one isotropic line R; its quotient rank-one determinant has square class -1 because the hyperbolic plane splitting off R has determinant -1 and ambient determinant 1.

Set z=χ(h)G. Summing the contributions:
- W0: -p³.
- isotropic W1: p*(p+1)*p³=(p+1)p⁴.
- anisotropic W1: p * pχ(-1) * χ(h)G³=p³ z.
- W2 nondegenerate: -p³ * sum χ(-det_W)=-p⁴.
- W2 radical one: -(p+1)p³ χ(-1)χ(h)G³=-(p+1)p⁴ z.
- W3: χ(h)G⁹=p⁴ z.
Therefore S(h)=(p⁵-p³)(1-χ(h)G), exactly. Fourier inversion at t=0 gives L/p+(p-1)C/p. At t!=0 use sum_{h!=0}ψ(-ht)=-1 and sum_{h!=0}χ(h)ψ(-ht)=χ(-t)G; since G²=χ(-1)p, inversion yields L/p-C/p-Cχ(t). The zero and nonsquare equality follows by ordinary algebra.

Direct replay enumerates all ordered bases (choose first and second rows with nonzero cross-product, third row with nonzero dot against it); accumulate norm mod p:
p=3, L11232, counts [3888,3456,3888].
p=5, L1488000, counts [300000,294000,300000,300000,294000].
p=7, L33784128, counts [4840416,4807488,4807488,4840416,4807488,4840416,4840416].
All 35,283,360 actual bases agree, not sampled.

## Exact p-adic fibers
For any n and odd p, Q=sum entries² on GL_n(Z/p^r) has nonzero gradient mod p at every invertible X. Each lift X+p^r Y with Y in Fp^(n²) changes Q mod p^(r+1) by 2p^r tr(X^T Y), a nonzero linear functional in Y. Thus each target lift of the scalar Q has exactly p^(n²-1) matrix lifts, all invertible. In particular for n3 every fixed residue t mod p^r has count p^(8(r-1)) times the corresponding count at t mod p above. This is a smooth affine fiber statement at odd primes, not an inferred absolute shtuka. For p=2 the linearization is zero and the conclusion fails, so the ordered-field/odd-field/dyadic triangle has three genuinely distinct regimes.

## Scope
At X describing edge vectors from V0, Q is exactly the S49 defect Sigma. We have not imposed the additional O,V0,G,O' noncoplanarity, nor distinguished collision A=C beyond Sigma=0, and the original seventh-incidence obstruction remains valid. No claim of all-order sphere, Collatz, or tournament equivalence.
