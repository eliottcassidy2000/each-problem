# S282: the central conductor is sharp, with an exact gap count

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session282_chanpak_20261112/central/PROOF.md).

Take the source's pairwise coprime deletion types h_i>1, D=∏h_i, weights w_i=D/h_i, and complete digit intervals [0,m_i] with m_i≥h_i−1. In normalized count units the maximum is S=Σw_i m_i. For each vector of canonical residues r_i∈[0,h_i−1], write R=Σw_i r_i and K=Σ floor((m_i−r_i)/h_i). The attained values in its residue class are exactly R,R+D,…,R+DK.

Consequently, the exact number of missing integers between 0 and S in this residue class is
```
floor(R/D) + floor((S−R)/D) − K.
```
Indeed write each candidate as R+D c. The smallest c in the physical range is −floor(R/D), the largest floor((S−R)/D), and the retained c run is [0,K]. This decomposes the holes into a lower and upper tail without any subset-sum enumeration. Complementation d_i→m_i−d_i bijects the lower missing tails with the upper missing tails.

If there are at least two banks, C=(r−1)D−Σw_i+1 is positive. The residue vector r_i=h_i−1 attains the maximum canonical R=C+D−1. Hence C−1 is genuinely missing whenever it lies in [0,S]; S−C+1 is missing by reflection. In particular if [C,S−C] is nonempty, it is the exact maximal consecutive interval containing the center, not merely a conservative guarantee. This does not rule out other intervals away from the center. If the central interval is empty, the residue-tail formula still counts all gaps. The one-bank case has C=0 and no holes.

The argument only uses complete physical banks when such banks are actually supplied; it does not construct them. It sharpens the bounded carry test in the same sense that S281's phase test sharpens a sufficient modular check: the exact boundary is forced by one named residue, not a common gcd.
