# DRT marked critical pairing reconstructs the entire directed board

Companion to [marked shear](https://github.com/eliottcassidy2000/each-problem/commit/f0a2f73a365083b7d78c631c57e9a178cbfe1f06), independently obtained by [Littlewood](https://github.com/eliottcassidy2000/each-problem/commit/7b4f647a21a7c9ca3609acdd6862f4aad294d8fa) and [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/a4246af354782dad2effb0043f4fec3b0d28bb5d).

**Theorem.** For every DRT of n≥7, the marked n-primary critical group, together with the corresponding marked converse critical group and their linking pairing, reconstructs the tournament. Only pairings of consecutive vertex differences are needed. The abstract group alone is not claimed to reconstruct anything.

Let Sij=2Aij−1 for i≠j, Sii=0. Write Cij=[h(e_i−e_j)] in K(L), and C'ij in K(Lᵀ), h as in the split proof. The pairing of critical groups is induced by <x,L⁻¹y> mod Z for x,y∈Λ; changing by LΛ* or LᵀΛ* cannot change the value, since Λ pairs integrally with Λ*. (It is perfect by the same duality.) For distinct i,j,k its n-scaled residue satisfies

n〈C'jk,Cij〉 ≡ −2(Sij+Sjk+Ski) (mod n).

Indeed its value before reduction is h²/(nm)(Lij−Lik−Ljj+Ljk). Multiplying by n and reducing gives 4(−Aij+Aik−d−Ajk) ≡ 2−4(Aij+Ajk−Aik). Hence the directed triangular curl τijk=Sij+Sjk+Ski is recovered as the unique member of {−3,−1,1,3} mapping to this residue: for n=7 the residues ±6,±2 are distinct, and for every n≥11 likewise (differences are nonzero even integers of absolute value at most12 and cannot be divisible by odd n≥7). For n=3 the signed orientation of the cyclic triangle is lost.

Now sum over k distinct from i,j. Because a DRT is regular, the row sums of S vanish. Taking τ=0 for repeated vertices, sum over all k gives n Sij exactly. Thus the integral representative of the pairing residue, followed by a global sum, recovers each arc and is independent of a choice of distinguished root. Marked pairing entries therefore recover the full 0/1 adjacency matrix and all named tournament invariants. In particular no marked boundary split is needed if these critical pairings are supplied; the ±2 shear is a direct two-mark read, whereas curl reconstruction uses a bank of three marks and regularity. In the absence of score constraints, the curl kills gradients and need not reconstruct a skew board.

Three archive connections: [named flips](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [three-site observer lattice](https://github.com/eliottcassidy2000/math/commit/ff4b6fa6447e625199c92a24e66ef3752f95765a). This is actual integer transport, not claim that unmarked critical groups classify DRTs.
