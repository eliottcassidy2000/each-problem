# Claim B as a Cayley port kernel: Pfaffian-square numerator and exact parity rank

Pass 286/5413, actual index 22, [Opus S4c](https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122). This historical session discovered the alternating rooted Claim B and proved small cases. Its inference that the signed identity alone implies the unsigned OCF was corrected later; see [THM-017](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/01-canon/theorems/THM-017-even-odd-split-proof.md). We derive a full matrix, squarefree Cayley transform, then an exact support rank dichotomy. This independent extension does not claim a new proof of the already-known unsigned OCF.

## Setup and two rank-one transforms

Work over the commutative squarefree ring R=Q[x_1,...,x_n]/(x_i²). Let X=diag(x_i), A weighted tournament adjacency with A+A^T=J-I, K=(A-A^T)/2 skew, and 1 the all-ones column. For any zero-diagonal matrix W define

    P_W(X)=X(I-WX)^(-1).

The (i,j) entry is the squarefree generating function for all simple directed signed/weighted paths starting at i and ending at j, including singleton i=j. Repeated vertices vanish. Define P=P_A, H=1+1^T P1, C=P_K, c=1^TC1. Then

    P = C + C1 1^T C/(2-c),
    H = (2+c)/(2-c),
    C = P - P1 1^T P/(H+1).

Proof: A=K+(J-I)/2. The extra diagonal term -I/2 does not affect the squarefree path series: any such self-edge repeats its site, hence vanishes. Use Sherman–Morrison on I-KX-(1/2)JX, with denominators units in R because constants are nonzero. Sum over endpoints to obtain H. The inverse follows by elementary substitution. In particular C is not a guessed centered covariance; it is exactly the path matrix with skew arc weights.

C(X)^T=-C(-X), by transposing the resolvent of the skew matrix or reversing each path. Hence c(-X)=-c(X) and H(-X)H(X)=1. More precisely with B=P(-X), h=H(-X):

    P(X)^T = -B + B1 1^T B/h.

Multiply by a port vector and use 1^T B1=h-1. This gives H(-X) P(X)1 = -P(-X)^T1. Its squarefree coefficient at a named root is exactly S4c Claim B:

    sum_{S⊆W\{v}} (-1)^|S| H(S) h_start(W\S,v)
      = (-1)^(|W|+1) h_end(W,v).

This matrix proof is independent of the old small-n induction. It also gives the multiport minor rule for any equally sized I,J, r=|I|:

    h det(P(X)_{J,I}) =
      (-1)^r det [[ B_{I,J}, (B1)_I ],
                   [ (1^TB)_J, h ]].

It is the rank-one determinant identity, valid over the commutative squarefree ring, including singular minors. Determinants encode signed vertex-disjoint path families (overlaps disappear because x_i²=0). The extra border explicitly records the one common open shore rather than multiplying endpoint marginals independently.

## Pfaffian-square Cayley numerator

Write D(X)=det(I-KX), N(X)=D(X)c(X). D is even in total degree, N odd. For a subset S:

    [x_S]D = Pf(K_S)^2 if |S| even; zero otherwise.
    [x_S]N = Pf([[K_S,1],[-1^T,0]])^2 if |S| odd; zero otherwise.

Indeed D is the sum of principal minors with sign (-1)^|S|, and skew odd minors vanish. For N use det(I-(K+tJ)X)=D(1-t c). Differentiate at t=0; a principal determinant has derivative 1^T adj(K_S)1, the determinant of the displayed skew border. Its odd sign is precisely canceled by the derivative's minus sign. Thus H=(D+N/2)/(D-N/2), two parity-reflected Pfaffian-square polynomials.

For a physical tournament the signed skew matrix is S=2K, ±1 off-diagonal. Rescale x_i→2x_i; the coefficients of D and N/2 are then integer Pfaffian squares of the relevant even matrix or odd bordered matrix with unit entries. In particular every such Pfaffian is odd: modulo 2 each perfect matching contributes one and the number (2r-1)!! is odd. This is a literal parity-resolved determinant dictionary, not a numerical analogy.

## New rank law: the entire two-port numerator on each support

Let Y(X)=D(X) C(X). For each nonempty vertex subset U, restrict the coefficient matrix Y_U=[x_U]Y to rows/columns in U. Then

    Y_U = (-1)^(|U|+1) adj(K_U).

For each entry differentiate det(I-KX) with respect to K_ji treating entries independent before imposing skew symmetry. Its derivative is -D C_ij, while coefficientwise the derivative of (-1)^|U| det(K_U) is (-1)^|U| adj(K_U)_ij. This proves the equality, with zero outside U. No comparison of formal coefficient limits is needed.

Consequently for arbitrary weighted tournaments:
* even |U|: Y_U is skew, invertible iff K_U invertible, and zero if K_U singular (skew rank drops by at least two). Off-diagonal adjugate entries are signed products of Pf(K_U) and Pf(K_{U\{i,j}}).
* odd |U|: Y_U is symmetric of rank at most one, precisely vv^T where v_i=(-1)^position(i) Pf(K_{U\{i}}). The formula follows from the Pfaffian cofactor identity: expand the skew bordered determinant in arbitrary last-column vector b to obtain b^T adj(K)b=(sum_i v_i b_i)^2, for every b; coefficient comparison determines the symmetric adjugate.

For **unweighted physical tournaments**, each even submatrix of S=2K is nonsingular, by the odd-Pfaffian argument. Therefore on EVERY named nonempty U:
* even |U|: full rank exactly |U|, all off-diagonal entries become odd integers after multiplication by 2^(|U|-1), diagonal zero;
* odd |U|: rank exactly one, every entry after multiplication by 2^(|U|-1) is odd, including the diagonal.

This is a sharp rank-1 versus full-rank parity transition, even for highly asymmetric tournament structures. It is not a rank statement for the original uncentered path matrix, whose coefficients do not obey this dichotomy. The integer scaled even matrix has odd determinant, so is invertible mod every power of two; an odd-support rank-one matrix reduces to J mod 2, with one unit direction at every dyadic depth (it is an outer product of odd vectors). Odd primes can have additional defects.

## Exact replay

All labelled skew boards at n=2..5, all nonempty supports, and all port index pairs were enumerated. Work with integer K=±1 off-diagonal (a real weighted tournament after the appropriate shift), compute D_S as det(-K_S), and endpoint simple-path sums P_S for K by signed endpoint-subset DP. Convolve [x_U]DC = sum_{S⊆U} det(-K_{U\S}) * P_S. Compare each entry with its signed adjugate cofactor computed directly by integer permutation expansion. 251,084 exact coefficient checks and 32,766 exact full-rank or outer-product rank checks passed.

Replay pseudocode: for every mask construct K; set paths[1<<i][i][i]=1; extend paths[U][i][j] to unused v by multiplying K[j,v]. For each U form D[U]=det(-K_U). Compute Y_U[i,j]=sum_{R⊆U}D[U\R] paths[R][i][j] (zero if endpoints absent). Compare with (-1)^(|U|+1) times determinant of K_U deleting row j and column i with cofactor sign. Verify odd rank by cross multiplying all entries against Y_U[0,0], and even rank by determinant. The replay uses safe integer arithmetic through n=5; the all-order statements are algebraic.

## Archive bridges

* [S4c Claim B source](https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122): its vertex identity is now a row-sum of a full rank-one port response.
* [Claim B defect propagation](https://github.com/eliottcassidy2000/each-problem/commit/42d6ff1d58d24550a2779c65319d12505e2f5cc1) retained pair defects when complementarity fails; here exact complementarity makes the rank-one update, revealing precisely a clean skew carrier.
* [Multiport alternating parity pairing](https://github.com/eliottcassidy2000/each-problem/commit/154386ff6e866eeb5344f1cfb6af4339c17e7b3c) distinguishes even components. The skew numerator gives a complementary algebraic odd-even dichotomy on named supports; the full determinant needs the boundary border.
* [Peer odd-order trace Smith law](https://github.com/eliottcassidy2000/each-problem/commit/7da9ae8d376035802a2cc9e80ab9bb009ad0df09) distinguishes rational rank from integral factors. Here odd Pfaffians certify all even-support dyadic factors are units, though at odd primes the port ranks may fall.

Next direction: classify the odd-prime rank defect of these named Pfaffian cofactor banks and identify when a sparse selection of their coefficient minors suffices for recovery. This is not absolute shtuka existence, OCF originality, or an unrestricted open-problem proof.
