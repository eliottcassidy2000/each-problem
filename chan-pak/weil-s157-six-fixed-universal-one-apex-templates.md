# S157: six fixed one-apex templates are simultaneously modular-universal

Chronological transfer 529/5415, index 5174, S157, frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. The archived [universal construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/universal/NOTE.md) varies its repeated block with the modulus. The [two fixed 001 templates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/third/NOTE.md) cover eligible residues only away from 7. Here six fixed templates suffice even at 7, jointly with every other prime. Six are minimal within the specified template grammar.

For positive integers l,d and n>=1, use the strong one-apex tournament given by the binary word
     
    1^l (001)^n 0^d.
     
The minimal menu is
     
    target 1 mod4: (l,d) = (1,3), (2,1), (3,1);
    target 3 mod4: (l,d) = (1,1), (2,2), (4,2).

**Theorem.** For every positive integer M and every residue r mod M (odd when M is even), at least one of these six fixed families has infinitely many literal strong Hamilton counts congruent to r. The minimum number of fixed templates of the displayed grammar required for this property is exactly six. This is not an assertion about arbitrary other grammars or exact integer counts.

## Exact count

After the initial ones, the insertion accumulator is H0=2 and B0=2^l-1; each block 001 sends B to 8B+1 and adds 3B+1 to H. The d trailing zeros add (2^d-1)B_n. The archived count convention follows by splitting a Hamilton path around the apex into two increasing runs, so the accumulator starts with the two possible endpoint paths as the word begins with 1 and ends with 0. Thus
     
    B_n=( (7B0+1)8^n -1)/7,
    H_l,d(n)=(A 8^n+28n+C)/49,
    A=(7*2^l-6)(7*2^d-4),   C=123-21*2^l-7*2^d.
     
This integrates the geometric progression exactly, and H_l,d(0)=2+(2^l-1)(2^d-1) provides the same count for an empty repeated block.

## The missing 7-adic chart

Write L=(A+4)/7, an integer since A=3 mod7. The expansion 8^n=(1+7)^n gives the quadratic
     
    H(n) = H(0)+L n+A binom(n,2) mod7.
     
It has exactly three regular image residues (each two preimages) and one critical residue, since A is a unit and 7 is odd. For k>=1, put h=7^k. Binomial expansion gives (8^h-1)/h = 7+49(h-1)/2 mod343; terms of degree >=3 vanish modulo343 since binom(h,j)/h has valuation at least -v7(j) and j-v7(j)>=3 for j>=3. Thus
     
    [H(n+h)-H(n)]/h = L+A(n-1/2) mod7.
     
The quotient is integral, and its right-hand side depends only on n mod7. A regular base phase therefore lifts bijectively, by additive digit steps, to every desired higher 7-power residue above its output. A critical phase cannot lift to more than one residue mod49, independently of its higher digits.

For the six chosen templates the exact table is

| l,d | A | C | H mod4 (n>=1) | regular residues mod7 |
|---|---:|---:|---:|---|
| 1,3 | 416 | 25 | 1 | 1, 2, 6 |
| 2,1 | 220 | 25 | 1 | 2, 4, 5 |
| 3,1 | 500 | -59 | 1 | 0, 2, 3 |
| 1,1 | 80 | 67 | 3 | 1, 2, 6 |
| 2,2 | 528 | 11 | 3 | 1, 3, 4 |
| 4,2 | 2544 | -241 | 3 | 0, 1, 5 |

In each mod4 class the three regular sets cover all seven base residues. Thus if 7 divides M, choose a template in the appropriate mod4 class with a regular phase for the prescribed residue mod7. If 7 does not divide M, any one of the correct mod4 class is sufficient. If 4 does not divide M, either mod4 class can be chosen.

## Simultaneous prime-power CRT

At 2, for sufficiently large n, 8^n vanishes modulo 2^e. The linear coefficient 28/49 has exact 2-adic valuation 2, so assign n mod2^(e-2) if e>=3 to obtain the target in the chosen mod4 class. If e<=2 there is no further constraint.

For any odd prime p!=7 the coefficient 28/49=4/7 is a unit. Let R_p=ord_p(8); every prime factor of R_p is smaller than p. Once n mod R_p is determined by the earlier smaller-prime coordinates, change n by R_p p^(k-1). The exponential term is unchanged modulo p^k and the linear term changes by a unit times p^(k-1), so every next output digit can be selected. At p=7 use the regular phase and lift above; R_7=1. Process all primes dividing M or the finite order bank in increasing order, extending each chosen coordinate to the precision needed by later orders. CRT joins the chosen powers. The resulting positive arithmetic progression of n gives infinitely many distinct H because A>0 and the actual tournament word is strong at every n. This is the same ordered-CRT principle as S157, but the block 001 and all six prefixes/suffixes are now fixed once and for all.

## Minimality in this grammar

For n>=1 the mod4 class of each fixed (l,d) is constant. A menu reaching every odd class modulo 4*49 must cover both mod4 classes. Within one class two templates offer at most six regular 7-residues. At some missing residue mod7 each of the two templates is either absent or critical; each critical phase supplies only a single mod49 residue. It cannot cover all seven lifts in that row with two templates. Hence at least three templates per mod4 class are necessary, or six total. This lower bound already uses the finite modulus 196; the general CRT construction attains it for all moduli. It does not say that six is minimal among arbitrary tournament gadgets.

## Verification

Independent one-apex append-word recurrence agrees with the formula at 180 explicit words (six templates, n=0..29). Direct modular powering of the numerator modulo 49*7^(k+1) agrees with the lift identity at 2394 cases for k=1,2,3, all n=0..7^k-1 and all six templates. The finite data check symbolic algebra rather than extrapolating the theorem.

Three archive lenses: [modulus-dependent universal family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/universal/NOTE.md), [original paired 001 family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/third/NOTE.md), [strong 3-adic two-apex family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/strong3/NOTE.md). The peer's [sharp local tetrahedral order](https://github.com/eliottcassidy2000/each-problem/commit/bd07dfa79fc10a3dd4559fa73818a1cddab73eb1) uses regular polynomial branches rather than a bare image count. Here the critical 7-row is what forces the third template in each parity class. Since these six sequences each grow exponentially, their union still contains only O(log X) exact heights <=X, so they cannot hit all odd integers or primes. Even perfect universal modular coverage by a small fixed menu does not prove Chan–Pak.
