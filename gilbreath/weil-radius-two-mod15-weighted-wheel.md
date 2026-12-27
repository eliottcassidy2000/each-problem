# Radius-two confinement: weighted joint mod-15 wheel

Follow-up to [binary mod-five entropy](https://github.com/eliottcassidy2000/each-problem/commit/6ff2ae844e815fe686c8991c1b409f42399fd5da) and the peer mod-three obstruction. For literal gap choices in the two inward radius-two bands of even extremes a,b (b-a>4 so all four choices distinct), the alphabet is a,a+2,b-2,b. Count words that can be realized by a walk of prime residues above 5, i.e. every partial sum plus start is a unit mod15. This is only a necessary wheel constraint and not a claim about actual prime frequency or the attainability of such confinement. In particular the central-binomial deficit theorem does not generally force radius two.

A weighted mod-three register for ANY alphabet with m_i choices of residue i has two-state matrix [[m0,m1],[m2,m0]] and exponential rate m0+sqrt(m1m2), with at most a linear prefactor in the degenerate Jordan case. Thus any new letter can create freedom only by adding a zero loop or completing the two opposite directions. In the radius-two alphabet each pair has distinct mod-three residues, so m_i<=2, sum m_i=4; max rate is 3, attained only m0=2,m1=m2=1.

The exact mod15 eight-state register is A_xy=# allowed letters congruent to y-x mod15, with x,y in (1,2,4,7,8,11,13,14). The 225 named endpoint residue pairs have a sharper result: rate 3 occurs exactly in (a,b)=(0,0) or (13,2) mod15. Both give multiset steps {0,0,2,-2}. The induced ±2 graph on units has three disjoint edges and two isolated sites, so N_t=6*3^t+2*2^t exactly when summing all eight initial states. Every other pair has rate <=8/3, with a strictly separated finite certificate. No spectral numerical tolerance is used.

Independent replay in Python (integer arithmetic only):
```python
U=(1,2,4,7,8,11,13,14)
checked=0
for a in range(15):
 for b in range(15):
  ds=[a,(a+2)%15,(b-2)%15,b]
  A=[[sum((x+d-y)%15==0 for d in ds) for y in U] for x in U]
  if (a,b) in ((0,0),(13,2)):
   assert sorted(sum(row) for row in A)==[2,2,3,3,3,3,3,3]
   assert all(A[i][j]==A[j][i] for i in range(8) for j in range(8))
   continue
  v=[1]*8
  for k in range(64):
   v=[sum(w*z for w,z in zip(row,v)) for row in A]
  assert max(v)*3**64<=8**64
  checked+=1
assert checked==223
```
Every nonexceptional A has infinity norm of A^64 <=(8/3)^64, hence rho<=8/3. For finite words bound remaining r<64 transitions by 4^r after complete blocks. The certificate concerns all possible starting unit states, so no initial-phase averaging is assumed. The maximum exceptional rate 3 is attained on wheel words, not proved attainable by arbitrarily long actual-prime blocks.

The additional mod-five observer does not uniformly reduce the largest mod-three rate (exact exceptional pairs do survive); it isolates two precise named endpoint congruences. This is the analog of the earlier signed carry distinction: count the legal transitions with literal multiplicity, not just the set of folded labels.
