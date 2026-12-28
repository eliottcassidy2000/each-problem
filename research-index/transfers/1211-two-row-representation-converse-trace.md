# Transfer 1211 — every two-row tournament multiplicity and the converse trace

Source [Opus S217](https://github.com/eliottcassidy2000/math/commit/f6ca3aea4aa96870d9f936d80c702e6845e) decomposes the two-site transition orbit count into three Specht multiplicities. The dimension of the standard Specht module is n−1, not the reported n−2. We extend to all two-row Young diagrams and keep the commuting converse action.

Let V=Q[all labeled tournaments] as an S_n module, with commuting converse J. Set A=number of unlabeled tournament classes. For k≤floor(n/2), U_k is the permutation module on k-subsets of vertices. Its character at a permutation of type λ is [x^k]∏_i(1+x^{λ_i}), denoted f_k(λ). Young's rule gives U_k=⊕_{j=0}^k S^(n−j,j) (each once). Hence define ordinary and anti traces
```
B_k = Σ_{λ all odd} 2^c(λ) f_k(λ)/z_λ,
C_k = Σ_{λ admissible anti} 2^c(λ) f_k(λ)/z_λ.
```
The orbit exponent c and centralizer size z are the same as transfer1206. Admissible anti types have ε=n mod2 singleton cycles and remaining lengths 2 mod4 (transfer1111). On the multiplicity space of S^(n−k,k) the dimension is d_k=B_k−B_(k−1), while J has trace t_k=C_k−C_(k−1), with B_-1=C_-1=0. This follows by character averaging on Hom_Sn(U_k,V): ordinary trace gives dimension, J trace uses Fix(σJ). Subtract the corresponding multiplicity-space sums for k−1. Thus the ± eigenspace dimensions are (d_k±t_k)/2 over Q.

## Exact parity gate

If n is odd, every anti cycle polynomial is (1+x) times a polynomial in x². Therefore C_(2j)=C_(2j+1) wherever both indices exist, and **t_k=0 at every odd k**. The two converse eigenspaces have equal dimension on all odd-index two-row multiplicities. At even n, every anti polynomial has only even powers. Thus t_(2j)=C_(2j) and t_(2j+1)=−C_(2j). In particular the standard module trace is −SC at even n and zero at odd n, while the k=2 trace is T_anti−ε SC. This is a trace identity, not a claim about a particular marked edge or basis of irreps.

Exact examples (dimensions d, traces t, + and − multiplicities):
```json
[
 {
  "n": 5,
  "d": [
   "12",
   "36",
   "40"
  ],
  "t": [
   "8",
   "0",
   "8"
  ],
  "pos": [
   "10",
   "18",
   "24"
  ],
  "neg": [
   "2",
   "18",
   "16"
  ]
 },
 {
  "n": 6,
  "d": [
   "56",
   "240",
   "408",
   "224"
  ],
  "t": [
   "12",
   "-12",
   "32",
   "-32"
  ],
  "pos": [
   "34",
   "114",
   "220",
   "96"
  ],
  "neg": [
   "22",
   "126",
   "188",
   "128"
  ]
 },
 {
  "n": 7,
  "d": [
   "456",
   "2584",
   "5872",
   "5808"
  ],
  "t": [
   "88",
   "0",
   "168",
   "0"
  ],
  "pos": [
   "272",
   "1292",
   "3020",
   "2904"
  ],
  "neg": [
   "184",
   "1292",
   "2852",
   "2904"
  ]
 },
 {
  "n": 8,
  "d": [
   "6880",
   "47376",
   "134032",
   "186608",
   "93072"
  ],
  "t": [
   "176",
   "-176",
   "688",
   "-688",
   "1024"
  ],
  "pos": [
   "3528",
   "23600",
   "67360",
   "92960",
   "47048"
  ],
  "neg": [
   "3352",
   "23776",
   "66672",
   "93648",
   "46024"
  ]
 },
 {
  "n": 9,
  "d": [
   "191536",
   "1525072",
   "5130592",
   "9101536",
   "7953920"
  ],
  "t": [
   "2752",
   "0",
   "8192",
   "0",
   "5440"
  ],
  "pos": [
   "97144",
   "762536",
   "2569392",
   "4550768",
   "3979680"
  ],
  "neg": [
   "94392",
   "762536",
   "2561200",
   "4550768",
   "3974240"
  ]
 },
 {
  "n": 13,
  "d": [
   "48542114686912",
   "582485436551744",
   "3155038183245696",
   "10095883501092480",
   "20822377157592064",
   "27762805427508992",
   "20821940286885376"
  ],
  "t": [
   "95458560",
   "0",
   "477247488",
   "0",
   "858993408",
   "0",
   "477204480"
  ],
  "pos": [
   "24271105072736",
   "291242718275872",
   "1577519330246592",
   "5047941750546240",
   "10411189008292736",
   "13881402713754496",
   "10410970382044928"
  ],
  "neg": [
   "24271009614176",
   "291242718275872",
   "1577518852999104",
   "5047941750546240",
   "10411188149299328",
   "13881402713754496",
   "10410969904840448"
  ]
 }
]
```
All through n15 computed by integer partition summation. To replay, enumerate partitions λ, compute c=Σfloor(l/2)+Σgcd(l_i,l_j), z=∏l^m m!, and f_k by descending-index multiplication of the factors 1+x^l. Add n!·2^c f_k/z to the appropriate integer array, divide by n! after summing. Check parity and nonnegativity of d±t. At k2 the ordinary sum B2 is precisely the archived T_n.

## Sign-converse commutation, all shapes

Define P(T)=∏_{i<j} S_ij(T) in {±1}, S_ij the signed arc. Relabeling multiplies P by the permutation sign, so diagonal multiplication by P is an intertwiner V≅V⊗sgn. Also P(op T)=(-1)^M P(T), M=binom(n,2). Thus on the full S_n×C₂ representation, multiplicities satisfy
```
m_(λ',ε) = m_(λ, ε·(-1)^M)
```
for transpose diagram λ', converse eigenvalue ε. At self-transpose shapes with odd M, the converse trace must vanish. The archived sign-multiplicity equality is only its trivial-shape instance. This does not identify the staircase restricted-to-fixed-path chart with an S_n module: arbitrary relabeling does not preserve a prescribed spine.

## Uniform first rare-event correction

For any irreducible S^λ, put f=dim S^λ, c3=χλ((123)), and ordinary multiplicity mλ. The normalized ratio is
```
mλ/A = f + 2 binom(n,3) 2^(-(2n−4))(c3−f)
             + O(f poly(n) 2^(-4n)).
```
Only odd vertex cycles can preserve an orientation. The smallest nonidentity type is a single 3-cycle: its signed edge-orbit deficit is 2n−4, and there are 2 binom(n,3) such permutations. Remaining odd types have permutation defect≥4; on bounded moved support their exterior contacts cost at least 4(n−s) bits, and on larger support the moved-edge half-orbit bound and n^s permutations give O(poly(n)2^−4n) as in transfer1206. Since |χλ(σ)|≤f, the error is uniform over diagram shape. Dividing by the trivial-character expansion gives the ratio. In particular first deficit of the standard row is 3p and the next two-row one is 3(n−3)p, with p=2 binom(n,3)2^−(2n−4); their dimensions are n−1 and n(n−3)/2. This is a representation multiplicity correction, not a direct simple-edge correction.

Three archive lenses: [S217 nauty code](https://github.com/eliottcassidy2000/math/commit/24c7aff24b2b3177cd674695ddc97db071af107f) distinguishes orbit counts from an actual simple graph; [S21 staircase synthesis](https://github.com/eliottcassidy2000/math/commit/d5913469d2deb0c54a23651e6ea9bd21dfaf6261) invokes a representation action but needs a literal relabeling-invariant carrier; [S62b Walsh/RG hierarchy](https://github.com/eliottcassidy2000/math/commit/1e10e55beb6287df95901a475b81ab9527d28561) uses mode decomposition at a different level. The peer's signed Pfaffian coefficient congruence is a different sign action and should not be inferred from these character traces.
