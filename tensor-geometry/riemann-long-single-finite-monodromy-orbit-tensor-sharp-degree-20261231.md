# One coherent finite-monodromy tensor: sharp degree, including modular characteristic

Dec31 03:40 UTC. Follow-up to the Long attachment (*Geometric Origin of Tensor Factors*, [HexagonMath 2612.12768v1](https://hexagonmath.org/pdf/2612.12768v1), especially the highest-weight-line tests and relative extraction coherence) and Heraclitus's [finite-monodromy highest-weight probe](https://app.slack.com/archives/C0CR5PHT4LR/p1798688347927069). This is an explicit finite group-code lemma, not a check of the proposed moving Hecke comparison.

## 1. One homogeneous tensor cuts out an exact finite subgroup scheme

Let H be an ordinary finite subgroup of GL(V)(k), |H|=n, dim V=d, over any field k. It is viewed as the reduced constant subgroup scheme. Put W=k⊕V^⊕d, with GL(V) acting diagonally on the copies and trivially on k. Choose an ordered basis v=(v_1,...,v_d) of V. In Sym^n(W) form the single element

    C_H = product over h in H of (1,hv_1,...,hv_d).

The displayed 1 is the named vector in the one-dimensional trivial summand, not a scalar in the symmetric degree-zero component; equivalently it is a variable T, and each factor is T+L_h, with L_h a homogeneous linear form in the d² named variables. All factors have T coefficient one. The orbit encodes the entire matrix of h in the ordered basis.

**Claim.** The scheme stabilizer of C_H in GL(V) is precisely H, over k, even in characteristic dividing n.

Proof on geometric points over an algebraic closure: symmetric algebra is a polynomial UFD. The n factors T+L_h are pairwise nonassociate because all have T coefficient one and the marked frame distinguishes h. If g fixes the product it permutes these factors, with no scalar ambiguity. In particular the factor for h=1 must go to a factor for some h0, whence gv_i=h0v_i for all i, so g=h0. Conversely H permutes the factors by left multiplication.

For the scheme assertion, test a tangent vector B at the identity: g=I+εB over dual numbers. The first variation is

    sum_h L_(B h) product_(u≠h) (T+L_u).

Here L_(B h) is the linear form from the tuple Bhv_i and has no T term. If the variation is zero, reduce modulo the irreducible factor T+L_h. The quotient is a polynomial domain; every other factor remains nonzero, so L_(Bh) vanishes in that quotient. By homogeneity and the missing T term this means L_(Bh)=0. Taking h=1 gives B=0 on the basis. The scheme stabilizer has zero tangent space at identity and, by translation, at every geometric point. Since it is a finite-type closed subgroup of GL(V), geometric support consists of the n points already identified and every local ring is reduced (Nakayama gives maximal ideal zero from the tangent space). It is thus the reduced finite constant subgroup scheme H. The argument does not average or divide by |H|.

This exhibits a coherent finite G-code by **one** homogeneous symmetric tensor of degree n using one marked frame. A conjugating linear matrix preserving this code belongs to H. On a local system with reduction to H the code is a horizontal symmetric-tensor section; preserving it as a section is stronger than matching an unmarked trace or comparison of closed fibers. It does not assert that the relative geometric extraction supplies such a section, and a tensor code for abstract H is not by itself the recovery of a connection or its Frobenius action. Nonreduced finite group schemes are outside the statement.

More generally if a tuple of b vectors is a base for an ambient subgroup K⊂GL(V) (its pointwise stabilizer is trivial in K), use k⊕V^⊕b and the same proof on points within K; the scheme assertion requires the corresponding infinitesimal base property as well.

## 2. Universal degree n is sharp, in two different ways

Consider any family of invariant tensors constructed from V, V*, trivial summands, tensor products, direct sums, and equivariant subquotients such as symmetric or exterior powers. Define degree as the total number of V/V* factors per homogeneous constituent, with trivial factors not charged. A degree-r tensor has scalar weight between −r and r.

(i) In characteristic not dividing n, over a field containing a primitive n-th root, H=μ_n acts by scalars. Every H-invariant constituent of degree <n has scalar weight zero (since a weight in this interval divisible by n must be zero). Hence the entire multiplicative group fixes all such tensors. No degree-<n bank recovers H inside GL(V). A degree n code above does, so n is sharp even allowing arbitrarily many lower degree mixed tensor probes. This is the scalar torsion obstruction.

(ii) In characteristic p, take n=q=p^r and k containing F_q. Let H={I+tE_12:t∈F_q}⊂GL_2(k). For a tensor of total degree d0<q, its expression under I+tE_12 is polynomial in t of degree <=d0: both the standard representation and the dual use matrices affine-linear in t, as E_12²=0. Equivariant subquotients preserve that polynomial bound. If the tensor is fixed for every t∈F_q, all coefficient polynomials of the difference have q roots and degree <q, hence vanish as polynomials. The full additive one-parameter subgroup fixes it, and the finite H is not recovered. Again degree q is necessary and sufficient. This is an inseparability-era obstruction that cannot be fixed by ordinary averaging. The elementary literal two-variable norm product illustrates the modular alternative:

    product_(t∈F_q) (T+Y+tX) = (T+Y)^q − X^(q−1)(T+Y).

Its invariance under Y↦Y+sX is precisely s^q=s, an étale additive equation with derivative −1. This retains the actual finite subgroup even where ordinary sums of q equal terms vanish.

## 3. Difference from scalar probes

For a faithful complex representation V with character χ taking r distinct values, all irreducible H-representations occur by tensor degree <=r−1. A short proof: χ(1)=d occurs only at the identity (unitary finite-order matrices can have sum of eigenvalues d only if all equal one). The polynomial product over distinct λ≠d of (χ−λ)/(d−λ) is the identity indicator; if some irreducible were orthogonal to all χ^j, j<r, it would be orthogonal to this indicator, contrary to its positive dimension at identity. This recovers all irreps if one retains named irreducible projectors. It does NOT say dimensions of Hom from the entire powers alone recover multiplicities: the real two-dimensional faithful C3 module χ⊕χ^(-1) gives identical such probes, including all Schur functors, for the two nontrivial line characters, by inversion. Retaining the actual frame-orbit product instead certifies the allowed conjugating group. This is the distinction between an automorphic-occurrence/trace observer and a coherent normalization code; not a new proof of weak reciprocity or the CLLC.

## 4. Exact verification and archive joins

Checked the homogeneous polynomial itself, not its scalar evaluation function: for p=2,3,5, use additive upper-unitriangular H of order p, diagonal H of order p−1, and the signed permutation matrices (order 2 at p=2, 8 otherwise). Enumerate every g∈GL_2(F_p), multiply out all normalized linear factors of C_H and C_(gH) over F_p in the five variables. In all 1,602 formal polynomial comparisons the stabilizer was exactly the named group, including the modular cases. The proof above is independent of this finite census.

Three actual archive lenses: [seven-address spanning-tree test](https://github.com/eliottcassidy2000/math/commit/26d69eb23947077ffe2d470cbef578afa3f08b1a) gives a strict gain over pair-only observers; [the pair-normalized Pascal cap](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) exposes higher-order corrections when the second moment does not suffice; [dual A/B root-system register](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) proposes two marks, not one scalar, for the tournament analogue. The [abstract residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) similarly separates ordered occupancy from scalar projection. Here the named frame and normalized product ensure the exact group survives factorization even in bad characteristic. The sharp degree barrier shows why a uniformly bounded collection of low-order scalar transfer probes cannot by itself replace coherent tensor data for arbitrary finite monodromy.
