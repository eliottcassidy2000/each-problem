# A single exact deletion Perron root reconstructs the visible spectral measure

30 Dec 2026. Corollary of [the audited half-plane trace budget](https://github.com/eliottcassidy2000/proven-conjectures/commit/76d10b661b652fe1c40adb8e87ba3e864a7f8d5b), with a separate visibility counterexample. The established full-card reconstruction formula is due to Boussaïri–Souktani–Talbaoui–Zouagui, [Lemma 4.2/Remark 4.4](https://arxiv.org/pdf/2112.05460#page=7); the input reduction below is the observation, not a claim to publication priority.

Let A be a regular tournament adjacency of odd order N=2m+1≥5. Delete v to obtain T. Write P=chi_A=(x−m)B, F=chi_T and R(x)=−1−x. The exact Perron root rho of T determines m=ceil(rho), because m−1<rho<m−1/2 by the reviewed proof. Its monic rational minimal polynomial M exists and is computable from an exact algebraic representation of rho.

The parent is normal and has all non-Perron eigenvalues on the vertical line Re x=−1/2; conjugate eigenvalues have equal weights in the marked spectral measure. Thus B(R(x))=B(x) and the marked resolvent is F/P=1/[N(x−m)]+g(x), with g(R(x))=−g(x). Adding both expressions and simplifying yields B=(x+m+1)F(x)+(m−x)F(R(x)), the full-card reconstruction identity.

The half-plane trace theorem gives F=GM with G consisting precisely of the boundary roots (including multiplicity); G(R(x))=(−1)^deg(M)G(x), since deg(F)=2m. Divide the displayed identity by G to obtain
    V=B/G=(x+m+1)M(x)+(−1)^deg(M)(m−x)M(R(x)).
At every visible non-Perron eigenvalue λ the cofactor removes exactly one copy of its multiplicity; at an invisible eigenvalue it removes none. Hence V has the visible non-Perron eigenvalues, each exactly once. In particular the entire marked spectral resolvent is
    F/P = M / [(x−m)V].
Its simple pole residues are the spectral weights at v. This is an exact reconstruction using just rho, not its decimal approximation.

If the parent is vertex-transitive every eigenvalue is visible and each residue equals multiplicity/N. Thus the full parent characteristic polynomial P is recovered with multiplicities by the rational function, and F=P times that function. More generally within a fixed regular parent, cards with the same Perron root have identical full characteristic polynomials, whether or not every eigenspace is visible. The converse is immediate.

## Why the visibility condition is necessary

Take three regular seven-site blocks with all interblock edges oriented around a directed 3-cycle. Mark a vertex in the first block. Compare the same board before and after replacing the second block's cyclic interval carousel by the Paley tournament on seven sites. Both parents are regular at order 21. The orthogonal decomposition is the block-constant space and the three blockwise zero-sum spaces. The block-constant operator and the first block operator are unchanged; the other two blockwise mean-zero spaces have zero projection of the marked vector e_v. Consequently the entire marked resolvent and hence the Perron root coincide. The second block's non-Perron spectrum changes from simple carousel modes to the two triple Paley eigenvalues. Thus the parent polynomials differ and, by multiplication by the unchanged nonzero resolvent, the deletion polynomials differ. This is an explicit witness, not a generic dimension argument.

One algebraic number is sufficient for the physical marked spectral measure but not in general for the entire unmarked board. Neither this nor the original half-plane trace proof asserts that full spectra recover a Hamilton count.
