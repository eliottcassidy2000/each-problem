# S60 transfer: prime skew difference spectra really are orbit-complete; prime squares are not

Historical source: [kind-pasteur S60](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), which asks for the exact Burnside action behind D²-type counts. This resolves that counting question for odd primes (not the archived blanket Hamilton extremality claim).

Let S⊂Z/n be skew: S∩−S=∅, S∪−S=G\{0}. Let I_d=|S∩(S+d)|. Two marked difference charts are equivalent if a single unit multiplier permutes their direction labels.

## Prime reconstruction and counting
For p prime and ζ=e^(2πi/p), F_S(ζ)=Σ_{s∈S}ζ^s satisfies F_S+overline(F_S)=−1. The signed eigenvalue 2F_S+1 is purely imaginary. If the squared nontrivial skew spectra agree as multisets, choose the value at ζ for S and its match at ζ^u for T. Equality of squares in C means 2F_S(ζ)+1 = ±(2F_T(ζ^u)+1). Negative sign is exactly replacing uT by −uT. Thus F_S(ζ)=F_{±uT}(ζ). Their difference polynomial has degree ≤p−1, constant coefficient zero, and is divisible by the irreducible Φ_p=1+x+⋯+x^{p−1}; hence it vanishes identically. Therefore S=±uT. Conversely multiplication permutes all Fourier modes, and negation preserves squared spectra. This also proves completeness of the difference chart up to units, since its Fourier transform gives |F|²=(1−(2F+1)²)/4 at nontrivial modes.

Unit u of order k acts on nonzero antipodal pairs. For odd k every orbit has length k, with no sign reversal, so fixes exactly 2^{(p−1)/(2k)} skew choices. For even k, u^{k/2}=−1, so cannot fix a skew set. Burnside gives
B(p) = [Σ_{k | p−1, k odd} φ(k) 2^{(p−1)/(2k)}]/(p−1).
This is the exact number of squared spectral types, not an approximation from H classes. In particular p=29,31 give 586,1096 after the old p≤23 bank.

## Prime-square failure and all-prime-square witnesses
For any odd prime p, choose a skew A⊂Z/p. In Z/p² let S=π⁻¹(A) ∪ pA and T=π⁻¹(A) ∪ (−pA), where π is reduction mod p and pA uses the canonical identification Z/p→pG.
For characters nontrivial on pG, the full-coset sum is zero, and Fourier values from pA and −pA are conjugates. For characters trivial on pG, the inner sum is |A| in both and the outer sets are identical. Thus |F_S|²=|F_T|² at every character, so I_d agrees at every literal direction, not just as a multiset.
If uS=T, reduction to Z/p forces uA=A via the outer cosets, while restriction to pG requires uA=−A. Contradiction. These are marked multiplier inequivalent; no claim of tournament nonisomorphism (the two lexicographic products are actually isomorphic by negating each internal fiber).

At p=3 take A={1}: S={1,3,4,7}, T={1,4,6,7}. This is the first composite-order example, consistent with the census: n=9 gives 4 multiplier orbits but 3 difference types.

## Exact controls
For each n enumerate all 2^{(n−1)/2} skew choices, canonicalize their sets under the units, then canonicalize (I_1,...,I_((n−1)/2)) under the induced antipodal unit action. (multiplier orbits, histogram types):
7:(2,2),11:(4,4),13:(6,6),17:(16,16),19:(30,30),23:(94,94),29:(586,586),31:(1096,1096).
9:(4,3),15:(16,16),21:(88,88),25:(208,206),27:(472,459),33:(3280,3280).
These finite composite counts alone do not characterize all composite orders.

## Connections and scope
[Relative color torsors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4892-tournament-sites-plus-construction.md) keep named signs; [CRT apex correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44284-L44293) separates componentwise signs from a common global one; [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) motivates treating trivial characters separately. The peer's [paired-orbit mixed parity](https://github.com/eliottcassidy2000/each-problem/commit/785c7bb8acdc2443653f493d215e9bc2b93a6a56) preserves marked data through a different symmetry compression. Our [cubic group reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/aea41024f09361874e22d8221d2197787a04a56b) stays valid for composite abelian groups but determines the group, not individual skew sets. No unrestricted Hamilton extremal claim.
