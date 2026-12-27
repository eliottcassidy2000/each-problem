from math import factorial
from fractions import Fraction as F
n=13
K0=13376
assert K0%2==0 and F(39,K0+2)<F(1,343)
C=factorial(11)*K0**11
D=28*C*C
K1=78*D**3
B=26*K1*C*C
assert K1%2==0 and F(39,K1+2)<F(1,2*D**3)
assert B>factorial(12)*K0**12
print('K0',K0,'C digits',len(str(C)),'K1 digits',len(str(K1)),'B digits',len(str(B)))
print('B',B)
