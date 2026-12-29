# Corpus C031 lines 12107–12536: all labeled XOR-stencil graphs, beyond the cubic Moore classification

Source connects the signed eighth-turn Collatz table, Fermat rotor, D3/cube lattice, and cubic graph classification K4,K3,3,P from A²x=Ax on W={x:sum x=0} over F2. We classify ALL labeled simple graphs obeying the stencil on W (degrees need not be equal), including exact rank counts. This does not classify higher regular degrees individually or prove Fermat/Moore existence.

Let A be the symmetric zero-diagonal binary adjacency on V=F2^n with the ordinary nondegenerate dot product, u=1. The stencil on W=u^perp says B=A²+A kills W. Symmetry forces B=c uu^T with c∈F2; the diagonal of B is the degree parity, so all vertices share parity c.

## Even-degree case c=0
A is a self-adjoint idempotent, therefore orthogonal projection onto its image U, which is nondegenerate. Since A is alternating, for y=Ax we have y·y=x·A²x=x·Ax=0, so U⊂W and its dot form is symplectic (nondegenerate alternating). Conversely the orthogonal projection onto any nondegenerate U⊂W is symmetric, idempotent and alternating: x·Ax=Ax·Ax=0. Its row sums vanish since Au=0. This is an exact bijection, rank A=dim U=2r, including empty graph. If n=2m+1, W is symplectic of dimension2m. If n=2m+2, W has radical <u>, and its quotient is symplectic dimension2m; for each nondegenerate rank-2r subspace of that quotient, its complements to u in the preimage number 2^{2r}. Thus the rank-specific labeled counts are
 S(m,r)=|Sp(2m,2)|/(|Sp(2r,2)| |Sp(2m−2r,2)|)
 for odd n, and 2^{2r}S(m,r) for even n. Here |Sp(2m,2)|=2^{m²}∏_{j=1}^m(2^{2j}−1). This follows by completing symplectic bases and orbit-stabilizer. Connectedness is not automatic in this case.

## Odd-degree case c=1: exact marked chart
Handshake forces even n=2m+2, and A u=u. Choose any fixed odd vector e (e·u=1). Let P0=<u,e>, nondegenerate with Gram [[0,1],[1,1]], and let V0=P0^perp, symplectic of dimension2m. Every A is uniquely parameterized by a symplectic orthogonal projection P on V0 (image U of rank2r) and a vector w∈ker P. In this gauge
 Au=u,
 Ae=e+u+w,
 Av=Pv+(w·v)u for v∈V0.
Indeed odd degree fixes Au; symmetry gives the displayed coupling and coefficient of e, and x·Ax=0 at e fixes the coefficient of u to one. Symmetry and alternation give self-adjoint alternating P on V0. Squaring A on V0 forces P²=P and (w·Pv)=0, hence Pw=0. Squaring on e gives A²e+Ae=u+Pw=u. Conversely the formulas directly give self-adjoint alternating A and A²+A=J; hence a simple graph. Rank A=2r+2 (u,e+u+w, and U component are independent), and rank on W=2r+1. Every such graph is connected: if two different components existed, B would have zero entries between them but J has ones. The exact labeled rank counts are
 2^{2m−2r} S(m,r), r=0,...,m.
For n4 the odd branch counts 4 rank2 stars plus one rank4 K4. For n6 the counts are 16,80,1 at ranks2,4,6. Rank2 graphs here are exactly odd-size complete bipartitions (all weights odd); full rank occurs only for K_n, which agrees with the formula. On W the operator is idempotent; on the full space its characteristic polynomial has precisely one size-two Jordan block at 1 and all others trivial zero or one blocks, because A²+A has rank1 and A u=u.

For even d there are connected non-Moore examples satisfying the same stencil: Cartesian products K_a □ K_b with both a,b odd have adjacency A_a⊗I+I⊗A_b, whose square equals itself in characteristic2. E.g. K3 □ K3 is connected 4-regular on 9 sites. The cubic regular restriction in the source is much stronger than the XOR stencil alone.

Archive lenses: [Moore XOR stencil](https://github.com/eliottcassidy2000/math/blob/main/research/moore-xor-stencil-cubic-classification-fermat-returns_20261215.md), [three-to-five chirality and tournament towers](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-solid-3-to-5-chirality-and-tournament-towers.md), [binary cut-cycle chart](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5). The [peer's rank-two/four defect graph chart](https://github.com/eliottcassidy2000/each-problem/commit/ed9383bbbd3d90cd757e3c631307e6dea13e0ce4) describes alternating rank by a related symplectic label bank, but does not impose this idempotent stencil. The rank table is an exact classification of the binary operator, not a classification of all higher-degree regular graphs satisfying it.
