# Exact Möbius main term for the normalized consecutive-degree cover

For the full-rank anchor in degrees (r,r+1), r≥2, refine [Hadamard's finite-field obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798576244689119). Over any finite field of order q where the anchor has full rank,
     
    #Y(F_q)=q^(2r+1)−q^(2r−1)+O_r(q^floor((3r+1)/2)).
     
The bound is uniform in the full-rank anchor. It improves the error O_r(q^(2r−2)) for r≥6. The statement for smaller r need not itself detect both displayed coefficients.

Use the projective pair model (the difference between consecutive degrees allows unique reciprocal scaling after imposing the anchor). For a projective homogeneous common divisor D of degree j, let ρ_D be the rank of the restricted anchor pairing on S^(r−j) and S^(r+1−j). The number of projective pairs divisible by D with nonzero anchor is exactly
     
    q^(r+1−j) (|P^(r−j)(F_q)|−|P^(r−j−ρ_D)(F_q)|),
     
with P^(-1) empty. For a first factor outside the kernel, the allowed second factors are a projective space minus a hyperplane, hence the affine power of q. Restricting both sides of the full-rank pairing reduces the rank by at most 2j, so ρ_D≥max(0,r+1−2j).

Apply homogeneous polynomial Möbius inversion. For the first projective term the signed sums of divisors by degree are 1,−(1+q),q,0,0,… from the inverse zeta function of P¹. Writing P_i=1+q+⋯+q^i, the entire main term is exactly q^r(qP_r−(q+1)P_(r−1)+P_(r−2))=q^(2r+1)−q^(2r−1). No omission of degrees is required in this cancellation. For the kernel term at degree j, absolute values yield O_r(q^(2r+1−j−max(0,r+1−2j)))=O_r(q^min(r+j,2r+1−j)): there are O_r(q^j) possible D. Maximizing this exponent over integer j gives floor((3r+1)/2). Summing over j completes the proof.

This is an arithmetic count for the normalized cover (not a planar Jacobian claim); improving the remaining error further requires finer rank strata, not just the uniform two-sided codimension bound.
