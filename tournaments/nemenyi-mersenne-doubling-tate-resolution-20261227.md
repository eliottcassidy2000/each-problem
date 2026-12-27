# S53: Paley7's regular path chains are a cyclic-group resolution

Source [S53 Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9). Distinct H4=6 is real but disappears in regular GLMY convention. All-degree integral theorem for D_k, N=2^k−1, k≥3, using the S51o multiset basis.

Put R=Z[g]/(g^N−1), g translates root. For root-0 signed packet E_m write m_i=2a_i+ε_i; identify E_m with e_0^ε0⋯e_(k−1)^ε(k−1) ∏ f_i^[a_i] in Λ(e)⊗Γ(f) over R, exterior degree1 and divided power degree2. Under this linear chain identification (not a claim of path-chain multiplication), differential is divided-power derivation with j=i+1 mod k:
d e_i=g^(s_i)−1, d f_i=(1+g^(s_i))e_i−e_j, d f_i^[a]=d f_i·f_i^[a−1].

Sign verification: first deletion of step i has inversion sign (-1)^(sum lower m) and translates g^s_i; last deletion gives same sign times (-1)^m_i. Endpoint coefficient therefore (-1)^(sum lower m)(g^s_i+(-1)^m_i). For equal pair merge i,i→j, fix sorted target m'=m−2e_i+e_j. Expand any occurrence of j into ii in that sorted target. Source inversion parity even (double moves together through other letters). Sum of deletion signs over j-block zero for even m'_j, otherwise (-1)^(sum_{h<j}m_h+1). This is precisely -e_j insertion when ε_j=0. Unequal terms cancel by admissibility. These formulas square to zero because g^(2s_i)−1=(1+g^s_i)(g^s_i−1) including wrap.

## Eliminate pairs
Set E_0=e_0, E_i=e_i−(1+g^(s_(i−1)))e_(i−1) for 1≤i<k. Invertible triangular exterior basis. dE_i=0 for i≥1, dE_0=g−1. For i<k−1 df_i=−E_(i+1). Expanding df_(k−1) gives
(∏_(i=0)^(k−1)(1+g^(2^i))−1)E_0 + Σ_(i=1)^(k−1)c_i E_i.
By binary subset sums leading coefficient is Σ_(t=0)^N g^t−1=1+g+⋯+g^(N−1)=Norm. Change last generator to F=f_(k−1)+Σ c_i f_(i−1), hence dF=Norm E_0. Triangular change extends invertibly to divided powers via (a+b)^[m]=Σ a^[j]b^[m−j] and (ca)^[j]=c^j a^[j], no division.

Complex is tensor over R of k−1 elementary pairs (E_i,f_(i−1)) and remaining (E_0,F). Each elementary factor contracts to degree-zero R: f^[a]→−E f^[a−1] is a unit pairing for a≥1. Tensoring contractions leaves periodic cyclic complex alternating g−1 and Norm. It is exact in positive degrees: ker(g−1)=R·Norm by equal coefficients, ker(Norm)=augmentation ideal=(g−1)R. H0=R/(g−1)=Z. Both kernel identities coefficientwise and valid over any commutative coefficient ring, including characteristic2 and primes dividing N.

**Regular path homology of every oriented Mersenne doubling digraph D_k is H0=Z, H_p=0 for all p>0.** k=3 is Paley7, with Ω_p rank 7(p+1)(p+2)/2. Larger k are not tournaments; no general Paley theorem. Distinct complex truncates packets and is not this resolution. Its integral H4=Z^6 and deletion H3=Z remain valid; regular deleted card also H3=Z even though parent is acyclic (S52 replay). Thus degree-one good-vertex result cannot be transferred automatically upstairs.

The old Mersenne doubling clock literally appears as the wrapped relation: binary subset sums create Norm. Named lane cancellation is the analog of the peer's primitive shared block-swap compiler; here k−1 contractible generator pairs leave one periodic resolution.
