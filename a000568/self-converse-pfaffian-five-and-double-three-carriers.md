# The next two paired carriers in the unmarked self-converse moment

Use the uniform compatible fixed-involution ensemble and write mu_j for its marked Pfaffian-square mean on j pairs, mu_0=1. Continue the [exact three-cycle conditional calculation](https://github.com/eliottcassidy2000/each-problem/commit/fa1db4c675bfee4657ea915da9ad029b6cb021cd). The next complete support bank has a single 5-cycle or two disjoint 3-cycles. The following are contributions to an expectation of the stabilizer size, so different candidate automorphisms need not occur on disjoint boards.

| Carrier | Count times its probability | Pfaffian-square conditional mean |
|---|---|---|
| 3 | a=8 binom(m,3) 2^(-4m+6) | F3=261 mu_(m-2)-196 mu_(m-3) |
| 5 | b=384 binom(m,5) 2^(-8m+20) | F5=125425 mu_(m-4)-112816 mu_(m-5) |
| 3+3 | d=640 binom(m,6) 2^(-8m+24) | F33=68121 mu_(m-4)-102312 mu_(m-5)+38416 mu_(m-6) |

In particular for m>=6 the uniform unlabelled mean is
```
[mu_m+a F3+b F5+d F33+O((2m-1)^m m^9 2^(-10m))]
 / [1+a+b+d+O(m^9 2^(-10m))].
```

## Single five-cycle

Gauge away the switch choices. Its chart block is d0 I + a1 R^u + a2 R^v, where R is cyclic shift by 1, d0=+-1, a1,a2=+-2, u is 1 or 4, v is 2 or 3, all independent and uniform. The constant line has eigenvalue h=d0+a1+a2. The four-dimensional complement has determinant Delta, a product of two real cyclotomic plane factors:
```
Delta = product_(j=1,2) |d0 + a1*zeta^(ju) + a2*zeta^(jv)|^2,
zeta = exp(2*pi*i/5).
```
The 32 equally likely charts give (Delta,h^2)=(5,25),(41,1),(61,9),(121,1), each eight times. Direct exact replay: for each of the 32 choices evaluate the 5x5 integral determinant, divide by the nonzero odd h, and tally. Thus E Delta^2=5017 and E(h^2 Delta^2)=12609. On the remaining quotient, a permutation moving the collapsed vertex uses two sqrt(5)-scaled incident entries, leading to squared weight factor 25, whereas a fixed collapsed vertex gives h^2. Independence of distinct external signed entries eliminates cross terms. This gives F5=25*5017*(mu_(m-4)-mu_(m-5))+12609*mu_(m-5).

## Two triples

There are two independent local zero-sum factors. The quotient has two special singleton coordinates and ordinary active orientations/signs. A determinant-square monomial moving both special vertices picks up the product of their factors 3^2, including if the two are consecutive; an edge between their constant vectors carries sqrt(3)*sqrt(3). A fixed special vertex instead supplies its local diagonal square. Integrating each triple and expanding according to a fixed/moved filter therefore applies the two commuting substitutions 261 for an unconstrained coordinate plus -196 for conditioning that coordinate fixed. This gives F33=261^2 mu_(m-4)-2*261*196 mu_(m-5)+196^2 mu_(m-6).

## Counts and tail

A five-set has 24 five-cycles, with 16 odd switch lifts each. The lost bits are 4 on diagonals, 16 on internal pair contacts and 8 per external pair. For two triples there are 10 splits on a six-set and eight odd lifts on each triple. Losses are 4 diagonals, 8 contacts within the triples, 12 between them, and 8 per external pair.

Support 7 is a sole seven-cycle and support 8 has a five-cycle and a three-cycle; both lose 12 bits per external pair. For 9<=k<=m/4, the earlier general bit loss bound (2/3)k(2m-k) is at least 7km/6, and the at-most-(2m)^k candidates sum to O(m^9 2^(-10m)); beyond m/4 quadratic loss dominates. Weighting by the squared Pfaffian multiplies this error by at most (2m-1)^m by Hadamard's inequality on the full skew adjacency. This remainder is exponentially smaller than the displayed next bank even relative to the marked mean. These are ensemble corrections, not extremal assertions.
