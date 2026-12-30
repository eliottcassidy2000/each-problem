# Categorical local Langlands: exact Frobenius-height witnesses and a finite jet bound

Source pin: [TPColor/categorical-local-langlands-conjecture at a101ce83](https://github.com/TPColor/categorical-local-langlands-conjecture/tree/a101ce83fad1e895832c267b08b0d7f8a6397c01), in particular [PGL2AtTwo.lean](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/PGL2_counterexample/PGL2AtTwo.lean), the [PGL2 preprint](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/preprints/Fargues-Scholze%20CLLC%20preprint.pdf), and the [GLn proposed proof](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/preprints/GLn_proposed_proof.pdf). The twelve-page PGL2 preprint and complete Lean file were read; the first twelve pages and contents of the 313-page GLn preprint were inspected. This is a scoped mathematical extension, not an independent verification of every imported categorical theorem and not a claim of solving local Langlands.

## What the two proposed claims actually concern

The PGL2 paper studies the integral formulation of Fargues–Scholze I.10.2 at ell=2 with E=F5((u)), R=Z2[zeta5], residue field F16, dual group SL2. Its proposed contradiction compares eventual vanishing of Ext for pairs of compact automorphic objects with a bounded coherent spectral object having nonzero self-Ext at every degree 3m and nilpotent singular support. The argument uses a cone on the based derived fibre, rational SL2 cohomology (Parker/Jantzen), the fourth-power loop homotopy in Lemma 4.1, an adjunction injection in Proposition 4.2 and an integral-lift support calculation. The Lean file checks the explicit cocycle, non-coboundary computation, selected matrix identities, and the abstract Ext obstruction with Ext hypotheses. It does not formalize the full stack equivalence or its failure.

The separate GLn manuscript uses Q_ell coefficients over finite extensions of Q_p, and explicitly retains Standing Assumptions 1.1 (Gleason–Hansen's relative coefficient formalism, including Drel(Bun)=Dlis(Bun)) and 1.2 (agreement of relative and Fargues–Scholze spectral actions with the same cyclotomic normalization). Its W1 and W2 require the actual prescribed module action, not just abstract isomorphism classes or graded dimensions: W1 uses marked profile freeness; W2 retains bar faces, vacuum counits and Weil data. These claims concern different coefficient regimes and groups. The rational manuscript does not contradict the integral PGL2 obstruction.

## 1. All Frobenius rungs of the explicit rational cocycle

Let k be a field of characteristic two, G=SL2, V its natural two-dimensional representation. Fix r>=0, Q=2^r, h=2Q. On the symmetric algebra of V^(r+1) with coordinate generators X,Y write

    g=(a b; c d),  gX=a^h X+c^h Y,  gY=b^h X+d^h Y,
    z_r(g)=(ab)^Q X+(cd)^Q Y.

The ordinary formula z_0(gg')=z_0(g)+g z_0(g') follows either from the extension 0 -> V^(1) -> Sym^2 V -> k -> 0 or direct expansion. Precomposing with the entrywise Q-power group morphism gives exactly the displayed action and cocycle for every r. In the rational natural-cochain model of the source, use the cup product followed by symmetric multiplication. Then z_r^{cup n} is a cocycle with values in Sym^n(V^(r+1)), for every n>=1.

**Theorem.** Every such cup power is nonzero in rational cohomology. Its restriction to the upper unipotent finite group scheme alpha_h is nonzero; restriction to alpha_Q is the zero cochain. In particular the minimal 2-power truncation in this nested family detecting the class is h=2^(r+1).

Proof. For each m use the test algebra A_m=k[t_1,...,t_m]/(t_1^h,...,t_m^h), and upper unipotents u(b)=(1 b;0 1). In A_m each t_i^h vanishes, so these unipotents act trivially on the twist. The cocycle value is z_r(u(t_i))=t_i^Q X. Hence on n independent test points the cup power is

    (t_1^Q ... t_n^Q) X^n.

Suppose it were a boundary on alpha_h. Evaluate the primitive h_0 on its n-1 universal coordinate variables in A_{n-1} and take the coefficient of X^n. This scalar has a polynomial representative of degree <h in each variable. Every term of the cochain differential is obtained from that polynomial by omitting an endpoint or substituting t_i+t_(i+1) for one merged variable and retaining all other inputs. This uses naturality; the action on the coefficient module is trivial on alpha_h. The substitutions are legal since (t_i+t_(i+1))^h=t_i^h+t_(i+1)^h=0.

An omitted endpoint cannot supply all n exponents Q. In the merge term, the one merged source variable would need exponent Q+Q=h to contribute the distinguished target monomial. But the representative has exponent strictly below h in that source variable. No differential term contributes its coefficient. The cup power gives coefficient 1, contradiction. If b^Q=0 then z_r(u(b))=0, so the lower rung vanishes identically. This proves the exact first detected rung for this family. Restriction from G to alpha_h gives the claimed rational G-cohomology nonvanishing.

This proof extends the square-zero test in the linked Lean file. It proves neither the entire cohomology dimension table at higher twists nor the nilpotent support/Ext comparison on a different Langlands parameter stack.

### Exact marked test rank and the tournament forest register

Take m variables, h=2Q as above. Let b_i=sum_j a_ij t_j for i=1..n, with coefficient matrix A. Then b_i^h=0 and

    product_i b_i^Q = sum_{I subset [m], |I|=n} det(A_I)^Q product_{j in I} t_j^Q.

Indeed U_j=t_j^Q have square zero; Frobenius raises coefficients to Q; selecting repeated columns vanishes, while each distinct-column coefficient is the permanent and hence determinant in characteristic two. Thus there is a nonzero marked cup-power value iff rank A=n. Exactly n independent linear slots are necessary and sufficient. This is an exact statement about linear test points, not a restriction on general nilpotents.

Take a tournament on m labeled vertices, and for a list of n distinct underlying arcs choose b_e=t_u+t_v on arc (u,v). The matrix is the binary vertex-edge incidence matrix. Its selected rows are independent exactly when their undirected graph is a forest: a cycle sums to zero, and a leaf induction proves forest independence. For a forest, every nonzero Plücker coefficient equals 1 and is supported on a selected variable subset obtained by omitting exactly one vertex in each component (including isolated vertices). This follows by deleting one column from each connected tree incidence block, whose square determinant is 1 via leaf elimination; every other column allocation has deficient rank in some component. Hence a forest with component sizes m_1,...,m_(m-n) has exactly product_j m_j surviving named monomials. For n=m-1, the observer detects precisely spanning trees of the tournament's underlying complete graph. Direction does not survive this binary read; one cannot turn this into an orientation-sensitive Hamiltonian-path criterion.

## 2. Finite jet sufficiency on smooth based derived loops

This generalizes PGL2 Lemma 4.1. Let X=Spec A be a smooth affine scheme over a field k, with a k-point x, augmentation ideal J, and tangent dimension d at x. Consider the based derived loop O(LX)=k tensor^L_A k, modeled by the simplicial two-sided bar C_n=A^{tensor n}. Let J_n be the kernel of the total augmentation. For s>=0 set B^{(s)}_n=C_n/J_n^{s+1}. All bar faces and degeneracies preserve total augmentation; this quotient is a simplicial algebra.

**Theorem.** C -> B^{(d)} is an equivalence. Retaining any s<d fails to recover the full loop (the nonzero homotopy in degree d is lost). For two pointed maps f,g:X->Y whose pullbacks agree modulo J^{d+1}, the induced maps on based derived loops are homotopic. If there is a group action fixing the basepoints and the maps are equivariant, the same conclusion holds equivariantly.

Proof. Smoothness gives gr_J A=Sym(J/J^2). Write W=J/J^2. In a tensor power the total-augmentation associated graded is Sym(W)^{tensor n}; its internal-degree j summand and simplicial bar differential therefore compute the internal-degree j part of Tor over Sym(W). The Koszul resolution identifies this as wedge^j W in homotopy degree j, and zero elsewhere. The finite filtration of B^{(s)} by powers of J_n has exactly these graded factors for 0<=j<=s. The spectral sequence collapses: a boundary connects opposite homological degree by one while going to higher augmentation filtration, so cannot connect two diagonal entries. Equivalently, descending induction in filtration gives homotopy of each quotient in exactly its allowed degrees. Consequently pi_i B^{(s)} is wedge^i W for 0<=i<=s and zero above s (wedge terms naturally vanish above d).

On the other hand pi_* C=Tor^A_*(k,k)=wedge^* W by the local regular-sequence resolution at x. The quotient map identifies pi_1 with W by sending the bar representative [a] of a in J to its first-order part. Multiplication agrees with exterior multiplication on associated graded in both models. Thus C -> B^{(d)} identifies all homotopy groups and is an equivalence. For s<d, pi_d of the target is zero and that of the source is not.

The maps on bar constructions induced by f^*,g^* agree after passage to the quotient by J_n^{d+1} in the source-X bar, since every differing tensor factor belongs to J^{d+1} and hence to the total ideal's (d+1)-st power. Cancel the equivalence C(X)->B^{(d)}(X). All constructions are equivariant when there are equivariant data, and an equivalence in the equivariant category is detected on the underlying object. This proves the statement.

This is a finite exact jet sufficiency statement in the underlying simplicial-algebra category, not merely a statement about the action on tangent homology. The minimal s for recovering the loop is d; no optimality of the map comparison threshold beyond sufficiency is claimed.

### Power maps and a general tame-return transport hypothesis

If H is a smooth affine matrix group over characteristic p, of dimension d at the identity, the power map P_{p^a}:U->U^{p^a} satisfies

    U^{p^a}-1=(U-1)^{p^a}

as matrices, including on arbitrary commutative test rings (the two summands commute). Its pullback sends the augmentation ideal into J^{p^a}: matrix entry functions of U-1 generate J for a closed matrix-group embedding in GL_M. Hence P_{p^a} induces an equivariantly nullhomotopic based loop map as soon as p^a>d, by the theorem (conjugation-equivariant). For SL2 in characteristic two, d=3 and exponent 4 suffices; for GL2, d=4 and this argument gives exponent 8. More generally d=n^2-1 for SL_n, d=n^2 for GL_n. These are sufficient exponents, not proven necessary for power maps.

We can also extend the *formal transport conclusion* of the PGL2 proof. Suppose Y is the derived zero fibre in S=H x H of the tame relation r(X,U)=XUX^{-1}U^{-q}, and q-1 is divisible by some p^a>d. Write Omega={1} x^h_H {1}; the based inclusion j:Omega->Y induces on H-equivariant derived QCoh

    Hom(k,N'[i]) -> Hom(j_*k,j_*N'[i])

injectively for every N' and i for which the indicated affine pushforwards and pullbacks are defined.

Here is the same argument without SL2-specific assumptions. Set Z={U=1}, W=Y x^h_S Z=Z x Omega. Factor j=i_W s, s(omega)=(1,omega), and projection W->Omega is a left inverse of s. Thus it suffices to check pushforward under i_W on maps out of s_*k. By affine base change i_W^* i_{W*} s_*k is the structure sheaf of D={w} x^h_Y W, pushed to W, where w=s(constant loop). Now D={o} x^h_S Z is Omega and its map to W has first coordinate 1 and loop coordinate induced by U->U^{1-q}. Since this is a composition with P_{p^a}, its based loop map is equivariantly homotopic to the constant loop. Therefore the map D->W factors through w up to coherent homotopy, and the unit k->O(D) splits the adjunction projection to s_*k (the composite sends 1 to 1 and is the identity in the heart). A map from s_*k that becomes zero on pushforward would yield zero after composing this split adjunction projection, and hence was already zero. This proves the formal injectivity under the stated hypotheses on Y.

For the ordinary tame relation stack, identifying it with the derived zero fibre requires regularity/flatness separately; the integral PGL2 proof establishes that in its own setting. This transport criterion does not construct the self-Ext object or verify its singular support for another H. In particular it is not a general counterexample to integral local Langlands.

## Archive bridges

- [THM-3132 projected forest-boundary parity](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/01-canon/theorems/THM-3132-projected-forest-boundary-parity-and-augmentation.md) tracks named forest columns and the augmentation-zero hyperplane. The rank witness above uses the *unprojected* marked incidence columns; its exact coefficient support records every possible omitted root in each component.
- [Mixed Habiro invisible cohomology square-zero ideal](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/mixed_habiro_invisible_cohomology_square_zero_20261210.md) has invisible classes whose products *vanish*. Here each fixed finite lower infinitesimal probe can miss a Frobenius rung, but the growing marked probe detects every cup power. These are deliberately different complexes: finite-observer invisibility alone imposes no common square-zero law.
- [Fourth-power Frobenius twins on PGL2(F16)](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/marked_ray_frobenius_six_face_detection_and_deletion_decks_20261214.md) has an exact six-site projective observer and a five-site obstruction. The present PGL2/SL2 mechanism also has a sharp observer transition, but its objects are infinitesimal functors of points and the power map U->U^4 is NOT the same as entrywise field automorphism. This distinction prevents a false transfer. Both proofs retain named channels rather than just a scalar dimension.

Next question: for a general reductive group at a bad prime, is there a natural representation quotient on an infinitesimal based fibre whose rational cohomology supplies a complete infinite diagonal, while its central cohomology operator cuts the coadjoint support to the appropriate nilpotent cone? The formal transport condition above supplies one precise gate but does not supply that representation-theoretic construction. The rational GLn proof instead needs a genuine marked-profile and Weil-equivariant comparison; the small finite examples here do not establish it.
