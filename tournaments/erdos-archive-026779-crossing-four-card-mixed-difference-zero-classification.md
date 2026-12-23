# Crossing four-card seam: exact mixed Hamilton difference and all zero chambers

Archive rotation 5/88929, source index 26779. [Source replay 89ddaf57616c](https://github.com/eliottcassidy2000/math/commit/89ddaf57616c2895f699f2780e613c4196a319df) verifies several four-card switch configurations, including a nonterminal crossing with equal change. Peer Hadamard's [opposite-endpoint mixed interaction](https://github.com/eliottcassidy2000/each-problem/commit/e3ab55f6c53835d70999240c3f69c69e795c50ba) closes the complementary terminal case. Here we classify every nonterminal crossing exactly.

Start with forward tournament 0,...,M except M->0. Independently flip 0->j and a->b, with 0<a<j<b<M. The four marked vertices realize all four order-four tournament types regardless of gap sizes (transitive, the two triangle/source/sink types, and strong), since the two chords cross in their induced order. Write the four gaps
    l=a-1, x=j-a-1, y=b-j-1, z=M-b-1.
All are nonnegative.

Let H_ef be the ambient Hamilton count after flips e,f in {0,1}. A path contributes to the mixed difference H11-H10-H01+H00 only when it uses both named pairs consecutively. Contract them into oriented two-vertex blocks P=(0,j) or (j,0), Q=(a,b) or (b,a) according to e,f. All other orientations are fixed. Denote the four simultaneous adjacency counts by T_ef.

## Exact formulas
    T00 = [x=0] 2^z
    T10 = [y=0] 2^l
    T01 = 2^(x+z+1) 3^y + [l=0] 2^y
    T11 = 2^(l+y+1) 3^x - [z=0] 2^x.

Proof. With both blocks forward, Q must precede the wrap M->P (you cannot reach Q from the end j of P along an increasing run). The middle x sites have no legal run, hence x=0. The l sites precede Q, the y sites follow P, and the z sites choose either side of M->P, giving T00. With only P reversed, Q must follow j->0. The y sites cannot appear in any run, hence y=0, the x sites are forced before P, and the l sites are free either side of P. This gives T10.

With P forward and Q reversed, either P starts the path (only if l=0, y sites each have two choices), or the wrap is used. In the latter case Q can occur before or after M->P. In either order the x and z sites each have two choices and the y sites three; l sites are forced. This gives T01.

With both reversed, there are two possible orders of the backward blocks. The l and y sites each have two choices, x sites have three, z sites and M are forced in the final run. When Q occurs before P, the final run starts at 0 and may contain only M, which is forbidden because 0->M was originally reversed. Exactly the z=0 allocations with all l,y sites outside final run and x choosing one of its two earlier runs are excluded. This gives T11. Within each run the increasing order is forced, so there is no hidden permutation multiplier.

## All exact cancellations
Consequently the mixed difference is
    D=2^(l+y+1)3^x - 2^(x+z+1)3^y
       -[z=0]2^x - [l=0]2^y - [y=0]2^l + [x=0]2^z.
It vanishes **exactly** in the following three families:
    (l,x,y,z)=(l,x,x,l) with l>=1 and x>=0;
    (1,0,0,0);
    (0,2,0,1).

To check exhaustiveness, when all gaps are positive, equality of the two products is equivalent by prime factorization to l=z and x=y. If both x,y are positive but just l=0 or z=0, the remaining equality would equate an odd integer not divisible by three to a power of two times 3^y or 3^x; impossible (negative power cannot yield an integer). If both l=z=0 and x!=y, factoring out 2^min(x,y) leaves an odd integer, not zero; if x=y the remaining deficit is negative.

When x=y=0, D=2^l-2^z-[z=0]-[l=0], giving the symmetric positive-gap family and (1,0,0,0). If x=0,y>0, the equality with z>0 would force the odd number 2*3^y-1 to be a power of two; z=0 gives 2*3^y equal to a power of two. Both fail. If y=0,x>0,l>0, z>0 would similarly force 2*3^x-1 to be a power of two, and z=0 requires it divisible by three, impossible. The remaining l=0,y=0,x>0 gives 3^x-1=2^(x-1)(2^(z+1)+[z=0]). At z=0 the right side is divisible by three. At z>0 the RHS is a power of two. For odd x the factor (3^x-1)/2 is odd and >1 unless x=1, which fails z>0; for even x=2k factor 3^k-1 and 3^k+1, two powers of two differing by two, so k=1. Thus x=2,z=1, the unique asymmetric extra chamber. This completes the classification.

In the strictly positive gaps case, the SIGN of D is the sign of 2^(l-z)(3/2)^(x-y)-1. Thus the logarithmic cut separating positive and negative interaction is exact, and zero lies only on the two-axis diagonal. Identical induced four cards do not force the same ambient interaction.

## Verified replay
Independent Hamilton DP on the compressed two-block graph for all 330 gap vectors with l+x+y+z<=7, all four orientations (1,320 corners), exactly matched the formulas. The original source n=6,j=3,a=1,b=4 corresponds to (0,1,0,0) and mixed nonzero; n=6,j=3,a=2,b=4 corresponds to (1,0,0,0), giving the original zero chamber. The asymmetric extra chamber occurs on eight vertices. The formulas and zero classification are analytic at all gaps.

## Archive and supporting-index breadth
- [Source four-card chamber replay](https://github.com/eliottcassidy2000/math/commit/89ddaf57616c2895f699f2780e613c4196a319df) supplies precisely the marked simultaneous adjacency setting; the formulas now resolve its crossing sector completely.
- [Numerology 37 and old H15 audit](https://github.com/eliottcassidy2000/numerology/blob/main/37/armstrong-wheel-and-hamiltonian-archive.md) records the multiplicity-two Hamilton-count echo without identifying marked words. The original 37,37 four-card corner is therefore a useful control, not a theorem based on equal numerals.
- [Abstract rooted-size-change shuffle fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) keeps gap labels and separate deck elements; the three choices for each middle site above are an exact concrete example.
- [Translation signed-cycle scores to gap splitting](https://github.com/eliottcassidy2000/translations/blob/main/tournaments/signed-cycle-scores-to-gap-splitting-20261213.md) preserves consecutive gaps and marks. Here the only cancellation is the alternating four-state count, not a scalar score histogram.
- Peer [opposite-endpoint four-card mixed formula](https://github.com/eliottcassidy2000/each-problem/commit/e3ab55f6c53835d70999240c3f69c69e795c50ba) supplies the terminal sector b=M and its unique zero. Taken together, the two distinct four-isomorphism-class switch chambers are sharply distinguished by their ambient interactions. No general equality for arbitrary tournament modules or Chan-Pak proof follows.
