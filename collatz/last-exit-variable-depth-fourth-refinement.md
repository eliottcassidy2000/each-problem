# Variable-depth refinement of the conditional last-exit antichain

Extend [one-generation antichain](https://github.com/eliottcassidy2000/each-problem/commit/4864c88d53711ae66171df0eacf4bae744420f1a) and Euler's two-generation update. Keep the same escape-ray, cutoff R≥4, finite high-prefix correction and UniformLowLandingLowerBound hypotheses. The new contribution is a physical guard, not any assumption that unrestricted inverse refinement stays above R.

For unit y, define F_0(y)=1 and F_j(y)=max(1,Σ_f 3·2^-f F_(j-1)((2^f y−1)/3)), summed over positive fertile exponents with unit integral child. As before finite truncations approximate this lower bound on reciprocal weights of an incomparable physical bank. F_j lives on units modulo 3^(j+1) by the period of 2 modulo 3^(j+1). For odd off-ray initial exponent e≥3, take d=2 subsequent generations when e=3, and d=3 when e≥5. Indeed f≥1 gives child+1≥(2/3)(parent+1). After initial e and any k≤d later steps, the state is ≥(2/3)^k(2^e z+2)/3−1. For e=3,d=2 this is (32z−19)/27>R if integer z>R. For e≥5,d=3 it is at least (256z−65)/81>R. Every intermediate ancestor also exceeds R. Incomparability is preserved by replacing disjoint leaves, and positive finite approximants stay off the ray.

The uniform reciprocal coefficient W is the initial e=3 contribution using F2 plus the geometric rail of all e≥5 odd fertile using F3. It is periodic modulo 243. Exact minimum at z=152 mod243 among the 81 z≡2 mod3:
```
W = 395268061723320243572034410575966854086713361268247922623234359110/3294770267916288943795516251550409761630016061893197856117659982733
  = 0.11996832239635923...
```
The conditional landing coefficient 2(1+2W)/3 improves to 0.8266244298618124... from Euler's 0.82636884545... . This multiplies c/(R+1) under the existing hypotheses. The older 2-generation minimum is independently reproduced: 3847802751962329498/32124819513409084827.

Exact Python integer replay:
```python
from fractions import Fraction
D=[1]; F=[{1:1,2:1}]
for j in range(1,4):
    mod=3**(j+1); T=2*3**j; rail=2**T-1
    D.append(D[-1]*rail); m={}
    for y in range(1,mod):
        if y%3==0: continue
        S=0
        for e in range(1,T+1):
            u=(pow(2,e,mod)*y-1)%mod
            if u%3==0 and u%9: S+=3*2**(T-e)*F[j-1][u//3]
        m[y]=max(D[j],S)
    F.append(m)
R=2**162-1; den=8*R*D[3]
values=[]
for z in range(2,243,3):
    u=(8*z-1)%243
    S=3*F[2][(u//3)%27]*(D[3]//D[2])*R if u%9 else 0
    for e in range(5,166,2):
        u=(pow(2,e,243)*z-1)%243
        if u%3==0 and u%9: S+=3*2**(165-e)*F[3][u//3]
    values.append((Fraction(S,den),z))
print(min(values))
```
The e≥5 rail runs from e=5 to 165 inclusive and repeats with factor 2^-162. This uses a bound on every physical intermediate state, not just on the final residue; deeper refinements can be applied only with an analogous height guard. No unrestricted density or convergence conclusion.
