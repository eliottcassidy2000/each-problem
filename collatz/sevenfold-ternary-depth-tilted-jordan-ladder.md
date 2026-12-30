# The 42-chart has an exact ternary-depth nilpotent ladder, even under debt tilt

2026-12-30. Extension of [Shannon's 42-state chart](https://github.com/eliottcassidy2000/each-problem/commit/4f15cc93af0bd2e98804f4adf46976355a797b5b).

For r>=1 mark (phi,x) in Z/q × (Z/3^r)^*, phi=K mod q. The exact valuation-k map sends (phi,x) to (phi+k,(3x+1)2^-k). Put U_r=2*3^(r-1), and l=log_2 x mod U_r. The primitive-root assertion follows from ord_3 2=2 and v_3(2^2-1)=1 by LTE. Write t_r(l)=log_2(3*2^l+1 mod 3^r). For z complex with 0<|z|<2, the tilted transfer on functions is
  P_z f(phi,l)=sum_{k>=1}(z/2)^k f(phi+k,t_r(l)-k).
The debt tilt a^(7m-4K) uses z=a^-4 and the scalar a^7 at each step; thus the result holds also for this nonstochastic transfer.

Let V_s be functions depending only on phase and x mod 3^s for 1<=s<=r; V_0 depends only on phase. The dimensions are q U_s and q, respectively. Then
  P_z(V_s)=V_(s-1) for s>=1; P_z(V_0)=V_0.
Proof: factor P_z=Q C_z, where C_z=sum_{k>=1}(z/2)^k D^k with D the permutation shifting (phi,l) by (1,-1), and Q evaluates at (phi,t_r(l)). On V_s, C_z=(zD/2)(I-zD/2)^-1 is invertible. The map x↦3x+1 mod 3^s depends only on x mod 3^(s-1), and is injective on those marked units for s>=2, since 3(x-y)=0 mod 3^s iff x=y mod 3^(s-1). For s=1 it is constant 1. Therefore Q maps onto the lower space by extending an arbitrary lower function to the image of its injective carrier map and arbitrarily elsewhere. No coprimality of q with U_r is needed.

Thus rank P_z^j is q*2*3^(r-j-1) for 0<=j<r, and q for j>=r. At phase level the eigenvalues are z ζ^h/(2-z ζ^h), ζ=e^(2πi/q). These are nonzero and distinct. On the complementary generalized zero eigenspace, the nilpotence index is *exactly r*. The number of zero Jordan blocks of size j is rank(P_z^(j-1))-2rank(P_z^j)+rank(P_z^(j+1)). For r>=2 this gives:
- size r: q blocks;
- size r-1: 3q blocks;
- size j=1,...,r-2: 8q*3^(r-j-2) blocks.
For r=1 the only zero blocks have size 1, q of them.

For q=7, r=2 gives the 42 chart, with 21 size-one and 7 size-two nilpotent blocks, and 7 nonzero modes. r=3 gives 126 states and exact ranks 126,42,14,7. Independent integer modular Gaussian elimination at p=1000000007 for the geometrically closed z=1 transfer confirmed ranks [7], [14,7], [42,14,7] at depths 1,2,3; the factorization proves all depths and all indicated complex tilts.

Meaning: at every finite ternary depth, endpoint observables lose exactly one digit per step, even after exponential reweighting by the 7/4 debt. This is an exact *finite-cylinder* model. Conditioning on survival, physical height, a specified integer, or a hypothetical escaping component is not the same as applying P_z. In particular, a killed transfer need not have the same ranks. Retaining a marked boundary observable on growing depth is precisely what the fixed finite phase quotient cannot do. No Collatz conclusion.

Three archive lenses:
- [Split, ramified, inert registers](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1): separating multiplicative unit coordinates from nonunits.
- [Relative acyclicity and deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753): decreasing image filtration rather than just invariant dimensions.
- [Flip rank-criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76): retain entire rank ladder to distinguish nilpotent blocks.
These are structural analogies, not identifications of theorem statements. The next research target is the *killed* operator with the real debt path boundary retained rather than the scalar tilt.
