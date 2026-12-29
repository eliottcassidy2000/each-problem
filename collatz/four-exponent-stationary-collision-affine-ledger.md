# Four-exponent stationary law: exact collision ledger and L² criterion

Extends [Hadamard's compressed max certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798515974085939) and the normalized ternary multiplicity martingale. Let mu be the stationary probability of the four equal-weight maps F_k(x)=(3x+1)/2^k, k=1,...,4, on the 3-adic units. Each map contracts by 1/3. Let M_r be the literal inverse path word count on unit residues mod 3^(r+1); mu_r(y)=M_r(y)/(2*4^r). Define C_r=sum mu_r(y)^2 and D_r=sum mu_r(y)mu_r(4y+1), taking the mass off units as zero.

**Exact collision recursion.** For independent stationary X,Y, equality mod 3^(r+2) requires the two outer k of the same parity. Four of the eight ordered choices have equal k, reducing to equality of their preimages mod 3^(r+1); the other four have exponent difference 2, reducing to the affine pair y=4x+1 or its inverse. Hence
```
C_(r+1)=(C_r+D_r)/4.
```
For integer sums S_r=sum M_r², T_r=sum M_r(y)M_r(4y+1), this is S_(r+1)=4(S_r+T_r). In particular define E_r=2*3^r*C_r, the squared L2 norm of the cylinder density relative to Haar units. Conditional expectation gives E_r nondecreasing; therefore D_r/C_r>=1/3 exactly. Cauchy on the two unit residue shores gives D_r<=C_r/2 since 4y+1 is a unit only on y≡1 mod3 and lies on the other shore.

**A sharp analytic target.** The martingale convergence theorem gives mu an L2 Haar density iff sup_r E_r<infinity. By the exact recursion,
```
E_(r+1)/E_r=1+(3/4)(D_r/C_r-1/3).
```
The parenthesized excess is nonnegative and <=1/6. Consequently L2 density is equivalent to summability of the excess, not merely D_r/C_r -> 1/3. This reduces the second-moment problem to one named affine seam. No uniform upper bound is asserted.

**Full affine ledger.** For a dyadic unit A and dyadic B (rationals in Z[1/2]), let C_r(A,B)=Pr(Y=A X+B mod 3^(r+1)). Condition outer k,l; valid pairs satisfy A*2^(l-k)+2^l B-1==0 mod3, and
```
C_(r+1)(A,B)=(1/16) sum_valid C_r(A*2^(l-k), (A*2^(l-k)+2^l B-1)/3).
```
This follows by substituting X=F_k(U),Y=F_l(V) into the congruence, then dividing by 3. The initial C_0(A,B) is a two-sign count divided by 4. In particular the next D expands in exactly four affines (2,1),(8,5),(1/2,1/2),(2,3). It is an exact rational-state transfer, not independent sampling of descendant pairs. A bounded potential on these labels that makes the normalized excess summable would solve the L2 question; Hadamard's max-certificate already gives a distinct near-full Frostman lower dimension.

**Finite exact replay.** At r=14, integer S=40620202676,T=13583596086, E=1.348124182933182... . At depth 0,1,2,3 the E values are 1,1.125,1.1953125,1.2392578125. Reproduce with M=[0,1,1] and at each step K[y]=sum_{k=1}^4 M[((2^k*y-1)/3) mod L] for integral quotients, y unit, L=old modulus. This gives the following final rows:
```
r    S            T
10   49853152     16790346
11   266573992    89543870
12   1424471448   477556209
13   7608110628   2546940041
14   40620202676  13583596086
```
All are below 2^53 and the sums are exact integers. The ratio appears to approach 1/3, but finite evidence does not prove summability or absolute continuity. This concerns the stationary 3-adic process, not integer Collatz convergence.
