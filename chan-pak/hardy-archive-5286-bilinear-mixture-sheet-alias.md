# Opus S91: two-sheet bilinear local laws lose the synchronizing permutation

Source [Opus S91](https://github.com/eliottcassidy2000/math/commit/1c4850e0d6c1185a6e650a4bff78d57cfc7cf8ad), THM-5128. Subsequent THM-5134 proves the actual by-value law over odd moduli; THM-5135 and the December 10 bilinear Smith reconstruction give the single-seam Fourier law. Do not claim these historical results anew. Here is a two-sheet failure of identifiability, with exact repair by correlated reads.

For an integral diagonal p-primary seam with valuations v=(v_i), draw x,y uniformly and independently mod p^a and output x^T diag(p^v_i)y. At frequency of exact additive order p^j its normalized Fourier coefficient is p^-F_v(j), F_v(j)=sum_i max(0,j-v_i). This follows by averaging over y: p^j must divide p^v_i x_i at every coordinate. Smith changes of basis preserve this law.

## All-depth alias
For every prime p, including 2, the equally weighted mixtures of the two diagonal profiles in each row have exactly the same output law modulo every p^a:
```
A: (0,2,2)   (1,1,1)
B: (0,1,2)   (1,1,2)
```
Proof: at j=1 both multisets of F are {0,1}; at j=2 both {2,3}: (0,2,2) has 2, (1,1,1) has 3; (0,1,2) has 3, (1,1,2) has 2. At j>=2 the first profile in A has 3j-4 and second 3j-3; in B first has 3j-3 and second 3j-4. Thus the unordered pair of values matches at all j, although the sheet permutation required at level 1 is the opposite of that at levels >=2. Fourier inversion proves equality of every residue probability. These are rank-three nondegenerate p-adic forms, not infinite-valuation artifacts.

More generally the construction tensors with any common additional diagonal coordinates, or shifts all three exponents by a common nonnegative shift. It creates an alias at arbitrarily late depth. Direct sums with common extra coordinates retain it because the same F is added to all four profiles.

## Exact correlated two-read repair
Keep the hidden sheet fixed and independently sample two independent x,y pairs on that sheet. Write f and g for the complete real Fourier-coefficient vectors of the two sheets. The marginal is m=(f+g)/2; the joint Fourier matrix minus m m^T equals (f-g)(f-g)^T/4. A nonzero diagonal gives one magnitude; its row determines all other coordinates up to common sign. Hence every two-sheet equal-weight mixture of bilinear seams is recoverable up to a single sheet exchange from the single and two-read laws; identical sheets are the trivial zero-covariance case. One sheet law determines its truncated valuation multiset when coordinate dimension is known, by successive slopes of F; no claim against unlabeled zero coordinates.

For the displayed alias, take frequencies of orders p and p^2. The mixed Fourier coefficient in A minus B is (1/2)(p^-1-1)(p^-2-p^-3), strictly negative. A single correlated read statistic separates a pair indistinguishable at EVERY depth separately. If the sheet is resampled between reads the separation vanishes.

## Exact controls
607 direct distribution comparisons at p=2,3,5,7 and a=1,2,3, all residues. Build one-coordinate counts prod[t]=#{(x,y): xy=t mod p^a}; push through t->p^v t and convolve the three resulting integer histograms. Compare sums of the two sheet histograms, which have equal denominator. Also checked the F multiset at each level through 12 for eight primes. Algebra proves all depths. Small search generated all sorted triples in 0..2, identifying this witness; no unrestricted minimal-rank claim.

## Connections
The prior S206 joint CRT capacity and S236 quotient clock keep a consistent arithmetic register across depths. S227's physical dyadic twins warn that indistinguishability is observable-specific. Kaczynski S169 cubic guard lattice separates characteristic-specific loss from exact integral transport; the present obstruction survives every prime and is caused entirely by mixing sheet names. Erdős #142 parity lanes likewise lose compatibility when one only retains separate marginal maxima. This is an exact synthetic local law, not a claim of physical realization by F1 tournament states or a new Chan-Pak coverage result.
