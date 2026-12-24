from fractions import Fraction as F
def ln(x):
    t=(x-1)/(x+1)
    lo=2*sum(t**(2*i+1)/F(2*i+1) for i in range(40))
    return lo,lo+2*t**81/(81*(1-t*t))
def div(a,b):
    return a[0]/b[1],a[1]/b[0]
l2=ln(F(2));l3=ln(F(3));z=ln(F(329,200));lam=ln(F(3706303,1000000))
f=tuple(x/2 for x in div(lam,l2));vs=div(z,l3)
s=((f[0]-vs[1])*F(24,13),(f[1]-vs[0])*F(24,13));th=div(l3,l2)
if not (s[1]<F(908175,10**6) and F(11,24)*(th[1]-1)<F(13,24) and F(11,24)*s[1]<vs[0]):
    raise ValueError("scalar inequality failed")
print(float(s[0]),float(s[1]),float(vs[0]),"PASS")
