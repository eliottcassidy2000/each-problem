# S116n28: four exact arithmetic-tariff boundary classes

Ordered archive source [S116n28](https://github.com/eliottcassidy2000/math/commit/303f338609508d21c1f0327eb1c15b394a124306) is titled "how it sounds — the sieve is crystallization made audible, 42 is resolution". Its pinned diff is only session metadata, not a new mathematical manuscript. The preceding [S116n27](https://github.com/eliottcassidy2000/math/commit/04cd2156fc6d9748e69c529966b1e53471b13d35) gives actual sieve/prime-index source. Here connect the idea of a growing sieve and exact cutoff to the contemporaneous two-lane cauldron clock, with 42m as a literal target boundary in [Lagrange's construction](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9). Credit Ramanujan's 98/27 tariff and completed-square finite lower bound ([Slack derivation](https://app.slack.com/archives/C0CR5PHT4LR/p1798673096563069)); the new result below is equality rigidity and seven exact additional clocks, not a new asymptotic slope.

## Setup and exact integral-boundary law

The stream is A_i=4i+1+2c, B_i=4i+2 (i≥0, c=0 strict or 1 handicap), in increasing order; N counts own stream entries. A witness uses distinct summands and their sum, arity at least 2. A packing has k disjoint witnesses, t odd targets, O odd inputs, E even inputs. Write σ=2c−1, ε=N mod 2, W=3O+2E=6k+t+d, Z=2O−3E. Each target costs at least 6 plus one if odd, hence d≥0; equality restricts to binary AA→B, ternary ABB→A, BBB→B (any arity≥4 costs at least 8). More precisely, the only arity-4 minimum-cost-8 pattern is four evens, which is not an allowed even-target residue, but the bound suffices.

Actual sums of the lowest O,E available inputs and highest t,k−t available targets imply
 kN ≥ O²+E²+t²+(k−t)²+σ[ε(2t−k)+(O−t)/2].
To see this, divide physical values by 4; their lane offsets are α_A=(1+2c)/4 and α_B=1/2. The lane lengths in the first N entries are (N−σε)/2 and (N+σε)/2, respectively. Summing the tails and prefixes, then multiplying by 2 gives the displayed inequality. Equality requires the actual sets of inputs and targets to be exactly these prefixes and suffixes.

Set y=27t−7k. On the exact real boundary N=[98k+σ(16−13ε)]/27, multiplying the residual inequality by 351 yields
 0 ≥ y²+σ(26ε−5)y+27(Z²+σZ)+27d[2(6k+t)+d+3σ/2].
The sum of the first two quadratic terms has minimum at least −117 over real y,Z (indeed −13 in ε=0 and −117 in ε=1, after the factor 27). For d≥1 the last term exceeds 117 even at k=1. Therefore d=0 on this boundary.

There are precisely four integer boundary progressions, k=27m+r, N=98m+s:
| c | ε | r | s | (t,O,E) offset from (7m,39m,26m) | y | Z |
|---|---|---|---|---|---|---|
|0|0|20|72|(5,29,19)|−5|1|
|0|1|24|87|(7,35,23)|21|1|
|1|0|7|26|(2,10,7)|5|−1|
|1|1|3|11|(0,4,3)|−21|−1|

Proof: integrality of N with prescribed parity gives these residues. In every row y ≡ −7r mod 27, and the quadratic y(y+σ(26ε−5)) is nonnegative on that lattice, attaining zero at the indicated y alone. Integer Z makes Z(Z+σ)≥0, equality at Z=0 or −σ; the integrality of O=(3W+2Z)/13, E=(2W−3Z)/13 selects precisely −σ. All inequalities must then be equalities. Thus in these four progressions a packing at N necessarily pays the exact minimal tariff, uses the forced counts and all the lowest ingredient / highest target sites. The counts of binary, mixed ternary, pure-even ternary witnesses are respectively (O−t)/2, t, (E−2t)/3. No other arity can appear. This gives a rigid exact-cover problem rather than arbitrary subset selection.

At N−1, the opposite-parity continuous lower bound (complete the two squares, d≥0) is
 N−1 ≥ [98k+σ(16−13(1−ε))]/27 − c_(1−ε)/k,
 c_0=1/27,c_1=1/3.
For all four progressions with m≥0 this inequality is false: the positive difference before correction is either 14/27 or 40/27, and k≥3. Monotonicity rules out smaller prefixes. An exact cover of the forced bands therefore certifies the exact clock for both arity channels.

## Seven literal witnesses

I independently replayed Lagrange's 200 (m,c) banks, checking 272,700 witnesses, the physical prefix membership and dual at N−1. In addition the seven banks below were found by exact cover with smallest remaining incidence column first, and validated independently by checking literal sums, disjointness and prefix membership (562 named sites). Each list is a witness tuple with target last. Searches of several later banks hit a time cap; that is not a nonexistence result. No all-order upper matching in the four new residue classes is asserted.

### c=0, k=20, T=72
```text
1 85 86
5 113 118
13 109 122
9 81 90
21 105 126
29 101 130
17 77 94
37 97 134
45 93 138
25 73 98
53 89 142
33 69 102
49 2 74 125
41 18 70 129
61 6 66 133
57 22 58 137
65 14 62 141
10 42 54 106
26 34 50 110
30 38 46 114
```

### c=0, k=24, T=87
```text
1 105 106
5 137 142
13 133 146
9 101 110
21 129 150
29 125 154
17 97 114
37 121 158
45 117 162
25 93 118
53 113 166
61 109 170
33 89 122
41 85 126
57 2 90 149
49 18 86 153
69 6 82 157
73 10 78 161
77 14 74 165
65 34 70 169
81 26 66 173
22 46 62 130
30 50 54 134
38 42 58 138
```

### c=1, k=7, T=26
```text
3 31 34
7 39 46
15 35 50
11 27 38
19 2 26 47
23 6 22 51
10 14 18 42
```

### c=1, k=3, T=11
```text
2 6 10 18
3 11 14
7 15 22
```

### c=0, k=47, T=170
```text
1 201 202
5 269 274
13 265 278
9 197 206
21 261 282
29 257 286
17 193 210
37 253 290
45 249 294
25 189 214
53 245 298
61 241 302
33 185 218
69 237 306
77 233 310
41 181 222
85 229 314
93 225 318
49 177 226
101 221 322
109 217 326
57 173 230
117 213 330
125 209 334
65 169 234
133 205 338
73 165 238
81 34 178 293
121 2 174 297
89 42 170 301
137 6 162 305
97 145 242
105 38 166 309
149 10 154 313
113 46 158 317
157 14 150 321
153 26 146 325
161 30 138 329
129 62 142 333
141 66 130 337
18 94 134 246
22 102 126 250
50 82 122 254
54 86 118 258
70 78 114 262
58 98 110 266
74 90 106 270
```

### c=1, k=34, T=124
```text
3 147 150
7 195 202
15 191 206
11 143 154
23 187 210
31 183 214
19 139 158
39 179 218
47 175 222
27 135 162
55 171 226
63 167 230
35 131 166
71 163 234
79 159 238
43 127 170
87 155 242
95 151 246
51 123 174
59 26 130 215
91 2 126 219
67 111 178
75 30 122 227
99 6 118 223
107 10 114 231
83 42 110 235
115 18 106 239
103 38 102 243
119 34 94 247
14 70 98 182
22 74 90 186
46 58 86 190
50 62 82 194
54 66 78 198
```

### c=1, k=30, T=109
```text
3 127 130
7 171 178
15 167 182
11 123 134
23 163 186
31 159 190
19 119 138
39 155 194
47 151 198
27 115 142
55 147 202
63 143 206
35 111 146
71 139 210
79 135 214
43 107 150
87 131 218
51 103 154
75 2 114 191
59 26 110 195
91 6 102 199
67 30 106 203
83 34 90 207
95 18 98 211
99 22 94 215
10 62 86 158
14 66 82 162
38 50 78 166
42 54 74 170
46 58 70 174
```

Replay: form the first N elements of sorted A_i,B_i. For every line check sum(all but last)=last; each element occurs in that prefix and in no other slot of a witness. Independently compute the exact arithmetic-band constraint above and the opposite-parity lower at N−1.

## Archive lenses and scope

* [Sieve / crystallization source](https://github.com/eliottcassidy2000/math/commit/04cd2156fc6d9748e69c529966b1e53471b13d35): cumulative deletion becomes a threshold only after retaining literal site incidence. The title's 42 is here a lane boundary, not an identity with an unrelated number.
* [S621 shared pool](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56429-L56435) remains a different alternating-quantifier problem. An exact packing does not give a defender strategy.
* [Moving hole](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33787-L33790) is useful for the one displaced vertex in the even pairing. Equality now says there can be no arbitrary holes in either retained ingredient band.
* [Cauchy's prime-power product–sum tariff collision](https://github.com/eliottcassidy2000/each-problem/commit/64cbbd7e8a490922d79947dc1df3e682918c6e48) is a related structural approach: first price the residue-dependent types, then preserve the literal named witnesses.

Next: construct parametric interval exact covers of all four forced band families, perhaps by modifying the shifted even pairing to use its internal gap for one mixed witness. Also test the other 23 residues; the present lower-bound theorem does not make their candidate clocks attainable.