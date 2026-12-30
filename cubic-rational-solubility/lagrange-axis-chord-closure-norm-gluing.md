# Exact chord-and-tangent closure of a cyclic cubic splitter: a marked norm obstruction

This answers the question raised after [Cauchy's integral norm-gluing gate](https://github.com/eliottcassidy2000/each-problem/commit/957a29c8c86a48f1ca34f0a052ceb26461d796bc): can the same three marked axis points themselves force a nontrivial norm image on a moving CM section? Ordinary repeated chord-and-tangent cannot do it, for an exact group-law reason. The statement holds for any smooth plane cubic, not only CM.

Let C/K be a smooth plane cubic, E its Jacobian, D the K-rational hyperplane divisor class. Let L/K be cyclic cubic, G=<σ>. Suppose a line cuts C in the reduced orbit P,σP,σ²P, so [P+σP+σ²P]=D. Work in Pic^1(C_L)=C(L), using P as origin for translations by E(L). Put δ=σP−P and Γ=Z[G]δ.

## 1. The exact marked closure
For two points with coordinates P+x,P+y, the third intersection of their chord (tangent when equal) has coordinate P+(d−x−y), where d=D−3P=δ+(σ²P−P) belongs to Γ. Thus everything obtained by iterating chord and tangent from the three marks stays in P+Γ. Conversely the operation f(x,y)=d−x−y generates addition via f(f(x,y),0)=x+y and negation via f(x,d)=−x; d=f(0,0) is already generated. The initial two differences generate Γ since σδ=(σ²P−P)−δ. The closure is therefore exactly P+Γ, not merely contained in it.

The group relation Nδ=0 implies Γ⊂E(L)^{N=0}. Every point Q in the closure satisfies
```
          [Q+σQ+σ²Q]=D.
```
Geometrically every orbit generated this way remains collinear as a divisor, even when the original and new physical lines differ. In particular, taking the norm of ANY difference of two generated points produces zero. Neither a large finite chord tree nor its full infinite closure creates a nonzero class in NE(L)/3E(K).

## 2. Exactly when the closure itself has a K-point
A point P+x is K-rational iff δ+(σ−1)x=0. Since N annihilates Γ, Γ is a cyclic module over R=Z[ζ_3], with generator δ and σ acting as ζ_3. In Γ/(σ−1)Γ, this generator spans the entire quotient, and the quotient is either 0 or F_3. As R is a PID, Γ is either free of rank one or R/I with a nonzero ideal I. The quotient vanishes precisely when Γ is finite of order prime to 3: the prime (1−ζ_3) has norm 3. This includes Γ=0 for a degenerate repeated mark, though the stated axis orbit is reduced.

Thus for a nontorsion difference δ, *no* rational point occurs anywhere in the chord-and-tangent closure. For finite Γ of order divisible by 3 the same conclusion holds; otherwise a rational point occurs and is necessarily a rational flex. The latter follows from the norm equality above, giving 3Q=D, which for a smooth embedded plane cubic is exactly the flex criterion. More generally, a rational flex anywhere on C exists iff δ∈(σ−1)ker N on the genuine E(L) group. Saturating Γ within that full norm-zero group can account for new rational flexes, but cannot find a non-flex rational point while retaining N=0. A finite Hessian intersection tests rational flex existence independently of any Mordell–Weil search.

## 3. Which norm class is actually required
Write A=E(K), M=E(L), B=ker N, I=NM⊂A. These are the literal groups, including torsion. The exact connecting map
```
    I/3A  -->  B/(σ−1)B,
    N R  |-->  (σ−1)R mod (σ−1)B
```
is injective: if (σ−1)R=(σ−1)b with b∈B, then R−b∈A and NR=3(R−b). It is well-defined since changing a lift by b changes the boundary by (σ−1)b; adding 3A has zero effect. Its image exactly equals (σ−1)M/(σ−1)B.

The class [δ] in B/(σ−1)B lies in that image iff C(K)≠∅: if the classes agree, adjust R by b so (σ−1)R=δ, giving Q=P−R rational. Conversely Q rational gives R=P−Q with this identity. This gives a *single* required class of I/3A, not merely the inequality that its dimension should reach r. Its sign is the negative of the correct Jacobian covering coset:
```
        N(P−Q)=D−3Q=−π(Q),   π(Q)=3Q−D.
```
So if a rational point exists, the injective map identifies the unique mod-3 Jacobian coset supplied to the finite 3-covering fiber compiler. This is the marked counterpart of Cauchy's group-level sufficient gluing test and remains exact even with torsion. For any new point T∈C(L), the candidate norm is explicit:
```
        N(T−P)=[T+σT+σ²T]−D.
```
A nonzero candidate norm requires a genuinely noncollinear orbit divisor in the sense of linear equivalence; a nonzero class mod3 also requires nondivisibility in A. Merely choosing a second K-line whose cubic splitter is L gives another zero norm. This does not rule out constructions using a new nonlinear curve or independent point. It identifies what the additional arithmetic construction must provide beyond the original axis marks.

## Scope
The result does not certify nonexistence of rational points on C when the small closure misses them. The global norm-gluing problem and PR height of the moving CM parameter remain open; an actual new noncollinear L-point, potentially with suitable local reductions, could still close the desired class. It does not assume rank stability, Mordell–Weil saturation, BSD, or a conjecture about prime distributions.

Three archive analogies:
- [Rational Pythagorean secants](https://github.com/eliottcassidy2000/abstract-structures/commit/e9c8f28f355a8bd69c009211776f5e05126bd8a7): keeping the actual third contact rather than just a rational coordinate ratio is essential.
- [Ternary affine-tree leaf distance](https://github.com/eliottcassidy2000/abstract-structures/commit/aa6e083e4747a21e4e217ba95842f19b3014c733): a large tree need not add an independent direction; here all iterates generate one Eisenstein module.
- [Marked-state gluing and determinant normalization](https://github.com/eliottcassidy2000/abstract-structures/commit/eb19b136fcf66fdcfb316338b8f90f24729b6fab): the marked quotient and the actual gluing are separate; here precisely I/3A measures the missing boundary classes.

The physical tame reduction bank in Cauchy's result can detect a selected cocycle, but this chord closure never gives the missing norm image. The [cofactor height bridge](https://github.com/eliottcassidy2000/each-problem/commit/e240241fca44cbeb005f5fae3fa9f70297184899) supplies the bounded downstream witness from the identified rational coset.
