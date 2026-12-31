# S284: exact distance covariance and cut/cycle eigenvalues of the orbital law

[Actual S284](https://github.com/eliottcassidy2000/math/commit/f3ae31cc21b572fce00f22620cf1b7b9a80d1454) suggests refining single-flip weights via double cosets and the pair action. Here is an exact all-distance, two-probe covariance theorem for that orbital law. All statements use unrestricted labeled relabeling, not the fixed spine.

Fix tournaments T,U on n≥3 sites, set N=binom(n,2), and let x_T=(S^T_ij)_(i<j) be skew sign coordinates. For uniform π∈S_n write Y=x_(πU), L(T,Uπ)=x_T^T Y=N−2d(T,Uπ). Let B be the signed vertex-edge incidence matrix (consistent with score vector s=B x), and F(U)=||s_U||²−n(n−1). Then
E Y=0,
Cov(Y)=I+r(B^T B−2I),     r=F(U)/[n(n−1)(n−2)].
In particular for two fixed probes T,T' against the SAME random relabeling,
Cov(L(T,Uπ),L(T',Uπ))=(1−2r)〈x_T,x_T'〉+r〈s_T,s_T'〉.
For distances multiply covariance by 1/4. For the single distance,
E d(T,Uπ)=N/2,
Var d(T,Uπ)=¼[N+F(T)F(U)/(n(n−1)(n−2))].
These formulas do not assume regularity, independent probes, or random orientations of U.

## Proof from physical overlap
Each coordinate Y_e has mean zero by transposing its endpoints, variance one. For disjoint e,f, transposing the endpoints of e negates its sign and does not touch f, so covariance zero. For adjacent pairs orient both away from the common site; the covariance is independent of the name of the adjacent pair and equals
Σ_i Σ_{j≠k both ≠i} S^U_ij S^U_ik / [n(n−1)(n−2)] = F(U)/[n(n−1)(n−2)].
Returning to the fixed lexicographic orientation gives the product of signed incidence entries at the common site. Since diagonal of B^TB is 2, this proves the matrix formula. Multiplying by x_T and x_T' and using Bx=s gives the covariance. In the single case ||x_T||²=N, subtract 2rN from the score term to obtain F(T).

## Exact cut/cycle diagonalization and extremal variance
Over R the cut space im B^T and cycle space ker B are orthogonal. Since BB^T=nI−J, the covariance matrix has eigenvalue 1+(n−2)r on the cut space (dimension n−1), and 1−2r on the cycle space (dimension N−n+1). Thus a regular U (odd n) has exactly zero cut eigenvalue and cycle eigenvalue n/(n−2). Transitive U has r=1/3, hence cut eigenvalue (n+1)/3 and cycle eigenvalue 1/3. The two probes' overlap therefore retains both physical edge and score inner products.

F_max=n(n−1)(n−2)/3, attained only by a transitive board, since Σ score squares is affine decreasing in the number of directed triangles (or count transitive triples by choosing their source). F_min=−n(n−1) for odd n (regular board) and −n(n−2) for even n (nearly regular board, obtained by deleting a vertex from an odd regular board). These values imply exact extremal orbital variances. For odds ≥7 and evens ≥6 the maximum is attained only when both boards are transitive; the smallest is attained when one board is transitive and the other regular/nearly regular. Smaller ties are read by the same formula. Transitive against transitive gives
Var d = n(n−1)(2n+5)/72,
exactly the inversion-count law. Transitive against odd regular gives n(n−1)/24; against even nearly regular gives n(n+1)/24. The mean always stays N/2. No inference that these variance extrema order the entire distributions or minimal distances.

## Double cosets keep the actual distance histogram
For classes with stabilizers A=Aut(T), D=Aut(U), the diagonal relabeling action on pairs has orbits indexed by A\S_n/D. A representative g has pair stabilizer A∩gDg⁻¹, so all ordered labeled pairs at that orbital have number n!/|A∩gDg⁻¹|. Their Hamming distance is the named d(T,gU). Hence the exact full distance generating polynomial over ordered pairs of the two classes is
Σ_(A\S_n/D) n!/|A∩gDg⁻¹| · z^d(T,gU).
The coefficient of z is the physical flip witness count. Normalizing by |[T]|·|[U]| gives the law for independent labeled representatives, equal to the uniform-relative-permutation distance law analyzed above. This directly states the extra information that stabilizer orders alone do not retain; a table of marks not recording the distance cannot recover its coefficients.

Three roots: [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [literal incidence rows](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The physical overlap type determines the complete second moment, while longer marked path motifs may be required for higher moments.
