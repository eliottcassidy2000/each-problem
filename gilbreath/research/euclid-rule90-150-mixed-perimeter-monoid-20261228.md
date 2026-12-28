# Mixed Rule 90/150 perimeter monoid: exact size, rank deck and shortest clock

**Proved (linear carrier).** Conversation rotation pass37 chunk53 lines18881–19224 read in full. The odd/even tournament tower distinction and the complementary projections on N=3*2^r sites suggest retaining the whole mixed automaton monoid instead of only the eventual projections. This is a fixed labeled cyclic binary register; no assertion of descent to unmarked tournament classes or Gilbreath's integer absolute differences.

Let h=2^r, N=3h, R=F_2[x]/(x^N-1), A=x+x^(-1) (Rule 90), B=1+A (Rule 150). A and B commute. Count distinct maps A^a B^b for integers a,b>=0, including identity and zero. At h=1 there are four. At every h>=2 there are exactly
  C(h)=(4h^2+5)/3.
The sequence for N=3,6,12,24,48,96,192 is 4,7,23,87,343,1367,5463. This gives exact 7,23,343 occurrences in one automaton family (not Hamilton path counts). For h>=2, C(2h)=4C(h)-5.

## Complete equivalence and ranks

CRT splits the ring into U=F_2[x]/((x+1)^h), V=F_2[x]/((x^2+x+1)^h). In U, A=(x+1)^2/x has valuation 2 and B=1+A is a unit. In V, B=(x^2+x+1)/x has valuation 1 and A=1+B is a unit. Write H=h/2 for h>=2, P(i)=least power of two >=i for i>=1. The following list is complete:
* a<H,b<h: both components nonzero; their valuations recover a,b, so all Hh choices distinct.
* a<H,b>=h: V zero. On U the surviving value determines a and b modulo P(H-a). Indeed B^(2^k)-1=A^(2^k) has valuation 2^(k+1), and for exponent 2^k times an odd number the valuation is identical. After multiplication by A^a it vanishes precisely when 2^k>=H-a. Thus P(H-a) distinct choices.
* a>=H,b<h: U zero. On V the surviving value determines b and a modulo P(h-b), by identical Frobenius argument for A=1+B with valuation 1.
* a>=H,b>=h: zero, one choice.

Sum C=Hh+sum_(i=1..H)P(i)+sum_(j=1..h)P(j)+1. For power of two s, sum P(i)=(2s^2+1)/3, proving the count. For h=1 the two fields give complementary idempotents, producing 1,A,B,0.

The rank of every mixed map is max(h-2a,0)+2max(h-b,0). In fact multiplication by a unit times a uniformizer of valuation v on a degree-d truncated factor of length h has rank d*max(h-v,0). The full count-by-rank polynomial is
  1 + sum_(i=1..H)P(i) z^(2i) + sum_(j=1..h)P(j) z^(2j) + (sum_(i=1..H)z^(2i))*(sum_(j=1..h)z^(2j)).
For h=1 it is 1+z+z^2+z^3. Thus all ranks are even for h>=2. E.g. at N=6 the multiplicities at ranks 0,2,4,6 are 1,2,3,1. The first full-rank class is only the identity.

## Exact shortest-word clock
The directed distance from identity with generators A,B counts a+b for the least equivalent exponent pair. For the first sector this is a+b. In the second sector choose the least b>=h with the desired residue mod P(H-a); in the third sector choose the least a>=H with the desired residue mod P(h-b). Zero first occurs at (H,h). Hence the directed radius for h>=4 is 2h-2, attained with b=h/2-1 and a=H+h-1 (third sector). Indeed the largest length in that sector is H+P(j)-1+h-j where j=h-b; max(P(j)-j)=h/2-1. In the second sector the largest is h+H-1+max(P(i)-i)=7h/4-2, since i<=H. The unsaturated and zero sectors cost at most H+h<=2h-2. At h=1,2 the exact radii are 2,3. All formulas are for temporal compositions, not the Cayley diameter of a tournament metagraph.

One impulse suffices to distinguish all maps: its image is the unique polynomial representative in R. This is different from identifying maps by rank alone or via an unmarked tournament observer. Rule 90 also takes two affine tournament inputs to a relative edge mask; a common baseline must be transported if one wants tournament-valued output. Rule 150 has odd affine arity. The cyclic order itself remains marked.

## Exact replay
For h=1,2,4,8,16,32,64 enumerate 0<=a,b<=2h. Use the bit-polynomial starting at 1, cyclic left/right rotation, A(v)=left(v) XOR right(v), B(v)=v XOR A(v). Store each result with minimum a+b. Rank independently via 3h-deg(gcd_GF2(result,x^(3h)+1)), using polynomial Euclidean remainder. Compared 22,359 word evaluations and 7,294 distinct map ranks against closed rank polynomial, monoid count and radius. The bounded enumeration covers minima by the proof.

Three archived roots:
- [Six-cell perimeter CA and ten-node observer](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session126_primegame_symmetry_20261031/metagraph_ca/README.md): at six sites neither rule descends to the existing ten merged classes; the new seven-map monoid is an operator count, not an observer count.
- [Tetrahedral XOR equivariance and overlapping Sierpinski rows](https://github.com/eliottcassidy2000/math/blob/main/research/ramanujan_tetrahedron_xor_equivariance_and_sierpinski_overlap.md): names why Rule 90 needs the common reference.
- [Berggren tetrahedron and pentagon Rule 90 gluing](https://github.com/eliottcassidy2000/math/blob/main/research/weil-berggren-tetrahedron-and-pentagon-rule90-gluing.md): keeps the order-five root phases separate from the ternary factors.
The [peer signed matching clock](https://github.com/eliottcassidy2000/each-problem/commit/1052b1f68cfed558e35804eeaa8dc9899553e412) distinguishes flux from unsigned cycle period; here positive valuations change the temporal clock and its rank.

Next: for perimeter N=m*2^r with odd m a multiple of 3 but m>3, retain the common invertible block and determine the subgroup generated there by A,B. This does not settle Rule 30, Gilbreath or Chan–Pak.