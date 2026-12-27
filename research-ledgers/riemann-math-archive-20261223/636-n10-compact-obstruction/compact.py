from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
import sys
N=int(sys.argv[1]) if len(sys.argv)>1 else 24
q=int(sys.argv[2]) if len(sys.argv)>2 else 9
D=F(1,q)
S=sorted({F(0),F(1,2)}|{x for v in range(1,N+1) for k in range(v//2+1) for x in (F(k,v)+D/v,F(k,v)-D/v) if 0<x<F(1,2)})
M=[sum(1<<i for i,(l,r) in enumerate(zip(S,S[1:])) if D<=v*(l+r)/2%1<=1-D) for v in range(1,N+1)]
B=[sum(1<<i for i,t in enumerate(S) if D<=v*t%1<=1-D) for v in range(1,N+1)]
ALL=(1<<(len(S)-1))-1;ALLB=(1<<len(S))-1
def comps(mask):
 out=[]
 while mask:
  s=(mask&-mask).bit_length()-1;x=mask>>s
  w=(x^(x+1)).bit_length()-1
  out.append((S[s],S[s+w]));mask^=((1<<w)-1)<<s
 return out
def bad_same(k,a,b):
 # k*a, k*b must both be inside same open danger tooth
 x=k*a;y=k*b
 j=(x+F(1,2)).numerator//(x+F(1,2)).denominator
 return abs(x-j)<D and abs(y-j)<D
def pointgood(k,mask):
 while mask:
  i=(mask&-mask).bit_length()-1
  if D<=k*S[i]%1<=1-D:return True
  mask^=1<<i
 return False
n=tail=checks=eq=0;isolated=[];fail=[];capmax=(0,None);prev=0
for W in range(q-1,N+1):
 for A in combinations(range(1,W),q-2):
  P=A+(W,);n+=1
  g=0;missing=1;mask=ALL
  for v in P:g=gcd(g,v);mask&=M[v-1]
  for h in range(2,q+2):
   if not any(v%h==0 for v in P):missing=lcm(missing,h)
  I=comps(mask)
  if not I:isolated.append(P);Kmax=q*W-1
  else:
   L=max(r-l for l,r in I)
   Kmax=min(q*W-1,(2*D/L).numerator//(2*D/L).denominator)
   capmax=max(capmax,(Kmax,P))
  tail+=max(0,(q*W-1)//missing-max(W,Kmax)//missing)
  for k in range((W//missing+1)*missing,Kmax+1,missing):
   if gcd(g,k)>1:continue
   checks+=1
   if any(not bad_same(k,a,b) for a,b in I):continue
   point=ALLB
   for v in P:point&=B[v-1]
   if pointgood(k,point):eq+=1;continue
   fail.append((P,k));print('FAIL',P,k,flush=True)
 print('W',W,'cores',n,'checks',checks,'tail raw',tail,'isolated',len(isolated),'eq point',eq,'fail',len(fail),flush=True)
print('isolated',isolated,'maxcap',capmax,'fail',fail)

def roof(V):
 cuts=sorted({F(i,v) for v in V for i in range(v//2+1)}|{F(1,2)})
 ans=F(0);w=[]
 for l,r in zip(cuts,cuts[1:]):
  A=[int(v*(l+r)/2) for v in V]
  z,i,j=min((F(v*(b+1)-u*a,v+u),i,j) for i,(v,a) in enumerate(zip(V,A)) for j,(u,b) in enumerate(zip(V,A)))
  t=max(l,min(r,F(A[i]+A[j]+1,V[i]+V[j])))
  val=min(min(v*t%1,1-v*t%1) for v in V)
  if val>ans:ans=val;w=[t]
  elif val==ans:w.append(t)
 return ans,w
for P,k in fail:print('exact failure',P,k,roof(P+(k,)),flush=True)
if (N,q)==(24,9):
 assert (n,checks,tail,eq)==(735471,45843,20482961,19)
 assert fail==[((1,2,3,5,6,7,8,9),30)]
 assert roof(fail[0][0]+(30,))[0]==F(4,37)
 P=fail[0][0]
 I=[(a,b) for a,b in zip(S,S[1:]) if all(D<=v*(a+b)/2%1<=1-D for v in P)]
 # Merge subdivisions caused by unrelated speeds.
 J=[]
 for a,b in I:
  if J and J[-1][1]==a:J[-1]=(J[-1][0],b)
  else:J.append((a,b))
 assert J==[(F(19,81),F(17,72)),(F(19,72),F(17,63))]
 assert all(any(a<=t<=b for a,b in J) for t in S if all(D<=v*t%1<=1-D for v in P))
 assert all(any(not bad_same(k,a,b) for a,b in J) for k in (10,20))
 assert all(bad_same(30,a,b) for a,b in J)
