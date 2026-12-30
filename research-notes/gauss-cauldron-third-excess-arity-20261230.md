# The third excess in the restricted cauldron clocks
Source: https://github.com/eliottcassidy2000/proven-conjectures/commit/92b8568b714ca78de070f56a573786869c428e7f; same notation as its necessity proof.
For one witness with a,b odd/even ingredients, r=a+b≥2 and target parity τ, the residue equation implies a≡τ mod2, floor(a/2)+b≡1−τ mod2. Consequently its exact price defect is 3a+2b−6−τ=4z, where z=(r+floor(a/2)−3)/2 is a nonnegative integer. z=0 exactly for AA,ABB,BBB; any arity≥4 costs ≥1. Total z gives d=3p+2q−6k−t=4z. Put δ=27N−98k−σ(16−13e). Retaining the exact term in the completed-square proof gives
δ ≥ 104z + (27/k)(||v−kw+σL_e/2||²−(1+2e)/8).
For nonexceptional T, δ(T)≤39 since the preceding step fails and increments are 27±13. δ(T+2)≤93, and even adding 81/8 cannot reach 104. The exceptional strict k=2,4 have δ(T+2)=50,70. Thus no optimal packing or packing through TWO extra moves uses a witness of arity≥4 (earlier times embed in T+2).

At T+3, nonexceptional k≥11 have δ≥104 only on (c,r,δ,e)=(0,2,104,1),(0,9,106,0),(0,13,106,1),(0,25,104,0),(1,8,104,1),(1,12,104,0),(1,19,106,1),(1,23,106,0), r=k mod27. All have δ≤107; others cannot pay 104 after the error (<1). At δ=104, retain the named integer condition: set Y=108(v−kw+σL_e/2). Its squared norm must be ≤1458(1+2e). The four δ=104 rays have respective minimum squared norms 27702,24786,27702,48114, versus caps 4374,1458,4374,1458, as checked by scanning p,q within ±4 of their centers (any candidate under cap has |Y_i|≤67); t=3p+2q−6k−4. Periodicity follows by shifting v by (39,26,7,20) when k increases by27. For k≤10 direct enumeration under the original inequalities with d=4 leaves only strict k=4 and9. For every k, δ plus error is <208 at T+3, so two high arities are impossible.

Thus at T+3 only strict r=9,13, handicap r=19,23, and strict k=4 can possibly contain a high arity. This is a necessary condition, not yet a construction on the four rays. The strict k=4 case actually occurs at N=18 with disjoint [1,2,6,17]→26, [5,25]→30, [9,10,14]→33, [13,21]→34. This proves the uniform two-extra exclusion sharp.

Exact replay (Python):
```python
def T(k,c):
 if c==0 and k in (2,4): return {2:7,4:15}[k]
 N=max(1,98*k//27-2)
 while 27*N<98*k+(2*c-1)*(16-13*(N%2)): N+=1
 return N
rows=[]
for c in range(2):
 for r in range(1,28):
  k=r+27;N=T(k,c)+3;e=N%2;s=2*c-1
  d=27*N-98*k-s*(16-13*e)
  if d>=104: rows.append((c,r,d,e))
assert rows==[(0,2,104,1),(0,9,106,0),(0,13,106,1),(0,25,104,0),(1,8,104,1),(1,12,104,0),(1,19,106,1),(1,23,106,0)]
for c,r,d,e in rows:
 if d!=104: continue
 k=r+27;s=2*c-1
 for p in range(39*k//27-2,39*k//27+4):
  for q in range(26*k//27-2,26*k//27+4):
   t=3*p+2*q-6*k-4
   Y=(108*p-156*k+27*s,108*q-104*k,108*t-28*k+27*s*(2*e-1),108*(k-t)-80*k-54*s*e)
   assert sum(y*y for y in Y)>1458*(1+2*e)
small=[]
for c in range(2):
 for k in range(1,11):
  N=T(k,c)+3;e=N%2;s=2*c-1;A=(N-s*e)//2;B=(N+s*e)//2
  for t in range(k+1):
   for p in range(A-t+1):
    for q in range(B-k+t+1):
     if p+q<2*k or (p-t)%2 or 3*p+2*q!=6*k+t+4: continue
     if 2*(p*p+q*q+t*t+(k-t)**2)<=4*(A*t+B*(k-t))-s*(p-t): small.append((c,k,p,q,t))
assert small==[(0,4,7,4,1),(0,9,14,9,2)]
```
Independent JS replay confirmed the integer bank. No shared-pool minimax claim.