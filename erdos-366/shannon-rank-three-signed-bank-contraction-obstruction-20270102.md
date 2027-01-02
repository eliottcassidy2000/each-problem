# Bad ternary rank-three signed banks cannot be contractions of 4-connected simple matroids

Source: [rank-two signed-bank classification and contraction obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798880354456329), building on the four-port obstruction. A bank is bad if no selection of signs +/-1 gives a zero sum in F_3^r. Zero marks never matter, and changing a representative by its negative never changes badness.

**Simple rank-three theorem.** Every bad simple projective point bank in PG(2,3) has at most seven points. The seven-point bad banks are exactly unions of two complete projective lines. Moreover every bad spanning simple rank-three bank has a projective line containing all but at most THREE marks.

Proof: let m be number of marks and n_j number of projective lines meeting the bank in exactly j points, 0<=j<=4. There are 13 lines. Each point belongs to four and each pair lies on one. By the additive character filter the exact number of +/- zero sums is
    Z=(2^m+2 sum_(j=0)^4 n_j (-1)^(m-j) 2^j)/27.
For m>=9 even the crude negative contribution 2*13*16=416 is smaller than 2^m>=512. At m=8 negative terms occur only at odd j, hence magnitude at most 2*13*8=208<256. Thus m<=7.

At m=7 set Z=0. From sum n=13, sum j n_j=28, sum binom(j,2)n_j=21, write n2=21-3n3-6n4, n1=-14+3n3+8n4, n0=6-n3-3n4. Substitution into the Fourier sum gives -118+27(n3+n4)=-64, hence n3+n4=2. Nonnegativity of n1=-8+5n4 forces n4=2,n3=0. So the bank contains two complete lines, whose union has seven points. Conversely their line intersections are exactly (n0,n1,n2,n3,n4)=(0,2,9,0,2), giving Z=0.

For m=6 some line contains at least three of the marks: otherwise all 15 pairs would occupy distinct lines but there are only 13. For m<=5 any line through two marks contains at least m-3. This proves the final assertion.

**Multisets and contractions.** If a rank-three bank repeats a projective line L, its two or more nonzero marks on L have signed sums exhausting L. If the quotient by L has a zero signed sum on its residual marks, choose those signs then cancel the remainder by the marks on L. Thus a bad nonsimple rank-three bank must have a bad rank-two contraction. This is independent of the number of parallel copies.

**Connectivity corollary.** A 4-connected simple ternary matroid of rank r>=5 has NO bad contraction of rank at most THREE.

For rank 0 every sign assignment works. For rank 1 the only bad bank has one nonzero mark, which is a coloop after lifting the contracted subspace. For rank 2 use the source classification: a lone mark outside a line lifts to a coloop; alternatively exactly four distinct nonzero projected marks outside the rank-(r-2) contracted flat give connectivity at most 4+(r-2)-r=2, forbidden since both sides have at least three elements. If rank 3 is nonsimple, reduce further by the repeated-line argument; the contracted rank increases by one. If rank 3 is simple after removing zeros, choose the line guaranteed by the theorem. Its preimage together with the contracted flat has rank r-1 and the complement has size b<=3, b>=1. For the induced separation, lambda <= b-1. Thus a coloop (b=1), 2-separation (b=2) or 3-separation (b=3) results, since the other side has rank r-1>=4. Each contradicts 4-connectivity.

The rank-three result is analytic. Independent literal replay over all 8192 subsets of the 13 projective points normalized by their first nonzero coordinate being 1: among spanning bad banks the counts by m=3,4,5,6,7 are 234,468,585,234,78; max m=7, precisely 78=binom(13,2) union-of-two-lines cases. Compute possible signed sums by starting {0} and repeatedly adding both +v,-v modulo 3; test rank via nonzero orthogonal vectors. No bad sets of larger size.

## Archive connections
- [Kummer joint lifting](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb): a projected cancellation must lift through the correct shared fiber; repeated marks supply a complete fiber here.
- [Shift-graph common witness](https://github.com/eliottcassidy2000/math/commit/cab6bef115d3be713f236de2e5d591246b8f83bf): separate lower-rank obstruction from the actual higher-rank certificate.
- [Quartic inverse cut bound](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291): a low-rank defect localizes to a literal small cut rather than a global scalar.

Atlas [marked reads](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md). This rules out every low-rank contraction explanation up to rank three for a hypothetical bad 4-connected bank; it does not establish that such a bank exists, nor any arithmetic realization of ideal classes or Erdős #366.
