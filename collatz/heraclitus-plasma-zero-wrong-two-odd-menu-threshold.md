# Plasma prescribed histories: exact zero-wrong two-odd menu threshold

Source pass: [prescribed_histories.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex) L1–1000 actually read (profile theorem, suffix entropy boundary, menu alphabets and sublinear wrong allowance threshold, inverse entropy addition and weighted blocks proof and continuation through source-trit repair, most-target coupling and terminal class count). Reading cursor remains 1001. The source length-ten two-odd alphabet meets |A|=3², but permits vanishing fraction of wrong entries rather than zero. Here is an exact blockwise zero-wrong threshold for unit-to-unit strictly descending histories.

## Minimal length 14 and exact optimal universal slope at length 14

For b≥1 let A_b be *all* length-b shortcut parity words beginning 1, ending 0, with exactly two ones (if b too small this is empty). A unit is positive odd and prime to 3. Then the following are equivalent:

1. For every unit target y, there is a unit predecessor x obeying a word of A_b and reaching y.
2. b≥14.

Moreover for every b≥14 and every unit target, one can choose x to make the path strict with every fixed 0<=s<s0, where

    s0=(1/2)log_2(25/19)=0.19796433816...

is the EXACT maximal universal strict slope for b=14 (endpoint fails). Arbitrary lists of these alphabets with b_i≥14 concatenate at the SAME strict slope, zero wrong entries, total odd count exactly 2 times the number of blocks. This does not claim minimal alphabet size across arbitrary subsets or solve the source's general zero-error menu.

## Target, offset and next-trit obstruction

The second one is at index j=1,...,b−2. Then the start must be

    x_j=(2^b y−3−2^j)/9.

This is integral iff 2^b y≡3+2^j mod9. Since 2 has order 6 in (Z/9)^× and adding 3 permutes the units, the six target unit classes split the j positions into their 6 residues mod6. The candidate x, when integral, is odd and positive for all y>=1. The affine word parity bijection ensures its exact specified trajectory: equivalently reverse the b−j−1 trailing halvings, the second odd inverse, the j−1 inner halvings and the initial odd inverse (integrality of final numerator implies all inverse divisions by 3 are integral).

If b<14, the j list has fewer than12 positions, so some target residue has at most one candidate. If no candidate, all its target lifts fail. If one, varying y by9 changes x_j by2^b, a unit modulo3, so among three consecutive lifts one gives x divisible by3. We may choose the lift odd and arbitrarily large by preserving residue mod54. Thus universal unit predecessor impossible, even without strictness.

If b>=14 use only j=1..12. Each residue occurs twice, j and j+6, and their predecessors differ by −7*2^j, nonzero mod3. Hence at least one of the two is a unit. This is literal control of one *extra* trit, not just coverage of the first two trits. It also works for arbitrarily small y because the candidate remains positive.

## Strictness and sharp slope

Write g=b−j−1 for final consecutive zeros. At distances r<=g, sites equal 2^r y. At g<r<b the suffix has exactly one odd departure, so the backward site at r is

    2^(r−g−1) (2^(g+1)y−1)/3.

At r=b the initial site is x_j. For g>=2 and y>=1, the ratio at r=g+1 is >=(2^(g+1)−1)/3>2^((g+1)/5); the inequality holds starting at g=2 and grows faster thereafter. Every added halving backward multiplies the site by2, so all these inequalities hold for s<s0<1/5. For full r=b, x_j>2^(b−4)y as b>=14 (3+2^j<=3+2^(b−2)); this exceeds 2^(s0 b)y. The only potentially tighter case g=1 is b=14,j=12 in the chosen bank. This corresponds to y≡1 mod9. At y=1 choose j=6 instead: x_6=1813 is a unit. At every other unit y in this residue, y>=19, so the r=2 backward site ratio is (4−1/y)/3 >=25/19 =2^(2s0). Strict inequality for s<s0 follows.

For the sharp obstruction take y=19,b=14. The only positions are j=6,12; x_6≡0 mod3 (2^14*19−67 is divisible by27), and x_12 is a unit. The latter path has site 25 exactly two steps before target 19 (25→38→19), so at s=s0 it violates the strict inequality. Thus no higher universal slope at length14. Concatenation of any number of the selected unit-to-unit blocks at a common slope preserves strictness by multiplying the relative inequalities at block boundaries, and requires no wrong entries.

Finite independent replay: b=2..18, unit 1<=y<=135, all j=1..b−2; 683 literal admissible unit paths checked by forward steps. Every b<14 has a failed target; b=13 fails at three sampled targets. Every b>=14 succeeds; at b14 the smallest best attainable strict slope among all sampled targets equals s0 at y=19. Analytic proof above is uniform and doesn't rely on the sample. The exact irrational endpoint itself follows from 25/19, not a floating test.

Three archive bridges: [the rational positive slope-gap extrema](https://github.com/eliottcassidy2000/each-problem/commit/1ea38f6dd0101c8b37ddb5636d2af88db42a85b5) (literal analytic extrema of word support), [the sharp independent-component parity/Smith layer](https://github.com/eliottcassidy2000/each-problem/commit/fef4dc5067672d338aa0b7269bb863b6ace75fa0) (a first quotient can look full while a next integral slot fails), and [S20bk dyadic versus odd structure](https://github.com/eliottcassidy2000/math/commit/fa4d65b2fe7ca575bca4f60a3c5aaa09922e7803) (the real threshold here is a two-per-six order clock, not numerical analogy with 14). Lagrange's [first wrong-bit valuation shell](https://github.com/eliottcassidy2000/math/blob/c010520358c9604143dc02fd54d2052bff2355b0/research/lagrange-rational-word-values-sign-and-first-wrong-valuation.md) similarly isolates the literal next integrality boundary. Positive unit predecessor supply is not convergence of arbitrary forward orbits.

## Specifying the first r source trits: sharp zero-error family

The actual source-trit repair lemma (lines 680 onward) uses order18 mod27, with duration ≥19 but no required final zero. With final zero and an arbitrary prescribed unit source residue a mod3^r, r>=1, the exact universal minimal length is

    b_r=2*3^(r+1)+2.

Indeed source residue a is equivalent to 2^j≡2^b y−3−9a mod3^(r+2); right side is a unit. The order of 2 modulo 3^k is 2*3^(k−1), since ord3(2)=2 and v3(2^(2m)−1)=1+v3(m) by LTE (or binomial induction). Thus j=1,...,2*3^(r+1) covers every unit residue exactly once. Conversely for any fixed a coprime to 3, as y runs over unit residue classes the right side ranges over every unit, so omitting even one position leaves a failed target. Positive, integral, odd starts follow as above, and a guarantees unit status.

At b=b_r, g=1 only for j=2*3^(r+1), which requires y≡1 mod9 but y not≡1 mod27 because 4y≡4+9a mod3^(r+2). Its least positive odd possibility is 19; take y=19 and a=8 mod3^r for a literal witness. All other positions give g>=2 and the previous strictness proof applies; the same s0=(1/2)log2(25/19) is EXACT at every b_r. When b>b_r the bank positions already leave at least two zeros, so the s0 guarantee still holds (larger exponents may be possible). Thus the source-trit register costs a full extra cycle of period 2*3^(r+1), while the free-unit case only needs two distinct candidates per low class. No assertion about all general menus.
