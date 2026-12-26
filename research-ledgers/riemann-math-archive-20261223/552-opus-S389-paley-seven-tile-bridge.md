# Transfer 552 — S389: complete shift orbits, missed reduced clocks, and a literal Paley–seven-tile bridge

[Source THM-1200, MISTAKE-173, HYP-7750](https://github.com/eliottcassidy2000/math/commit/51a8de535a727c2d43820eba219a653f77ff2e51). Credit HYP-2059 and THM-401 for the original pair-sum pinch result, as the archive corrects itself. We retain the true Fourier parity law but extend it to a complete classification of constant translated covers. We make the reduction-versus-representation error into an infinite primitive family and construct an exact common object for the two sevens. No unrestricted LRC, tournament extremal or Hamilton-spectrum claim.

## 1. Parity is the reduced denominator of the duty; exact shift-orbit theorem

For target lambda=1/N, the bad-arc length is 2/N. More generally let a/b in (0,1) be a reduced rational duty, and consider any finite multiset of half-open circular arcs of length a/b, each with chosen starting phase. They give constant multiplicity almost everywhere iff the multiset of their starts is invariant under addition of a/b modulo 1.

Proof: the jump distribution of the multiplicity is the atomic measure of starts minus its translate by a/b (each interval creates one positive and one equal negative boundary jump). Constant multiplicity iff every jump cancels, exactly the claimed multiset invariance. Each orbit of the translation has b points, so the starts decompose into complete b-cycles, with constant weight/multiplicity on each orbit. Conversely each cycle covers the circle a times. Hence an unweighted nonempty constant cover has number of arcs divisible by b and multiplicity a times that number/b. This holds for finite weighted starts too, with equal weights within every orbit; weights can of course be scaled.

Equivalently, Fourier coefficients of one arc vanish at nonzero multiples of b, so a finite start measure convolves to a constant iff all its nonzero Fourier coefficients away from multiples of b vanish, precisely invariance by the bth-root translations. This works regardless of primality. The ordinary equal-speed translated-comb case reduces to this via the common speed's phase map.

Apply to a/b=2/N. For even N, a=1,b=N/2: minimal unweighted flat cover uses N/2 arcs and is onefold. For odd N, a=2,b=N: minimal unweighted flat cover uses N arcs and is TWOFOLD. Thus the odd case does have an exact degeneracy, at multiplicity two instead of one. Even for unequal-speed translated combs, the total mass k(2/N) must be integer to have a constant unweighted multiplicity, so the same divisibility lower bound survives, though the full equal-speed orbit classification does not extend automatically. The [earlier seven-clock partition THM-754](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8) is exactly N=14, b=7, with the centered versions of these half-open tiles. Nothing here uses the Paley graph yet.

## 2. Reduction-versus-representation is a genuine loss if one restricts to UNIT numerators

At a sum-clock q, full numerator samples reduce to unit numerators on ALL divisors d|q, not necessarily q itself. The union over a clock list must use the divisor-closed list. For any safety threshold, the count of good numerators including nonunits modulo q is sum_{d|q} U(d), where U(d) is the number of good unit numerators modulo d; the sets partition by reduced denominator (d=1 includes t=0), and Mobius inversion recovers U. If one raw clock divides another its full rational grid is redundant, but its unit grid is not a subset of the other's unit grid unless they are equal. This distinction matters independently of prime-power blocker pricing.

More than a single archive artifact: construct for any m>=3 positive a,b, each coprime to m and gcd(a,b)=1, and consider
V=a[1,...,m-1] union b[1,...,m-1],
possibly with extra speeds nonzero mod m. Choose a>m and b=ma+1, a≡1 mod m, and keep extras separated by >m from every earlier speed and each other. The set is primitive. From the exact Farey tent rule in [Transfer 551](https://github.com/eliottcassidy2000/each-problem/commit/7acbfd2920a57dadc22557d423bce12bb87150bd), the maximum for [1,...,m-1] is 1/m and its maximizing times are exactly reduced fractions j/m (Farey neighboring denominators have sum at least m, and every unit j/m attains 1/m). Thus V has M<=1/m; t=j/m for units j attains it, even with the extras. Conversely any maximizing t must have ma t and mb t integers, hence mt integer by Bezout; since a,b are units mod m, t must have reduced denominator m.

However every raw sum, difference and self clock of V exceeds m. No unit numerator on ANY raw clock realizes maximum M=1/m, because its reduced denominator would be the raw clock. All the maximizing times are still represented with NONUNIT numerators on some raw sum clock, e.g. a+(m-1)a=ma. The exact peak theorem stands; a raw-unit-only version fails on these explicit infinite primitive families. This does not refute the standard conjecture or claim the weak LRC threshold itself is missed.

For m=7 select a=15,b=106 and extra 1002. There are 13 speeds, M=1/7, all six maximizers have reduced denominator seven, no raw clock seven; exact scan of all unit numerators on the sum/difference/self clocks gives max 17/121 at t=15/121, smaller by 2/847. Replay also verifies m=3,4,5,6. (The special m=2 variant simply uses all odd primitive separated speeds, whose maximum 1/2 is attained only at t=1/2.)

## 3. Two sevens ARE related by a literal extra structure, not by an equality of bare constants

Take a prime p≡3 mod4 and the p half-open tiles of length 1/p in the even LRC clock N=2p. Place a Paley tournament on their named cyclic positions F_p; let Q be nonzero quadratic residues. Define the row mask R_a to be the UNION of those tiles indexed by a+Q (out-neighbors of a). Each R_a is a union of (p-1)/2 ordinary shifted clock tiles, NOT an individual runner bad set. Thus this is a precise augmented observation model connecting the two objects while respecting their distinct original hypotheses.

The elementary quadratic character identity sum_x chi(x)chi(x+c)=-1 for c≠0 gives |R_a∩R_b| in units of tiles =lambda_P=(p-3)/4 for a≠b; each row has k=(p-1)/2. For example derive the identity by counting solutions y²=x(x+c): after completing the square, the difference-of-squares factorization has p-1 solutions, so the character sum is -1. Expanding (1+chi(x)-1[x=0])/2 gives the intersection number (the two omitted zero terms cancel as chi(-c)=-chi(c)). Each tile belongs to k rows. Let A be the p-by-p incidence matrix of row vs tile; A A^T=(k-lambda_P)I+lambda_P J. With L² on circle and rows centered by k/p, the Gram matrix is

G=(p+1)/(4p) (I-J/p).

Hence the centered row masks form a regular simplex/tight frame on the (p-1)-dimensional tile-constant mean-zero space. The same relation gives the exact Hamming distance between any two distinct tile addresses (columns): 2(k-lambda_P)=(p+1)/2. For p=7 this is a four-bit address separation, each tile has three positive labels, and Gram eigenvalue on the mean-zero space is 2/7. The physical tile names are fully recoverable from the row membership register.

## 4. Seven-specific cover and parity bound, including the 23/31 rungs

Take three distinct rows. Their union in tile count is 3k-3lambda_P+t=3(p+1)/4+t, where t is the triple intersection. Full cover iff t=lambda_P, i.e. all pair intersections are the same triple intersection. In that case no tile has occupancy 2: every tile belongs to one or three selected rows. Conversely if the parity of occupancy is identically one, it is a cover. Thus a three-row cover is precisely a three-row *odd parity* cover in this model.

The following group-algebra argument bounds every odd parity cover, not just triples. Work in F2[F_p]; let f be the indicator polynomial of Q, f^- its inverse under x→-x, and J the all-ones element. We have f+f^-=J+1, since -Q is the complement of Q among nonzero residues. For a row selection represented by w with f*w=J, |supp w|=s is odd (augment: k and p are both odd). Then f^-*w=(J+1+f)*w=w. Inverting exponents on f*w=J gives f^-*w^-=J. Therefore

w*w^- = (f^-*w)*w^- = w*(f^-*w^-)=w*J=J.

Consequently every group element is a difference between two selected rows, requiring p<=s(s-1)+1. This is the elementary odd-like quadratic-residue square-root bound in the tile observer. For s=3 it forces p<=7, so no three-row cover for p>=11. At p=7 every cover triple is a translate of an incoming-neighbor triple (common covered tile is unique because the pair intersection has size one). These are exactly the SEVEN Fano-line triples, all directed cyclic triangles: Q or -Q is cyclic, and its translates preserve it. There are fourteen directed triangles total (regular tournament count choose(7,3)-7 choose(3,2)=14); the other seven do not cover. Thus local cyclicity alone loses the designated physical witness even at the common seven-stage.

For p≡3 mod8, A A^T=I mod2, as k-lambda_P=(p+1)/4 is odd and lambda_P even. Hence the only parity cover is all p rows. At p≡7 mod8 this need not hold. The exact finite census finds:
- p=7: minimum odd parity cover size 3, count 7.
- p=23: minimum 7, count 253 (the square-root inequality excludes sizes 1,3,5).
- p=31: minimum 7, count 155.
The replay also gives ordinary row-cover minimum 4 at p=11,19,23,31, with counts 165,741,1012,1395 respectively. This is a concrete local-observer/finite-code equivalence, not a claim about Hamilton forbidden values, Golay reconstruction or a replacement proof of LRC.

## 5. Three archive connections

- [S71i Baer hierarchy refutation and Jacobsthal-Fano bridge](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd): the Fano coincidence becomes here literal seven three-row covers. Extending a descriptive coincidence to other primes requires the actual parity convolution, rather than the old forbidden-spectrum extrapolation.
- [S288 seven-clock partition](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8): supplies the real circle tiles; the added Paley incidence is an overlay, not a claim those row unions are the original thirteen moving-runner combs.
- [Mac-mini S52 signed crossing pair-space](https://github.com/eliottcassidy2000/math/commit/10870d84fc09d0456638131dafbaba42c1d0eec8): pair overlap and signed parity need separate registers. The Gram matrix over R is full on the centered space; the parity matrix over F2 can be singular. This produces exactly the p mod8 split.
- Peer [two-shell Gram lumpability](https://github.com/eliottcassidy2000/each-problem/commit/b3ff57830abd2c2220003cf1dedf375ac69aa913): a Gram read certifies a precise marked property; the real-GF2 contrast here is analogous but not a flip-lumpability theorem. The [named endpoint tariff](https://github.com/eliottcassidy2000/each-problem/commit/e6e3604497f02c596ee3f4077c1658338ca27899) likewise requires the actual modulus/fiber, not a reduced-denominator identity.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): overlay of incidence on phase partition; invariant depends on coefficient ring. [Numerology](https://github.com/eliottcassidy2000/numerology): two sevens proven connected by an explicit construction, without asserting causal equivalence. [Translations](https://github.com/eliottcassidy2000/translations): reversible phase-cell read via columns and exact parity-cover equivalence on the named row family; no reduction of ordinary LRC to a Paley code.

Next: test whether real runner masks on a prime-digit fiber can realize a Paley-like incidence board under the actual multiplicative slope constraints. An abstract overlay alone is not enough; the prior seven-mask obstruction used literal translates, not arbitrary union masks.
