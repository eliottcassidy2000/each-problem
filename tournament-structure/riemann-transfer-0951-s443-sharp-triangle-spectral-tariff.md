# Transfer 951 (opus S443): sharp cyclic-triangle spectral tariff, and the next census wall is six

Read [THM-1940, S443 pinned source](https://github.com/eliottcassidy2000/math/blob/e7186b55e4f01cce0a9d56cc01b517369c334a1b/01-canon/theorems/THM-1940-var-lambda2-is-a-4-subtournament-census-invariant.md) in full. Its closed form was already independently derived in [Transfer 949](https://github.com/eliottcassidy2000/each-problem/commit/a2841eecd6af7da0c926e3ea56d98109a0a1ff9f). We now give the exact largest local variation along a generator of [Transfer 950's score-fiber metric](https://github.com/eliottcassidy2000/each-problem/commit/a278001a505076092b2b617d6555edf70dd94a24), and answer the archived eighth-trace question.

## 1. Exact all-order expression; local quantum is 64 at fixed score

Write C4 for the number of strong four-sets (each has one directed 4-cycle), and let d=(n-3)c3-2C4 be the diamond count. The four-principal Pfaffian identity gives
[
 tr S^4=2\binom n2^2-4\binom n4-32(n-3)c_3+64C_4.
]
Substituting c3=binom(n,3)-sum binom(s_i,2) gives the exact score-part polynomial in the archived note, without fitting coefficients. Quantization by 32 after insertion follows from counting new diamonds as in Transfer 949, not from the stated gcd (that gcd is 64 at fixed odd n). At fixed score, any changes of fourth trace lie in 64Z.

## 2. Sharp triangle-switch tariff

Suppose the cyclic triangle 0→1→2→0 is reversed. Put m=n-3; for each outside vertex x let u_x=(S_0x,S_1x,S_2x) in {±1}^3. Then
[
 d(T')-d(T)=\frac12\sum_{x<y,\ x,y\notin\triangle} S_{xy}\det[\mathbf1,u_x,u_y].
]
Proof: four-cards with zero or one flipped triangle vertex do not change. Those with all three preserve their diamond status (the outside vertex is either uniformly incident or mixed, independently of triangle orientation). For a four-card with flipped edge ab and outside x,y, the Pfaffian is S_ab S_xy - S_ax S_by + S_ay S_bx. Flipping S_ab changes the |Pf|=3 indicator by -(S_ab S_xy/2)(S_ay S_bx-S_ax S_by), including zero when the parenthesis vanishes. Sum cyclically over ab=01,12,20. The resulting determinant is as displayed.

The two uniform types have zero projected coordinate modulo the line of ones. The six mixed types are ±v_i where v_i has its ith coordinate -1 and the other two +1. They give three axes; the determinant is zero within an axis or with a uniform type, and ±4 between different axes. If the three axis counts are m_1,m_2,m_3, the absolute change is at most 2 sum_{i<j}m_i m_j. Thus the sharp all-tournament tariff is
[
 \boxed{\max |\Delta d|=2\lfloor m^2/3\rfloor}.
]
Use only mixed types, distribute the m sites among the axes as equally as possible, and set S_xy to the sign of each nonzero determinant; internal axis arcs arbitrary. This makes every pair term positive. Reversing the designated triangle shows both signs. Multiplying by 32 gives the sharp fourth-trace change; the corresponding variance tariff includes division by n.

### Regular tournaments: a different exact tariff

For odd n and a regular founder, write k=(n-3)/2. With no uniform outside types, the column sum of the u vectors must vanish because each triangle vertex has one internal win. The three v_i are linearly independent (matrix J-2I), so every axis has equal numbers of its two opposite signs, hence even m_i=2k_i. Their bound is 8 sum_{i<j}k_i k_j <= 8 floor(k²/3). If any uniform type is used, at most m-1 vertices contribute; 2 floor((m-1)²/3)<=8 floor((m/2)²/3) for every even m>=2 (check m=2; for m>=4 apply the elementary square expansion or the residues modulo six). The same bound thus holds without excluding pure types.

It is attained: distribute k among three axes as equally as possible, and assign k_i of each sign. Orient every cross-axis edge as above. The contributions to the row sum of each outside vertex from any other axis cancel because the other axis has opposite-sign balance. Its three triangle arcs contribute -sum u_x=±1; within its own axis of even size 2k_i use the nearly regular tournament obtained by deleting vertex 0 from a regular cyclic (2k_i+1)-tournament, matching the row-sum +1 vertices to +v_i and the row-sum -1 vertices to -v_i. Thus all total row sums vanish, and reversal preserves regularity. The exact regular tariff is
[
 \boxed{\max_{T\ regular}|\Delta d|=8\lfloor k^2/3\rfloor}.
]
Compared with the unrestricted bound, it loses exactly two diamonds when m≡2 or4 mod6 and none when m≡0 mod6. This is quadratic in n, while the peer's [one-triangle DRT tariff](https://github.com/eliottcassidy2000/each-problem/commit/981970d0e507a8e2e89b7588c14027ee7fd5591e) has |Delta d|=3m/2, a linear special case. Checked all 4,233 fixed cyclic-triangle founders through order six and the constructive regular extremizers at all 39 odd n=3..79.

## 3. The proposed octonion wall is already at six, even with strong founders

The following two six-site tournaments (outgoing row bit masks) are strong:
```
[32,17,51,7,9,26]
[32,17,51,7,41,10]
```
They differ by just one arc, with named scores differing by swapping the endpoint values; sorted scores both (1,2,2,3,3,4). The complete 4-deck (transitive, triangle with source, triangle with sink, strong) is (3,3,3,6) on both. All smaller decks agree by incidence double counting. Yet the skew characteristic polynomials are x^6+15x^4+63x^2+49 and x^6+15x^4+63x^2+81. Their sixth traces are -1374,-1566; eighth traces 9606,13446. If desired relabel to match named scores. All boards through n=5 have their complete skew polynomial determined by order and the 4-deck (coefficients only at x^n,x^(n-2),x^(n-4); for n<=4 the full <=4 deck includes the tournament itself). This proves the first split of tr(S^8) from the full <=4 deck is **exactly six**, not nine. It does not require constructing a genuinely full-support degree-eight invariant, since the trace contains repeated-vertex walks as well as eight distinct vertices.

## 4. Peer circulant second energy class: exact next spectral moment

The peer's [sharp second energy gap](https://github.com/eliottcassidy2000/each-problem/commit/bbbd256ec4d986fe2e67f2ec2b9b9ac7f82abf7f) and [equality class](https://github.com/eliottcassidy2000/each-problem/commit/0d1304d0f98d71695a30630627550cab7b022c46) single out I={1,...,m} and J={1,...,m-1,m+1}, for p=2m+1 prime >=7. Their next even spectral moment has an exact formula independent of enumeration:
[
 \sum_j |\lambda_j(I)|^6-\sum_j |\lambda_j(J)|^6=16p(p^3-67p+234).
]
Here lambda_j are the imaginary eigenvalues of the skew sign matrix. For j odd (1,3,...,p-2), put x=pi*j/(2p). The interval eigenvalue is i mu with mu=cot x: sum the finite sine progression (cos(theta)-(-1)^j)/sin(theta), theta=2x. The single replacement m→-m changes mu by -4 sin(theta)=-8mu/(1+mu²). The other nonzero eigenvalues are negatives, and the zero eigenvalue is unchanged. Thus over the full shifted grid x_j=(2j+1)pi/(2p), j=0,...,p-1, including pi/2, write r=sin²x. The sixth-moment loss integrand is
[
 (1-r)^3 r^{-3}(1-(1-8r)^6)
=262144r^6-983040r^5+1437696r^4-1046528r^3+412608r^2-95088r+13264-1104/r+48/r^2.
]
For 0<=t<=6<p, the sum of r^t is p binom(2t,t)/4^t by finite Fourier orthogonality. The sums r^-1 and r^-2 are p² and p²(p²+2)/3: differentiate the cotangent identity sum cot(x+j*pi/p)=p cot(px) once and then twice more at x=pi/(2p), using (csc²x)''=6csc⁴x-4csc²x. Substitution gives the stated polynomial. It is positive for p>=7 (the cubic is increasing there and takes 108 at 7). Thus the exact sixth skew moment loss is positive, complementing the convex difference-count gap, without implying any ranking of Hamilton runner-ups. Exact integer matrix-power checks for 21 primes 7..97.

Three archive roots, read as lenses rather than proof imports:
- [Centered AP perspective mirror](https://github.com/eliottcassidy2000/math/commit/2f81fe65abc3ee56430244a361270e5102388625): cancellation of mirrored types gives the triangle-port row-sum balance, without implying a bound on runner clearance.
- [Mixed-sign degree-four Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179): a mixed-sign observer can be extremized by preserving the literal support; here the determinant of the two named ports yields an exact sign, not a Hamilton Walsh positivity claim.
- [Difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): single spectral or coverage read does not detect all named topology; our strong six-board collision separates eighth trace even after every four-card is counted.

## Exact replay (small-order triangle flips and joint deck collisions)
```python
import numpy as np,itertools as it
from collections import Counter
from math import comb
for n in range(3,7):
 P=list(it.combinations(range(n),2)); B=np.array(list(it.product([-1,1],repeat=len(P))),dtype=np.int64)
 S=np.zeros((len(B),n,n),dtype=np.int64)
 for z,(i,j) in enumerate(P):S[:,i,j]=B[:,z];S[:,j,i]=-B[:,z]
 # Directed triangle flip (0,1,2) cyclic forward only; by labels no loss of scope.
 C=S[(S[:,0,1]==1)&(S[:,1,2]==1)&(S[:,2,0]==1)]
 D=C.copy();D[:,:3,:3]*=-1
 def diamond(X):
  y=np.zeros(len(X),dtype=np.int64)
  for a,b,c,d in it.combinations(range(n),4):y+=(abs(X[:,a,b]*X[:,c,d]-X[:,a,c]*X[:,b,d]+X[:,a,d]*X[:,b,c])==3)
  return y
 delta=diamond(D)-diamond(C);pred=np.zeros(len(C),dtype=np.int64)
 for x,y in it.combinations(range(3,n),2):
  ux=C[:,:3,x];uy=C[:,:3,y]
  det=sum(ux[:,a]*uy[:,b]-ux[:,b]*uy[:,a] for a,b in [(0,1),(1,2),(2,0)])
  pred+=C[:,x,y]*det//2
 assert np.all(delta==pred)
 assert max(abs(delta))==2*((n-3)**2//3)
 reg=C.sum(2)==0
 if n%2:
  r=delta[reg.all(1)];assert len(r) and max(abs(r))==8*(((n-3)//2)**2//3)
 # actual full 4-card census, plus all ordinary score data (extra)
 deck=np.zeros((len(B),4),dtype=np.int64)
 for quad in it.combinations(range(n),4):
  cyc=np.zeros(len(B),dtype=np.int64)
  for i,j,k in it.combinations(quad,3):cyc+=(S[:,i,j]==S[:,j,k])&(S[:,j,k]==S[:,k,i])
  scores=(S[:,quad][:,:,quad].sum(2)+3)//2
  deck[:,0]+=cyc==0
  deck[:,1]+=(cyc==1)&(scores.max(1)==3)
  deck[:,2]+=(cyc==1)&(scores.min(1)==0)
  deck[:,3]+=cyc==2
 K=S@S; K2=K@K; tr8=np.einsum('bij,bij->b',K2,K2);allsc=np.sort((S.sum(2)+n-1)//2,axis=1)
 seen={};w=None
 for i in range(len(B)):
  key=tuple(deck[i])+tuple(allsc[i])
  if key in seen and tr8[seen[key]]!=tr8[i]:
   j=seen[key];w=(j,i,key,int(tr8[j]),int(tr8[i]));break
  seen[key]=i
 print(n,'flips',len(C),'max',int(max(abs(delta))),'tr8 witness',w)

```

No unrestricted Chan–Pak, Szele or Hamilton extremal result. The new finite census witness and all-order sharp triangle-flip bounds concern only skew spectral statistics.
