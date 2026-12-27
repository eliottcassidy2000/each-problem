from fractions import Fraction as F
from math import lcm,gcd
def cut(L,w,l):
 out=[]
 for a,b in L:
  for j in range(int(a*w)-1,int(b*w)+1):
   x=max(a,(j+l)/w);y=min(b,(j+1-l)/w)
   if x<y:out.append((x,y))
 return out
def cover(L,w,l):
 for a,b in L:
  u=w*b-l;v=w*a+l
  if -((-u.numerator)//u.denominator)>v.numerator//v.denominator:return False
 return True
def norm(t):return min(t%1,(-t)%1)
def literal():
 l=F(1,13);L=[(F(0),F(1,2))]
 for v in range(1,11):L=cut(L,v,l)
 B=int(F(66,91)/max(b-a for a,b in L))
 nv=nw=nx=0;hits=[];wild=[]
 for v in range(11,B+1):
  J=cut(L,v,l);nv+=1
  assert J
  C=int(F(44,117)/max(b-a for a,b in J))
  for w in range(v+1,C+1):
   K=cut(J,w,l);nw+=1
   if not K:wild.append((v,w));continue
   D=int(2*l/max(b-a for a,b in K))
   m=1
   for q in (11,12):
    if v%q and w%q:m=lcm(m,q)
   for x in range((w//m+1)*m,D+1,m):
    nx+=1
    if cover(K,x,l):hits.append((v,w,x))
 exp={tuple(sorted((11,12*k,w))) for k in range(2,6) for w in (13,25)}|{(11,24,38)}
 assert set(hits)==exp and wild==[(11,12)]
 print('literal',B,nv,nw,nx,'wild',wild,'hits',hits)
def mixed():
 l=F(1,13);n=0
 for R in range(132,3961,132):
  for V in range(1,5*R+1,2):
   if V%3==0:s,sign,rad=1,1,F(7,780)
   elif V%12 in (1,11):s,sign,rad=5,-1,F(1,780)
   else:s,sign,rad=1,1,F(7,780)
   t=F(s,12)
   a=t+sign*l/R;b=t+sign*min(rad,(1-l)/R)
   J=[(min(a,b),max(a,b))]
   L=cut(J,V,2*l)
   assert L,(R,V,s,J)
   x=sum(L[0])/2
   assert min(norm(j*x) for j in list(range(1,11))+[R])>l
   assert norm(V*x)>2*l
   n+=1
 print('mixed parity-sheet interval checks',n)
 for pair,t in [((12,22),F(11,24)),((22,23),F(1,12)),((22,35),F(1,12))]:
  assert min(norm(v*t) for v in list(range(1,11))+list(pair))==F(1,12)
 print('three retained one-offscale witness controls pass')
if __name__=='__main__':literal();mixed()
