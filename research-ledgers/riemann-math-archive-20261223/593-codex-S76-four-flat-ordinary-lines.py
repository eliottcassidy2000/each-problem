from fractions import Fraction as F
from math import comb
b=F(1,7);s=1-b;eps=F(39,26756);target=F(1,686)
# Four-name rank-two block, all admissible profiles after triple-group exclusion.
g4a=1-4*b+6*b*b-(2*F(3,4)+2*F(1,2))*b*b
g4b=1-4*b+F(15,4)*b*b+(1-2*b)*b*b/2
g4c=(1-2*b+b*b/2)**2
assert min(g4a,g4b,g4c)==F(1,2)
# Outside 9, no four-line -> Kelly-Moser >=4 ordinary lines, <=10 triples.
# Outer four-line(s) isolated; all their triple charges <=54 per line.
charges=[17*((comb(9,2)-4)//3),54+2*17,108]
assert max(charges)==170
def cubic(k):
 return F(4*k-2,k*(k+1)),F(6,k*(k+1))
c2,c3=cubic(5)
A=1-9*b+c2*36*b*b
z=F(1,2)*A-c3*(84*b**3+F(2*max(charges),2744))
assert z>target>eps
print('block4 masses',g4a,g4b,g4c,'outside charge',max(charges),'full mass',z)
# Three-name block, outside ten. q collisions mod span; c named line contacts, p global parallels.
g3=1-3*b+3*b*b-F(3,4)*b*b
assert g3==F(121,196)
def limit(q,c,p):
 ans=[]
 for k in range(2,10):
  c2,c3=cubic(k)
  A=1-10*b+c2*(45-q+F(p,2))*b*b
  if A<0:continue
  H=g3*A+c2*(q-c-p)*b*b*(1-3*b)-c3*120*b**3
  ans.append(((H-target)*2744/(2*c3),k))
 return max(ans)
for q in range(6):
 print(q,[(c,limit(q,c,0)) for c in range(q+1)])
for q in range(1,6):
 print('parallel',q,[(c,limit(q,c,1)) for c in range(q)])
assert limit(5,0,0)[0]==F(310,3)
