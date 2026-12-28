# Passage 47: exact fixed and adaptive quartic-address decoding

Source coverage: conversation corpus passage 47, lines 24823–25584, bytes [611691,627663), SHA256 a491a33285b2f767423432bd2f572fdbcaac96d120cb5c0a7862dd3daab6facb. Read in full. This note records only mathematical deductions, not the conversation transcript. The source raises the signed Collatz quartic address, moduli 15 and 23, dyadic smoothing, the 31/32/33 square seam, and the contrast between the visible octal rail and prime-local multiplicities.

## Exact theorem

Let F(x)=((4x+1)^4−1)/16, an integer polynomial. For N≥2, an observer at shift s returns F(x+s) mod N for unknown x mod N. A bank must identify every x, not just a unit or a generic residue.

The exact minimum number of **fixed** shifts is the maximum of the following prime-power costs over p^a || N:

| factor | fixed cost | adaptive worst-case cost |
|---|---:|---:|
| 2^a | 1 | 1 |
| odd p≡3 mod 4 | 2 | 2 |
| 5 (exponent exactly 1) | 4 | 4 |
| 13 (exponent exactly 1) | 3 | 3 |
| other p≡1 mod 4, a=1 | 3 | 2 |
| p≡1 mod 4, a≥2 | 3 | 2 |

The adaptive cost for N is likewise the maximum of local costs. In particular, 15 requires four fixed and adaptive reads; 23 requires two; 25 needs three fixed but two adaptive; 31 and 33 need two, whereas 32 needs one. Thus 15 and 23 share their octal signature but have genuinely different optimal quartic measurement budgets. The exceptional five obstruction disappears adaptively once 25 divides the modulus. This is a finite modular recovery theorem, not a Collatz descent criterion.

### Dyadic rail
For all x≠y, LTE, or factorization of a^4−b^4 with a=4x+1,b=4y+1, gives v2(F(x)−F(y))=v2(x−y). Hence one shift decodes any binary address.

### Odd rail: single-read fibers
At odd p the change x→m=4x+1 and the output affine scaling are units, so work with (m+c)^4 mod p^a, c=4s arbitrary. Write g=gcd(4,p−1).
The zero-output fiber has p^(a−ceil(a/4)) elements. A nonzero attainable output of valuation 4r<a has g p^(3r) preimages: m=p^r u reduces to the unit fourth-power equation mod p^(a−4r), and each of its g roots has p^(3r) lifts to the precision a−r. All other outputs have no preimages. This exact multiplicity is information that the Jacobi rail does not retain.

## Fixed banks: proof

If m,m' agree mod p but are distinct mod p^a, any shift with m+c a unit distinguishes them: the quotient of the two fourth powers equals 1 only for a fourth root of unity, and the unique fourth root congruent to 1 mod p is 1 itself. Two distinct shifts mod p ensure one is a unit. If m,m' are distinct mod p and the readings agree, both shifted residues must be units and their ratio is one of the nonidentity fourth roots of unity.

For p≡3 mod 4, only −1 is possible, and two distinct shifts would force m+m' to equal both −2c and −2d mod p, a contradiction. One read always has the ± symmetry. Thus two is sharp.

For p≡1 mod 4, let i be a square root of −1 modulo p^a. Two shifts c,d with d−c a unit cannot suffice: m=−c+i(d−c), m'=−c−i(d−c) give equal fourth powers at c and d, since 1+i=i(1−i). If c≡d mod p and a≥2, use m=−c and m'=−c+p^(a−1); both shifted values remain divisible by p, and fourth-power differences vanish mod p^a. For a=1 equal shifts plainly fail. This proves a lower bound of three.

When a=1, the equation (m+c)^4=(m'+c)^4 for distinct residues has exactly three solutions in c: the midpoint −(m+m')/2 and that midpoint ± i(m−m')/2. Consequently its three roots form an arithmetic progression. The fixed bank c=0,4,12 (x shifts 0,1,3) is not a three-term arithmetic progression over F_p for p≡1 mod4, p≥13. It is therefore injective. At p=5 every nonzero fourth power is 1, so each shift isolates only one residue. Four marks are necessary and sufficient.

When a≥2, use c=0,4,4p (x shifts 0,1,p). Congruent m,m' are separated by the first two distinct residue shifts. Distinct m,m' mod p would have to be units at every read. Their ratios at 0 and 4p would be the same fourth root ζ, by unique lifting of the root determined mod p. Subtraction gives 4p(1−ζ)=0 mod p^a. Since ζ≠1 mod p, impossible. This proves three suffice, even at 5^a.

## Adaptivity

One initial read at zero is necessary at each odd prime power; translation lets us assume that first shift without loss. If its input m is divisible by p, all candidate inputs are congruent to zero mod p, so one additional unit shift separates them. At a≥2 and unit m, take second shift p in the m-coordinate: the ratio argument above excludes every distinct candidate since all initial candidate roots are unit fourth roots of unity. Hence two adaptive reads suffice at all higher powers.

For a=1, p≡1 mod4, a nonzero attainable first value identifies a coset u·{1,−1,i,−i}. A second shift u h is injective on this coset precisely when h separates the base four roots. Bad h lie in the explicit union
{0,±1,±i} ∪ {±1±i} ∪ {(±1±i)/2},
at most 13 residues. To see this, the opposite pairs contribute 0 and ±i times their first root, while any adjacent pair a,b=±ia has the three equality centers 0,−(a+b),−(a+b)/2. Therefore every p≥17 admits a separating shift. At p=13 take i=5: the union is all 13 residues, so a worst-case unit first read cannot be decoded with just one more read; the fixed three-mark construction is optimal. At p=5 a zero-versus-one response can eliminate only one remaining candidate per unsuccessful read, so four are necessary even adaptively. This also handles the first-read zero case, which is unique over a field.

For a composite N, combine local shifts by CRT (convert m-coordinate shifts back to x-coordinate shifts via 4^{-1} on odd factors). At 2 choose arbitrary shifts. Pad shorter banks with any local shift. Adaptive protocols run the local decoders in parallel and combine their requested shifts after each answer. Conversely, fixing every other CRT component to a known residue produces a protocol for any chosen prime power with no extra information from the other components. Thus both optimal costs are maxima, not sums. The fixed bank construction works even when the shift residues are not distinct modulo some irrelevant factors.

## Replay

186,516 exact checks: construct fixed CRT banks for every N=2..1800; exhaust all banks one below predicted fixed optimum for N≤40; verify single-read attainable output fiber counts for p∈{3,5,7,11,13,17,19,23,29,31,37,41}, a≤4 and p^a≤200000. Also solved the exact adaptive minimax decision recursion for N=3,5,7,9,13,17,23,25,29,49,65, obtaining respectively 2,4,2,2,3,2,2,2,2,2,4 for the odd quartic observer. These checks supplement the general proofs.

## Cross-source lenses
- [Adaptive two-puncture order reconstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/e0effd7edef2850240b3a77e17c1ed61b7bda0e5): two endpoint ambiguities can intersect uniquely. Here the first answer chooses the second shift and removes a fixed-bank lower bound.
- [109200 fourth difference and Lucas return replay](https://github.com/eliottcassidy2000/numerology/commit/f038bcf0890a32cbbd0b1a0d610956fba2977a23): a numerical match does not transfer a return theorem. Here 32, 15, 23 have a precisely different operational budget; neither the fourth difference nor the octal sign is a descent certificate.
- [Joint CRT mask arity](https://github.com/eliottcassidy2000/translations/commit/06dfc89bfae43c69250cfbd7d858c7789893a6ac): retain the joint named tuple, not separate residue marginals. Here CRT combines actual shifts, proving a maximum rather than a sum.
- Peer [prime-power moving norm rail](https://app.slack.com/archives/C0CR5PHT4LR/p1798455420297089) found an exceptional obstruction at 5 for a distinct multiplicative norm observer. The new result identifies a different mechanism at 5: the fourth-power read gives only zero versus one, yet the higher-power adaptive bank removes that particular loss. No inference from one modulus law to the other or to Fermat-prime completeness.

Next question: if shifts must be actual reachable signed Collatz table contacts rather than arbitrary CRT choices, which of these optimal decoder banks remain available? The theorem places a sharp lower bound on any such restricted observer but does not construct a descent trajectory.
