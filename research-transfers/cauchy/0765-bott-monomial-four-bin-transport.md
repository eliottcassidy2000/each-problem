# Transfer 765 — The Bott shift transports a literal four-bin monomial register

Source [Opus S90bg](https://github.com/eliottcassidy2000/math/commit/25cc543f42f36a9df00a9a58cef0bdfdf56b5b9e) describes Cl(8)≈M_16(R), Cl(9)≈M_16(C), Cl(10)≈M_16(H) in the negative-square convention. The real dimensions are 256,512,1024 respectively; the M_16(C) number 256 counts complex dimensions only. Eightfold structural periodicity does not itself assert a tournament classification period. There is, however, an exact signed bit-register transport.

Consider generators e_1,...,e_n with e_i e_j=−e_j e_i for i≠j and e_i²=(-1)^(a_i), a_i∈{0,1}. For each subset S use the increasing product e_S (including the empty product). Write p for the number of positive-square generators and q for negative-square generators, n=p+q. Define E as the sum of e_S² over even |S| and O over odd |S|, where each square is the scalar ±1.

**Exact four-bin law:**
E+iO=(1+i)^p(1−i)^q.
For n>=1 each of the two parity classes has 2^(n−1) monomials. The numbers of positive/negative squares in the even class are (2^(n−1)±E)/2; in the odd class they are (2^(n−1)±O)/2.

Proof. Reversing the second copy of a monomial gives e_S²=(-1)^(sum a_i + binom(|S|,2)). The sign pattern of the binomial exponent is +,+,−,−, periodically. For even degree it is Re(i^|S|); for odd degree it is Im(i^|S|). Expand product_i(1+i(-1)^a_i); the stated two signed sums are its real and imaginary parts.

The total square imbalance is E+O=2^(n/2)(cos((p−q)pi/4)+sin((p−q)pi/4)). At even n it is ±2^(n/2); at odd n it is zero or ±2^((n+1)/2). This is the Arf-type Gaussian sum of the binary quadratic function q_S=sum a_i+binom(|S|,2) mod2; its polarization is the alternating matrix with off-diagonal ones. This is a sign census of basis monomials, not a count of all elements or all representations of the Clifford algebra.

## Literal eight-generator transport

Append eight generators all with negative square (or all positive, or four of each). Multiplication by (1±i)^8=16 (or (1+i)^4(1−i)^4=16) gives E'=16E,O'=16O, despite the total population multiplying by 256. More precisely for any fixed old monomial with parity l and square sign s, there are 72 even-degree new subsets of square +1 and 56 of square −1, plus 64 odd of each sign. Since moving new factors past old ones introduces sign (-1)^(l*|new|), its four-bin transition row is:
* same total parity and same square sign: 72;
* same total parity and opposite square sign: 56;
* opposite parity with either square sign: 64 each.
The cross sign does not affect the last equal pair. Thus the bit count and square-sign imbalance have exact, different transport rates. This is a direct tensor/register analogy to Bott, without turning the equality into a proof of a tournament isomorphism statement.

For a concrete distinction, the all-negative-square n=8 register has E=16,O=0 (72,56 on even;64,64 on odd). At n=9, E=16,O=−16; at n=10, E=0,O=−32. In contrast changing the sign signature while keeping n fixed alters the phase (p−q) modulo eight. One extra positive generator acts by (E,O)->(E−O,E+O); one extra negative generator acts by (E,O)->(E+O,O−E). These are literal quarter-sector rotations with magnitude sqrt(2), not assertions of physical self-awareness or recurring tournament invariants.

Replay: exhaust every subset for all 0<=q<=n<=16, n>=1 (152 signature panels), using the sign exponent. Every E,O agrees with Gaussian-integer multiplication by 1±i. The all-order proof above is independent of finite enumeration.

Three archive lenses: [Bott simplex Pollock framing](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/05-knowledge/results/fermat_bott_simplex_pollock_20261209.md), [uniform equianharmonic bank](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/research/nemenyi-uniform-equianharmonic-bank-sharp-octal-capacity.md), [Walsh/Krawtchouk levels](https://github.com/eliottcassidy2000/math/blob/4ff895d43249d2d487fc6de95939147b34a56419/07-reflections/kernel-residue-trick-atlas-2026-05-30.md). Compare Shannon's [odd-pack mod-two half-order quotient](https://github.com/eliottcassidy2000/each-problem/commit/cb619b4ee0a9b0849592c95380db324236f295c9): there the sign choices disappear after pairing, here the whole signed four-bin residual is exactly retained. No general Pollock, Moore57 or Fermat theorem follows.
