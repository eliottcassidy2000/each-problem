# All-order support expansion for self-converse tournaments

This is the converse-twisted version of the [odd-cycle Burnside expansion](https://github.com/eliottcassidy2000/each-problem/commit/afaaec2ec87db6079666eeceab17e21271c4684a). Write \(n=2m+\epsilon\), \(\epsilon\in\{0,1\}\). If \(S(n)\) is the self-converse isomorphism-class count, its anti-involution leading sector is
\[
 L_n=\frac{2^{m^2+\epsilon m}}{2^m m!}.
\]
For each fixed R,
\[
 \frac{S(n)}{L_n}=
 \sum_{r=0}^{R} B_r(m)2^{-2rn}
 + O_R(n^{3R+3}2^{-2(R+1)n}).
\]
Here \(B_0=1\). For a partition of r into positive parts \(a_i\), put \(k_i=2a_i+1\), \(h=\#\{i\}\), \(s=\sum k_i=2r+h\), and \(z=\prod_k k^{m_k}m_k!\) with multiplicities \(m_k\). Then
\[
 B_r(m)=\sum_{\lambda\vdash r}
    \frac{(m)_s}{z}\,2^{2r+s^2+s-2sh+2\sum_{i<j}\gcd(k_i,k_j)} .
\]
The degree of \(B_r\) is exactly \(3r\), with leading coefficient \(2^{6r^2+2r}/(3^r r!)\). In particular \(B_1(m)=\frac{256}{3}(m)_3\). The same polynomial in m works on both parity rails.

**Twisted Burnside.** Average over permutations the number of labeled tournaments sent to their converse. On an isomorphism class this contributes 1 if the class is self-converse and 0 otherwise, since each labeled representative of a self-converse class has exactly \(|\mathrm{Aut}|\) anti-automorphisms. A permutation with an odd cycle of length at least three fails the edge constraint by transporting an arc an odd number of times to itself. Two fixed vertices likewise fail it. For an even cycle of length \(2k\) its antipodal edge has endpoints exchanged after k steps; k must be odd. These conditions suffice: non-antipodal internal pair orbits have even length, as do cross-orbits with a nontrivial even cycle, and the antipodal edge swap matches its odd orbit length. Each unordered pair orbit allows two initial orientations.

Among the admissible cycles of lengths \(2k_i\), including \(k_i=1\), the edge-orbit count is \(E=m+2\sum_{i<j}\gcd(k_i,k_j)+\epsilon\ell\), where \(\ell\) is their number. Indeed each length \(2k_i\) contributes \(k_i\) internal cyclic distances, cross-orbits have gcd of cycle lengths, and the fixed point contributes one orbit per cycle. Separate the \(m-s\) transpositions. Their centralizer factor gives the prefactor \(2^{2r}(m)_s/z\) relative to the leading sector. Subtraction gives \(m^2+\epsilon m-E=2rn-(s^2+s-2sh+2\sum_{\mathrm{nontrivial}\ i<j}\gcd(k_i,k_j))\). This proves the exact expansion over all feasible supports. The leading polynomial term comes uniquely from all parts \(a_i=1\).

**Tail.** By \(2\gcd(k_i,k_j)\le k_i+k_j\), one has \(E\le(m+\epsilon)\ell\), and \(\ell=m-2r\), hence the deficit is at least \(rn\). There are at most \(2^r\) partition types for rank r, and their relative factorial prefactors are at most \(2^{2r}m^{3r}\). Thus ranks \(r\ge2R+3\) sum to \(O_R((8m^3 2^{-n})^{2R+3})\), smaller than the claimed error. Ranks \(R+1\) through \(2R+2\) are finitely many explicit polynomial terms, whose largest order gives the stated bound. The formulas give \(S(6)=12,S(7)=88\); the first correction already accounts for both exactly as no other nontrivial cycle fits.
