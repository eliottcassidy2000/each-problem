# The exact mod-128 fixed-address ledger

Keep the six-pair founder bank at (F,G)=(997,2064) from the fixed-address discussion. Write H=P(1), V=P(2), W=P'(1)/2 for an even slot polynomial. For an even self-converse tournament with fixed-point-free anti-involution all nonleading coefficients are divisible by four: a singleton odd-cycle pack has a distinct reflected partner and all packs with at least two cycles have weight divisible by four. For order at least four, V is divisible by 16 and P'(2) by 8. Using the paired outer recurrence gives
\[
 H'=H+\varepsilon V,\qquad V'\equiv4V+16\varepsilon W\pmod{128},\qquad W'\equiv W+H\pmod8 .
\]
For the second relation use \(9^j=1+8j\bmod64\); for the third differentiate the difference term, which at 1 contributes \((P(2)+P'(2))/2=0\bmod8\). Since H mod 8 never changes, \(W_i=W_0+iH_0\bmod8\).

Write the flags from inner to outer as \(\varepsilon_i\), missing flags zero. Let \(a=\varepsilon_0,b=\varepsilon_1\), \(c=\sum_{i\ge1}\varepsilon_i\varepsilon_{i-1}\bmod2\), and \(d=\sum_{i\ge1}(i-1)\varepsilon_i\varepsilon_{i-1}\bmod2\). At initial pair count \(m=6\), put \(\omega=(W_0-m)/4\bmod2,\ \eta=(H_0-1)/4\bmod2\). The final residue, up to a translation independent of founder, is exactly
\[
 H_0+aV_0+64\left(b(V_0/16)+c\omega+d\eta\right)\pmod {128}.
\]
Indeed, after the first bit \(V_1=4V_0+16\varepsilon_0W_0\); after the second, \(16V_0=0\bmod128\). At later positions the two surviving terms are \(16\varepsilon_{i-1}(W_0+(i-1)H_0)\) and \(64\varepsilon_{i-2}(W_0+(i-2)H_0)\). In the latter only parity matters and is founder-independent. This proves the formula for all word lengths.

Independent subset computation gives the following complete bank. Columns are mask, H mod 128, V mod 128, omega, eta. I located the founders by a representative-subset path DP over six pairs for each of the 32768 sign words, then used ordinary subset Hamilton DP and two and three ordered-slot convolutions. Omega is read from (P(3)−H)/8 modulo eight.

```
4790 81 48 1 0
4814 65 80 1 0
5334 37 112 0 1
5338 85 0 1 1
5972 77 96 0 1
6323 85 64 0 1
6822 25 48 1 0
6834 97 96 1 0
6865 21 32 0 1
6949 13 48 1 1
7337 1 32 1 0
7377 121 32 1 0
9401 41 112 0 0
10579 61 0 1 1
11057 73 48 1 0
11078 93 80 1 1
11090 101 96 1 1
21155 85 64 0 1
21187 93 112 1 1
21324 77 16 0 1
21699 113 112 1 0
25260 5 32 0 1
25379 113 96 0 0
25396 1 80 1 0
25411 61 64 1 1
25812 65 16 0 0
25891 109 112 0 1
26789 117 64 1 1
```

For codes a+2b+4c+8d in increasing order, the cardinalities of the residue sets are `20,19,20,19,19,21,20,18,20,19,20,19,19,21,20,18`. Thus no address on this bank gives more than 21 or fewer than 18 residues modulo 128. All 16 parity templates were included, so the bounds do not require a realization assumption about the templates. This remains a statement about one bank, not all fixed-address constructions or actual count attainment.
