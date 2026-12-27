# S361: successive nonscalar palette layers before the second prime-power clock

Source [Fermat S361](https://github.com/eliottcassidy2000/math/commit/04a07005439938cba5926d161a0e4554a9433dab) computes the first boundary w=p. Keep its notation m,t,d,n,b,u,w=u−1,p|n,e=v_p(n),r=v_p(d),P=p^r,d₀=d/P. We extend the ordinary sectors through w<p² and the identity sector through w≤2p−2.

## Ordinary sectors

For p≤w≤p²−1 define d₁=p−1 and L_i=1+floor((w−1−i)/d₁) for i=0,…,d₁−1. Each ordinary sector rank-w block has exponents
    (w−d₁) copies of e−1, and e−1+L_i for i=0,…,d₁−1.
As in the archive, there are P(d₀−1) such blocks. Discard zeros.

Proof: on Z_p[Y]/Y^w the clock g_e(Y)=((1+Y)^(p^e)−1)/Y is p^(e−1) times (pU(Y)+Y^d₁ V(Y)), with U,V units. Indeed in the retained range the only coefficients with valuation <e have degree jp−1 and valuation e−1; the next possible drop is at degree p²−1, which is outside the range. Zero coefficients beyond the degree are harmless, and the degree d₁ coefficient is a unit after rescaling. Divide by U and put N=Y^d₁ V/U. The literal basis N^j Y^i, 0≤i<d₁, 0≤j<L_i, is integral triangular with unit diagonal relative to monomials. It gives disjoint nilpotent shift chains, including the exact zero endpoints. In a chain of length L, pI+N has unit adjacent pivots and determinant p^L, hence Smith list (0 repeated L−1,L). Rescaling proves the formula. No Fourier splitting at a ramified prime is used.

In particular at w=2p−1 one genuine length-three chain appears, with p−2 length-two chains; this is not the square-zero first boundary in disguise. At w=p² the next lower-digit coefficient arrives, and this proof no longer applies.

## Identity sector

For r≥1 and p≤w≤2p−2, set D=w(P−1), z=max(0,P(w−p+1)−w−1). The identity block exponents are
    e−1 repeated z, e+1 repeated z,
    e repeated D−1−2z, and one exponent e+rw.

Use the source presentation Q=Z_p[x]/A₀^w, A₀=((1+x)^P−1)/x and Y=xA₀. The clock after extracting p^(e−1) is C=x(p+N(Y)) up to units. Since N²=0 in this range, its inverse is p⁻¹ x⁻¹−p⁻² x⁻¹N. The second term becomes integral on multiplying by p², since N is divisible by x^(p−1). The first term has, after the same multiplication, a cyclic fractional part because multiplication by x has Smith exponents 0 repeated D−1 and rw. Thus at most one exponent of C exceeds 2; its largest is rw+1 because the correction has denominator at most p² and rw≥2. Its determinant valuation is D+rw. Mod p, Q=F_p[x]/x^D and C is a unit times x^(1+P(p−1)), of rank z. These three facts force the remaining z twos and D−1−2z ones, alongside the z zeros. Add e−1 to each. When r=0, there is no identity block. At w>2p−2 the inverse acquires additional terms; no extrapolation of this identity-sector list is claimed.

## Exact checks and scope

- 280 ordinary block matrices: p=2,3,5,7, e=1,…,4, all p≤w<p². Direct modular valuation elimination on the lower triangular clock matrix gives the asserted chains.
- 48 identity block matrices: p=2,3,5,7, r=1 or 2 (exclude r=2 for p≥5), e=1,…,3 and every p≤w≤2p−2. Compute xg_e(xA₀) as a polynomial modulo the monic A₀^w, use successive multiplication by x for columns, and eliminate mod p^(e+rw+4). All predicted exponents agree, including p=2.

Archive lenses: [marked nilpotent chain](https://github.com/eliottcassidy2000/math/commit/dbea4b19d5316bf24c59b80bc80f6dc34f96f631), [quartic palette Smith defect](https://github.com/eliottcassidy2000/math/commit/dc0d7080ff9f5162a5a3e40f3bd52f459d3a5740), [shifted augmentation Smith profiles](https://github.com/eliottcassidy2000/math/commit/385ff055adce552d6a5f5229c4ccbc9871214dfe). This is the ordinary palette arithmetic with a named identity sector, not a global arithmetic tensor or shtuka equivalence.
