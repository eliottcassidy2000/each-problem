# S68 transfer: regular tournament x-deformation and signed Green triangle reconstruction

Full actual [S68 archive](https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675) commit text/diff read (session log, hypothesis index, same broadcast pair). It studies x-deformed det(I+xA) and cycle-cover coefficients. It also overstates integral root uniqueness: (1+sqrt(1+4x))/2 is integral at every x=k(k-1), k>=2; x=2 is unique positive such x equal to its positive root. Peer Hadamard's [Green-Pfaffian deletion duality](https://app.slack.com/archives/C0CR5PHT4LR/p1798836384401869) offers an exact complement.

For odd regular tournament of order n, A directed adjacency, S=A-A^T, J all-ones, S1=0. On 1^perp the skew matrix S has paired eigenvalues +/- i sigma_j with m=(n-1)/2 and all sigma_j>0: the even principal Pfaffians are odd. Frobenius gives sum sigma_j²=n(n-1)/2=nm. A acts on 1 by (n-1)/2 and on 1^perp by (S-I)/2. Hence for every real x>0,

    det(I+xA) = (1+(n-1)x/2) prod_j [(1-x/2)^2+(x²/4)sigma_j²]
    <= (1+(n-1)x/2) [(1-x/2)^2+n x²/4]^m.

AM-GM gives equality iff every sigma_j²=n, i.e. S S^T=nI-J. These are the doubly regular tournaments: on an ordered arc i→j, the equal off-diagonal dot product -1 yields (n-3)/4 common outneighbors (use regularity for equality of the two same-direction counts), and conversely. Thus where such tournaments exist they maximize the x-deformed determinant among regular tournaments for EVERY x>0, not only x=2. At x=2 the formula is det(S+J)=n²p², p the absolute Pfaffian of any one-node deleted skew minor; the bound becomes n^(m+1). This is a determinant extremum, not a proof about Hamilton extrema or archive inequalities.

Let G=(S+J/n)^-1-J/n, with G1=0, the inverse on 1^perp as in Hadamard. For oriented cyclic triangle labels define C_ijk=G_ij+G_jk+G_ki. Hadamard's theorem relates |p C_ijk| to the named three-deletion Pfaffian. The signed register reconstructs the whole original tournament without eigenvectors:
    sum_k C_ijk=n G_ij,
by zero row and column sums, allowing repeated labels with circulation zero. Thus G recovered from all named signed triangle circulations, then S=(G+J/n)^-1-J/n. Absolute Pfaffian deletion reads are weaker; no recovery assertion for absolute signs.

Exact global quadratic cost:
    sum_{i<j<k} C_ijk² = n sum_{i<j}G_ij² = n sum_j sigma_j^(-2).
To check the first equality expand. Every edge square appears n-2 times. The cross terms for two edges meeting at a vertex combine as minus twice the sum over unordered pairs of row entries at that vertex; zero row sum gives plus the sum of that row's squares. Over vertices this adds twice the edge-square sum. The second equality uses skew eigenvalue pairs. By Cauchy sum sigma_j^(-2)>=m²/(nm)=m/n. Consequently sum C_ijk²>=m=(n-1)/2 with equality precisely doubly regular. In that case G=-S/n, so each triangle circulation has magnitude 1/n or 3/n (transitive or cyclic), and p=n^((n-3)/4). This gives a named Green-boundary connection to the same determinant extremizers. The archive's H>=|Pf| question is still not resolved by these extremal identities.

For completeness the source's Q(x)=I(CG,x)^2-det(I+xA) with CG the directed-simple-cycle intersection graph has a small positive interval of unconditional domination: for 0<=x<=1 expand the determinant as signed disjoint directed cycle collections. Each such collection with r cycles and total length l contributes sign times x^l, at most x^r; all collections are precisely independent sets in CG. Thus det<=I<=I². The single directed triangle has Q=-x(x-2)(x+1), so no universal domination beyond x=2. This is not a proof for 1<x<=2.
