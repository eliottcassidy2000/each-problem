# S24: weighted column identity and exact signed-cut susceptibility

Pinned [opus Mar6 S24](https://github.com/eliottcassidy2000/math/commit/63f7aef8077128ae4b105cf6635eaac127360f99), seeks column-sum identity in c=2r weighted tournaments. Use [rotation314](https://github.com/eliottcassidy2000/each-problem/commit/a2a3cedcddc714135fdfeb6cb9c0cc0139b9b9b1) and [rotation300](https://github.com/eliottcassidy2000/each-problem/commit/a1bee51f7c5164b0cf895eb4d0f1623c098d0572), then extend from the special sign −1 to arbitrary signed cut z. This determines when that symmetry is universal and exact first nonvanishing antisymmetric coefficients about the sign point.

## Archived key identity

Let W have n sites, c=2r, T=r(J-I)+S (S skew). Let B_b(W),E_b(W) be total weighted Hamilton starts/finishes at b, and C_b=sum_(a≠b) M_ab(W) the transfer column sum. Multiply M_ab by T_ab inserts the missing path edge; multiply M_ba by T_ba inserts the opposite. By proven symmetry, their sum is c M_ab. Summation over a with signed consecutive positions then yields
c C_b = B_b(W)+(-1)^n E_b(W).
This is precisely the old odd-r key identity because replacing r by −r gives T→−T^t, so B_b(-r)=(-1)^(n−1)E_b(r). The equality is polynomial, including r=0 without dividing by r. Summing b gives c Σ_(a≠b)M_ab=(1+(-1)^n)H(W), hence the old Sigma formula. Expanding B,E by their first/last edges gives the cited column recurrence
C_b(W)=1[n even] H(W minus b)+Σ_(v≠b) S_bv C_v(W minus b).
For n=2 this also works if singleton column sum0. Algebraic division by c is permitted over polynomial ring and then evaluation at c=0 preserves the identity. This closes the old induction chain and identifies its precise endpoint mechanism.

## Deformation and coefficient structure

Now fix a,b outside ordinary U of size m=n−2, and define M_ab(z)=Σ_{L⊆U} z^|L| E_a(L)B_b(U minus L). In particular z=−1 is original transfer. Let T=d(J-I)+S (d=c/2). Expand in skew coordinates, retaining each chosen S-edge and replacing unchosen edges by d. A nonzero monomial must be a disjoint union of two anchored paths (anchor a terminating, b starting; lengths i,j on ordinary vertices), and f free simple paths including singletons. A free path with odd edge length cancels by reversal regardless of z. All surviving free block sizes ell_1..ell_f are odd. For a fixed orientation representative sign sigma, and h nontrivial free paths, its coefficient equals
sigma 2^h d^f z^i F(z),
F(z)=Σ_{K⊆[f]} |K|!(f−|K|)! z^(Σ_(k∈K)ell_k).
The ordering proof is direct: choose which free blocks occur to the left, order them before the ending anchor block, and order the rest after the starting anchor block; each bridge contributes d. The two possible orientations of a nontrivial even-edge free block have equal signs.

After exchanging anchors, both anchored paths reverse direction, giving relative sign (-1)^(i+j) and exponent j. Free-block sign and F are unchanged. Therefore the antisymmetric coefficient is exactly
sigma 2^h d^f [z^i−(-1)^(i+j)z^j]F(z).
This is stronger than a one-point involution: complete factors are determined by named path lengths.

## Unique universal symmetry point, all n>=3

If M_ab(z)=M_ba(z) universally as a polynomial in the arc variables over characteristic0, take a single spanning skew path ending at a, b isolated. Its coefficient gives z^m=(-1)^m; in particular z nonzero. If m>=2, take anchored lengths m−1 and1 with no free blocks. For odd m this and first equality force z²=1 (and then z=−1). For even m>=4 it likewise forces z²=1. For m=2 the first equality already gives z²=1. At z=+1 with even m, take lengths m−1,0 plus one free singleton. Then i+j odd and F(1)=2, so the antisymmetric coefficient is nonzero. For m=1 the first spanning path forces z=−1 immediately. Thus **z=−1 is the unique universal symmetry value** at each n>=3. At n=2 the empty transfer equals1 identically, an explicit exception. The proof allows generic c; if c=0 is fixed some coefficients disappear, so uniqueness is not asserted on that degenerate slice.

## Exact multiplicity of the symmetry zero

For i=j the difference vanishes identically. Otherwise the bracket vanishes simply at z=−1; derivative is (-1)^(i−1)(i−j), nonzero in characteristic0. Since all ell_k odd,
F(−1)=f! if f even, 0 if f odd.
For f odd, its derivative is (f−1)!(f+1) Σell_k /2 >0. To see this, each named ell contributes the same weighted alternating sum −(f−1)!Σ_{q=1}^f (-1)^q q. For even f≥1 this yields derivative −f!Σell_k/2, and f=0 gives zero derivative. Therefore every nonzero structural antisymmetric coefficient vanishes to order EXACTLY ONE if f even, EXACTLY TWO if f odd (generic d≠0), never higher. The first derivative measures anchor length imbalance, filtering exactly to even free-component count; the second exposes the odd sector otherwise invisible at first order. No reliance on symbolic only small n.

The same derivative has a compact root-resolvent expression. In squarefree variables use Euler derivation Dg=Σ x_i ∂_i g (well-defined on squarefree quotient), Q and B from S23. From E_a(zx)=B_a(-zx)/Q(-zx),
(d/dz)(M_ab(z)−M_ba(z))|_(z=−1)
= [x_U] [B_a D B_b−B_b D B_a]/Q.
The denominator derivative cancels because the numerator vanishes at the sign point. This is an exact Wronskian-like named cut sensitivity. It vanishes precisely on those monomials filtered above, not generally on the entire transfer.

Roots S24 column key identity, S23 squarefree rooted quotient, S299 Walsh forest, S313 second-scale marked contrasts. Peer [S195 factorial cover-observer](https://github.com/eliottcassidy2000/each-problem/commit/b3138758a4c59a43a9e5efaa3aa8564cffb55cfc) retains named root attachments; here the first derivative reads the signed imbalance and the second recovers a previously annihilated sector. This gives a new exact observer, not unrestricted Chan–Pak or global root coverage.
