# The rank-two chart of a generic nine-Veronese cubic is not unirational

30 December 2026. Scope: geometric obstruction; not a rational-solubility decision or a height theorem.

Let k be algebraically closed of characteristic zero. Let g,h be general ternary cubic forms, with smooth plane zero curves meeting transversely in nine points. Write J_{g,h}=(3B-A)/2 for the symmetric cubic on symmetric 3x3 matrices obtained by contracting their symmetric cubic tensors with three copies of M: A uses three cross contractions, B uses one cross and two internal contractions. Then J_{g,h}(vv^t)=g(v)h(v). The nine-node cubic family is F=J_{g,h}+lambda det M. Put Z={det M=J_{g,h}=0} in P^5, independent of lambda.

## Theorem
For a nonempty Zariski-open set of pairs (g,h), Z is a normal integral projective threefold with trivial Cartier canonical class and canonical singularities. A smooth projective resolution has a nonzero regular three-form. Consequently Z and its rank-two open subset are not geometrically unirational. No dominant rational parametrization of this entire rank-two locus can be a uniform seed decoder, even after finite field extension. This neither rules out special rational subvarieties nor rules out rational points, and does not obstruct non-geometric primitive recursive algorithms.

### 1. Ordered factorization and generic smoothness

The morphism P^2 x P^2 -> P^5, ([u],[v]) -> [uv^t+vu^t] has image det M=0. Over k the associated quadratic factors uniquely as an unordered product of linear forms (including a square), so its fibers are exactly permutation orbits. Finite because projective and quasi-finite. On the distinct-pair locus it is the etale double cover of rank two. The determinant hypersurface is normal: singular locus is the rank-one Veronese, codimension two in the hypersurface, and it is a hypersurface.

Put W=preimage Z. If a,b,c,d denote g(u),T_g(u,u,v),T_g(u,v,v),g(v), and similarly for h, then the polarized restriction equation is
  2J_{g,h}(uv^t+vu^t)=9(b_g c_h+c_g b_h)-(a_g d_h+d_g a_h).
It is symmetric of bidegree (3,3), and at the diagonal equals 16g(u)h(u).

For a fixed rank-two M, move M to diag(1,1,0). Restricting a cubic to the image two-plane is a surjective map to a four-dimensional binary cubic space; J_{g,g}=a^2+3ac+3bd+d^2 there, with binary coefficients normalized as (a,3b,3c,d). This quadratic form is nondegenerate (two 2x2 blocks each determinant -9/4). Thus the polarized pairing J_{g,h} is nondegenerate on those two binary restrictions. In the universal equation J_{g,h}=0 the parameter differential in (g,h) vanishes only when both restrictions are zero; this imposes eight independent linear conditions, while the rank-two projective locus has dimension four. The projection of the exceptional incidence lies in a proper closed subset of parameter space. Remove it; the universal hypersurface on rank-two matrices is smooth. Generic smoothness in characteristic zero gives a dense open parameter set on which its fibers are smooth. In particular W is smooth away from the diagonal.

On the diagonal the derivative of J_{g,h}(vv^t) in any ambient symmetric direction N is (3/2)[g(v)T_h(v,N)+h(v)T_g(v,N)]. Equivalently restrict the (3,3) equation to the diagonal: it is a nonzero scalar times gh. At a zero of exactly one of g,h the restriction has nonzero differential, by smoothness of the plane cubic. At their nine intersection points the ambient derivative is zero. Hence W is smooth off exactly these nine distinct points. It is connected since H^0(O_W)=k from the Cartier divisor sequence O(-3,-3)->O->O_W and Kunneth (H^1(O(-3,-3))=0). Generically reduced, S2 and regular in codimension one, hence normal by Serre. A connected normal scheme is integral here.

### 2. The nine singularities are canonical, without claiming they are ordinary nodes on W

At each common zero on the diagonal, the Hessian of the restriction to the smooth diagonal is the nonsingular binary product of the independent linear terms of g and h. Thus the full 4-variable local hypersurface Hessian has rank at least two. The analytic splitting lemma writes the germ as xy+f(z,w)=0 over C, with f possibly having higher order terms. The singularity is isolated, so f has isolated critical zero and is nonzero. A generic one-dimensional linear slice of (z,w) has f(t)=c t^r+..., c !=0, so xy+f(t)=0 is an A_{r-1} surface germ (smooth if r=1). Equivalently this is a compound A singularity. The standard isolated cDV criterion gives terminal, in particular canonical, threefold singularities. Reference: M. Reid, Canonical 3-folds, https://webhomes.maths.ed.ac.uk/cheltsov/quotient/pdf/reid2.pdf and Minimal Models of Canonical 3-Folds, https://webhomes.maths.ed.ac.uk/cheltsov/quotient/pdf/reid3.pdf. Only the canonical conclusion is used. W itself is not asserted to have nine ordinary nodes; its anti-diagonal Hessian can vanish.

Adjunction gives K_W=O_W because the ambient product has K=O(-3,-3). Thus a generator of its dualizing sheaf extends to any resolution, by canonicity.

### 3. Quotient and differential descent

Z is a complete intersection of two cubics: det irreducible and J not divisible by det since J restricts to gh !=0 on rank one. Its rank-two locus is smooth from step 1. The rank-one intersection is the union of two plane cubic curves in the Veronese, of dimension one, hence codimension two in Z. The complete intersection is generically reduced and S2, regular in codimension one: normal, with connectedness/integrality also following from the surjection of integral W. The induced finite map W -> Z has degree two, with branch locus contained in the diagonal curve, hence etale in codimension one. Adjunction gives the Cartier class K_Z=O_Z. The finite map is crepant: K_W=q^*K_Z as Weil canonical divisors, choosing compatible rational top forms by pullback, since there is no branch divisor.

For completeness, a discrepancy a(E,Z) along any exceptional divisor of a resolution is an integer (Cartier canonical class). Normalize that resolution in k(W), and take a divisor D over E of ramification index e. At the generic DVR, the tame ramification formula and crepancy give
   a(D,W)+1=e(a(E,Z)+1).
Canonicity of W implies a(E,Z)>-1, hence a(E,Z)>=0 by integrality. This holds for every divisor, so Z is canonical. The regular volume form can also be seen by Poincare residue in the ordered chart: switching two dimension-two factors acts with sign (-1)^(2*2)=+1 and the defining equation is symmetric. Unlike a quotient with a top-form sign character, the unordered quotient preserves the section. This is consistent with adjunction and crepancy.

On a projective resolution of Z the nonzero section of K_Z pulls back to a regular three-form. A dominant rational map from projective space in characteristic zero would, after restriction to a suitable general projective three-plane, give a generically finite dominant rational map from P^3. Pullback would be a nonzero rational three-form regular on the domain of definition, hence extends across codimension >=2 by smoothness, since a rational map to a proper variety is defined at codimension-one points. But H^0(P^3,Omega^3)=0. Contradiction.

## Arithmetic boundary

The proof applies to a nonempty rational parameter open, and remains applicable after splitting a nonsingular binary quadratic register into two independent pencil factors. It leaves completely open the existence of small special soluble fibers, the complement det !=0, and a PR Boolean through other methods. The rank-one selector can separately fail even on soluble nine-node fourfolds; the obstruction here says moving to rank two does not restore a *dominant rational chart*. It is important not to turn non-unirationality into a claim that rational points do not exist.

As a limited numerical check, for the diagonal Selmer pair g=(3,4,5), h=(24,108,320), the rank-two equation is
72a^3+432d^3+1600f^3+210(3adb-b^3)+540(3afc-c^3)+910(3dfe-e^3)=0
on M=[[a,b,c],[b,d,e],[c,e,f]]. Direct integer enumeration of all 13^6 tuples in [-6,6]^6 found no rank-two point (det=0 and at least one 2x2 minor nonzero). This is only a finite height screen; it asserts no global obstruction for that specialized Z, and the generic smoothness hypotheses have not been checked for this example.
