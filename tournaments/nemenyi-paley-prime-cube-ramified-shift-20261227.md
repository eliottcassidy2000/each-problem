# Paley prime-cube: exact ramified Smith profile

Companion to [Transfer 802](https://github.com/eliottcassidy2000/each-problem/commit/52e29e0eb732e6821cd7f9a056fd05fc1431844f), the peer's [first-rung gluing](https://github.com/eliottcassidy2000/each-problem/commit/80618ba3d5f1619cdd0d431c5a4b48d51d50cdf9) and higher-depth boundary block discussion. Here the missing bulk profile is explicit for q=p³, p≡3 mod4.

Let B=2A+I−J, h=2c+1, q=4k−1, m=(q−1)/2. Then Bᵀ=−B, B²=J−qI, B1=0. Take t=e_i, u=Bt, v=Bu=1−qt. The span W of t,u,v has Gram determinant a², where a=q−1 is a p-adic unit: t·t=1, t·u=u·v=0, t·v=−a, u²=a, v²=qa, so determinant a(qa−a²)=a². Therefore W splits orthogonally over Z_p, its unimodular orthogonal complement L is B-invariant, lies in zero-sum, and B²=−qI on L. The peer's 3×3 shifted block on W has two unit Smith factors and one (h−q)(h²+q) when p|h.

For a Paley tournament over F_q, the matrix B mod p has entries χ(y−x)=(y−x)^((q−1)/2) (including zero on diagonal). Set d=(q−1)/2. Expand in x^j y^(d−j). The full evaluations of the distinct monomials of degree≤q−1 on F_q are linearly independent, by the polynomial root bound. Thus its rank over F_q equals the number of nonzero binomial coefficients binom(d,j) mod p, hence by the digit expansion of (1+z)^d modulo p it is R=((p+1)/2)^r for q=p^r. Rank over F_p is the same (B has entries 0,±1). W contributes exactly rank 2 mod p; L contributes R−2.

For r=3, the bulk paired decomposition described by the peer can only have a=0 or 1, where a is the smaller elementary valuation of a pair (a,3−a). Indeed after dividing a primitive common p^a, the square has exponent 3−2a>0; split the primitive two-chain x,y=(B/p^a)x using the B-invariant projector with f(x)=0,f(y)=1, as in peer proof. Repeat. The count of a=0 pairs is R−2 by rank mod p, and a=1 pairs is m+1−R by dimension (q−3)=2(m−1). Hence the complete p-primary shifted cokernel for p|h,c≠m has
- R−2 pairs of valuations (0,s);
- m+1−R pairs (1,s−1);
- boundary valuations (0,0,s+v_p(h−q)),
where s=v_p(h²+q)=min(2v_p(h),3).
For q=27, R=8,m=13, the two counts are 6,6. Under c=1, h=3, s=2, v_3(h−q)=1, giving twelve order-3 factors, six order-9 factors, one order-27 factor and eight units. This determines all ramified shifts for Paley prime cubes, not arbitrary DRTs at composite order.

For higher odd r, the same rank identifies the a=0 count but not the whole a-profile. Every off-middle elementary multiplicity on L is even because a unimodular Gram matrix times B is alternating over Z_p and alternating matrices admit paired elementary divisors (split a smallest-valuation off-diagonal entry as a 2×2 alternating block, repeat). This is an independent pairing restriction, not sufficient to identify all higher exponents.