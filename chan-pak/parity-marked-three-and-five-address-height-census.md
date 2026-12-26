# Parity-marked three- and five-address selectors: exact height and count tariff

Independently replay the smaller parity-marked ordered sums. An internal contact word has explicit length ℓ>=2, starts 0 and ends 1: its integer W is odd with 1<=W<2^(ℓ−1), with the leading zeros retained. Its transitive register is
```
Q=2^ℓ, h=1, A=rev_ℓ(2^ℓ−1−W), B=W,
K=C(W)+1, A₀=B₀=0.
```
The extra 1 in K is the adjacent 01 at the first 1 boundary; a leading zero creates no weighted inversion. The two outer addresses are odd, so l=1 and r=0. The [ordered transfer](./three-shore-replay-and-second-address-term.md) then propagates the literal signed K gaps independently of each internal word even if A₀,B₀ change: in each mixed expression their neighboring test vanishes. The outer count is (QUV+AU+BV+h(C(U)+C(V))+K+2h).

## Finite replay and heights

For two cores use the lower choices (6, colex-free lex board code 8, mask22) and (6,16,12), and upper (6,17,10), (6,83,34), with lex pair bits as in the prior note. Their H counts are 9,17, product Q 37632 and changes −2,+4. For the four cores the independently reconstructed table is:
```
h    Q    A    B     K_lower→upper   A₀_lower→upper  B₀_lower→upper
5    256  149  102   64→62           3→5            0→2
9    168   59   41   21→23           0→2            2→0
19   512  325  168  112→118         19→13           6→0
29   320  198   93   66→62          20→20           9→9
```
Physical (order,code,mask) choices are lower (7,4,50),(6,17,10),(7,41,28),(6,153,12); upper (7,39,44),(6,8,22),(7,26,56),(6,154,24). Product Q=7046430720. The signed sum −2(9·19·29)+2(5·19·29)+6(5·9·29)−4(5·9·19)=2.

Independent exact enumeration gave:
```
architecture   X      addresses     distinct lower   max multiplicity
three          10^8       5656          5656               1
three          10^9      99708         99697               2
three          10^10   1557321       1557056               2
five           10^13       181           181               1
five           10^14      9999          9999               1
five           10^15    326729        326729               1
```
At every enumerated address the two registers evaluated exactly 2 apart. To reproduce, enumerate ℓ_i≥2 until P·2^D≤X fails (D=Σ ℓ_i), the odd W_i<2^(ℓ_i−1), then the odd U,V with P·2^D UV≤X; apply the literal height cutoff. The marked constructions do not have a single residue mod 6 across all words: at the largest five-address cutoff the lower address counts in residues 1,3,5 are 108908,108900,108921. A residue claim on the fixed all-01 padding must not be lifted to all interior words.

The first centers are 309841 and 1049015850051, respectively. These are true minima within these marked families, not merely the all-01 examples: for the shortest internal depths the leading Q is 4^s P. If either outer address is not 1, Q UV≥3·4^s P already exceeds the stated example. If some internal word is longer, Q≥2·4^s P; even at U=V=1 the lower bound Q+A≥Q(1+A_last/Q_last) exceeds the example (last slopes 135/224 and 198/320). Otherwise all internal words are literally 01 and both outer addresses are 1.

## Exact asymptotic parity penalty

For s fixed internal shores of this marked form and P the product of the core Q values, the leading physical address count is
```
X(log X)^(s+1) / [4^(s+1) P (s+1)! (log 2)^s].
```
Indeed total internal length D has 2^(D−2s) binom(D−s−1,s−1) admissible words. Each has Q=P2^D and a uniform two-shore hyperbola count restricted to odd U,V, giving (1/4)Y log Y+O(Y), Y=X/Q. Summing D by the elementary simplex integral proves the coefficient. Relative to an unrestricted s-shore family at equal P, fixing the two internal bits on each and the two exterior parities costs a factor 2^(s+2) in the leading count, not in the degree of the logarithm. The reduction in P for the new five-address family more than pays this: its leading coefficient is about 2.675 times the old unrestricted five-address coefficient (P_old=603108409344 and s=3). By contrast the new three-address marked family has only about 12.76% of the old three-address leading coefficient, despite the similar Q-product. This is an address-volume result, not limiting distinct-center coverage.

### Archive connections
- [Validate known levels before optimizing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2840-L2850): verify the all-01 literal heights before scanning the larger address library.
- [Fan–Sun order versus covering denominator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25214-L25222): keeping the offset label separate is analogous to distinguishing parity pins from the dyadic length.
- [Patched hyperbola and endpoint tax](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59620-L59626): lowering the area scale and thinning the allowed lattice are different costs; comparing leading constants pays both.
