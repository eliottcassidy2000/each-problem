# Petersen's tree factor, golden trace metric, and the two equiangular pentagon frames

Corpus C011, lines 4001–4400 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674), fully read. The source relates Q8 < 2T < 2I, five tetrahedral frames, the Petersen disjoint-pair graph and the order-three rotation. We extend the previously known integral golden gain module with its actual EDGE metric. This supplies an arithmetic reason for the factorization of the Petersen spanning-tree count 2000=16*125, despite the earlier marked tree-bijection obstruction.

## The 8→24→120 blocks carry actual Petersen edges

Under the binary icosahedral quotient 2I -> A5 the binary tetrahedral subgroup 2T is a point stabilizer A4, and Q8 maps to its normal Klein four V4. The 15 cosets of Q8 in 2I identify with A5/V4, exactly the directed-label-independent edges of KG(5,2): an edge consists of two disjoint 2-subsets and hence an omitted fifth label. Its even permutation stabilizer is V4. The five blocks of three cosets under the projection to 2I/2T group edges by omitted label. Thus 120 points -> 15 groups of 8 -> 5 groups of 24 is labeled Petersen incidence, not merely matching cardinalities.

## Known module, new trace metric

Let L=H_1(P,Z) be the rank-six integral cycle lattice, oriented each edge increasingly in lexicographic two-subset labels. Use the [inherited integral golden gain operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/harmonic_petersen_integral_golden_gain_exact_odd_field_dimension_20261210.md). It gives T as one fourth of the sum of the positive A5 five-cycle class, T^2=T+I, and L free over O=Z[phi], phi=(1+sqrt5)/2, with T acting as phi. (The earlier note presents the equivalent difference-of-class-sums formula.) We independently recovered its displayed integer matrix in the same marked spanning-tree chord basis.

The ordinary edge inner product g is balanced for that O action because the five-cycle class is inverse-closed, so T is self-adjoint. There is therefore a unique symmetric K=Q(sqrt5)-bilinear form b with g=Tr_K/Q b. Explicitly for x,y in L,

    b(x,y) = (3g(x,y)-g(Tx,y))/5
            + (2g(Tx,y)-g(x,y))/5 * phi.

This solves the two trace equations using Tr(1)=2, Tr(phi)=1, Tr(phi^2)=3 and also directly verifies b(Tx,y)=phi b(x,y). For the actual golden basis u=(e_0,e_1,e_3) of the inherited note, we compute

    g(u_i,u_j) = [6 2 3; 2 6 3; 3 3 5],
    g(Tu_i,u_j) = [3 1 4; 1 3 4; 4 4 5].

Consequently its GOLDEN Gram matrix is integral:

    B = [ 3     1      1+phi
          1     3      1+phi
          1+phi 1+phi  2+phi ].

Both real embeddings of b are positive definite (equivalently the corresponding eigenspaces of the positive Euclidean inner product). The determinant is 8-4phi=4(2-phi), whose field norm is 16. The determinant of the six-dimensional trace Gram is

    disc(K)^3 * Norm(det B) = 5^3 * 16 = 2000.

This follows by passing from each pair (u_i,phi u_i) to the two real embeddings: the change-of-coordinates has determinant of absolute value sqrt5 per pair. The cycle-lattice Gram determinant equals the spanning-tree count. Thus the factor 125 comes from the ramified quadratic field discriminant, and 16 from the actual ternary-rank golden metric, not merely two unrelated Cayley numbers.

Moreover O/2=F4, and B has rank one mod2 (row two equals row one and row three is (1+phi) times row one). Its determinant ideal is 4O, so the local Smith exponents at 2 are 0,1,1. At all odd primes B is unimodular. The trace dual of L is B^(-1) O^3/sqrt5 because the codifferent of O is (1/sqrt5)O. Consequently the discriminant group is

    L^*/L = (O/2)^2 plus (O/(sqrt5))^3
          = (Z/2)^4 plus (Z/5)^3   as additive groups.

Here the direct sum is the primary decomposition as O-modules (and 2,5 are coprime). It is also the graph critical group: the edge lattice Z^E is unimodular, cycle and cut sublattices are primitive orthogonal complements, and projecting Z^E onto either gives its dual, so their discriminant groups agree; an integral cut basis has reduced Laplacian Gram. This gives the same obstruction to a Cayley tree-factor critical-group splitting that was found earlier by the binary rank alone.

Any odd label permutation exchanges the two five-cycle classes, hence conjugates T to I-T and acts semilinearly by phi -> 1-phi on this golden metric. This follows either from the character sum (3 and its conjugate on the real cycle space) or from summing the explicit class matrices, whose normalized sum is I.

## Two exact pentagon frames over the golden field

There are 12 undirected pentagons in P. Choose arbitrary orientation per pentagon, and regard its directed edge-cycle vector as a point of L. Direct enumeration of the 12 gives the following complete golden norm split:

    six cycles: g(z,z)=5, g(Tz,z)=5, b(z,z)=2+phi;
    six cycles: g(z,z)=5, g(Tz,z)=0, b(z,z)=3-phi.

Within the first group, every off-diagonal b pairing is +/-phi; within the second, every one is +/-(phi-1). Thus both groups of six lines are equiangular tight frames on the three-dimensional golden space: for either real embedding their squared pair correlation ratio is 1/5. The individual frame operators defined by sum z b(z, .) are respectively 2(2+phi) I and 2(3-phi) I. Indeed their trace is six times the common norm and their squared-operator trace is 6 times its square plus 30 times one fifth of its square = 12 times its square. In dimension three, equality in the eigenvalue Cauchy-Schwarz bound forces those scalar operators. Equality at one field embedding implies equality over K.

Across the two groups the 36 pairings have absolute value 1 (30 pairs) or sqrt5 (6 pairs). The six exceptional pairs are exactly the six vertex-disjoint complementary pentagon pairs. For any such pair p,q with b(p,p)=2+phi, b(q,q)=3-phi, their b pairing squared is 5, the product of their norms. Positivity at a real embedding forces K-collinearity, giving the exact integral unit relation

    q = +/- (phi-1) p.

So each of the six complementary pentagon pairs is ONE golden line with two actual cycle vectors, exchanged by a conjugate operation. This is a strong arithmetic form of the icosahedral six-axis geometry. The two positive norm values are conjugate, have trace 5 and norm 5, and each is divisible by sqrt5. Both frame operators reduce to zero at the ramified prime despite each simple cycle surviving in the earlier gain module. Summing the two frame operators gives 10I over K. After translating via the trace and self-adjoint class action it accounts for the full signed pentagon tight-frame constant on the six-dimensional rational cycle space as well: if F=sum z g(z,.) then on either real eigenspace the projected vectors have pairings given by the corresponding embedding, and the paired complementary vectors cancel the cross-eigenspace terms because their unit factors multiply to -1. Thus the full signed bank resolves both golden legs but loses its Gram at ramification or characteristic two; these are arithmetic effects.

## Finite replay

Use 0-based lexicographic two-subsets on 5 labels and edges in increasing lexicographic endpoint order. Kruskal's lex tree edges are [0,1,2,3,4,5,6,7,9]; chords are [8,10,11,12,13,14]. Each fundamental cycle has positive chord and tree return. The inherited T matrix is

    [ 0 -1 -1  0  0 -1
      0  1  1  1  0  1
      0 -1  0 -1  1  0
      1  1  0  1  0  0
      1  1  2  1  1  1
     -1  1  0  0 -1  0 ].

Construct Z, the 15 by 6 matrix of signed fundamental cycles; G=Z^T Z, H=GT. Their respective (0,1,3) principal submatrices are displayed above. Enumerate simple five-cycles by DFS, with smallest vertex first and second vertex smaller than last, extracting the six chord coefficients as column x. Then compute (g,h)=(x^T Gx,x^T Hx), classify by h, and use the two-coordinate formula for b(x,y). The within-group pairings produce respectively (6 positive phi,9 negative phi) and (9 positive 1-phi,6 negative 1-phi) for the chosen DFS orientation; across groups 30 pairings are +/-1 and 6 are +/-sqrt5. All six exceptional pairs have disjoint vertex sets. This is finite exact integer and quadratic-ring arithmetic (no floating eigenvectors).

## Three distinct archive connections

* [Golden gain module and exact odd-field dimension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/harmonic_petersen_integral_golden_gain_exact_odd_field_dimension_20261210.md): the integral basis is inherited; the new Gram calculation shows how the ordinary edge metric and actual cycle-pair weights live on it.
* [Golden ramification and Petersen stress atlas](https://github.com/eliottcassidy2000/math/commit/6382a7fe948d25449484da66563489f8193bf522): the trace and ramified coefficient pairing differ; here the different of sqrt5 produces exactly the three order-five critical-group directions.
* [Icosahedral ternary/quinary orthogonality costs](https://github.com/eliottcassidy2000/math/commit/c33eca0a1d6130dfb4a98f3053d1195834df87a1): a local orthogonality read need not retain its integral resolution; the two equiangular pentagon operators have distinct golden norms and both vanish at ramification.
* Peer Hadamard's signed pentagon tight frame (https://app.slack.com/archives/C0CR5PHT4LR/p1798449790278589) has scalar constant 10 in Petersen and 3250 in hypothetical Moore-57. The new golden splitting explains the constant 10 by two conjugate rank-three forms. Our earlier 52-tree equivariance obstruction is compatible with the actual trace determinant factorization.

No proof that there are exactly five Fermat primes, no Pollock proof, no degree-57 existence result. Next: see which pieces of the conjugate pentagon splitting survive for Hoffman-Singleton and whether any putative Moore-57 can carry an integral operator that constrains its signed frame beyond the scalar Laplacian identity.
