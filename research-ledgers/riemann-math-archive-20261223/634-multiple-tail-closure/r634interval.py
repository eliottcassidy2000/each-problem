from fractions import Fraction as F
from itertools import combinations
from math import floor
def bank(N,alpha):
 d=alpha/2
 S=sorted({F(0),F(1,2)}|{x for v in range(1,N+1) for k in range(v//2+1) for x in (F(k,v)+d/v,F(k,v)-d/v) if 0<x<F(1,2)})
 M=[sum(1<<i for i,(l,r) in enumerate(zip(S,S[1:])) if d<=v*(l+r)/2%1<=1-d) for v in range(1,N+1)]
 def longest(mask):
  best=F(0)
  while mask:
   start=(mask&-mask).bit_length()-1
   x=mask>>start
   length=(x^(x+1)).bit_length()-1
   best=max(best,S[start+length]-S[start])
   mask^=((1<<length)-1)<<start
  return best
 for r in range(2,7):
  k=13-r;best=F(1);witness=None;num=0
  for P in combinations(range(1,N+1),k):
   mask=(1<<(len(S)-1))-1
   for v in P:mask&=M[v-1]
   val=longest(mask)
   if val<best:best=val;witness=P
   num+=1
  # full circle may have a component crossing 1/2; use half-circle conservative bound
  j=floor((r-1)*alpha/(1-r*alpha));T=r*alpha*(j+1)
  print('alpha',alpha,'N',N,'r',r,'count',num,'min half-width',best,'witness',witness,'new K cutoff',T/best if best else None,'old',r*alpha/((1-r*alpha)*best) if best else None,flush=True)
bank(19,F(1,7))
bank(12,F(2,13))
