# S329 extension: exact finite color-shift interface beyond flat holonomy

Source [S329 odd-degree coset holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/HN_COSET_HOLONOMY.md). It excludes flat coset patches as color obstructions under a compatible base coloring. This extension retains actual nonflat cross-edge constraints; it does not presume an arbitrary six-coloring of a patch exists.

Let F⊂M be the source's odd-degree carrier, finite patch vertices partitioned into additive F-cosets indexed by i, with r_i a representative and r_0=0 for the old coset. Let c:F→Z/q be a proper q-coloring of the entire base unit graph agreeing with the old assignment. For every actual oriented quotient edge i→j, define the finite forbidden difference set
```
D_ij={ c(x−r_i)−c(y−r_j) : x in coset i, y in coset j, |x−y|=1 in the patch }.
```
Then D_ji=−D_ij. Every cross contact is from the original finite patch; we do not fill missing edges by assumption.

## Exact shift-extension theorem

There is a coloring of the special form c(x−r_i)+p_i that agrees with the base assignment at i=0 iff there exist p_i∈Z/q with
```
p_j−p_i notin D_ij on every quotient edge.
```
This is exact within the declared color-shift family. Necessity and sufficiency follow from comparing every crossing pair; intra-coset properness is unchanged. All constraints are invariant under adding one constant to every p_i, so a solution can be normalized to p_0=0.

In particular, suppose every nonempty induced quotient subgraph has some vertex v with sum_{u adjacent v}|D_uv|≤q−1. Delete such vertices recursively, then color in reverse order. Each previously assigned neighbor forbids at most |D_uv| shift values, so at least one remains. Thus this weighted degeneracy condition gives an explicit extension even in patches with nonzero holonomy. It is independent of quotient size and does not require a flat product embedding.

If c has an additive color-shift character on the gain subgroup, i.e. c(z+g)=c(z)+χ(g) for all z and every realized gain g, then each D_ij is the singleton {−χ(g_ij)}. In this situation **every (q−1)-degenerate quotient is colorably harmless**, regardless of nonzero holonomy. The earlier flat filter corresponds to the character χ=0 after gauge adjustment, and arbitrary base colorings need not admit such a character. Even without a character, the finite D sets above can be computed directly from actual contacts.

## Exact twisted cycle count

Consider a quotient cycle of length ℓ≥3 with singleton forbidden differences f_i in cyclic order. Let F_sum=∑f_i modq. After fixing the first shift to zero, the number of permitted shift assignments is
```
[(q−1)^ℓ+(q−1)(−1)^ℓ]/q   if F_sum=0,
[(q−1)^ℓ−(−1)^ℓ]/q        otherwise.
```
Indeed d_i=p_(i+1)−p_i must avoid f_i and sum to zero. Substitute d_i=f_i+u_i with u_i nonzero. The count of ℓ-tuples of nonzero residues summing to t equals the coefficient of t in (∑_{u≠0}[u])^ℓ in the cyclic group algebra. Every nontrivial character evaluates that sum to −1, the trivial character to q−1; orthogonality gives the formulas for any integer q≥2, no prime assumption.

Consequences: q=2 on a cycle yields exactly one solution when F_sum matches the parity of ℓ, none otherwise. At q≥3 and ℓ≥3 both formulas are positive, so neither flat nor twisted cycles alone exclude these color shifts. In particular for q=6 and quotient triangle, the 125=(6−1)^3 unrestricted nonzero shift triples give 20 valid assignments in the flat case, 21 in a nonzero character-holonomy case. This is a genuine parity/count distinction, not a chromatic-number improvement. When the base is translation-equivariant, F_sum=−χ(total oriented gain) is gauge invariant. If D_i have multiple elements, replace the nonzero character factor by the Fourier transform of the actual allowed set at edge i; the coefficient-at-zero formula remains exact. A simple sufficient condition for a general cycle is that all allowed difference sets are nonempty and some two have total size >q (their sumset is all Z/q regardless of the other choices).

Literal controls: enumerate u_i∈{1,...,q−1} for q=2,...,8 and ℓ=3,...,6 and check every residue against the displayed integer formula. Also check weighted deletion on finite specified quotient constraints; the proof itself is independent of enumeration.

Three archive roots: S329's nonzero triangle holonomy, S272 Z₂ Wilson cycle constraints, S321 aligned-spine signed transport. Parmenides' marked spectral wrapper and Euclid's minimal phase compression similarly separate retained local coordinates from actual joint interfaces. The fivefold/six-color issue is not settled: these sufficient filters need the stated compatible global base coloring, and a failure of the shift-extension test is not a proof that the entire patch is uncolorable.

Exact cyclic convolution checks: 140 coefficient comparisons over the declared ranges, all agree.
