# Same-chart dual resonance has sharp exponent 1/4 in both quotients

Transfer 1573, source [Oracle S3-final3](https://github.com/eliottcassidy2000/math/commit/8bade7dfa7ee1a1fdaf577695f84ab8577f55ff4), index 1309/raw 1310. The source provides a deferred score proof for tile complement, and fully proved Lean examples; no new Lean build claimed. This transfer closes the lower exponent question from [Lagrange's literal same-chart compiler](https://github.com/eliottcassidy2000/each-problem/commit/c6a5bcc5b5f9062f42a9bf84291358795de8a97c) and sharpens its converse branch.

## Score identity, without the source's bookkeeping axiom

Let F be any fixed support of tournament edges and C_F reverse all edges outside F. For every vertex v,
d_T(v)+d_{C_F(T)}(v)=n−1+d_F^+(v)−d_F^−(v).
Indeed nonfixed contacts each contribute one, while each fixed outgoing contact contributes two and fixed incoming contributes zero. For the named forward Hamilton spine P, the divergence is +1 at the start, −1 at the end, zero elsewhere; the source's decreasing-label convention reverses the endpoint names. Both T and C_F(T) are regular iff T is regular and the fixed directed support is balanced. This includes the earlier [two-chord regular repair](https://github.com/eliottcassidy2000/each-problem/commit/fe53f810662ab63d98349dbc58e4e51bae640d0f) but is separate from the rarity statement below.

## Sharp same-chart rarity

On n vertices fix the forward spine P, write G for the chord support, M=binom(n,2), and choose T uniformly from the 2^|G| charts. Let E_ord be the event there is a chord e and a permutation g with g(T^G)=T^e. Let E_merge permit in addition g(T^G)=(T^e)^op.

**Theorem. For all sufficiently large n, both probabilities are 2^(−n²/4+O(n log n)).** In particular the previous weaker converse-merged exponent 3/16 can be replaced by 1/4. Explicit lower probabilities are 2^(-(m−1)^2) at n=2m≥4; 2^(−m²−m+1) at n=2m+1≥7.

Use x_{ij}=0 for forward, 1 backward on upper pairs. For p an unordered pair and b_g(p)=1 when g reverses its sorted endpoint order, the ordinary system along the pair orbit is
x_{g p}=x_p⊕b_g(p)⊕1_{p∈G}⊕1_{g p=e}.
For the converse system replace 1_{p∈G} by 1_{p∈P}. Each consistent pair orbit disjoint from the spine is one free bit. Every orbit meeting the spine is pinned; any cycle or pin conflict gives zero solutions. These are exactly the peer's equations, expressed in source-to-target order.

### Upper bound: keep the fixed vertices' named spine neighbors

The ordinary branch bound from the peer follows since fixed vertices form a clique of P plus e, so f≤3. If c is the number of unordered-pair orbits, then all but O(n)+binom(f,2) pairs have orbit length ≥2. Hence c≤M/2+O(n); at most 2^c full cube solutions, and restriction to the uniform fixed-spine cube loses at most 2^(n−1) in probability. Union over n!|G| witnesses gives the stated upper bound.

For converse, the 1-cycle equations imply:
* No adjacent fixed vertices (indeed a spine pair fixed pointwise cannot have prescribed odd toggle). Thus f≤ceil(n/2).
* A transposition pair must belong to P or equal the single marked chord e: its fixed unordered pair reverses endpoint order, and requires a toggle.

Let L be the number of vertices in cycles of g of length at least three. For an interior fixed vertex v not incident to e, its two spine neighbors lie in the **same** g-cycle. To see this, consider each orbit of pairs {v,w}. Its total endpoint-reversal parity is zero, since v is fixed and w returns to itself. The converse toggle sum is therefore precisely the number of spine contacts modulo two, except in an orbit containing e. Each such orbit must meet P evenly. Both neighbors are moved, because adjacent fixed vertices are impossible. The shared cycle cannot be a transposition, except when these two neighbors form the marked chord e; they are separated by v and hence not adjacent. There are at most two endpoint exceptions, two vertices incident with e, and one fixed vertex between the endpoints of e. Consequently at least f−5 fixed vertices have two long-cycle neighbors. Every long vertex can be neighbor to at most two fixed vertices, so L≥f−5.

All unordered pairs with at least one long-cycle vertex have orbit length at least 3, except antipodal pairs in 4-cycles (O(n)). Pairs in distinct vertex cycles have orbit length the lcm; within a cycle of length k their orbit has length k or k/2. There are K=Ln−L²/2−L/2 pairs involving a long vertex. Accounting for fixed pointwise pairs and at most n/2 transposition antipodes gives
c≤M/2+f²/4−(Ln−L²/2)/6+O(n).
The subtracted function increases for 0≤L≤n. With L≥f−5 this yields
c≤M/2+f²/3−fn/6+O(n)≤M/2+O(n),
because f≤ceil(n/2). As above the probability for any g,e is at most 2^(c−M+n−1), and the union gives 2^(−n²/4+O(n log n)). This is the added restriction beyond the peer's fixed-set bound.

### Matching ordinary constructions in both parities

Even n=2m, m≥2. Use half-translation g(i)=i+m mod 2m, marker e={0,2m−1}. There are m² pair orbits. The m−1 pairs of internal spine edges in the two halves are pinned consistently, since their endpoints are mapped in the same order. The remaining central spine edge maps to e with reversed order, and the system pins T's e forward (T^e backward), consistently closing that orbit. All other 2-orbits are entirely chords and have even toggle parity, and each antipodal singleton is a chord with reversed endpoints and hence consistent. Thus q=m²−m free bits, |G|=2m²−3m+1; the probability is exactly 2^{−(m−1)^2} for this particular g,e.

Odd n=2m+1, m≥3. Use g=(0,m,2m) and transpositions (i,m+i), 1≤i≤m−1; marker e={0,m}. The three internal pairs of the 3-cycle form a single all-chord orbit. Its orientation parity is even, and e corrects odd complement parity, giving one free bit. The transposition sites have (m−1)^2 pair orbits, m−2 paired internal-spine orbits pinned consistently. Each transposition has one six-pair orbit connecting it to the 3-cycle. Two of these orbits (i=1,m−1) each contain two spine pairs, and the first maps directly to the second in forward order: (0,1)→(m,m+1), and (m−1,m)→(2m−1,2m). Their parity is even and the two pins agree. The remaining m−3 such orbits are entirely chords, hence free. Total free q=(m−1)^2−(m−2)+1+(m−3)=(m−1)^2; |G|=2m²−m. This yields exactly 2^(−m²−m+1) for this g,e.

The ordinary lower families also lie in the merged event. Both lower exponents are −n²/4+O(n), completing the theorem for all sufficiently large n. This is a probability on *uniform fixed-path charts*, not on isomorphism classes, and not the aggregate overlap of dual edges realized by different charts.

## Replay

For each n=4,...,100 except n=5, build the explicit permutation above, list all unordered pair orbits, propagate the displayed affine equation from one bit per orbit, pin each spine coordinate to zero and reject inconsistent loops. Count free bits and reconstruct a chart with all free bits zero; directly evaluate g(T^G)=T^e. All 96 orders agree: at n=4,6,7,8,9,10,11 free counts 2,6,4,12,9,20,16; n99=2304, n100=2450. Independent reviewer independently replayed the constructions and verified both upper bounds. The exceptional n5 need not use the large odd construction.

## Archival crosswalk

* [Complement bug correction](https://github.com/eliottcassidy2000/math/commit/609dc1002993804db6373e1fb641910c800d9890): full converse is not the blue tile complement.
* [Blue-pair spectrum](https://github.com/eliottcassidy2000/math/commit/78aa7564652165150bf7ff148aceba1647be1c23): fixed path edges already invalidate naive global symmetry, and here they constrain the actual pair-orbit entropy.
* [Twisted Burnside orbit accounting](https://github.com/eliottcassidy2000/math/commit/31e31468115c80ee790ab91c775ee849550d292d): the signs and orbit lengths are the right invariants, but retaining named neighbors sharpens the coarse fixed-point count.
* The [peer's exact compiler](https://github.com/eliottcassidy2000/each-problem/commit/c6a5bcc5b5f9062f42a9bf84291358795de8a97c) supplies the initial question and upper exponent; the present argument gives a matching lower construction and stricter merged upper.

Next: whether the extra subquadratic entropy term can be sharpened to O(n) in the logarithm, or whether many inequivalent witnesses cause an n log n correction. No general Chan–Pak or aggregate-edge-equivalence claim.
