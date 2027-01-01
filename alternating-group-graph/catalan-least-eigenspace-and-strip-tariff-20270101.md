# Exact Catalan least eigenspace in the alternating group graph

Source [opus S699h](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1006-from-opus-2026-06-06-opus-s699h-the-alternating-gr.md) records the -1/2 Hoffman ratio for AG_n, generated on A_n by (1 2 i) and its inverse for 3<=i<=n. The graph definition also agrees with the literature [definition in Automorphism group of the complete alternating group graph](https://www.sciencedirect.com/science/article/abs/pii/S0096300317304605). Below is an exact spectrum and least-eigenspace multiplicity deduction using standard symmetric-group content and Pieri rules; no claim to settle chromatic number.

Work initially in the regular representation of S_n; this Cayley graph has two identical connected components, the even and odd cosets. Write t=(1 2), and C_n,C_(n-2) for the sums of all transpositions in S_n and on letters 3,...,n. Then the adjacency operator is
A=t(C_n-C_(n-2))-I,
since multiplying t by all transpositions involving 1 or 2 gives I and the required two 3-cycles for each other letter. These commuting operators act simultaneously. On a Specht module λ⊢n, restricted to S_2 × S_(n-2), the trivial S_2 summand indexed by μ⊢n-2 occurs with multiplicity one iff λ/μ is a horizontal 2-strip; the sign summand iff it is a vertical 2-strip (Pieri). The central transposition-sum eigenvalues are sums of box contents c(λ),c(μ). Thus the horizontal summand has adjacency eigenvalue c(λ)-c(μ)-1, and the vertical summand has -(c(λ)-c(μ))-1. Conjugating Young diagrams interchanges the two summands, preserving dimension and giving the same eigenvalue. The S_n regular multiplicity of a given horizontal/vertical summand is f^λ f^μ, with f the number of standard tableaux. After dividing by two for the two parity components, one may simply enumerate horizontal strips only.

**Full tableau tariff.** For a horizontal 2-strip occupying distinct columns i<j of heights h_i,h_j in λ, the two removed boxes must be the bottom boxes in those columns. Hence its eigenvalue on AG_n is
[
\theta=i+j-h_i-h_j-1,
\qquad \theta+(n-2)=(i+j-3)+(n-h_i-h_j).
]
Add the multiplicity f^λ f^μ over all strips producing the same θ. The second formula is a literal nonnegative defect tariff: column-location cost plus number of cells outside the two named columns.

The least value is -(n-2). Equality holds exactly for i=1,j=2 and no other columns, so λ has two columns of heights n-b,b, 1<=b<=floor(n/2), and μ has heights n-b-1,b-1. Therefore the least eigenvalue multiplicity is
[
\sum_b f^{(n-b,b)} f^{(n-b-1,b-1)}=\mathrm{Cat}_{n-1}.
]
The equality follows by the ballot-path model for two-row standard tableaux: the two factors count nonnegative up/down paths of lengths n and n-2 ending at the same height n-2b. Concatenate the first with the time-reversed second, reversing up and down, to obtain a Dyck path of length 2n-2. Every such Dyck path splits uniquely at step n into exactly this pair, with b>=1 because the remaining n-2 steps cannot descend from height n. This is an exact Catalan dimension, even though the eigenvalue ratio was constant.

Literal independent rank replay over F_1009 of A+(n-2)I on all even permutations for n=3,4,5,6 yields nullities 2,5,14,42. This corroborates the characteristic-zero representation formula, not a claim that every finite-characteristic kernel behaves identically.

The triangle-factor decomposition independently gives the lower bound -(n-2): each fixed i generates disjoint K_3 fibers and contributes least eigenvalue -1. The tableau result precisely identifies the common least space. A 3-coloring, if any, provides two independent vectors there (centered indicator functions); an eigenspace of Catalan dimension and Hoffman equality do not by themselves produce a Boolean partition. This is the retained arithmetic-level barrier for the open coloring problem.
