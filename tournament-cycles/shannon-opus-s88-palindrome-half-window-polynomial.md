# All-order marked palindrome packing polynomial
2026-12-24 · Shannon chronological pass 167, Opus Nov9 S88.

Source: [S88](https://github.com/eliottcassidy2000/math/commit/2719ece851ee3d89a3f018b43d7b43ba1fe5a578) and [THM-5020](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5020-word-law-for-tight-lines-at-every-order.md) establish the blue tight-line word law and a central-pair obstruction. [THM-5021](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5021-tight-colourings-as-a-markov-chain.md) counts all tight words. The new result is the full multivariate packing-count polynomial of palindromic tight words at spacing 3 and arbitrary alphabet, plus a reflection read at every spacing. It counts words, not all tiling lines in a word fiber.

## General mirror seam
Let w be a palindrome of length L=2h+e, e=0 or 1. For each color a, let g_a be the greedy d-separated left-half packing size, and u_a its last greedy position (minus infinity for empty). Let l_a=h-u_a, with infinity for empty. Then the entire packing number of that color is
```
P_a = 2g_a - [2l_a-1+e<d] + [e=1, center=a, l_a>=d].
```
Proof: each half admits g_a, and the greedy last site is earliest possible among all maximum left-half packings, by the earliest-choice exchange. Its reflected site is latest possible among maximum right-half packings. If their separation 2l_a-1+e is at least d, the union of both packs works. Otherwise two full half-packs are impossible, and dropping the last left site permits the union of the remaining left pack and full right pack, since the prior chosen site lies at least d earlier. This attains 2g_a-1. When the center is color a, it adds one to two full packs precisely if l_a>=d. Otherwise any packing using it has at most g_a-1 in each half, hence cannot exceed the no-center optimum. The empty-color convention makes the formula count a lone center correctly.

For an even palindrome, odd P_a can occur only for a named selected site among the last floor(d/2) positions of the half. Thus at most min(r,floor(d/2)) colors have odd P_a; the bound is attained by a half of that length using distinct colors up to the number available (if r<floor(d/2), use half length r). For d=3 the only possible odd color is the central pair's color. This strengthens the archived parity-only criterion to an exact integer read using one distance per color.

## Spacing 3, tight words, complete marked polynomials
For r colors and indeterminates x_a, put
```
A=sum x_a², B=sum x_a,
C=A²-sum x_a⁴, D=A B-sum x_a³.
```
Let Z_L=sum of ∏ x_a^{P_a} over palindromic words with sum P_a=ceil(L/3). The six residue classes are
```
L=6m:   A^m
L=6m+1: A^m B + (m-1) C A^(m-2) B + D A^(m-1)
L=6m+2: A^m B
L=6m+3: A^m B
L=6m+4: A^(m+1) + m C A^(m-1)
L=6m+5: A^(m+1).
```
Drop summands whose combinatorial coefficient is zero or whose indexing set is empty: at m=0, L=1 gives just B; at m=1 the middle term of 6m+1 is omitted. At L=0 the polynomial is 1.

In particular for two colors, the total counts of palindromic tight words at L=6m,...,6m+5 are
```
2^m, (m+2)2^m, 2^(m+1), 2^(m+1), (m+2)2^m, 2^(m+1).
```
Divide by two for words up to complement (L>0); not a count of all blue lines. The coefficient of x^i y^j is the number of marked palindrome words giving nu pair (i,j), and every one is physically realized by THM-5020 in the binary tournament frame. In particular all k-odd tight splits are possible on blue lines, and for k even all even/even splits and only those for blue tight lines at even order. The polynomial makes the central-junction choices quantitative, not merely an existence bound.

## Proof of all six rows
Use the exact interval receipt of [previous S87 pass](https://github.com/eliottcassidy2000/each-problem/commit/50a35c6c63570135edfea5470a3baa377b6f31b6). A half of length h with g total greedies has slack 3g-h. Gaps are at most 3, the sum of their overlap deficits and final truncation t is 3g-h. In spacing 3 an even/odd palindrome loses at most one from twice the half total: loss δ=1 precisely when the last half site h-1 is a greedy selection. For odd L, the extra center gain ε=1 precisely when its color has l_a>=3. Thus the full total is 2g-δ+ε (ε=0 for even L). Since g>=ceil(h/3), solving the tight equation leaves these cases:

* h=3m, even: g=m, no loss; the left half is m full blocks of 3. Mirror doubles the contributions, giving A^m.
* h=3m, odd: g=m with no loss and center gain, giving A^m B. Or g=m+1, loss 1, gain 0. Slack 3, last greedy at h-1 implies t=2, so exactly one positive overlap of size 1 remains. All gaps are 3 except one gap 2 between different successive colors. Although slack 3 is outside the earlier strict no-triple-overlap range, this literal receipt has only one overlap and its reconstruction is identical. Every earlier greedy is at least distance 3 from the center, so the center must equal the final greedy color. Its total exponent is 2g_a-1 rather than 2g_a. If the sole overlap is among the first m greedy colors, there are m-1 choices of position, ordered distinct colors weighted C, m-2 unmarked colors weighted A, and the last color weighted B. If overlap touches the final greedy, the ordered distinct pair contributes D (first weight x_a², final weight x_b), and the other m-1 colors contribute A. This proves the second row, including the sole extra family with one named seam.
* h=3m+1: in both parities g=m+1, δ=1 (and ε=0 if odd). Half slack 2, all spent on t=2. Consequently h is a concatenation of m full 3-blocks and a terminal one-letter block. In odd case center must equal that terminal letter; other colors have l>=4. Full marked polynomial A^m B in both parities.
* h=3m+2, even: g=m+1, δ=0. Slack 1, so either t=1 with no overlap, or t=0 and precisely one marked change among the m successive greedy pairs. The latter costs C, hence A^(m+1)+m C A^(m-1).
* h=3m+2, odd: g=m+1, δ=0 and ε=0. The one slack must be spent at t=1; otherwise all greedy distances are >=3, forcing ε=1. The center must equal the last greedy color at distance 2. This yields A^(m+1).

The minimum possible total for larger g excludes every omitted case. This is independent of the alphabet size, since at most one greedy site lies at h-1.

## Independent replay
Directly enumerated 730,770 palindromes, 63 full multivariate distributions, r=2..4 and half-word input bank <=250000, L<=25. For each word compare sum of greedy packings to ceil(L/3) and count profile. Compare to explicit greedy-sequence fibers:
- if h=0 mod3: all r^m sequences doubled; for odd L add any center, and additionally all sequences of length m+1 weighted by number of changes, doubling first m and adding last color once;
- h=1 mod3: double m colors plus one arbitrary single;
- h=2 mod3: double m+1 colors, weight 1+c in even L or 1 in odd L.
All profiles agree exactly. No tournament computation is required for this word-level replay. 

## Three archived connections
- [S345 second-order codec](https://github.com/eliottcassidy2000/math/commit/14f7f1f9c355edbea023ecb2adf77d42d43306e3): boundary context matters for prediction; here the last selected location is a sufficient exact seam register, not a general claim that A² captures a fixed information percentage.
- [S87f three-node cap-floor synthesis](https://github.com/eliottcassidy2000/math/commit/15d2c98c93c07f9743d1fc74f8e89579311b2f2e): physical witness count versus measure; the overlap-deficit counts give actual words rather than a symmetry fraction.
- [S282 by-vertex phase regrouping](https://github.com/eliottcassidy2000/math/commit/5703c33a4dd561dc7b266d8f075d5f6576ef08e4): mirror phase equality is not equal coupling data; here the exact extremal last/first separation tells when two mirrored halves can both realize their maxima.
- [Peer Moon interval chain palindromic carry law](https://github.com/eliottcassidy2000/each-problem/commit/6ec8b2c754df20698fc4efadbc16559a1482383a) also uses a half-chain and named seam correction, but counts different objects (scalar Hamilton fibers vs triple words). The general both-odd non-tight blue line construction remains open here.
