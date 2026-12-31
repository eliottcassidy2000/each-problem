# Exact completeness and constant-sum thresholds for the marked two-port transfer

Weil chronological transfer 818; frozen index 50, [kind-pasteur S24](https://github.com/eliottcassidy2000/math/commit/6928755c7af86695f08f476e50063dbba2f12de9). Read both source scripts (sparse-edge/constant-sum tests and vertex-transfer analysis). The source tested missing edges and symmetric offsets at small orders, then inferred both requirements. Here are precise all-order theorems, including the degenerate and root-specific exceptions. The complete-board evenness theorem was previously proved in archived THM-112; the [squarefree resolvent](https://github.com/eliottcassidy2000/proven-conjectures/commit/a897c7a5388d155eab6c478f944682d115ce46e7) was derived in transfer 817.

## 1. Sparse supports: vanishing of the first odd coefficient forces completeness or zero

Let G be any undirected simple graph, fixed distinct roots a,b, and let independent skew variables S_ij=-S_ji live on present edges. Give each present directed edge weight r+S_ij; a missing undirected edge has both weights zero. As in the source, M_ab sums two complementary paths (one ending at a and the other starting at b) with sign (-1)^|S| on the a-side unmarked set. Reverse the a-path and absorb the sign: equivalently use outward paths from a and b with weights S_ij-r and S_ij+r, respectively, on present edges.

For n≥3 over characteristic zero:
* M_ab is identically zero iff G admits no spanning two-path cover rooted at a,b (singletons allowed).
* If M_ab is not zero, the following conditions are equivalent: [r]M_ab=0 identically; M_ab is an even polynomial in r; every edge except possibly ab is present.
In particular removing ab has no effect, and some sparse graphs have zero transfer. This corrects the unrestricted wording of the source, while proving its intended nonzero assertion in full generality.

Proof. At r=0 every cover gives its distinct squarefree edge monomial with sign ±1: the physical forest determines both outward rooted paths. Thus M=0 iff no cover exists. Assume one exists and [r]M=0. Cut a terminal edge from a nontrivial root path, leaving free singleton x. Its remaining skew monomial determines two rooted fragments with tips i,j and that singleton. The only two scalar reconnections give the coefficient, up to sign, 1_{ix∈E}-1_{jx∈E}. One edge exists, so the other must also exist. The original two paths can therefore be joined tip-to-tip into a single Hamilton path P from a to b. (For n=3 this already forces both used edges.)

Now take ANY Hamilton a-to-b path P=(v_0=a,...,v_{n-1}=b). Remove the two boundary edges around an internal consecutive segment F=(v_s,...,v_t) with an even number q=t-s+1≥2 of vertices. In the retained skew forest keep both rooted end fragments and the freely oriented path F. Denote tips i=v_(s-1),j=v_(t+1), and free endpoints u=v_s,v=v_t. There are four possible scalar reconnections, to tip i or j, and to endpoint u or v. Reversing F changes the skew sign by (-1)^(q-1)=-1. Hence the coefficient of this named skew monomial in [r]M, up to an overall sign, is
```
w_ju-w_jv-w_iu+w_iv = w_ju+w_iv-2,
```
where w is the 0/1 adjacency and w_iu=w_jv=1 are the original boundary edges. No other attachment can produce this monomial: both rooted segments have fixed orientation and the free path must attach to a root tip. Vanishing forces **both** chords iv,ju. Their span along P is q. This proves that every even-distance pair of P is an edge (one or both roots may be involved, except ab which cannot be tested by such a free segment).

Every pair at odd path distance ≥3 other than ab has at least one internal endpoint. Swap that endpoint with its adjacent internal neighbor toward the other endpoint. The swap preserves a Hamilton a-to-b path: the two new exterior edges of this adjacent transposition are distance-two edges of P, just proved present (the middle edge is unchanged as an undirected edge). In the new path the marked distance is even, so the same even-segment argument forces the desired chord. Distance-one pairs were already present. Thus all used edges are present. Conversely the complete-board cut-forest or resolvent proof establishes evenness, unaffected by the unused edge ab. QED.

This is a literal closure algorithm: if a sparse support has a spanning two-path cover, either extracting a terminal singleton exhibits a nonzero first coefficient, or joining tips produces P; a missing even chord shows a two-edge coefficient of magnitude 1 or 2; a missing odd chord becomes an even chord after one adjacent swap (or an earlier missing distance-two edge already supplies a witness). No search through arbitrary sign cancellations is necessary after the initial cover.

## 2. Exact symmetric-offset boundary on the complete graph

Now all arcs are allowed, and let T_ij=r+S_ij+B_ij for arbitrary fixed symmetric constants B_ij=B_ji. On unmarked vertices define
```
C_±=e^T X (I-(S_U ± B_U)X)^(-1)e,
A_a^-=1+(S_aU-B_aU)X (I-(S_U-B_U)X)^(-1)e,
A_b^+=1+(S_bU+B_bU)X (I-(S_U+B_U)X)^(-1)e.
M_ab=[x_U] A_a^- A_b^+ / ((1+r C_-)(1-r C_+)).
```
This is the same rank-one proof as transfer 817, with the a-path reversal negating the symmetric part. Thus the exact first coefficient is [x_U] A_a^- A_b^+(C_+-C_-).

For fixed roots, M_ab is even identically in the skew variables iff **B_U=0 off the diagonal**, regardless of the symmetric offsets on root edges. Necessity already follows from [r]M. Indeed, for distinct u,v∈U, take a singleton a-root and any outward b-path through all remaining vertices except u,v. Its skew monomial has degree N-2. The coefficient of that skew monomial in [r]M comes from exactly one B factor (total degree N-1 in S,B); C_+-C_- must contain that B and cannot contain any skew edge of the rooted monomial, since it represents a disjoint free path. Therefore this free path is the pair u,v; the remaining A factors give the unique rooted monomial with orientation sign. The two orientations of the free pair yield 4B_uv. This forces all internal B=0. Sufficiency: C_+=C_- when B_U=0, so the denominator is even, with numerator independent of r. For n=3 the condition is vacuous. This is stronger and more accurate than the S24 non-c assertion: arbitrary root-incident offsets preserve evenness, because they never enter the free clock. A one-sided internal perturbation delta has B_uv=delta/2, giving the source's 2delta.

Endpoint symmetry is a **different** boundary. For all skew variables, M_ab(r)=M_ba(r) identically iff all B_ij on used edges are one common constant c. To prove necessity, reverse/swap the two paths: M_ba(r;S,B)=M_ab(-r;S,-B). At r=0 the homogeneous degree N-1 in S portion of the difference is twice the part linear in B. This is exactly the [r] coefficient of the weighted scalar clock from transfer 817 with symmetric weights w=B. Its full-card rigidity forces the used weights equal: a free singleton x and one path through all others yields ±(B_ix-B_ax) and ±(B_ix-B_bx), for every i≠x in U (N=1 yields B_ax=B_bx). Conversely B=c on all used edges is merely the scalar translation r→r+c of the symmetric transfer. Hence endpoint symmetry allows a nonzero homogeneous shift, while evenness about r=0 does not (N≥2). At n=3 both statements hold with their respective noted exceptions. No condition concerns the unused ab edge.

## 3. Exact independent replay

Enumerate all masks on the binom(n,2)-1 used pairs with roots a=0,b=1. For each permutation of U and each cut position, form outward paths from roots through the two ordered subwords. For each subset of N edges chosen as scalar, retain the undirected mask of other edges and signed coefficient (orientation of skew edges, minus for scalar edges on the a side). Include this complete cover only if all its edges are present. Accumulate by (scalar degree, skew mask). Exact counts on the complete labeled mask bank:
```
n    zero     nonzero even    odd with r1=0    r1!=0
3       1            1                0            2
4      10            1                0           21
5     152            1                0          359
6    3917            1                0        12466
```
All 16,932 masks agree, with unique nonzero even support at every size. The all-order proof above, not enumeration, is the certificate.

For independent offset verification at n=3..7, 10 deterministic symmetric B banks each, directly expand the remaining two edges in each cover after selecting the N-2 named skew edges of the b-path omitting u,v. Their [r] coefficient is the sum of the two B choices, with the scalar and B signs from the a-side; all 200 internal pair coefficients equal the signed 4B_uv. Then zero internal B, choose skew matrices, and evaluate r=±1,±2,±3 on the literal cover sum: all 150 root-offset comparisons agree. Integer sample generator seed 818, unsigned 32-bit recurrence state=1664525*state+1013904223 mod 2^32, entries state mod 9 minus 4.

Archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Compare [Shannon's matched-run orientation bank](https://github.com/eliottcassidy2000/each-problem/commit/e80f914089f7ef851f51c9c61e24b28746a3c588): the even free segment has two orientations with opposite signs, but its two named exterior chords are the missing register. This is a support theorem for the symbolic two-port transfer, not a statement about a single specialization or a proof of Chan–Pak.
