# Reversing the end edge disproves the variable-rank seesaw mechanism (S28)

Transfer 1419, [pinned archive S28](https://github.com/eliottcassidy2000/math/commit/80cd310bfbab54606972bb2deb7d776b84eb046c), `04-computation/seesaw_final_push.py`. Distinct-vertex path-chain convention.

The archive's algebraic identity is correct when β₂=0, but it does not establish an increase in rank ∂₃ across different tournaments: ∂₃ depends on both β₁ and the dimension of Ω₂. We give an explicit all-order family where β₁ rises by one and rank ∂₃ does not change at all.

## 1. A single reversed end edge

Let J_n be the tournament on 0,...,n−1, n≥3, oriented increasingly except for the arc n−1→0. Let T_n be the ordinary transitive tournament. The distinct-path complex of T_n is the ordered simplex.

Every allowed path of J_n is increasing except possibly for one step n−1→0. If it contains that step and at least one other vertex, its coefficient in any member of Ω_p, p≥2, is forced zero. Indeed, if a vertex i immediately precedes n−1, delete n−1: the resulting face contains the forbidden step i→0. The only vertex that can be inserted to repair this forbidden step is n−1, since that is the only in-neighbor of 0. Inserting anywhere else leaves the forbidden consecutive pair uncorrected. Thus the forbidden boundary row has the single parent path with coefficient ±1. If instead a vertex j follows 0, delete 0, obtaining n−1→j; the only out-neighbor of n−1 is 0, so the analogous singleton row forces zero. At least one of these cases holds for a path with a wrap and p≥2.

Every increasing word of length ≥3 is allowed. Its boundary is allowed except for a two-path (0,i,n−1) whose middle deletion is the missing forward shortcut (0,n−1). Consequently:
- Ω₀ and Ω₁ have dimensions n and binom(n,2).
- Ω₂ is the ordinary ordered-simplex 2-chain group with one primitive constraint: the signed coefficient sum on the forbidden forward endpoint edge is zero. Its dimension is binom(n,3)−1.
- Ω_p for every p≥3 is the entire increasing simplex p-chain group, of dimension binom(n,p+1).

The inclusion into ordinary simplex chains in degrees ≥2 respects boundaries, except that degree-one reverse edge of J_n is separate and never in the image of ∂₂.

## 2. Exact boundary ranks and integral homology

For all p≥3, the image of ∂p is the ordinary simplex boundary image, with rank binom(n−1,p). This holds over every field and the ordinary simplex has its usual integral exact sequence from the cone contraction. In degree two, Ω₂ is exactly the preimage under the ordinary simplex boundary of the hyperplane of edge chains having zero coefficient on (0,n−1). That edge coordinate is surjective on ordinary 2-boundaries, witnessed by the boundary of (0,1,n−1). Hence r₂=binom(n−1,2)−1. These ranks hold over every field.

To see the integral H₁ directly, read the coefficient of the reversed edge in a 1-cycle. Every 2-boundary has reversed-edge coefficient zero, so this defines a well-defined homomorphism on H₁. It is surjective: the directed triangle 0→1→n−1→0 reads 1. Any integral 1-cycle with zero reverse-edge coefficient is an ordinary simplex cycle using no forward endpoint edge. It bounds an ordinary simplex 2-chain; that chain automatically meets Ω₂'s single constraint because its boundary has zero forward endpoint coefficient. Thus the homomorphism has zero kernel and H₁(J_n;Z)=Z. Independent reviewer verified the singleton forbidden-row argument and primitive integral class. For p≥2, kernels and images agree with those of the full ordered simplex (in degree two the simplex kernel already meets the constraint), hence H_p(J_n;Z)=0. H₀=Z.

In contrast H₁(T_n)=0, but r₃(T_n)=r₃(J_n)=binom(n−1,3). Increasing β₁ from zero to one here decreases ω₂ by one, exactly canceling the rank effect in r₂. Also ω₃ and r₄ remain fixed. Therefore the alleged force that rank∂₃ must increase by one across tournaments is false, in every order n≥3 where the ranks are defined, even assuming β₂=0 on both sides. This family does satisfy the seesaw; it disproves that proposed mechanism, not the seesaw itself.

## 3. Correct conditional algebra

For two boards of the same order, exact rank bookkeeping gives Δr₃=Δω₂+Δβ₁−Δβ₂ and Δβ₃=Δω₃−Δω₂−Δβ₁+Δβ₂−Δr₄. Rank increase by one under Δβ₁=1 holds only if ω₂ and β₂ do not change. The source's 300 random seven-vertex boards show mean rank difference +0.40, not +1, and rely on floating-point SVD. No assumption about an unrestricted upper bound on β₃ is justified by those samples.

The new family shows how one named forbidden seam changes the chain space rather than simply lowering one rank. Compare the induced-carousel inclusion winding proof, the exact cyclic-arc Ω₂ formula, and the earlier raw-matrix rank tests. There is an integral witness for the one extra class, not a statistical explanation of the whole conjecture.
