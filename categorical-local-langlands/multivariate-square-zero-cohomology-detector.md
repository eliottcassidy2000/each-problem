# Square-zero cohomology detectors: a multivariate extension of the PGL2-at-2 algebra

Source [TPColor, PGL2AtTwo.lean (original algebra checks)](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/19824734e7e66fd38679cd0db910c93051446a8d/PGL2_counterexample/PGL2AtTwo.lean). The repository advertises computational/algebraic Lean checks, not a complete Lean proof of the categorical local Langlands counterexample. The following is an independent algebraic extension, not a claim about the geometric comparison functor.

## Named square-zero restriction principle

Let k be a field of characteristic two, G an affine group scheme, R a commutative G-algebra which is an integral domain. Suppose H=alpha_2^r is a subgroup scheme acting trivially on R. Write E_i for the r standard degree-one cohomology generators. There is an exact ring identity

    H^*(H,R)=R[E_1,...,E_r],  deg E_i=1.

Indeed for one alpha_2 its dual Hopf algebra is k[d]/(d^2) with primitive generator d. The resolution of k with one free rank-one term in every degree and all positive differentials multiplication by d is exact (image=kernel=(d)). Applying Hom(-,k) gives zero differentials. The degree-one self-chain shift gives the nonzero iterated Yoneda products, hence polynomial cohomology. The r-fold tensor resolution over k remains exact, and the total Hom complex identifies its products with the tensor product of these polynomial rings. With R a trivial module, tensor the scalar answer with R (finite free terms in each degree).

Suppose degree-one classes z_1,...,z_s in H^*(G,R) restrict to linear forms

    res(z_j)=sum_i a_ij E_i,  a_ij in R.

If the r-by-s coefficient matrix has column rank s over Frac(R), then the classes z_j generate a polynomial subalgebra k[z_1,...,z_s] of H^*(G,R). Proof: after extending scalars to Frac(R), the marked linear forms can be completed to a basis, so substitution of them is an injective polynomial map. A polynomial relation upstairs would restrict to a relation downstairs, impossible. For every cohomological degree n this supplies at least binom(n+s-1,s-1) independent named classes. This statement also detects polynomial dependence of the restricted forms when rank drops; it does not imply a relation upstairs.

## Application to the source cocycle and product groups

For one SL_2 in characteristic two, let R=k[X,Y] with action the Frobenius-twisted standard plane. The source computes the cocycle

    z(g)=ab X+cd Y,  g=[[a,b],[c,d]].

The upper infinitesimal subgroup alpha_2 has g(t)=[[1,t],[0,1]], t^2=0. The Frobenius-twisted action is trivial there, and the restricted cocycle is t X, i.e. X E in H^1(alpha_2,R). Thus all powers are nonzero by the rank-one polynomial criterion, independently of the full Hochschild square-zero coefficient argument. The source already proves non-coboundarity of those powers; this is a concise alternative algebraic explanation.

For G=(SL_2)^r take R=k[X_1,Y_1,...,X_r,Y_r] with the product action and pull back the named cocycles from each factor. Their joint restriction to alpha_2^r is X_i E_i, diagonal matrix with nonzero determinant. Hence in degree n at least binom(n+r-1,r-1) independent products occur, with explicit named monomials. The coefficient ring can in fact be used to track the multidegree Sym^(n_i)(V_i^(1)) separately. This is a multi-register obstruction: checking each factor independently would miss how the distinct marked generators combine.

Note the subgroup scheme is essential: alpha_2 has only the identity as points over reduced fields, so checking ordinary finite field group tables would see none of these directions. Its nilpotent functor-of-points data carry the witness. This contrasts with our finite Galois torus cochain certificates over number fields, where the relevant finite group and integral transport do capture the local class. Neither model should be silently substituted for the other.

No conclusion is claimed for GL_n, arbitrary local Langlands parameters or the full conjectural equivalence. Identifying these invariant cohomology classes inside the required geometric singular-support category and verifying the comparison hypotheses remain separate tasks, as the source's partial Lean checks themselves indicate.
