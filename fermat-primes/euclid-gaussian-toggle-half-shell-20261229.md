# Gaussian Fermat toggles: exactly half the spinors occupy the first new dyadic shell

Pass 102, chunk29, lines9520–9939. Extends the archive's Fermat/Berggren fiber count and the source's two independent Gaussian conjugations, retaining valuations instead of only the count. This is a conditional-on-compositeness theorem; not a proof that all later Fermat numbers are composite.

For n>=2, put K=2^(n−1), M=2^K, F_n=M²+1. Suppose F_n has t>=2 distinct prime factors. Factor z=1+iM in Z[i] as product of pairwise coprime primary Gaussian prime-power blocks α_j=a_j+i b_j, one block for each rational prime factor, each oriented as in z and normalized to have odd real and even imaginary coordinate (a global unit sign is immaterial). No rational prime divides z in Z[i] because real coordinate is 1. Each p|F_n is 1 mod8, so b_j≡0 mod4. All b_j are nonzero, since a primitive nonunit Gaussian prime-power block cannot be a real integer.

Let r=min_j v2(b_j), c=# of blocks with this minimum. Then:
1. c is even, c>=2; every proper nonempty subset S has product β_S with even-coordinate valuation at most K−2. In particular r<K/c (hence r<K/2).
2. Every spinor other than the original has even-coordinate valuation >=r+1. EXACTLY 2^(t−2) of the 2^(t−1) primitive unordered positive spinors have even-coordinate valuation r+1, and the other half have valuation >=r+2 (including the original).
3. If t=2 the two original prime-power blocks have the same v2 of the even coordinate, and the unique alternate spinor has valuation exactly one higher.

Proof. For a Gaussian number with odd real coordinate define its local slope u=b/a in 2Z_2. Multiplication combines slopes by u⊕v=(u+v)/(1−uv); conjugation negates u. All denominators are odd. The total original slope is M up to an immaterial sign and has valuation K. At minimal depth r the slope of any subset product is a sum of its selected depth-r bits modulo 2^(r+1), since 2r>=r+1. Thus the total count c of minimal bits is even, provided r<K; and r<K follows from each proper factor's norm being <F_n and its even coordinate having absolute value <M. In fact c r<K follows from F_n>=prod_{j at min}(2^(2r)+1)>2^(2cr), ruling out cr>=K since (2^(2r)+1)^c >= M²+2 when cr=K. This establishes the stronger r<K/c.
Conjugating a subset of slope u contributes a new relative slope −2u/(1−u²), hence has valuation 1+v2(u). Combine it with the original slope of valuation K. Unique factorization shows every nonempty proper subset gives a different spinor from the original up to global conjugation and units (each distinct rational prime-power choice is toggled). Therefore its even coordinate cannot have valuation >=K: its absolute value is strictly between 0 and M, since it is a different positive primitive representation of M²+1. Hence for every such subset v2(u)<=K−2, and the new even-coordinate valuation is exactly 1+v2(u), with no cancellation at K. In particular the lowest shell occurs iff S contains an odd number of depth-r bits. Exactly half of the 2^t subsets meet that condition. Complements preserve that condition because c is even; global conjugation identifies each pair of complementary subsets and no others. Thus exactly 2^(t−2) spinors lie in the first new shell. This is a true marked half-law, not a heuristic density.
If r is below (n+2)/2, the usual Fermat factor congruence p≡1 mod 2^(n+2) (for n>=2) gives an extra local check: for that block norm P=p^e, v2(a²−1)=2r, so a≡±1 mod2^(2r−1), with the next bit forced. This check is conditional on the stated strict inequality and does not determine r at a new prime rung.

Exact Gaussian division controls (the chosen rational divisors only need to be proper factors; these calculations do not assert primality of the quotients):
- n=5: 1+i65536=(25+4i)(409+2556i), first depth2, alternate 20449+62264i has even-depth3.
- n=6: 1+i4294967296=(−89+516i)(8083111−1394180i), depth2 on each block; toggled −1438793759−4046803256i, depth3. The archive's 89 reappears as a literal Gaussian coordinate, independently of the tender 89≡−11 mod100 clock.
- n=7: 1+i18446744073709551616=(−208648999+126945596i)(39258156761−64525082940i), depth2 on each, toggled −16382350221535464479+8479443857936402504i, depth3.
All identities and norms independently checked in exact integer arithmetic by Gaussian Euclidean gcd of z and the listed divisor P (641,274177,59649589127497217). Factor-block grouping also satisfies the two-block argument whether or not either block is prime.
For finite verification one may compute Gaussian division by nearest-integer coordinates of a·conj(b)/N(b), normalize the gcd as above, and form β=z·conj(α)/N(α).

Archive roots:
- https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_berggren_fibres_moore_20261208/README.md : count and unique Fermat ray.
- https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md : signed wedge.
- https://github.com/eliottcassidy2000/math/commit/fcb2395559fbe694e7295a2700a6a76f188f401f : distinct Golay/prime rail 89 clock.
Peer analogy: the recent one-apex height density debate has a numerical half phenomenon but no proved distinct-value half limit; here a marked minimal-bit involution gives an EXACT half law, not an implication between the two conjectures.
