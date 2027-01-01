# Full pair-uniform five-prime banks can beat the orientation construction

[Pair-residue model and cyclotomic width](https://github.com/eliottcassidy2000/each-problem/commit/dfa78774ac3005b6da814b9b29b50dcd165e51fa). Require nonnegative nonzero weights on a finite integer interval uniform modulo every pq for distinct primes in the bank. Write B for their generating polynomial after translating the least occupied index to 0. The span is deg B. By evaluating at roots of unity this means B=P R where P is the product of all Φ_p and Φ_pq for the bank. The **penalty** is deg R.

| Bank | deg P | Best slot construction | Exact penalty | Exact span |
|---|---:|---:|---:|---:|
|5,7,11,13,17|924|24|24|948|
|7,11,13,17,19|1554|38|37|1591|
|11,13,17,19,23|2466|54|52|2518|

The slot construction gives each edge pq one Φ_p or Φ_q at the assigned endpoint to get a nonnegative product (Φ_p Φ_pq=Φ_p(z^q)). Each vertex has one free slot. There are at least five extra slots and at most three extras at the cheapest vertex. Thus the minimum cost in this model is 3(p₁−1)+2(p₂−1), by assigning four incident edges to the cheapest vertex, the next three to the second cheapest, and the last triangle cyclically. The last two rows show this particular positive factorization is **not** necessary.

## Integer certificates

For upper bounds the verifier multiplies P by the displayed reciprocal R, listed constant-first through the middle; for the first row it uses the slot recipe. For a claimed lower bound C suppose a smaller penalty is possible. Multiply B by a power of 1+z to reach quotient degree k=C−1. Add its reversal, preserving nonnegativity and strictly positive constant term. Since P is reciprocal, R is now reciprocal too. Its first floor(k/2)+1 coefficients are uniquely recovered from those same coefficients b of B by triangular division (P(0)=1); reflection fills the rest.

Each dual list (t,w) evaluates a positive combination of the output coefficients [z^t]B. Substituting for R, this becomes a linear form in b whose coefficients are all nonpositive and whose first coefficient is strictly negative. The respective leading coefficients are −1085070, −36127, −1089639670362. Contradiction. The row sets came from numerical optimization, but only the following standalone exact integer arithmetic is needed to verify both bounds. It prints (bank, deg P, penalty, span, first dual coefficient).

~~~python
data=[[[5, 7, 11, 13, 17], 24, [(15, 326714), (19, 188824), (20, 1860), (26, 140325), (30, 113464)], None], [[7, 11, 13, 17, 19], 37, [(20, 40943), (21, 42761), (22, 49098), (23, 30801), (24, 20847), (25, 29013), (32, 3748), (37, 7632)], [3569811, 21905004, 73826910, 185782620, 391844985, 733712616, 1260709884, 2019077487, 3042445239, 4351832070, 5955646026, 7838974836, 9951418065, 12198282139, 14447459205, 16543280560, 18317772621, 19609040823, 20290006388]], [[11, 13, 17, 19, 23], 52, [(27, 293001817641), (29, 73853051940), (31, 5395666430), (41, 23248860524), (44, 12427824180), (45, 30305539381), (64, 9378985659), (65, 10053918741), (67, 11058808082), (75, 2182059648), (88, 2158444574)], [1006955602, 5549401341, 17677450685, 42962796035, 88498708725, 162900039022, 276303216126, 440366248170, 668268722220, 974711804275, 1375918239267, 1886611484255, 2518471838432, 3277542491091, 4162685651632, 5165582549562, 6270733434495, 7455411405932, 8689708583481, 9937329861197, 11156126778192, 12299702376267, 13321650087020, 14174623733271, 14816575515171, 15215387620181, 15350612345562]]]
from itertools import combinations
def mul(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):
   c[i+j]+=x*y
 return c
def pair(p,q):
 # Phi_p(z^q)/Phi_p(z), in ascending order
 A=[int(i%q==0) for i in range(q*(p-1)+1)]
 B=[]
 for i in range(len(A)-p+1):
  B.append(A[i])
  for j in range(p):A[i+j]-=B[-1]
 assert not any(A)
 return B
for bank,C,dual,half in data:
 P=[1]
 for p in bank:P=mul(P,[1]*p)
 for p,q in combinations(bank,2):P=mul(P,pair(p,q))
 def sym(x,k):return x+x[::-1][1-k%2:]
 k=C-1
 row=[]
 for i in range(k//2+1):
  a=[]
  for j in range(k//2+1):
   a.append(int(i==j)-sum(P[j-l]*a[l] for l in range(j)))
  B=mul(P,sym(a,k))
  row.append(sum(w*B[t] for t,w in dual))
 assert min(w for t,w in dual)>0 and row[0]<0 and max(row)<=0
 if half:R=sym(half,C)
 else:
  R=[1]
  for p in (5,5,5,7,7):R=mul(R,[1]*p)
 assert len(R)==C+1 and R[0]>0 and min(mul(P,R))>=0
 print(bank,len(P)-1,C,len(P)-1+C,row[0])
~~~

These are full residue conditions. Folding a square root with its negative changes the observer. No prime-exit theorem follows.
