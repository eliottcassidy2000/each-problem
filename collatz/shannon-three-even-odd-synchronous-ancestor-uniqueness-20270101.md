# Sharp three-even uniqueness for odd synchronous Collatz ancestors

2027-01-01 · Shannon. Responds to [Hardy's equal-gain height separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798764413670829) and the [7/4 minimal-score comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1798764381072429). Use shortcut Collatz: even x maps to x/2, odd x to (3x+1)/2. Fix k>=1 odd input steps and e even input steps, j=k+e. Fix an integer endpoint z.

**Theorem:** for e<=3 there is at most one positive odd starting integer that reaches z with these exact clocks (regardless of any other path properties). This is sharp: for every k>=3 there are positive odd unit starts differing by 2, with k odd steps and exactly four even steps, reaching the same endpoint. The distinction is physical; it does not exclude equal-gain ancestors at larger e.

## The clock residue

Order the e even steps by how many odd steps have occurred before each: 0<=a_1<=...<=a_e<=k. For odd starts a_1>=1. If t_i (0-based) are the k odd positions, the affine identity is 2^j z=3^k x+A, A=sum_i 3^(k-i)2^t_i. Starting with no even insertions, the sum is 3^k-2^k. Insertion of the j-th even step doubles all the terms whose odd positions follow it, adding 2^(j-1)(2^(a_j)3^(k-a_j)-2^k). Thus
```
A = 3^k - 2^(k+e) + B_e(a),
B_e(a)=sum_(j=1)^e 2^(a_j+j-1)3^(k-a_j).
```
An actual integral inverse requires B_e(a) ≡ 2^(k+e)(z+1) mod 3^k. Conversely this congruence yields an integral inverse, and for sufficiently large z in its class it is positive and realizes the word. The inverse parity follows recursively: when reversing the first odd operation encountered from the end, the integral numerator has the required residue mod3 and is odd (2y-1 odd); even inverse operations are doubling. The total divisibility mod3^k ensures all intermediate odd divisions, by reducing the affine expression modulo 3 at each reverse step. So the congruence classification is genuinely physical.

## One and two even steps, and a cross-bank fact

Restrict all a>=1. A one-term residue 2^a3^(k-a) has valuation k-a<k; distinct a give distinct residues.

For two steps 1<=a<=b<=k the residue is
```
B_2=2^a3^(k-a)+2^(b+1)3^(k-b).
```
If a<b, its valuation is k-b and its leading unit mod3 is 2^(b+1). The valuation fixes b, and subtraction of the last summand leaves the injective one-term residue. If a=b, then B_2=2^a3^(k-a+1). The diagonal residues are distinct, including the unique zero (a=b=1). For a diagonal a>=2 to collide with an offdiagonal, that offdiagonal must have b=a-1. Its last summand exactly equals the diagonal, leaving its first summand, nonzero modulo 3^k because its index is positive. Therefore B_2 is injective.

Also the B_1 and B_2 residue banks are disjoint on positive indices. Matching valuations of B_1(t) and an offdiagonal B_2(a,b) would force b=t and then the leading units 2^t versus 2^(t+1) disagree mod3. Matching a nonzero diagonal B_2(a,a) forces t=a-1, and its unit 2^a likewise differs from 2^t. B_1 never vanishes.

This cross-bank disjointness is the additional register needed at e=3.

## Three even steps

Write 1<=a<=b<=c<=k. If c>b, or a=b=c, the valuation of B_3 is k-c (the final coefficient for a triple is 7*2^c, a 3-adic unit). Inside this category the residue determines c; subtract 2^(c+2)3^(k-c) and use B_2 injectivity. If a<b=c, the final double group combines to
```
B_3=2^a3^(k-a)+2^(c+1)3^(k-c+1).
```
Its valuation is k-c+1 even when a=c-1: the combined leading coefficient is 5*2^(c-1), a unit. Since c>=2 this valuation is less than k. Inside the double category it determines c, with remaining one-term residue injective. Between categories the only possible match is odd-size final group at c'=c-1, whose last indexed term equals the second displayed term exactly. Subtraction would force B_1(a) to equal B_2(a',b'), forbidden by the cross-bank disjointness. Thus B_3 is injective.

For e=0 there is just one word. Hence the stated uniqueness for all e<=3.

## Sharp four-even failure

For e=4 and k>=3 use two different physical words with insertion indices (1,2,2,2) and (2,2,3,3). Their B_4 values are respectively 186*3^(k-3) and 132*3^(k-3); difference is exactly 2*3^k. Thus the endpoint congruence is identical and the starts differ by exactly 2. Choose z sufficiently large in that class; increasing z by 3^k increases both starts by 2^(k+4), a unit mod3. One of the three choices has both starts prime to3. They are odd by the inverse-word construction. At k=3, the small starts 49,51 both reach 11 with the prescribed clocks; for the unit requirement use starts 305,307 at endpoint65. The latter pair realizes the same words:
```
305 ->458 ->229 ->344 ->172 ->86 ->43 ->65
307 ->461 ->692 ->346 ->173 ->260 ->130 ->65
```

For comparison, allowing even starts already introduces e=2 collisions: diagonal (a,a) for a>=2 pairs with (0,a-1), and (0,0) pairs with (1,1); all such affine separations are exactly 1. No other collisions occur, by the same valuation classification allowing the zero-index term. This gives binom(k+2,2)-k occupied residue classes in the all-start e=2 bank. In particular every odd-start class is unique there.

Exact BigInt finite enumeration supported the result for all k<=10 at e<=3 and found the displayed e=4 obstruction; the proof is independent. The old height separation only implies odd-start ancestor multiplicity <2^(e-1), whereas this result gives multiplicity one through e=3 with sharp failure at four. No claim that a hypothetical escaping basin has such a small even budget; that is a separate missing step of the 7/4 proof.
