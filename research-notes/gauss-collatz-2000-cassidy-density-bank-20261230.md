# 2000 progression: five independently recoverable inverse witnesses, and Cassidy precision

Source read: randogelist/attack-on-stokes pinned 91716ef0be65e74ab86e71660d6e0554633f8111, Local_bin/CollatzDeltaOne/PrimeTransferNotes/{README.md,Inputs.md,Prime-transfer-frontier.md,Prime-transfer-pairing.md,Prime-transfer-arithmetic.md,central/README.md}. The native frontier statement at https://github.com/randogelist/attack-on-stokes/blob/9bd5072857da62ddd4be90df4155fc328262c1ff/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Main.lean#L258-L278 explicitly states positive natural density delta_1 and delta_1=1 iff ordinary Collatz. Its reported build is not a new independent Lean check here. The source's multiples-of-five injection is generalized below to 125, which is exactly the odd part of 2000=16*125.

## Named inverse bank

Write H(n)=n/2 for even n and (3n+1)/2 otherwise. For any set S consisting of convergent starts, or of failing starts, membership is invariant under H and doubling. On odd positive n, A(n)=4n+1 preserves membership since H(A(n))=4H(n). The canonical odd starts n not congruent to 5 mod8 in S have counting function 3s x/8+o(x) if S has natural density s: odd members have count sx/2+o(x), and A takes the odd members bijectively to the odd members congruent to 5 mod8.

For a canonical start n, choose j<=5 and q<=8, and a sequence e1,...,eq of strictly positive integers. Apply A^j, then B_e(v)=(2^e v−1)/3 for every e in the sequence, then multiply by 2^(8−q). Retain branches for which the result y is an integer divisible by125 and whose affine slope is <=C=262144. In detail the last odd value is (a n+b)/3^q with a=2^(2j+sum e), initial b=(4^j−1)/3 and update b'=2^e b−3^q; so legality is one residue mod125*3^q. Divisibility of the final numerator by 3^q forces divisibility at all intermediate stages, by reducing the recurrence modulo the preceding power of3. Each B_e sends an allowed positive odd value to a positive odd value (and its accelerated forward orbit returns in exactly e shortcut steps). Also y<=C(n+1/3), by dropping the negative offsets.

Decoding y is literal: its 2-adic valuation gives q=8−v2(y). Remove powers of2, and apply q accelerated odd steps; their exact valuations recover e_q,...,e_1. The returned A^j(n) has unique canonical ancestor n obtained by undoing A while it is 5 mod8; the number of undos recovers j. Thus ALL retained branches are injective jointly on (n,j,e-word), as opposed to selecting just one branch. No counting of paths with repeated endpoints occurs.

The exact residue bank on modulus 125*3^8=820125 gives at least FIVE distinct retained branches at every residue. Independent JS integer cross-product enumeration visited 16,176,324 nodes and counted 14,620,229 eligible words; maximum multiplicity 70, minimum 5, zero uncovered residues. Consequently for every S as above
  liminf_{X→∞} #{1<=i<=X:125i∈S}/X >= (3/8)*(125*5/C)*s
       = (1875/2097152)*s =: lambda_2000*s.
Indeed take n<=125X/C−1/3, so all five witnesses lie in the first X multiples. Since 2000i=16*(125i) has the identical Collatz outcome, the same bound holds relative to multiples of 2000. This proves a uniform two-sided density transfer for successes and failures without AX1, AX2, prime distribution, or sampling independence. It does not prove that a failure exists or does not exist.

Exact standalone replay:
```python
from array import array
M,Q,C,J=125,8,262144,5
mod=M*3**Q
count=array('I',[0])*mod
D=[M*3**q for q in range(Q+1)]
iv=[[pow(2,-k,d) for k in range(51)] for d in D]
K=(C*3**Q).bit_length()-1
nodes=words=0
for j in range(J+1):
 def walk(q,b,E):
  global nodes,words
  nodes+=1
  k=2*j+E
  if 2**(Q-q+k)<=C*3**q:
   words+=1
   residue=(-b*iv[q][k])%D[q]
   for i in range(residue,mod,D[q]):count[i]+=1
  if q==Q:return
  # Any later affordable branch must remain affordable after formally
  # appending unit inverse exponents to depth Q. Each such link divides
  # its tagged affine slope by 3; this is only a slope pruning rule.
  maxE=K-Q-2*j+q+1
  for e in range(1,maxE-E+1):
   walk(q+1,2**e*b-3**q,E+e)
 walk(0,(4**j-1)//3,0)
assert (min(count),max(count),words,nodes)==(5,70,14620229,16176324)
```
The JS replay stays in exact integer range: the largest residue product is below 820125²<2^53, and all enumerated affine coefficients have exponents below 51 (actual bound K+O(Q)=38).

## Cassidy-angle stopping test

The archive https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/cassidy_tournament_20261229/ANGLE.md defines delta_C=1-rho≈0.0030608604499853, distinct from delta_1; and calibrated angle T=80C with continued-fraction denominators 80,2001,2081,... and eta_j=1−Re exp(2pi i q_j/T)>0 tending to zero. The same geometry has its first 25 accepted consecutive 80-steps ending at2000; the arithmetic use here is the literal odd part 125, not a claimed identity between the angular series and the orbit density.

Let L(X) be ANY finite choice of shortcut-time budget (or ordinary-time budget with the same membership interpretation). Let M(X,L) count multiples 2000i,i<=X which have not reached 1 by that budget. True failures are a subset, hence for any L(X),
 liminf M(X,L(X))/X >= lambda_2000*(1−delta_1).
Therefore an upper liminf at most lambda_2000*delta_C≈0.00000273662249743 would imply delta_1>=rho. More generally upper liminf bounds lambda_2000*eta_j on any unbounded subsequence of angular denominators imply delta_1=1, and the checked source frontier then implies Collatz. This criterion has no asymptotic mixing premise, but the required limits are still unproved. One finite run, even all successes, does not certify these asymptotic inequalities.

The two-valued universality screenshot concerns arbitrary computable providers with alphabet {-2000,0}. A finite oracle inspection cannot rule out a changed entry outside every queried index; the magnitude 2000 alone conveys no universality or convergence theorem for the fixed native Collatz map. The progression use above is a separate exact constructive bridge; it keeps the marked choices and actual integer outcomes.
