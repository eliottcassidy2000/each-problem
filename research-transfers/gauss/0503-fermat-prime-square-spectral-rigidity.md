# Transfer 503 — prime-square spectral rigidity at Fermat primes

Source [KPS S56b's spectral determination and dihedral orbit conjectures](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52). The peer [prime-order spectral rigidity and composite census](https://github.com/eliottcassidy2000/each-problem/commit/0c0c203474ff422a60aeb9bd406c5c6a244ca3bb) found four cospectral multiplier classes at 25. We explain that collision, and prove an all-Fermat-prime-square result.

## Theorem

Let p be an odd prime. For a circulant tournament on Z/(p²), its full squared adjacency spectrum determines its isomorphism class if p−1 is a power of 2. This holds for every Fermat prime, including any hypothetical future one. More generally the same conclusion holds if every odd divisor h>1 of p−1 satisfies 4h>p−1.

For a pair of cospectral circulant tournaments of order p² that is not multiplier-equivalent and not isomorphic as a lexicographic product of two prime-order circulants, the following are necessary:
1. Some nonzero residue fibers modulo p are *partial*, and some are full/empty.
2. The partial-fiber count profile has a nontrivial odd-order multiplier stabilizer of order h, with both the partial and the full/empty residue sets containing at least 2h nonzero residues.
3. Thus 4h≤p−1.

This is a precisely scoped composite-order spectral rigidity theorem, not a Fermat-prime cutoff or a claim at all composite orders.

## Proof

For a skew connection set S⊂Z/(p²), write ζ primitive p²th root and η=ζ^p. The adjacency eigenvalue at frequency k is λ_k=Σ_(s∈S) ζ^(ks). All nonconstant eigenvalues have real part −1/2 and occur in conjugate pairs; the known constant degree removes its one squared-magnitude entry. Hence equality of full squared spectra is equivalent to equality of full complex adjacency spectra.

Partition S by residues r mod p, writing
```
λ_1 = Σ_(r=0)^(p−1) ζ^r A_r(η),
A_r(X)=Σ_(j=0)^(p−1) [r+pj∈S] X^j.
```
The p powers ζ^r form a basis over Q(η). Thus λ_1 belongs to Q(η) iff all r≠0 have A_r(η)=0; by the minimal polynomial Φ_p this means every nonzero residue fiber is completely full or empty. This criterion also holds at every primitive frequency by Galois automorphism. At nonprimitive frequencies the eigenvalue always lies in Q(η).

### Case A: all nonzero residue fibers are uniform

The tournament is the lexicographic product of prime-order circulants T_out[T_in], where T_in is the choice on the subgroup of multiples of p. At primitive frequency k the spectrum consists of T_in's nontrivial eigenvalues, each occurring p times across lifts of k mod p. At nonzero frequency k=pb it consists of pλ_b(T_out)+(p−1)/2.

These two types cannot coincide, even between different products. Indeed a putative equality of one inner eigenvalue and one outer eigenvalue gives an integer polynomial of degree≤p−1 vanishing at η whose constant coefficient is −(p−1)/2 and whose other coefficients are in {0,1,−p,1−p}. Since such a polynomial must be a constant multiple of Φ_p, all coefficients must equal that constant, impossible for every odd prime p≥3. Hence the full spectrum identifies the two factor spectra separately. The prime-order rigidity proof (integer polynomial difference divisible by Φ_p with constant coefficient zero) gives each factor up to multiplier, and the independent factor isomorphisms combine to a tournament isomorphism of the product. A single global multiplier need not realize this isomorphism.

### Case B: at least one nonzero residue fiber is partial

All primitive eigenvalues now lie outside Q(η), so any spectral match of λ_1(S) comes from a primitive frequency of S'. Multiply S' by a unit to align those eigenvalues. The difference of the two 0/1 connection polynomials is divisible by
```
Φ_(p²)(X)=1+X^p+...+X^((p−1)p).
```
Since its degree≤p²−1, its coefficients are constant on each residue fiber. The zero residue's constant is zero because both sets omit0. A nonzero constant on another residue is ±1 and forces a full fiber on one side and an empty one on the other. It follows that all partial fibers are literally unchanged after this primitive alignment, and only uniform fibers can differ.

Let c_r=|S∩(r+pZ)|, c'_r similarly. The nonprimitive spectra give the unordered values Σ c_r η^(br), b≠0. Since c_0=c'_0=(p−1)/2, matching frequency b=1 with some b in the other set and using Φ_p forces c' to be a multiplier permutation of c. Thus the multiplier b preserves the partial residue set and its counts (those counts were literally unchanged). If its order is even then some power equals −1 in the cyclic multiplicative group, forcing c_r=c_(−r) on the partial set. But skewness requires c_r+c_(−r)=p, impossible for odd p. Hence b has odd order h.

If h=1, all counts agree, and primitive alignment then forces S=S'. If there are no uniform nonzero fibers, primitive alignment already forces S=S'. Otherwise both the partial set and the uniform set are nonempty, and each is invariant under b and −1. An orbit under the group generated by these multipliers has size 2h; therefore each set has at least 2h residues and p−1≥4h. Any failure of the claimed rigidity must meet all three stated necessary conditions. This proves the theorem.

## Exact order-25 collision

The four multiplier representatives (negative-step masks 396,412,908,924) in the peer's order25 spectral collision all have uniform nonzero residue fibers. Their outer steps are residues {1,2}, and their inner choices on multiples of5 are the four regular circulant tournaments of order5, which are all multiplier-isomorphic. Thus the collision is entirely a lexicographic isomorphism, not an H ambiguity. This independently explains the earlier collision group, without computing a 25-site Hamilton count. The analogous 9-site collision also has this explanation.

Three archive lenses:
- [Cospectral census and stubborn residuals](https://github.com/eliottcassidy2000/math/commit/7753aeca76421605bb262f1899a100f07a47d554): scalar spectral collisions must be tested against structural multiplicity.
- [Scale-separation slack tower](https://github.com/eliottcassidy2000/math/commit/bc42b87032d3c2fd294c6e473a99bbf5e986c075): primitive and lower frequency sets are separated by their field, not an approximate spectral gap.
- [Certificate nesting audit](https://github.com/eliottcassidy2000/math/commit/0015ac67b83b20112473b42bee3d5a2df5954831): retain the exact nested field obstruction, not merely the total degree.
- [Littlewood's marked quadratic ideal split](https://github.com/eliottcassidy2000/each-problem/commit/165af36d18eb8eb320d8acbea40160b34a0bcead) similarly distinguishes literal conjugate data from global norm equality. Here the cyclotomic tower itself forces alignment.

A necessary condition for a genuinely nontrivial prime-square collision is therefore an odd multiplier group small enough to leave both kinds of residue fibers. Whether it suffices at p=13 or other higher primes is open; in particular no extra Fermat prime exclusion follows.
