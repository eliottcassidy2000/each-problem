# A spectral obstruction at the equality edge of regular deletion

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley67_complementary_spectra_drt63_20261130/README.md

Write N=k+a for a doubly regular tournament and a>0 deleted sites X. The source's norm identity shows that if the retained k-site tournament is regular and k=(a²−1)/3, then c3(X)=0, i.e. X is transitive. This equality cannot occur for a≥16.

Indeed the skew matrix S of the ambient DRT satisfies SS^T=NI−J, so its operator norm is sqrt(N). Any principal submatrix has norm at most sqrt(N). The skew sign matrix of a transitive a-tournament (upper entries +1, lower −1) has eigenvalue i cot(π/(2a)): take eigenvector (1,r,...,r^(a−1)), r=exp(iπ/a), so r^a=−1 and each consecutive row difference is −(r^j+r^(j+1)); the eigenvalue is (1+r)/(1−r). Therefore N≥cot²(π/(2a))≥4a²/π²−1. At the equality edge N=(a²−1)/3+a, the resulting necessary inequality is
(4/π²−1/3)a² ≤ a+2/3.
It fails for every a≥16, using π²<10 and 4/10−1/3=1/15 alone for a≥16 (256/15>16+2/3, and derivative 2a/15−1>0). Thus the equality case of the source regularity fence is impossible at every large rung. No claim that all smaller equality cases exist, or that all other regular deletions are excluded.

This complements the retained score norm by testing the spectrum of the zero-triangle deleted card itself; the principal compression is a marked physical restriction, not an arbitrary spectral factor.
