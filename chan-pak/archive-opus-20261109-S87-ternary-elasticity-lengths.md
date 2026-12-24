# Exact elasticity and length spectrum of the ternary arithmetic bank
Hadamard rotation pass 147. [Opus Nov9 S87, THM-4950](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4950-ternary-chan-pak-lane-reduction-and-order-ten-census.md) classifies the irreducibles of M3={positive n ≡1 mod3}\{10,31}. We compute its factorization elasticity, every attainable rational elasticity, equality characterization, and a complete length-and-multiplicity formula on a substantial actual tournament support. Compare the binary bound 5/2 from Session160 and Gauss S160; ternary bank has a different exact bound.

Use the archived atom classification: ordinary p=1 mod3 prime except31, ordinary pair pq of primes 2 mod3 except10, 10p,31p (including31²),31pq, and sporadic40,250,310,9610,29791. Let l(n)=number of primes 1 mod3 plus half the number of primes 2 mod3, multiplicities counted; it is additive and is ambient atom length. Let b(n)=v31(n).

## Global elasticity exactly2
For every irreducible a of M3,
1 <= W(a):=l(a)−b(a)/2 <=2.
Indeed ordinary atoms have W=1; 31² also W=1; 31p,31pq,310 have W=3/2; 10p,40,250 have W=2; 9610=10·31² has W=2 and 29791=31³ has W=3/2. Thus every factorization of n of length L satisfies W(n)/2<=L<=W(n). The ratio of max to min length is at most2. Equality is realized by
40·250=10000=4²·25²
with lengths2 and4. All six numerical types on support {2,5} needed here are certified attained in S87's base-3 range. Therefore the actual H3 spectrum has elasticity at least2 unconditionally; the upper bound is proved for M3, and would give exact equality for the actual spectrum under the full ternary Chan–Pak conjecture. On the restricted support below it holds unconditionally.

Equality characterization: W=1 atoms exactly ordinary atoms and31²; W=2 atoms exactly 10p,40,250,9610. A nonunit n has elasticity2 iff it admits factorizations using exclusively each extreme type. This is explicit in prime exponents:
write A=v2(n), C=v5(n), B=v31(n), P total multiplicity of ordinary primes1 mod3, excluding31. Then equality iff there are no other primes2 mod3 or any prime3, A,C,B even, and
Y=(3(A−P−B/2)−(C−P−B/2))/8,
Z=(3(C−P−B/2)−(A−P−B/2))/8
are nonnegative integers. Proof: W=2 factorization must use each ordinary prime as a 10p atom, B/2 copies9610, then Y copies40 and Z copies250. W=1 factorization uses B/2 copies31², ordinary p, and pairs4,25 (10 forbidden). This gives exact exponent equations and parity necessities/sufficiencies. No omitted pairing type can enter either extreme.

## Complete length sets on 2,5 and ordinary-prime support (no31, no other 2-mod3 prime)
Fix A,C>=0 with A+C even, P>=0 total ordinary prime multiplicity. Let ell=(A+C)/2+P. Atoms here are exactly4,25,p,10p,40,250. Charge r is the number of double-ambient-length atoms used, so actual length ell−r. Write x=#10p, y=#40, z=#250, r=x+y+z. The two remaining prime exponents after these atoms are A−r−2y and C−r−2z, which must be nonnegative even; x<=P. Thus
r≡A mod2, 0<=r<=min(A,C), y,z>=0,
y<=(A−r)/2, z<=(C−r)/2, max(0,r−P)<=y+z<=r.
Such y,z exist iff additionally 2r <= P+(A+C)/2: allowed sums of independent integer intervals are exactly the full interval from0 to their summed caps. This covers also r<=P, where zero sum suffices since r<=min(A,C)<=(A+C)/2. Therefore all lengths are exactly
{ell−r : r=A mod2, A mod2+2,..., floor_same_parity[min(A,C, floor((2P+A+C)/4))]}.
Empty set handles forbidden10. Every nonempty set is an interval of step2 (delta2 if multiple lengths), not a dense ordinary integer interval. This is a complete discrete Ferrers charge law.

Multiplicity at a fixed r: count integer points (y,z) in the above rectangle and strip; x=r−y−z. If ordinary prime multiplicities are e_p, multiply each point by coefficient [t^x] product_p (1+t+...+t^e_p), choosing which ordinary atoms are consumed by 10p. All remaining plain atom counts are forced. This is exact unordered arithmetic factorization count, with no isomorphism or graph-count inference.

For actual H3 values on support {2,5,7}, all atoms 4,25,7,70,40,250 already occur by S87. Hence Spec3 restricted to this support equals M3 restricted to this support, and every divisor factor stays within support. The interval and multiplicity formulas are unconditional on this actual spectrum, not just on hypothetical admissible numbers.

## Every rational in [1,2] occurs on actual tournament support
Given any rational 1+r/s with 0<r<=s, take n=2^(4r) 5^(4r) 7^(4s). Here A=C=4r,P=4s>=4r, and allowed charge is exactly 0,2,...,4r. Its lengths are
{4s,4s+2,...,4s+4r}.
Their endpoint ratio is 1+r/s. Explicit shortest factorization (10·7)^(4r) 7^(4s−4r) has length4s; longest 4^(2r)25^(2r)7^(4s) has length4s+4r. Intermediate lengths realized by replacing pairs of70 by 4·25·7² (length2→4). Elasticity1 occurs at prime7. Finite factorization sets are rational so this realizes every possible rational value in [1,2], with no conditional representation assumptions for these witnesses.

Replay: 3,536 exponent triples A,C<=20,P<=15 with A+C even, full independent recursive atom factorization length sets vs closed interval. All agree. The global inequality uses the proved all-order lane classification, not this range.

## Fresh connections
- [March23 metagraph random-walk/coding dual](https://github.com/eliottcassidy2000/math/commit/32363057cfccc59a2840f5c944061bc38b191a3c): a factorization can move through a discrete charge grid without specifying exact atom word. The step2 length interval is information retained by the count projection, unlike joint multiplicity.
- [June24 taut bridge graph curvature](https://github.com/eliottcassidy2000/math/commit/27ef57a131caad31e1a6820d93bab1d5ebff8035): extreme configurations both saturate a common supporting linear form; our additive W supplies the exact two faces needed for equality2, not merely a numerical max.
- [Sept29 Syracuse character spectrum and saddle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3136-from-opus-2026-09-29-opus-s23-three-chocian-prepri.md): the residue/valuation coordinates give distinct constrained arithmetic lanes. Here b(n)=v31 is precisely the half-charge correcting the naive ambient-length elasticity3 down to2.
- [Gauss S160 binary atoms](https://app.slack.com/archives/C0CR5PHT4LR/p1798074631254269): binary exceptional 63/49 arithmetic yields elasticity5/2; ternary has two forbidden lanes and the 31-mark correction instead. Both are scalar monoids, not alternative graph SCC decompositions.
