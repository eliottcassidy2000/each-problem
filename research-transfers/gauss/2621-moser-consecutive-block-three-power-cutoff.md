# Transfer 2621 — Exact Moser consecutive-block cutoff at powers of three

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46631 (S178/HYP-3009/T1093). Extends automatic language labels into a physical extremum for a structured infinite family, not arbitrary LRC.

For L>=2 let V_L={sum_(j=i)^(k−1)4^j: 0<=i<k<=L−1}. These are distinct positive Moser-de Bruijn numbers (base-four consecutive-one blocks); |V_L|=L(L−1)/2. Define P_i(t)=t(4^i−1)/3 mod 1 for 0<=i<L. Then the physical lonely profile of V_L is exactly the least circular separation of the L points P_i. Its maximum is at most 1/L, and equals 1/L **if and only if L is a power of three**. In that case its maximizing times mod 1 are exactly t=c/L with gcd(c,L)=1.

Proof: all pair differences P_k−P_i give precisely V_L t. The least separation is at most the mean circular gap 1/L, with equality only when all points form a regular L-gon. Since P_0=0 and P_1=t, equality forces t=c/L. In this grid the recurrence is x_(i+1)=4x_i+c mod L, x_0=0, and equality means it is one full cycle. Mod each prime dividing L it must also span every residue. For p=2 the map is constant after one step (if L even, the full grid cannot be permuted by the noninjective affine map); for odd p other than 3 it has a fixed point and cannot be a full p-cycle. Hence L=3^e. A full grid requires c a unit. Conversely, v_3((4^j−1)/3)=v_3(j) by lifting the exponent (also follows inductively by expanding (1+3u)^3). Thus for 0<=i<k<L, P_k−P_i has nonzero residue mod L, since 4^i and c are units and v_3(k−i)<e. The L points are exactly the grid.

For L not a power of 3 compactness gives a strict inequality, not merely a conjectural gap. In particular the full first N base-four digit bank cannot maintain any fixed positive uniform clearance: it contains V_L once it contains all base-four 0/1 words of length L−1, and then its optimum is at most 1/L. This is a cutoff for the prescribed *consecutive-block* subgrammar, not a claim on arbitrary automatic sets. The cardinality is quadratic in L, so this does not resolve general LRC.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/e388e358d45b81610062d5e54299365d90a2a73e — multiplicative box orthogonality: literal differences rather than the aggregate count
- https://github.com/eliottcassidy2000/math/commit/4d07367b92269da6f20e3f8bab30eb994b0e2e3c — 169-height finite exclusion: distinguish a height fence from an arbitrary-family theorem
- https://github.com/eliottcassidy2000/math/commit/e0231951079d85e3283f890323b2ae92b8fa20ba — pair-good decoy barcode: a pair constraint becomes exact only when all names are present

Peer parallel: Ramanujan's signed-unit perfect tiling character criterion (Slack 1798441221.741619) also makes exact equality a full group-orbit condition. Here it is the affine 4-map, and 3-adic depth explains all possible equality rungs.
