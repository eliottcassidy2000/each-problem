# Exactly-three noncommuting grids: a linear orthogonal triangle and at most two spectra

2026-12-30. This is an exact geometric reconstruction for one branch of the remaining three-conic problem, extending [the physical rank-one grid](https://github.com/eliottcassidy2000/each-problem/commit/00b18b43710b57e2c44ce9d50851bd0f4ee7741b) and complementary to [the finite nine-candidate support reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/ee5d0618a1963b097c2707762c2c1fa313d2bae6). It does not infer the global discriminant norm identity from its local rank-one equations and does not produce a rational point.

## Guards

Work over the geometric splitting field, characteristic zero. Keep three smooth P conics, three smooth Q conics, both relevant simple determinant pencils, and bijective physical pairing maps. Suppose every Q is noncommuting with each P-pair (exactly-three pattern). Normalize P1=I and P2 diagonal. By bijective rank-one pairing, label corrections so that
    Q1=I+u1u1^T, u1=(0,a,b),
    Q2=I+u2u2^T, u2=(c,0,d),
    Q3=I+u3u3^T, u3=(e,f,0),
with a,b,c,d,e,f all nonzero (individual rank-one square roots chosen over the closure). For P3, label its three distinct ordinary eigenlines by the same Q index using the P1,P3 pairing (this is a physical named matching, not a guessed permutation). Assume **no corresponding missing-axis coincidence** between the P1,P2 and P1,P3 eigenframes. The coincident-support case is covered by other finite reconstructions; it must not be silently included here. The noncommuting hypothesis ensures the correction u_j has two nonzero complementary components in each paired eigenframe.

## 1. Linear reconstruction of the P3 eigenline triangle

Let w_j span the P3 eigenline matched to Q_j. It is perpendicular to u_j because u_ju_j^T lies in the common column plane of the rank-two pencil difference I−P3/μ_j. Here μ_j is the corresponding P3 eigenvalue. As P3 is symmetric with distinct roots, its eigenlines are mutually orthogonal and each is nonisotropic (otherwise that line would be orthogonal to the entire eigenbasis, contradicting nondegeneracy of the ambient dot form).

In the noncoincident branch, scale those eigenvectors uniquely as
    w1=(t1,b,−a), w2=(−d,t2,c), w3=(f,−e,t3).
These are exactly the perpendicular conditions and the nonmissing components are nonzero. Orthogonality of the three eigenlines is now the linear triangle system
    −d t1 + b t2          = a c,
     f t1        − a t3   = b e,
            − e t2 + c t3 = d f.
Its determinant is a d e−b c f. Thus whenever that determinant is nonzero the P3 eigenframe is uniquely determined by the three Q rank-one corrections and the marked pair P1,P2, without any further nonlinear frame search.

If the triangle determinant vanishes, a d e=b c f. Substitute t2=(d t1+ac)/b and t3=(f t1−be)/a into the last equation. Its t1 coefficient vanishes, and consistency is exactly
    a² d²+c²(a²+b²)=0.
If this fails there is no P3 in this branch. If it holds there is one affine parameter t1, and one must still reject isotropic vectors and solve the remaining matrix conditions. In particular this singular triangle is impossible in a real positive-definite P1 normalization with real correction vectors, since all a,b,c,d are nonzero and the displayed sum of squares is positive. Over complex fields it is a real additional algebraic case, not automatically impossible.

The determinant of the **Q correction matrix** (u_j rows) is instead a d e+b c f. Thus the triangle divide is not the earlier half-line determinant/row-rank divide; one must keep both signs distinct.

## 2. For a recovered nonisotropic frame, at most TWO simple spectra

Normalize the mutually orthogonal w_j to unit vectors over the algebraic closure. In this frame each u_j has exactly two nonzero components along w_k,w_l, k,l≠j. Let A_j and B_j be their respective squares. For a diagonal P3 in this frame with eigenvalues μ1,μ2,μ3, the rank-one condition Q_j−P3/μ_j reduces on its complementary 2×2 block to
    R_j(μ) =
    (μ_j−μ_k)(μ_j−μ_l)
       + μ_j[B_j(μ_j−μ_k)+A_j(μ_j−μ_l)] =0.
This is the determinant of the complementary rank-one residual after clearing μ_j²; for simple nonzero μ the other diagonal-pencil block has rank two and the displayed condition forces the required rank exactly one (the offdiagonal of u_ju_j^T on this block is nonzero). Also the distinct eigenvalue labels make the pairing bijective by construction for P1,P3.

Each R_j is a smooth projective conic in μ-space: in the linear coordinates r=μ_j−μ_k,s=μ_j−μ_l,t=μ_j it is rs+t(B_j r+A_j s), with matrix determinant A_j B_j/4 nonzero. The first two conics are distinct, because R1(e2)=0 but R2(e2)=1+A2+B2=det Q2≠0. Hence their intersection has length four by Bézout. It already contains two distinct forbidden spectral points e3=(0:0:1) and (1:1:1). Thus there are at most two further geometric points, counting residual intersection multiplicities. Check R3 on them, reject zero or repeated eigenvalues, and test the other P2,P3 rank-one contacts and the full norm/discriminant identity. These tests use fixed-degree algebraic arithmetic.

So in the noncoincident, nonzero triangle-determinant branch the actual P3 completion is at most a two-solution eigenvalue problem after a unique linear eigenframe solve. The arithmetic matching must then transport the actual selected geometric solution; a count of possible completions does not supply an E-point or descent of a particular choice.

## Scope

The three t_i equations concern the **named** pairings of the corrections to the two simple pencils. Rescaling a chosen rank-one square root or diagonal basis changes those displayed coordinates, not the invariant completion problem. The zero-triangle case, coincident-support case and global cubic-square/contact compatibility remain separate; the earlier finite support-bank theorem can still be used in all those cases. The [physical normal-rank bridge](https://github.com/eliottcassidy2000/each-problem/commit/438eec991b351d5373ff61ebadf9738f2a054088) gives U∩H≤1 for exactly-three; the [full-rank half-line determinant character](https://github.com/eliottcassidy2000/each-problem/commit/6261e216d408a31d01c2acd2dc08363aa04d44e9) applies if the half-line determinant is nonzero. None of these tests is asserted to force a rational line, the global discriminant norm identity, or unrestricted primitive-recursive cubic decision.
