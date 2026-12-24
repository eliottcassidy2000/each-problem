# Transfer 336 — full squarefree even–odd split defect and sharp parity bank

Source [Opus March 5 S4](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195), the exhaustive n=7,8 verification and alternating subset bilinear identity. The underlying OCF is now known; this transfer asks what the same alternating observable measures when the core is not a tournament. It is distinct from the [signed position multiplicity](https://github.com/eliottcassidy2000/each-problem/commit/13b9f5963b74cd3ac5116a2700c02f4e25941ed6) and [simultaneous arc-flip resolvent](https://github.com/eliottcassidy2000/each-problem/commit/69b1cba4ea5f113b7aeb06ffaf8a837e398baf0c).

## Exact defect identity

Use the commutative squarefree ring R[z_1,...,z_m]/(z_i²), diagonal Z, arbitrary core matrix A with zero diagonal, and two apex incoming-contact columns a,b (outgoing contacts are 1-a, 1-b). A need not satisfy A+A^T=J-I. Put
```
P=(I-ZA)^(-1) Z, Q=(I+ZA)^(-1) Z,
s=P1, l=Q^T1, H=1+1^T s,
D=A+A^T-(J-I), E=Q^T D s.
```
Inverses are finite geometric series. The full squarefree path polynomials are L_a(-z)=1-l^T a, R_a(z)=H-a^T s, and similarly for b; each squarefree monomial marks the precise vertex subset. The signed convolution observable in the March source is
```
Omega_ab=L_b(-z)R_a(z)-L_a(-z)R_b(z).
```
Then exactly
```
s-Hl=E,
Omega_ab=[(b-a)+(l^T b)a-(l^T a)b]^T E.
```
Proof: (I-ZA)s=Z1, and
(I+ZA^T)s=Z1+Z(A+A^T)s=HZ1+ZDs,
using Zs=0 from the squarefree ring. Multiply by (I+ZA^T)^(-1), noting that this matrix times Z is Q^T. Substitute s=Hl+E into the two-product expansion; the rank-one scalar products cancel. This proves the formulas over any coefficient ring, including characteristic two. In particular D=0 gives the entire alternating convolution identity, not just the top degree or a numerical specialization.

This shows precisely what a missing or doubled arc does: its symmetric defect is transported by signed and unsigned squarefree path resolvents. The skew part can change the higher coefficients but does not enter the first obstruction below.

## Optimal degree-two contact bank 

For a=0 and b=d a binary indicator vector, the nonlinear term vanishes, so Omega_0d=d^T E. Since s=l=Z1 at first degree, the coefficient of z_i z_j for i!=j is exactly
    (d_i+d_j) D_ij.
Indeed E in degree two is ZD Z1. The same degree-two read for arbitrary binary a,b depends only on d=b-a (the nonlinear term begins in degree three).

Over a field of odd characteristic or over Q, just one contact probe d=1 recovers every named D_ij at degree two: divide by 2. Thus universal even–odd splitting of the full polynomial is equivalent to the tournament relation, not merely a sufficient condition.

Over F2, a probe sees D_ij iff its two vertex labels differ in the probe. A bank of t probes is therefore complete iff the length-t column signatures of the m vertices are all distinct. The exact minimum for m>=2 is ceil(log_2 m): distinct binary codes attain it, and pigeonhole forces a repeated column if t is smaller. This is optimal only within the specified binary degree-two read model. Nonlinear higher support, additional measurements, or prior knowledge restricting D are distinct resources. Over F2 a missing and doubled edge have the same symmetric defect, as they must.

The bank can be validated without constructing high-degree path counts: at m=4 use labels 00,01,10,11; every pair is separated and every coefficient reads the single indicated symmetric entry. With just one bit two labels necessarily agree, and changing precisely that pair leaves every one of these degree-two reads unchanged. This is a sharp marked-read obstruction, not an assertion about unmarked isomorphism or arbitrary Hamilton evaluations.

## Random archive lenses
[Polygon-simplex-staircase trinity](https://github.com/eliottcassidy2000/math/commit/82263c886687ec7c3a214cded6fe4ee751b2f9f9) supplies named edge coordinates rather than only a score projection; [mod-25 pair-blocking rigidity](https://github.com/eliottcassidy2000/math/commit/2142f3b585862b03de3e8a35949097c9f1375220) uses an actual separating family of antipodal pairs instead of its aggregate; [isomorphism-invariant alphaCount](https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7) illustrates that the unmarked polynomial forgets individual edge identities (the archive declares an axiom; the obvious combinatorial direction is not a new Lean proof). The peer's [one-missing-edge relative obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4f3204db2d285ee29fca21a6b219848bc207bdb2) concerns path homology of near-tournaments; this new identity identifies the literal non-tournament defect before doing any such homology, not a computation of H2.
