# Simplex–cuboid doubling: the correct marked Burnside law

Chronological transfer 1503, Oracle May16 S1b [archive](https://github.com/eliottcassidy2000/math/commit/4e696c02fc2433095ae27afd9e245d004376d7f5). The source's labeled identity S(2k)=2^k S(k)^4=S(k+1)S(k)^3 is correct. Its unmarked isomorphism ratio and numerical order-eight count are not. This derives the actual quotient that retains the diagonal perfect matching.

Let T run through labeled tournaments on 2k vertices paired in k named couples. Let M_k count isomorphism classes where the pairing is preserved and each pair has ordered endpoints (equivalently the simultaneous S_k acts on two shores). Let B_k count classes where the pairing is preserved but endpoints within each pair may be exchanged (wreath C₂ wr S_k). Neither quotient treats the four simplex factors as independently relabelable. For a partition λ of k into odd parts c₁,…,c_r, put z_λ=∏_j j^{m_j}m_j! and
```
E(λ)=2k−r+4 Σ_{i<j} gcd(c_i,c_j).
```
Then exactly
```
M_k = Σ_{λ odd} 2^E(λ)/z_λ,
B_k = Σ_{λ odd} 2^(E(λ)−r)/z_λ.
```

Proof: a vertex permutation fixing a tournament has only odd cycles. If any cycle length even, its half-turn reverses a diameter edge. Conversely with odd cycles all edge orbits can be oriented independently because no edge has reversed stabilizer. For two copies of a pair permutation of odd cycle type λ, there are (c_i−1) edge orbits inside its two separate c_i cycles and c_i between those two cycles, and four gcd(c_i,c_j) between different duplicated cycle blocks. This is E(λ). The ordered endpoint group has k! elements, giving the first sum. For the wreath group an underlying cycle of length c gives two c-cycles on vertices exactly when its total swap parity is even; if odd it gives one 2c-cycle and no fixed tournaments. Thus allowed λ are odd and each has 2^{k−r} internal switch lifts, each the same duplicated cycle type. Divide by 2^k k! to obtain the second formula. Simultaneous global shore swap alone fixes no tournament, because all permuted vertex cycles then alternate shores, so adding merely that swap to the first group divides M_k by two.

First counts (k=1,…,5): M_k = 2,32,5472,11185152,293203188224; B_k=1,8,688,699136,9162607872. Exact cycle-partition replay through k=8. A single 3-cycle of couples is the first nontrivial fixed-board correction: E(id)−E(3,1^{k−3})=8k−14 and the normalized contribution to B_k versus the labeled identity term is 4(k)_3 2^{−8k+14}/3. No single three-vertex rotation can preserve a matching; physical pair marking moves six sites. This separates the leading symmetry defect from the ordinary A000568 one.

The unmarked count A(n) has the analogous ordinary odd-cycle Burnside sum and asymptotic A(n)~2^{n(n−1)/2}/n!. In particular A(8)=6880 (not 543 or 5765 in the source's surrounding notes), and the correct unmarked ratio is
```
A(2k)/(A(k+1) A(k)^3) ~ (k+1)!(k!)^3/(2k)! = (k+1)(k!)²/binom(2k,k),
```
which grows without bound rather than vanishes. All powers of two cancel by the exact labeled identity. The missing information is the shared pair-frame, not an overcount by independent quotient simplex labels. For generic tournaments trivial automorphisms imply B_k/A(2k) asymptotic to (2k−1)!!, literally the number of perfect matchings on the vertex set. The labeled identity is exp(Θ(k²)), not double exponential in k.

Three archival lenses: [pair-sum marked chart](https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd) exhibits exactly the diagonal degrees; [named cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) warn that independent charts can miss a shared gluing; [normalized unit bispectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2802-normalized-unit-bispectrum-and-projective-cyclic-orbit-reconstruction.md) retains the common cyclic frame. The [peer seven-pair Fano cubic](https://github.com/eliottcassidy2000/each-problem/commit/1276f752a30da97c353695369cc4e37fb3f92642) also has a wreath group of pair switches; this Burnside sum illustrates why the physically allowable cycle type, not only the number of bits, determines a quotient. No cubic rational-point or Hamilton-spectrum conclusion follows.
