# Actual polymer GF and the prime-residue obstruction to fixed module banks (transfer 1517)

Source [Opus 2026-05-28 S3b](https://github.com/eliottcassidy2000/math/commit/9a466a97adc25921881be1092f27743240cb0a37), THM-340/341/342, HYP-1748/1749/1751. The previous transfer [all-degree good-cut law](https://github.com/eliottcassidy2000/each-problem/commit/81e7bd627f9bd9ef1e07e2352f9f235442c9c4cf) already proves H=7 globally and resolves the scalar composition count.

## Correct the bivariate GF and retain upward orientation counts

For a fixed Hamilton spine let S_j(q) be the polynomial counting strongly connected j-vertex tilings by number of up tiles; T_j(q)=(1+q)^C(j-1,2) for j>=1, T_0=1. The SCC decomposition strips the first block; cross-block arcs are forced downward, so upward counts add. Hence S_j(q)=T_j(q)-sum_{k=1}^{j-1}S_k(q)T_(j-k)(q). The FULL trivariate generating series is

sum_{n,d,e>=0} N(n,d,e) x^n y^d q^e = 1/[1−x−x B(xy,q)],
B(z,q)=sum_{a>=2} S_(a+1)(q) z^a.

The part with any good cuts is the full expression minus 1/(1-x), namely
x B(xy,q)/[(1-x)(1-x-x B(xy,q))].
The archival THM-341 lost the external 1/(1-x) factor on its last line: its displayed expression gives only one tiling for n=4,d=2, whereas there are two (the one up tile can cover either of two adjacent cut pairs). The corrected formula agrees with THM-340 and its composition proof. In particular
N(n,d,e)=[y^d q^e](1+B(y,q))^(n-d).
This replaces the brute force enumeration by a finite exact polynomial recurrence and coefficient extraction. No convergence of the formal series is assumed.

## The prime-order missing residue claim fails immediately

For p=7, all nonzero residues are attained already by six-vertex tournament blocks padded by an isolated source/sink. The exact Hamilton count set at n=6 is
{1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45}.
The standard path subset DP over all 2^15 labeled boards confirms it. For every odd p, a circulant tournament on p vertices gives H≡0 mod p because its translation action on ordered Hamilton paths is free. Thus the source's prediction of a missing residue at prime orders, as a universal pattern after p=5, is false. At p=5 the value 2 is indeed missing (H residue set excludes2), but it does not persist.

A stronger finite census uses an explicit small-module bank. Use cost1 for H=1, cost3 for H=3, cost4 for H=5, cost5 for H in {9,11,13,15}, and cost6 for all listed values >=17. Joining components transitively multiplies Hamilton counts while costs add. For residues r in F_p^* use state r and edges r->rh mod p of cost equal to the module order. Start at 1, iterate increasing integer total cost ≤p, and ignore h divisible by p. The minimum distance gives a realizable modular residue using at most p vertices, padded by singleton SCCs. In exact replay all 300 primes 7<=p<=2000 attained every nonzero residue; zero is supplied by the circulant action as above. The maximum minimum-cost among residues was 5 at p=7, 6 at11, 9 at13, 9 at17, 9 at19, 10 at23, 11 at29, 11 at31, 11 at37, 11 at41, 12 at43, 12 at47, 29 at1999. This censuses actual physical modules, not abstract multiplicative residues with no vertex budget.

For replay the exact n6 witnesses (H, mask in lexicographic arc order, bit1 i->j for i<j) are (1,0),(3,2),(5,4),(9,8),(11,12),(13,73),(15,18),(17,16),(19,20),(23,24),(25,89),(27,80),(29,153),(31,146),(33,88),(37,144),(41,280),(43,344),(45,408). The smaller seed values come from the archived exact n5 table [THM-338](https://github.com/eliottcassidy2000/math/blob/3cf133d6d867395624d987ce555912efa0a90bde/01-canon/theorems/THM-338-impossible-h-values.md). Compute H by D(S,j)=sum_{i in S-j, i->j} D(S-j,i), initialized D({j},j)=1.

## Why no fixed-bank proof can close all primes
For any fixed finite bank of tournament modules, let L=8 times the product of distinct odd prime factors of their Hamilton counts. Infinitely many primes p≡1 mod L exist by Dirichlet. Quadratic reciprocity makes every bank H a square modulo every such p (also 2 is a square); the products are all squares, as is transitive singleton padding. Thus a fixed finite bank misses every nonsquare residue for infinitely many primes, regardless of vertex budget. Growing module banks or nonmultiplicative physical interactions really are required. This is an exact obstruction to extrapolating the finite all-residue census, not a counterexample to unrestricted residue coverage.

Three archive lenses: [composition formula](https://github.com/eliottcassidy2000/math/blob/9a466a97adc25921881be1092f27743240cb0a37/01-canon/theorems/THM-340-SC-composition-formula.md), [bivariate cluster series](https://github.com/eliottcassidy2000/math/blob/9a466a97adc25921881be1092f27743240cb0a37/01-canon/theorems/THM-341-bivariate-GF-good-cuts.md), [Q diagonals](https://github.com/eliottcassidy2000/math/blob/9a466a97adc25921881be1092f27743240cb0a37/01-canon/theorems/THM-342-Q-triangle-diagonals.md). Littlewood's [circular classification and independent forest law](https://github.com/eliottcassidy2000/proven-conjectures/commit/48014cd514a40ff8f2289da2cee307c4aa0f49b1) similarly separates actual configurations from an arbitrary projection. No claim of the unrestricted Chan–Pak spectrum.
