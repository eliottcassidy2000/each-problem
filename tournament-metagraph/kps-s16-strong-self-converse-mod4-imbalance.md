# Kind-Pasteur S16: exact mod-four imbalance among strong self-converse classes

Source [THM-4922](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4922-first-creators-of-hamiltonian-path-counts-converse-fibers-endpoint-genealogy.md) proves odd-order self-converse classes are exactly balanced between H=1 and H=3 mod4 for every odd n>=3 (equivariant internal-arc involution). The strong subpopulation is NOT generally balanced: its exact deviation is measured by an independent half-order A000568/SCC count.

Let s_m denote the number of all strongly connected tournament isomorphism classes at order m (singleton s_1=1), and let c_+(n),c_-(n) count STRONG self-converse classes at odd n with H respectively 1,3 mod4. Then
```
c_+(1)-c_-(1)=1,
c_+(2m+1)-c_-(2m+1)= -s_m  for every m>=1.
```
Thus the H=3 mod4 side has exactly s_m more strong classes at order 2m+1, even while the full odd-order self-converse population has exact equality. For example n=3 has excess1, n=5 excess0, n=7 excess1, n=9 excess1, n=11 excess6, n=13 excess35. Here s_m is the count of strong ordinary classes, not the count of self-converse ones. The imbalance identity is all-order; the small numbers follow from the standard decomposition or small tournament census.

Proof. Every tournament class has a canonical ordered sequence of strongly connected components; converse reverses that sequence and converses each factor. A self-converse class of odd total order must have an odd-sized central strong component C which is itself self-converse. Its left half is an arbitrary tournament A, possibly empty, and its right half is A^op; the decomposition A→C→A^op is unique at the level of ordinary isomorphism class data. Hamilton counts multiply under dominance joins and H(A) is odd, so
```
H(A→C→A^op)=H(A)^2 H(C) ≡ H(C) mod8.
```
In particular the sign character ε(H)=+1 for H≡1 mod4 and -1 for H≡3 mod4 is insensitive to the outer half. Let A(z)=sum_(m>=0) A000568(m) z^m, A000568(0)=1, S(z)=sum_(m>=1) s_m z^m. The canonical ordered SCC decomposition gives A(z)=1/(1-S(z)). Let C(z)=sum_(n odd>=1)(c_+(n)-c_-(n))z^n and B(z) the same signed sum over ALL self-converse odd-order classes. The unique central decomposition gives B(z)=A(z²)C(z). The source's exact balance says B(z)=z. Thus C(z)=z(1-S(z²)), proving the formula.

A stronger general dictionary: for any function f of odd residues modulo 8, the weighted enumerator of all odd self-converse classes with weight f(H mod8) is A(z²) times the analogous strong-class enumerator. Hence strong counts at each mod8 residue are recovered by multiplying by 1-S(z²). For each strong central class, arbitrary outer half contributes |A000568(m)| wrappers with preserved H mod8, independent of the central structure. This supports planned mod8 refinements but supplies no universal mod8 equidistribution by itself.

The same generating-function calculation works for other data fixed by outer squares, e.g. multiplicative quadratic characters on odd units, but the explicit negative coefficient identity uses only the source's proved mod4 balance.

Historical roots: S190 symmetry-loss profile, S197 cycle/path orbit mass distinction, S209 leaf automorphism-weighted sampling. This is a precise structural correction to transferring a uniform self-converse balance to first creators or strong tournaments. First-creator strongness and unrestricted Chan–Pak remain open, and no balance is claimed for first-creator fibers alone.
