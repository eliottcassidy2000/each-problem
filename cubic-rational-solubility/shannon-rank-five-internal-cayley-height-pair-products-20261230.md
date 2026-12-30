# Rank-five internal-normal Cayley nodes: reciprocal pair-product decoder

Status: conditional on the actual smooth-contact 3+3 internal-normal chart, not a rational point theorem. The internal nodes have four-support (own normal and three opposite-shore normals), unlike the two-support cross nodes. This preserves the corrected physical incidence. [Peer row/column heights](https://app.slack.com/archives/C0CR5PHT4LR/p1798633214485009), [factorized row form](https://app.slack.com/archives/C0CR5PHT4LR/p1798633338386089). Work over the splitting field in characteristic zero.

Normalize the full-support rank-five relation to sum of six normals zero; v is their common kernel. If F(v)=0 this is already a point over the partition field. Otherwise scale F(v)=1 and depress the vertical coordinate: F=t^3+tQ(u)+C(u). The cross nodes are p_ij=(e_i-f_j,t_ij). Fix a row, p_j=p_ij, t_j=t_ij. Its three cross nodes and internal q_i form an independent Cayley tetrahedron. The projection of q_i belongs to the span of the three cross projections with all three coefficients nonzero by the corrected four-support incidence. Thus q_i lies in span(p_1,p_2,p_3,v), but not span(p_1,p_2,p_3).

In the basis p_1,p_2,p_3,v, the restricted cubic is
F(sum y_j p_j+w v)=A y_1 y_2 y_3+w sum_{j<k}B_jk y_j y_k+3w^2 sum_j t_j y_j+w^3.
The squared y coefficients vanish by singularity of the named cross nodes. A is nonzero because the restriction to the Cayley tetrahedron in its node basis has four nonzero squarefree triples. For d_l=t_lj-t_lk, the three same-row secants have the distinct projected roots d_l, so sum d_l=0 and Q(f_k-f_j)=-(sum d_l^2)/2. Vertical derivatives give Q(e_i-f_j)=-3t_j^2. Polarization gives B_jk=-3d_i^2+(sum_l d_l^2)/2 = -(d_l-d_i)(d_m-d_i) with the two other rows l,m. In particular all B_jk are nonzero.

Normalize q_i=sum a_j p_j+v, with each a_j nonzero. Write tau=sum t_j a_j, b=sum B_jk a_j a_k. Its vertical derivative gives b+6tau+3=0. The horizontal derivatives multiplied by a_j give A a_1 a_2 a_3+sum_{k!=j} B_jk a_j a_k+3t_j a_j=0. Summing yields A a_1 a_2 a_3=3tau+2. Subtracting each equation from the vertical relation yields, for every pair j<k,
B_jk a_j a_k+3t_j a_j+3t_k a_k+1=0.

Set X_j=1/a_j+3t_j. Now the three equations are literally
X_j X_k=D_jk,   D_jk=9t_jt_k-B_jk.
Conversely these pair products, the nonzero denominators X_j-3t_j, and A=(3tau+2)/(a_1a_2a_3) give a singular point of the restricted cubic, as follows by reversing the equations. The two transverse derivatives in the ambient P^5 remain to be imposed.

If all D_jk are nonzero, the fourth-node search is at most a quadratic choice:
X_1^2=D_12 D_13/D_23, X_2=D_12/X_1, X_3=D_13/X_1.
Exactly two nonzero D_jk are impossible; exactly one nonzero gives a product hyperbola with the unused X=0; all zero means at most one X nonzero. These strata must retain the coefficient A and transverse tests. All column cases are symmetric.

Thus the six internal node searches reduce to six explicit pair-product systems, generically two candidates each, with a shared coefficient test and transverse gradient conditions. This does not assume the false same-projection collinearity or descend the 3+3 chart. Next compare the six square classes and the two transverse equations across the actual Galois partition orbit.
