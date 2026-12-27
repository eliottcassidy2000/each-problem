from fractions import Fraction as F
from itertools import permutations
from math import floor,ceil

def f(x):
 x%=1
 return x*(1-x)/2
def formula(c):
 a=f(F(2*c-5,7));b=f(F(2*c-6,7));l=f(F(3*c-10,14))
 return F(1,98)+2*(a/c-b/(c-2)+l*(F(1,c-2)-F(1,c)))
def literal(c):
 L,U=F(3,14),F(2,7)
 return 2*sum(max(F(0),min(U,F(7*n+2,7*(c-2)))-max(L,F(7*n+5,7*c))) for n in range(c+1))
for c in range(3,1001):assert formula(c)==literal(c),c
assert formula(3)==F(2,21)
assert max((formula(c),c) for c in range(4,16))==(F(1,35),10)
assert F(1,98)+F(1,4*(16-2))<F(1,35)
assert F(1,98)-F(1,4*(27-2))>0
assert [c for c in range(3,27) if formula(c)==0]==[4,5,6,8,9,13]
# independent exact standoff checks via interval intersection for prechosen bound
# min sup-distance to a lifted target using pairwise intersection criterion
def standoff(c):
 D=(1,2,c);ans=F(1)
 for r in permutations((1,2,3)):
  for n1 in range(-1,2):
   for n2 in range(-1,3):
    for n3 in range(-1,c+1):
     h=[F(4*n+k,4) for n,k in zip((n1,n2,n3),r)]
     v=max(abs(D[j]*h[i]-D[i]*h[j])/ (D[i]+D[j]) for i,j in [(0,1),(0,2),(1,2)])
     # ensure t in [0,1]
     v=max(v,*[-h[i] for i in range(3)],*[h[i]-D[i] for i in range(3)])
     ans=min(ans,v)
 return ans
for c in range(4,81,4):assert standoff(c)==F(1,2*(c+2))
print('998 exact shear mass comparisons; AP max',formula(3),'second',formula(10),'zero list 4,5,6,8,9,13')
print('20 exact standoff comparisons; standoff c=80 =',standoff(80))
