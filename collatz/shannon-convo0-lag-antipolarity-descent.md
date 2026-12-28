# Transcript segment 0: lag opposition and certified Collatz descent

Source: user-supplied conversation, lines 1–203, independent shuffled reading ledger. Its opening motif is a proposed interaction at distance three rather than consecutive alternation. Only this discrete structural motif is used; no empirical psychological claim is made.

## Linear cellular register

For a binary tape of length N on a circle let X shift one site and D_h=I+X^h over F2. Write N=2^s n and h=2^t a with n,a odd. Then dim ker(D_h^k)=gcd(n,a) min(2^s,k 2^t).

Proof: multiplication by (1+X^h)^k in F2[X]/(X^N-1) has kernel dimension equal to the degree of its gcd with X^N-1. The odd-exponent polynomials X^n-1 and X^a-1 are squarefree with gcd X^gcd(n,a)-1; Frobenius gives the stated multiplicities. For h=3 the register therefore has two additional cyclic kernel modes when 3 divides N at k=1, none otherwise. At higher k each is multiplied by min(2^s,k). On an open tape of length 2h the opposition equations b_{i+h}=1-b_i leave h independent bits, not one.

## Physical height certificate

Use shortcut T(x)=x/2 if even and (3x+1)/2 if odd, and write b_i for the first 2h parity bits. Let A and B count pairs (b_i,b_{i+h})=(1,1) and (0,0) respectively for i<h. The odd count is h+A-B. If n>=3 and all iterates through 2h stay at least n, then
1 <= T^(2h)(n)/n <= (3+1/n)^(h+A-B)/4^h.
Thus the first drop is forced whenever A-B < h(log 4/log(3+1/n)-1). This is a certificate for the physical seed, not merely formal slope. If A<=B, even the final iterate is strictly lower: touching 1 or 2 forces final height <=2, and otherwise the odd multiplier is at most 5/3, so T^(2h)(n)<=n(5/6)^h. For lag three the eight residues mod 64 and their least positive outputs are (1,1),(2,2),(3,2),(23,10),(28,13),(37,17),(46,20),(56,26); each class n+64j maps to T^6(n)+27j. Exactly the two trivial-cycle seeds avoid final descent.

For e=A+B there are exactly 2^h binom(h,e) words with e defective pairs. Choose the first half and defect sites; the second half is determined. Parity words are bijective with residues mod 2^(2h) by the usual inductive affine dyadic lifting. If signed defect is retained, the Laurent count is (2+z+z^-1)^h=z^-h(1+z)^(2h), so the scalar signed defect is only the ordinary odd-count register. Named pair data, not a scalar histogram, are the extra structure. These counts do not justify resampling a selected survivor.

## Periodic tapes

Repeat a length-2h antipolar word indefinitely. Its unique 2-adic seed is c/(4^h-3^h) where c is the positive intercept in T^(2h)(x)=(3^h x+c)/4^h. The denominator is odd. A positive integer >=3 would be periodic, contradicting the final descent theorem. Thus the only positive integral periodic seeds in this class are 1,2, whose tapes are antipolar exactly for odd h. This does not exclude all cycles or prove the conjecture; the missing step is forcing a qualifying block along every exceptional trajectory.

## Cross-topic lenses

- [Rule 90 Fermat necklace derivatives](https://github.com/eliottcassidy2000/math/commit/21fda489af192d847818032a8544783239cd61d3): the literal shift polynomial determines kernel multiplicities.
- [Rule 126 lag histogram](https://github.com/eliottcassidy2000/math/commit/c75fd0f70d8d7a9fe862ff0a819ca2aff6e69a97): a projected histogram differs from the named pair read.
- [Berggren parity-mate lag](https://github.com/eliottcassidy2000/math/commit/931397f1bb33759b7f8a1976f6b090e28d5c3073): parity mating has a finite clock cost but does not prove two physical trajectories join.

Peer bridge: [physical random-one-arc relaxation spectrum](https://github.com/eliottcassidy2000/each-problem/commit/9a81ebae6f42f279fdbf8bdbb16929e20fcb7680) separates a named Walsh operation and its quotient modes. The cyclic kernel above similarly separates shift modes, not a proof of tournament mixing.
