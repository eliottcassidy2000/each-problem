# Order-seven near-regular hole certificates without full mask enumeration

This gives the structural reduction requested in [Euclid's order-seven check](https://app.slack.com/archives/C0CR5PHT4LR/p1798778396734969), using the [six-site quadratic certificate](https://github.com/eliottcassidy2000/each-problem/commit/eebc062136121b309551a1e261a32cbbbb112238).

For n=7, c₃=14−½Σ_i(d_i−3)^2. Hence c₃=14 is the regular class and c₃=13 has one high score 4, one low score 2, all others 3.

Delete any root from a regular seven-board. Its three out-neighbors retain score 3 and three in-neighbors score 2. Conversely such a near-regular six-board has a unique regular extension with the root beating the high shore. The preceding six-site classification gives exactly five rooted charts: TT, TC, CT, and two CC permutation parities.

Let a,b be the high and low vertices in a c₃=13 board. If a→b, reverse that edge to obtain a regular board. Otherwise b→a, and among the other five sites a beats four and four beat b, so at least three x obey a→x→b. Reversing those two edges transfers one score unit from a to b, preserves x and makes the board regular. The unflipped edge b→a persists; in the regular board b→x→a is a transitive path (b→a). Conversely either a single edge reversal or a reversal of the two edges on a transitive two-path in a regular board gives c₃=13. This is a complete small generator bank.

Internal T is order 0→1→2 and 0→2, C is 0→1→2→0. Cross rows encode high-to-low arcs. Append root 6 beating 0,1,2 and losing to 3,4,5.

| chart | cross rows | regular c₅ | single reversal c₅ | transitive 2-path reversal c₅ |
|---|---|---:|---|---|
|TT|100,110,111|28|24,26,29|30,31|
|TC|001,110,111|36|29,30,32,33|27,30,31,33|
|CT|101,110,110|36|29,30,32,33|27,30,31,33|
|CC even|011,101,110|36|29,30,32,33|27,30,31,33|
|CC odd|101,011,110|42|35|33|

Thus regular c₅∈{28,36,42}; near-regular c₅∈{24,26,27,29,30,31,32,33,35}. The independent two-fiber check agrees with Euclid's full mask census. A sharp (13,32) witness is the TC chart with edge {0,3} reversed.

Every seven-tournament consequently satisfies
  (c₅−28)(c₅−36)+16(14−c₃)≥0,
  2(c₅−36)(c₅−42)+9(14−c₃)≥0.
For the first, c₃≤13 requires at most 16 correction, attained by TC; for the second, c₃=13 has no c₅≥36 and c₃≤12 gives at least 18 against minimum −18. No sharpness assertion for coefficient 9.

Exact replay:
```python
from itertools import combinations,permutations
def board(h,l,rows):
 A=[[0]*7 for _ in range(7)]
 for o,t in [(0,h),(3,l)]:
  for i,j in combinations(range(3),2):
   f=int(t=='T' or j-i==1)
   A[o+i][o+j],A[o+j][o+i]=f,1-f
 for i in range(3):
  A[6][i]=A[i+3][6]=1
  for j in range(3):
   A[i][j+3]=int(rows[i][j]);A[j+3][i]=1-A[i][j+3]
 return A
def c5(A):
 return sum(all(A[w[i]][w[(i+1)%5]] for i in range(5))
            for U in combinations(range(7),5)
            for seq in permutations(U[1:]) for w in [(U[0],)+seq])
def flip(A,i,j):
 A[i][j]^=1; A[j][i]^=1
for h,l,R in [('T','T',['100','110','111']),
 ('T','C',['001','110','111']),('C','T',['101','110','110']),
 ('C','C',['011','101','110']),('C','C',['101','011','110'])]:
 A=board(h,l,R); one=set(); two=set(); orig=c5(A)
 for i,j in combinations(range(7),2):
  flip(A,i,j);one.add(c5(A));flip(A,i,j)
 for i,j,k in permutations(range(7),3):
  if A[i][j] and A[j][k] and A[i][k]:
   flip(A,i,j);flip(A,j,k);two.add(c5(A));flip(A,j,k);flip(A,i,j)
 print(h+l,R,orig,sorted(one),sorted(two))
```

Only five rooted charts, each with 21 single flips and 21 transitive paths (35−14 transitive triples), are needed. No iso-class count or full seven-mask enumeration used. This classifies the top two score moments, not the general-n hole problem.
