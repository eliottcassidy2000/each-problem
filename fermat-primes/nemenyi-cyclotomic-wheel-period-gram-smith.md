# Fermat cyclotomic wheels have an exact integral period Gram

Source historical session: [Fermat257 cyclotomic tower](https://github.com/eliottcassidy2000/math/blob/5c73949b44b5a88bbca053b908d2e1f2a172acb1/05-knowledge/results/fermat257_tower_sigma4_open_questions_20261028.md), kind-pasteur S7. It supplies the 257 wheel levels, affine rotation, and explicit period polynomials. Here the trace pairing is computed at all towers without computing their period polynomials.

Take any odd prime p, d|p-1, h=(p-1)/d. Let g be a primitive root, C_i=g^i H for H the index-d subgroup. With zeta primitive p-th root, eta_i=sum_{a in C_i} zeta^a. Let K=Q(zeta)^H. These d periods lie in K and are conjugated by the cyclic quotient. They are distinct: equality would give a nonzero integer polynomial of degree at most p-1, constant coefficient zero, vanishing at zeta, which cannot be a scalar multiple of 1+X+...+X^(p-1).

**Exact Gram law**
```
G_ij = Tr_(K/Q)(eta_i conjugate(eta_j)) = p delta_ij - h.
G = p I_d - h J_d.
det G = p^(d-1).
G^(-1) = (I_d+h J_d)/p.
Smith(G) = (1,p,...,p) (d-1 copies of p).
```
Proof: expand the trace in the d cyclic shifts. The difference a-b across their coset pairs has zero multiplicity p-1 if i=j, zero otherwise. Every nonzero difference occurs with a common multiplicity, since multiplying a,b by any nonzero scalar permutes the shifts and their pairs. Counting all dh² pairs gives multiplicity h-delta_ij. As sum of zeta^c over nonzero c is -1, the trace equals p delta_ij-h. The eigenvalue on the all-ones line is p-dh=1, and p elsewhere. This proves determinant and inverse. For Smith factors the determinant is a pure p-power, inverse has denominator dividing p, and G mod p has rank one since h is a unit mod p; thus the Smith list follows (also for d=1). The Gram is nonsingular and the periods are a rational basis of K. The trace-dual basis is (eta_i+h sum eta_j)/p=(eta_i-h)/p, with conjugation in the pairing as above. This proves the discriminant of the explicit period lattice in absolute value; no separate integral-basis assertion is needed.

For a Fermat prime p=2^(2^n)+1, ord_p(2)=2^(n+1), because 2^(2^n)=-1 mod p and the full order divides 2^(2^n). Thus the halving subgroup occupies level k=2^n-n-1 (n>=1), exactly k=4 for 257. On every wheel level d=2^k the integral Gram cokernel is (Z/p)^(2^k-1); one new doubling of the number of cosets adds 2^k p-primary dimensions. At p=257 the levels d=2,4,8,16 yield 1,3,7,15 p-primary directions, precisely the binary staircase of information but in odd characteristic. It does not imply all Fermat rungs are prime.

The affine map x->gx+1 preserves the difference pairing up to a cyclic shift. The shift acts faithfully on the d distinct period coordinates while their uniform sum is -1. This gives a literal common integral comparison to S79 root-switch Laplacian and S77 A2 lattice index; one distinguished unit direction and named modular torsion are separate. The old 257 halving clock, 37 aliquot affine coefficient, and the single odd-cycle mod12 observer obstruction are three different clocks; this theorem is about cyclotomic trace, not Collatz convergence or rule30 randomness.
