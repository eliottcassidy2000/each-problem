# S163: reverse Collatz–Pythagorean exponent fence and exact Pell decision

Source [S163 triple strands](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strands/NOTE.md) classifies forward accelerated Collatz edges in primitive right triangles and constructs an infinite reverse q=2 family, explicitly leaving other reverse exponents open. We give an exact Pell decision for every exponent, classify the q=2 rail completely, exclude every even q>=4, and exclude over 64.5% of all q by an explicit congruence wheel. This does not prove Collatz convergence.

Write (a,b,c) for integer right triangle with odd leg a, even leg b and odd hypotenuse c. The reverse edge T(c)=a means 3c+1=2^q a. Since c>a, q>=2; gcd(a,c)=1 by the equation, so the triangle is primitive. Euclid gives a=m²-n², b=2mn, c=m²+n², m>n>=1, coprime and opposite parity. The reverse edge is exactly

    A m² - B n²=1,   A=2^q-3, B=2^q+3.       (1)

Conversely every positive integer solution has m>n, coprime and opposite parity (reduce mod2), and yields the actual accelerated exponent q because a is odd. This separates the two Euclidean legs, not an approximation by a generic square-root boundary.

## Effective all-exponent Pell classification

Put D=A B=4^q-9 and X=A m,Y=n. Equation (1) becomes X²-DY²=A with A|X. D is nonsquare (for q>=3 it lies strictly between (2^q-1)² and (2^q)²; for q=2 it is7). Let epsilon=U+V sqrt D>1 be a positive integer norm-one Pell unit, obtained by continued fractions. Multiplication or division by epsilon preserves both the integer norm and A|X, because D is divisible by A.

For any positive solution alpha=X+Y sqrt D, reduce by powers of epsilon to the half-open interval [sqrt A,epsilon sqrt A). There X=(alpha+A/alpha)/2 and Y=(alpha-A/alpha)/(2sqrt D) are nonnegative integers. Hence it suffices to enumerate the FINITE seed set

    0<=Y< (epsilon sqrt A - sqrt A/epsilon)/(2sqrt D),
    X²=A+DY²,   A|X,   sqrt A <= X+Y sqrt D < epsilon sqrt A.

Every positive solution is a seed multiplied by epsilon^j with j>=0, discarding Y=0 when it occurs. Conversely a seed generates infinitely many positive solutions under upward multiplication. Bounds can be evaluated by exact square comparisons, not numerical tolerances. This gives a complete effective yes/no decision at any fixed q, not a uniform theorem that any given odd exponent is admitted.

For q=2, equation reduces to m²-7n²=1. The smallest positive solution is (8,3) (check n=1,2), and the usual norm-one unit reduction gives all by (8+3sqrt7)^j, j>=1. This gives (a,b,c)=(55,48,73) initially, followed by (13825,12192,18433), exactly S163's infinite family. For q=3, (m,n)=(3,2) gives (5,12,13). For q=5, (78,71) gives (1043,11076,11125), 3*11125+1=32*1043. Both seed solutions imply infinite families at those exponents.

## All even exponents except 2 impossible

From (1), each odd prime p|A must admit (-B/p)=(-6/p)=1, as n is a nonzero residue mod p. Each prime p|B similarly needs (A/p)=(-6/p)=1. For even q>=4, A=13 mod24. Its Jacobi symbol (-6/A)=-1 (the supplementary quadratic reciprocity laws), contradicting the product of local +1 symbols. This excludes every even q>=4, regardless of the sizes of m,n. The bad prime classes for -6 are precisely 13,17,19,23 mod24; no one of these primes can divide A or B. A,B are odd and prime to3.

## Explicit positive-density odd-exponent obstruction

At each bad prime p, the condition 2^q≡+3 or -3 mod p prohibits q. For odd q=2h+1, the following exact modular cycles yield the indicated forbidden h classes.

    p    ord_p(2)   forbidden q phases (all)   forbidden h
    19      18          4,13                    6 mod9
    23      11          8                       9 mod11
    47      23          19                      9 mod23
    67      66          6,39                    19 mod33
    71      35          16                      25 mod35
    139     138         41,110                  20 mod69

The h periods have lcm 79,695. Exactly 23,119 of those positions are prohibited by at least one of the six lists, verified by the literal union of the congruence classes. Together with the excluded even q>=4, this forbids a set of natural density

    (79,695+23,119)/(2*79,695) = 102814/159390 > 0.645.

Remaining odd exponents are NOT all claimed to exist. More bad primes can tighten the wheel; the finite norm-seed test still applies when no listed local obstruction is present.

Audit: exact modular cycles for six primes and union of 79,695 h residues; integer verification of q=2,3,5 seed equations. A bounded exploratory scan also saw q13 and19 local failures, not nonexistence guesses from large solutions being absent. S146 prime-wheel stride law, S154 seven-adic critical phases, and S159 square-sum square-root rejoining give three archive lenses for the good/bad prime gate. Peer S5928's signed honeycomb conductor has a singular 3-shore; here the physical reverse Pythagorean guard imposes the independent quadratic-character obstruction. No implication for general Collatz descent.
