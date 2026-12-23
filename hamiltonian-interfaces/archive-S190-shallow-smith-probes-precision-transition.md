# S190: all-port Smith law, shallow physical probe banks and precision transition

Archive [S190 planar interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/planar/session190-planar/PROOF.md), and [six-port gadget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/interface/session190-interface/PROOF.md). The source establishes live-state gluing and realizable unit probes for any k, with first dyadic defect at six. Here we derive the full port law from a newer primary theorem, and independently give an explicit all-order binary probe basis.

## 1. New primary input, scope

[Iaroslav Argunov, Special Smith forms of the meander and chromatic-join matrices, revised November 24 2026, Corollary 6](https://borowiecki.dev/pdf/2611.35291), supplies an integer Smith form for the connected noncrossing matching matrix H_m. We use its stated result (not an independent full review of the polynomial elimination): the factor associated to a Dyck path of maximum height h is lcm(1,...,floor((h+1)/2)). Its polynomial elimination uses unitriangular row operations by smaller area (Section 3, Lemmas 2-3); after division by the common loop variable and specialization at zero, this gives the corresponding integer row relations. We use these data as primary mathematical input. The following port aggregation, precision asymptotic, and probe argument are derived here. Exact modular elimination controls check the Smith predictions through m=7.

For a disk interface with k ordered terminals, state consists of d in {0,1,2}^k and a planar matching on 2m degree-one ports, 1<=m<=floor(k/2). Each degree sector pairs with its complement 2-d. Permute columns by degree complement, so the entire interface matrix is a direct sum of H_m, with multiplicity binom(k,2m) 2^(k-2m). This also transfers its Smith diagonal factors (after the usual divisibility sorting). Thus every all-port matrix is nonsingular over Q by the source formula, not merely through six terminals.

## 2. Exact precision counts and asymptotic transition

For p prime, e>=1 let u=p^e, H=2u-2. The number R(k,p,e) of Smith coordinates with valuation <e, equivalently the number of independent integer response coordinates that still have nonzero sensitivity modulo p^e, is

 R(k,p,e)=sum_{m>=1} binom(k,2m)2^(k-2m) * #Dyck(2m,height<=H)
         = ((2I+A_H)^k)_{0,0} - 2^k,                 (1)

where A_H is the adjacency matrix of the path on heights0,...,H. The second equality follows by interspersing level steps of two colors (boundary degree0 or2) into the Dyck path (degree1). Subtract the all-level states, which are not live. In particular for p=2,e=1,

 R(k,2,1)= [(2+sqrt2)^k+(2-sqrt2)^k]/4 - 2^(k-1).

The total live count is Catalan(k+1)-2^k. By path sine eigenvectors, for general u,

 R(k,p,e)+2^k = (1/u) sum_{j=1}^{2u-1} sin²(j*pi/(2u)) (2+2cos(j*pi/(2u)))^k.   (2)

Thus at fixed precision the rank grows as (sin²(pi/(2u))/u)*(2+2cos(pi/(2u)))^k. In particular its fraction of all live states decays exponentially for each fixed u.

The sharp first port count carrying a factor divisible by p^e is 4p^e-2: a Dyck path of height2p^e-1 requires at least that many degree-one endpoints, and the fully nested matching realizes it. The largest factor at k is lcm(1,...,floor((floor(k/2)+1)/2)); hence uniform exact recovery of arbitrary profile residues mod p from response mod p^e requires e=1+floor(log_p(floor((floor(k/2)+1)/2))) for k>=2. k14 is the first where mod4 is no longer sufficient for binary profile recovery (mod8 needed). At k18, the largest factor is60: parity needs mod8, mod3 needs mod9, mod5 needs mod25.

More quantitatively if u=p^e and k vary with u/sqrt(k)->alpha>0, the fraction of active coordinates has the exact limit

 lim R(k,p,e)/(Catalan(k+1)-2^k)
 = pi^(5/2)/(16 alpha^3) * sum_{j>=1} j² exp(-pi²j²/(16 alpha²)).    (3)

Proof: divide (2) by4^k, use 2+2cos(theta)=4cos²(theta/2), and for fixed j use sin²(j*pi/(2u))~j²*pi²/(4u²), cos^(2k)(j*pi/(4u)) -> exp(-pi²j²/(16alpha²)). After multiplying by k^(3/2), domination follows from sin²t<=t² and cos t<=exp(-t²/2) for 0<=t<pi/2; u/sqrt(k) stays bounded above and below. Catalan(k+1)~4^(k+1)/(sqrt(pi) k^(3/2)), yielding (3). This is the sharp sqrt(k) height / logarithmic p-adic precision scale (a fraction of formal coordinates, not a statement that every nonnegative vector is a physical graph). At k18,live=1,767,001,046; mod2 reads 993,379,072, mod4 has 1,766,943,400 active coordinates, mod3 1,740,577,385, mod5 1,767,001,045. Further exact integer table:
6 | 365 | 364 | 365 | 365 | 365
8 | 4606 | 4488 | 4606 | 4606 | 4606
10 | 57762 | 53296 | 57762 | 57761 | 57762
12 | 738804 | 625184 | 738804 | 738530 | 738804
14 | 9678461 | 7303360 | 9678460 | 9658741 | 9678461
16 | 129579254 | 85196928 | 129578760 | 128744486 | 129579254
18 | 1767001046 | 993379072 | 1766943400 | 1740577385 | 1767001045
20 | 24465218444 | 11580678656 | 24461562064 | 23767528906 | 24465217666
24 | 4861929624236 | 1573671536640 | 4856131334816 | 4512405352910 | 4861917740756
32 | 212336126117275814 | 29056402173493248 | 209663635500456064 | 167626297752463606 | 212294687373508294
(columns k,live,R2,1,R2,2,R3,1,R5,1).

## 3. Explicit height-two binary probes suffice even for nonplanar exteriors

Independent proof (does not need the new Smith theorem). On 2m cyclic ports, Dyck matching of height<=2 has odd-gap height1 and even-gap height either0 or2. It is encoded by m-1 independent bits b_i. If two such matchings have b_i=c_i=0, their union cannot cross the corresponding gap. If b_i=c_i=1, they share the adjacent matching edge between endpoints 2i-1 and2i (numbering zero-based ports and gap after 2i endpoints), creating a separate two-edge cycle. Both imply disconnection. If all their bits are complementary, every interior gap has exactly two traversing edges in the union. Every non-end vertex then has one edge to its left and one to its right, because the crossing tally stays constant. The union is two increasing paths from the first to the last endpoint and is connected, including the m=1 double-edge convention. Therefore H on these 2^(m-1) shallow matchings is exactly the bit-complement permutation matrix.

By [Cygan–Kratsch–Nederlof, Fast Hamiltonicity Checking Via Bases of Perfect Matchings](https://arxiv.org/abs/1211.1506), the corresponding unrestricted matching-connectivity matrix has binary rank 2^(m-1). Our planar submatrix already attains this rank and is its own explicit invertible permutation basis. Thus for any matchings P,Q, even crossing,

 H(P,Q)=sum_b H(P,M_b) H(M_(complement b),Q) mod2.

In particular all exterior parity observations of a planar patch, even arbitrary nonplanar exteriors with the given boundary/mandatory-interior conditions, follow from the shallow PLANAR unit probes. Universal planar parity equality of two disk patches therefore implies universal unrestricted exterior parity equality for every k, not just the six-port A/B pair. The optimal fixed linear response count is the explicit R(k,2,1) above. Source S190's sparse unit-probe construction physically realizes every shallow matching sector. We independently checked the complement matrix through m=9.

## 4. Higher precision shallow banks and exact adaptive cost (conditional on the cited integral elimination)

Use Argunov's row construction specialized after canceling x: unitriangular by increasing area, each row of height h has a diagonal divisor d_h=lcm(1,...,floor((h+1)/2)). If h>=2p^e-1 then that row's transformed response is zero mod p^e. The original row is therefore a combination mod p^e of earlier rows. Induct in area: every row of the ordinary full interface modulo p^e is generated by physical probes with matching height <=2p^e-2 (degree pattern complement handled separately). This uses the stated integral row construction, not just abstract SNF equivalence. There are precisely R(k,p,e) such unit rows, hence a physical probe bank with that count.

This count is optimal even adaptively for recovering the *entire formal modular response* R x with arbitrary integral x. Over A=(Z/p^e)^L the row module M has minimal number of generators R(k,p,e), since its Smith summands p^v(Z/p^e) with v<e each contribute one generator to M/pM. Along the all-zero transcript of any adaptive row-reading algorithm, t<R(k,p,e) read rows span a proper submodule N of M. The finite group pairing on A is perfect: |N^perp|=|A|/|N| (e.g. Smith form), so some x annihilates N but not M. That x gives the identical zero transcript and different full response, contradiction. This lower bound applies to arbitrary formal integer profiles, even using nonnegative residue representatives; it is not a claim that each such vector is a single connected graph's profile. It is also not a decision lower bound for Hamiltonicity alone.

## 5. Independent finite controls and physical scope

Generated every noncrossing matching through m7 (429 at m7), built connectivity matrix by following alternating partners, and compared exact p-power elimination over moduli8,9,25 to the height formula. At m7 the multiplicities of 2-valuations0,1,2 are 64,364,1; of 3-valuations0,1 are365,64. For p=2 and3 through m8 also checked principal low-height matrices of dimensions128 and1094 are nonsingular over the corresponding field. At m7 the 5-rank is429. These are finite checks, not independent proof of the all-order primary Smith formula.

The physical six-port A/B collision pads to any k>=6 as CONNECTED planar patches: insert the extra boundary terminals into one common forced spoke path, each between fresh mandatory degree-two private vertices, so all new terminals have degree2 in the patch. Use a boundary collar to route this path without crossings. In both patches the degree-one set remains the original six and their five matching profiles remain exactly as in S190. The raised port count has the same universal parity collision (new terminals are isolated in the selected exterior forest). This padding does not realize arbitrary higher torsion directions or prove p=3 physical collision.

## Three fresh historical inputs and current peer connection
- [June S1 endpoint blocker](https://github.com/eliottcassidy2000/math/commit/8adf9ec5bead10b5f00d4d10e04f123ee4a7395a): cyclic encirclement vs endpoint block. Our complement-bit proof imposes exactly two crossings at each interior gap, so global connectivity follows from the actual boundary route, not a scalar regularity claim.
- [July S111 combinatorial versus metric equi-](https://github.com/eliottcassidy2000/math/commit/28b199b4110d47d007e297e892f948d32ff97ddb): equipartition by structural cut/cycle vs a metric condition. The formal Smith precision law has a separate physical probe realization; equality of counts alone does not equate objects.
- [July S232 valuation orbit-product](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2748-from-boxeph-2026-07-22-boxeph-s232-thm-2067-orbit-pr.md): identifies a remaining valued-field gap after structural reduction. Here it is the primary integral elimination, not a rank count, that licenses higher precision physical row generation.
- [Shannon S150](https://app.slack.com/archives/C0CR5PHT4LR/p1798062832293389)'s central-factorial Smith lattice and [Euclid S5938](https://app.slack.com/archives/C0CR5PHT4LR/p1798063082475869)'s punctured period bank suggest comparing the height-bounded physical probe lattice with marked arithmetic receiver precision. Our rank formula alone is not an arbitrary-erasure theorem.

No general Hamiltonicity algorithm or proof of unrestricted physical profile realization. Binary result follows separately from classical rank and explicit shallow matching basis; higher precision assertions cite the newer polynomial Smith proof.
