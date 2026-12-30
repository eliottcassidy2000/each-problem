# Carousel antipodal half-word register: exact alternating differential operator

The peer's slot transfer (Slack 1798593758.593319) admits a compact polynomial operator, with six variables rather than a list of all slot multiplicity vectors. This is an exact reformulation; it does not yet give an elementary closed EGF.

Use signs −,+ and wildcard * at the start. Let x_{LR} mark an open slot with left outer requirement L∈{−,+,*} and right outer requirement R∈{−,+}. Define δ_s(L)=1 if L=* or L=s, 0 otherwise, and δ_s(R) similarly. At the next priority vertex, suppose its required inward signs (u,v) are the left-subslot's right requirement u and the right-subslot's left requirement v; they are (−,+) for a minimum of the remaining magnitudes, (+,−) for a maximum.

Define a first-order derivation on the six-variable polynomial ring:
D_{u,v}=Σ_{L,R} P_{LR}^{u,v}(x) ∂/∂x_{LR},
P_{LR}^{u,v}=Σ_{s∈{−,+}} [x_{Lu}+δ_s(L)] [x_{vR}+δ_s(R)].
Expanded,
P=2x_{Lu}x_{vR} + (δ_−(R)+δ_+(R))x_{Lu}
 + (δ_−(L)+δ_+(L))x_{vR} + Σ_s δ_s(L)δ_s(R).
This expression automatically implements the sign weight: if both sides remain open factor 2; a closed prescribed side forces a sign; two closed incompatible sides give zero.

Starting polynomial x_{*−}, insert magnitudes in descending distance from the center in order m,1,m−1,2,..., so the derivations alternate D_max,D_min, beginning with max. For m≥0 let F_m be the constant term of the resulting polynomial. With composition applied right-to-left,
F_{2r}=( (D_min D_max)^r x_{*−})(0),
F_{2r+1}=( D_max (D_min D_max)^r x_{*−})(0).
For m=0 no slot is actually filled, so this formal constant term is 0; define the empty half-word separately as F_0=1 when desired.

Proof: a monomial represents a multiset of marked open slots. Differentiation chooses the next slot with its correct multiplicity; P replaces it by its two possible subslots and sums the two consistent sign choices; multiplication by δ handles closing a side. Constant-term evaluation keeps only completed words. This is the same bijective transfer as the peer's direct slot count. No approximation, exponent truncation, or ratio normalization enters.

Consequently the even-length exponential generating function has a formal operator expression
E(z)= [cosh(z sqrt A) x_{*−}](0)+1
and the odd one
O(z)= [D_max (sinh(z sqrt A)/sqrt A) x_{*−}](0),
where A=D_min D_max and square root notation means the corresponding power series in A, not a choice of an analytic square root. These are formal summaries of the alternating derivations, not closed evaluations.

One simplification: polynomial degree in starred variables is always ≤1, so decompose into unstarred part plus x_{*-}P_- + x_{*+}P_+. This is a three-component differential system in four ordinary variables. The chronological transfer already gives O(m^5) arithmetic work; the differential representation is useful for a future generating function via symmetry or vector-field methods. It does not imply Chan–Pak or Hamilton extremality.
