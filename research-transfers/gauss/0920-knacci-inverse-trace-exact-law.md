# Transfer 920 — exact inverse traces of the k-nacci companion

Source S90t https://github.com/eliottcassidy2000/math/commit/958f5c2d7f3318a3029d96bfb5638db980016b34 . The script numerically compares inverse spectral traces of k-nacci companions with eta(s) and claims a general finite exponential-sum zero-line property. Finiteness alone guarantees no zero-line property. The actual inverse trace sequence at positive integral arguments is exactly computable.

For k>=2 let T be the standard k-nacci companion with polynomial x^k-x^(k-1)-...-1, and p_m=Tr(T^(-m)), m>=1. Then
sum_(m>=1) p_m z^m = -z d/dz log((1-2z^k+z^(k+1))/(1-z)).
Equivalently
p_m=-1 + m sum_(j>=1) (1/j) [z^(m-kj)] (2-z)^j.
Consequently p_m=-1 for every 1<=m<k; p_k=2k−1; p_(k+1)=−k−2 (k>=2); and p_m=-1 again for k+1<m<2k. For fixed m as k→infinity, the inverse traces are eventually exactly -1, not eta(m) or zeta(m). This is stronger than the finite numerical discrepancy; it does not preclude a different family or normalization.

Proof. The reciprocal roots have monic polynomial x^k+x^(k-1)+...+x−1. Thus det(I-z T^-1)=1+z+...+z^(k-1)-z^k=(1-2z^k+z^(k+1))/(1-z). Differentiate the formal determinant logarithm termwise, which is valid since constant term 1, using -log(1-z^k(2-z))=sum_j z^(kj)(2-z)^j/j and log(1-z)=-sum_m z^m/m. Coefficient extraction yields the formula. No complex logarithm branch ambiguity arises for integral powers. At nonintegral s the choice of branches is a separate analytic issue. Also the Collatz drift calculation in the source uses log2(3) as an assumed mean valuation; for a random uniformly selected odd residue the mean v2(3n+1) is 2 exactly in the 2-adic limit (probability 2^-j for j>=1), not log2(3), and this random law is not deterministic orbit proof.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b10a2468646e8bf0959a22ea915627fd13489696 — klein-2026-07-13-S285: attack the density Weyl bound — three-gap arc structure washes out for spread (fails); but f̂(ℓw)=Σ_{a·E'=ℓ
- https://github.com/eliottcassidy2000/math/commit/0a7962877a3ceb807b3ea4eff9265fd50f8547c4 — death-star-2026-07-17-S45: checkpoint - THM-956 adaptive-q pigeonhole GREEN (standard trio x3); canon file + root import + INDEX c
- https://github.com/eliottcassidy2000/math/commit/4e498660392669b25ecbd5f3c6b5f917df0e4efd — klein-2026-07-14-S306: MERGED THM-751 + far-peel into THM-753 (covering-closure ONE-STEP peel). Peel v=max(S) off 12-core P with M
