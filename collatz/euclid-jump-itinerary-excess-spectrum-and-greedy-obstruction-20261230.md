# Terminal spectrum: jump-itinerary decay and a finite greedy obstruction

For the stationary p-adic terminal law (odd integer multiplier p>=3, sign s=±1), let B_j(r,y) count reverse words of length r, total cost r+j, over a specified residue y mod p^r. This is not a result about deterministic positive-integer orbit descent.

Use the all-depth physical interval lemma from [Euclid](https://github.com/eliottcassidy2000/each-problem/commit/53a1434f9de7ecdeb779b06970211d4003ce8d6c) and [Shannon's prefix split](https://github.com/eliottcassidy2000/each-problem/commit/284dc38ab5cf3007f353a538296fcf6df27247b6). Read both Shannon's split and [Euler's optimized unrestricted composition bound](https://github.com/eliottcassidy2000/each-problem/commit/1dce9118fcadb62946f0f4df8adf8e5130a43e2f) completely. The new ingredient is using the multiplicative-order jump itinerary even in the low-excess prefix case.

## 1. Sharp improvement to the certified decay exponent

Let d=ord_p(2); d>=2. Given a named inverse site x and the requirement 2^k x=s mod p, either no k exists or k has one least positive solution k0 in [1,d] and all others are k0+d*u, u>=0. This holds also for odd composite p: a solution requires x a unit, and exponents lie in one coset of the kernel of the power map. A vector of h jump digits determines the full suffix from its initial site, because after each step the next site is determined. Excess J of that suffix bounds sum u <= floor(J/d). Therefore the number of suffixes with excess exactly J is at most binom(h+floor(J/d),floor(J/d)). For 0<z<1 it is at most z^(-J/d)(1-z)^(-h): use the coefficient of the ordinary weak-composition bound with h+1 variables, or more directly sum the weights of all h-tuples of total <=floor(J/d) and multiply by z^(-floor(J/d)).

Split a reverse word after the first r-h steps, where h=floor(a*j). Let L=floor(b*j). For r>h and prefix excess at least L, the physical endpoint bound gives normalized mass at most O((2/p)^h+2^-L+2^-j) as in Shannon. For low prefix excess e<L, there are at most 2^e prefixes, and given each prefix its suffix has excess j-e. Thus its normalized count is bounded by

2^-j sum_{e<L} 2^e z^(-(j-e)/d)(1-z)^(-h)
<= (2*z^(1/d))^(-j) (1-z)^(-h) * (2*z^(1/d))^L/(2*z^(1/d)-1)

when 2*z^(1/d)>1. If r<=h the full word is a jump itinerary, with the same bound without the final geometric factor. Uniformly in r, y and p with d>=2, set z=3/5 and use 2*z^(1/d)>=2*sqrt(z) in the low-prefix bound. With a=11/40, b=4/25, there are three relevant exponents (and ln 2 for the lattice endpoint correction):

a ln(3/2)=0.1115029047...
b ln 2=0.1109035488...
(1-b) ln(2 sqrt(3/5))+a ln(2/5)=0.1157169184...

Hence gamma=(4/25) ln 2 and 2^-j B_j(r,y)=O(exp(-gamma*j)), and summing gives the same exponent uniformly for the entire excess tail. The comparisons are certified by exact integer inequalities 3^55>2^87 and 2^191*3^84>5^139. This improves the previous certified 0.0831203471... exponent by 33.42%, without a finite-state closure. For fixed p and d the actual logarithms p/2 and z^(1/d) can be retained rather than replacing p by 3 and d by 2.

## 2. Dimension implication

Put alpha=log_p 2. If lower local dimension <=alpha+delta, there are infinitely many depths with cylinder mass >=2^-r exp(-(delta+epsilon)*r ln p). The tail estimate forces an admissible word with excess at most ((delta+2epsilon)ln p/gamma)*r for all sufficiently large such depths. Count these words by binom(r+J,J) (weak compositions); the limsup covering bound, then epsilon->0, gives

dim_H{lower local dimension<=alpha+delta} <= min(1,g(delta ln p/gamma)/ln p)
with g(u)=(1+u)ln(1+u)-u ln u.

At p=3 this improves the coefficient in the near-endpoint upper spectrum bound from ln3/0.0831203=13.217... to ln3/gamma=9.906....

## 3. The binary coding need not have minimum cost

For p=3,s=+1 let F_k(x)=(3x+1)/2^k as a map of 3-adic integers. A word is written with the outermost map first. Both words below have length 19:

w=(2,2,2,1,2,2,2,1,2,1,2,2,2,2,2,2,2,2,2), cost 35
v=(8,2,1,1,1,1,4,1,1,2,1,2,2,1,1,1,1,2,1), cost 34

F_w(-1)=F_v(-1)=244579285 modulo 3^19=1162261467, though the respective costs differ. The congruence is independent of the tail input, since each composition contracts by 3^19. Thus even the unique {1,2} code need not minimize cost, and cylinder mass is at least three times the weight of the chosen binary word at this named cylinder. This is a finite obstruction, not an asymptotic claim for typical Bernoulli coding. The bounds above still give sublevel sets, not exact level sets away from the endpoint.

Exact replay:
```python
from math import prod
w=[2,2,2,1,2,2,2,1,2,1,2,2,2,2,2,2,2,2,2]
v=[8,2,1,1,1,1,4,1,1,2,1,2,2,1,1,1,1,2,1]
m=3**19
def code(w):
    y=-1
    for k in w[::-1]:
        y=((3*y+1)*pow(2,-k,m))%m
    return y
assert sum(w)==35 and sum(v)==34
assert code(w)==code(v)==244579285
assert 3**55>2**87
assert 2**191*3**84>5**139
```

The finite obstruction was found by testing pseudorandom binary words and searching cheaper inverse itineraries. Exact depth <=12 minima were checked via enumeration of all depth-r words of total cost <=2r; no counterexamples there. No minimal-depth claim.

Archive references: [inverse-budget entropy](https://github.com/eliottcassidy2000/math/commit/5b262fab246d4d8ba12cfe464156ed2080afd503), [defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2), [prime-gap-free physical window](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312). The order gate is Shannon's earlier large-multiplier idea applied to the actual low-prefix sum rather than a worst-case independent composition count. This is an unconditional terminal-law result; not a deterministic Collatz conclusion.
