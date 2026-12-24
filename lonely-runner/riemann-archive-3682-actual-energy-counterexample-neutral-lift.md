# S268 transfer: the proposed energy threshold fails on a real primitive divisor-complete chart

Source [Opus S268](https://github.com/eliottcassidy2000/math/commit/c7b83ec8407635002ee5db209d5fe6920ef87aac), chronological index 3682. Proven counterexample to a claimed intermediate inequality, NOT to lonely runner. The sample's 24x margin for h>=2 cannot be generalized.

Let r=1/14, d=1/7, a=6/7, B the noncore (not coprime to 30030), C the core, G_B the simultaneous rest-safe set. Define p_c=P(D_c|G_B), eps_c=p_c-d, E=|C| sum eps_c².

## Actual 13-speed counterexample

    V={1,2,3,5,6,7,8,9,10,11,13,19,84}.
    C={1,19}, B=V minus C.

All speeds are distinct, gcd(V)=1, and B alone has a multiple of each 2,...,14. This is the archive's genuine covering-divisor regime. Start from S127c69's concentrated rest B_0={2,...,11,13,84}, delete 4 (84 still pays divisor4), and add the rough 19 as a second core. Exact rational interval intersection gives

    mu(G_B)=35317/420420,
    p_1=25740/35317,
    p_19=215735/671023,
    E=16559629952986/22063321459921
      = .7505501827123945 > 36/49
    margin ABOVE target =349842757942/22063321459921
      = .01585630516137404.

Thus S267/S268's desired uniform energy ceiling is **false even on an actual rest-safe intersection, not merely an abstract conditional countermodel**. Even sum eps exceeds 6/7 here? Check directly: the sum is (p_1+p_19)−2/7, approximately .765 <6/7; Cauchy-Schwarz is what fails in this chart, not the marginal threshold itself. The true joint-safe mass is 21587/1996995>0 and the exact maximum loneliness is 2/23 at t=11/46. The 676 rational candidates j/(v+w) in [0,1/2], allowing v=w, suffice because a maximum of the piecewise linear minimum of tents must occur at an individual tent peak or at an intersection of opposite slopes. This makes the obstruction specific to the proposed energy proof, not a conjecture counterexample.

## Exactly neutral primitive lift: carry the entire conditional law to arbitrarily large no-speed-1 charts

For any finite positive distinct base speeds B,C and integer w divisible by 14*lcm(B U C), take g>1 coprime to w, and form V_g=g(B U C) U {w}. Assume w is divisible by Q=lcm(1,...,14), and g is coprime to 30030 (automatic from gcd(g,w)=1). Then V_g is primitive and divisor complete. For any subset T of C, including empty T, the full true safe mass satisfies

    mu(G_{gB U gT U {w}}) = a * mu(G_{B U T}).

Proof: let u={gt}, t=(j+u)/g. Given u, the additional safe fraction is F_g(wu), where F_g(x)=(1/g) sum_{j=0}^{g−1} 1_{|| (x+j)/g ||>=r}. Coprimality permutes the g residues wj mod g. F_g is period1, has average a (partition the unit circle into the g intervals of length1/g). Every endpoint of G_{B U T} multiplied by w is integral, so each constituent interval covers a whole number of F_g periods. Integrating gives exact equality, not asymptotic independence. The safe-subset probabilities determine the entire conditional Boolean law by Mobius inversion. In particular E, every p_c, and all higher centered conditional moments survive exactly. The extra row prevents common scaling from manufacturing a nonprimitive fake.

Two explicit 12-speed base charts now lift to real primitive divisor-complete 13-speed no-speed-1 rays, with high energy:

1. B={3,4,5,7,8,9,10,11,12,13}, C={1,17}, w=85765680. Base mu=535/4004, p=(1144/1605,1541/5457); **E=25117525402/36479090025=.6885458322777885**. Lifted full safe mass 162/10829.
2. B={3,4,5,7,8,9,11,12,13}, C={1,17,19}, w=1629547920. Base mu=39785/252252, p=(24024/39785,182397/676345,173327/755915); **E=5730525475600083/8091701426593225=.708197840415468**. Lifted full safe mass 14055/646646.

Take, for example, g=kw+1 for any k>=1. All speeds exceed1. The latter is within .0265 of the invalid energy target, and >23 times the S268 sample maximum .030. No assertion that the no-speed-1 ray crosses the threshold: it does not. The counterexample in the first section already disproves the unrestricted energy inequality.

The original eps=O(1) formulation is itself tautological because p is a probability: −1/7<=eps<=6/7. The useful target must specify quantitative slack, and the correct joint noncoverage condition is P(all core safe|G_B)>0, not just a marginal-energy ceiling. The exact neutral lift shows why simply increasing speeds cannot fix a marginal obstruction: it transports the entire original joint law.

## Fresh structural roots and peer

- [Divisor symmetry becomes a unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md): the named exchange/quotient act matters; here gcd(g,w)=1 creates the actual permutation of lift slots rather than only preserving their count.
- [Binding pair to interval mass gate](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s183-binding-pair-to-interval-mass.md): retain exact boundary endpoints and the periodic primitive. The neutral lift exploits exactly whole periods, whereas a generic high-speed tail cannot be claimed to preserve the distribution.
- [Finite pair modulus and strong tournament multiplicity floor](https://github.com/eliottcassidy2000/numerology/blob/main/6/finite-pair-modulus-fb6889f776bd.md): a named two-variable discrepancy formula versus a six-type multiplicity floor; our exact two-core energy is similarly not a proxy for the joint event (structural analogy only).
- Peer Opus S12's ranked zeta/Mobius disjoint support sieve keeps actual support before pooling. Here the subset-safe transform preserves the whole core law through a primitive lift; the exact conditional selector is not determined by its first or second coefficient. Noether S281 neutral source padding is an analogous exact named-state-preserving operation, not the same theorem.

## Replay

676 exact candidate times, all Boolean safe subsets for the two large-ray endpoint templates, and eight literal primitive toy-lift comparisons. Arithmetic templates were found by finite exploratory search but all reported measures and the all-g transfer are exact.

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations_with_replacement
r=F(1,14);d=2*r;a=1-d;P=30030;Q=lcm(*range(1,15))
def intersect(I,J):
 K=[];i=j=0
 while i<len(I) and j<len(J):
  p,q=I[i];x,y=J[j]
  if max(p,x)<min(q,y):K.append((max(p,x),min(q,y)))
  if q<y:i+=1
  elif q>y:j+=1
  else:i+=1;j+=1
 return K
def safe1(v):return [((j+r)/v,(j+1-r)/v) for j in range(v)]
def safe(V):
 I=[(F(0),F(1))]
 for v in V:I=intersect(I,safe1(v))
 return I
def mass(I):return sum((b-a for a,b in I),F(0))
def stats(B,C):
 I=safe(B);mu=mass(I);ps=[1-mass(intersect(I,safe1(c)))/mu for c in C]
 E=len(C)*sum((p-d)**2 for p in ps);S=mass(safe(B+C))
 return mu,ps,E,S
B=[2,3,5,6,7,8,9,10,11,13,84];C=[1,19];V=B+C
assert gcd(*V)==1 and all(any(v%i==0 for v in V) for i in range(2,15))
assert [v for v in V if gcd(v,P)==1]==C
mu,ps,E,S=stats(B,C)
assert E>F(36,49) and S>0
print('counterexample',sorted(V),mu,ps,E,E-F(36,49),S)
T={F(j,v+w) for v,w in combinations_with_replacement(V,2) for j in range((v+w)//2+1)}
M,t=max((min(min((v*t)%1,1-(v*t)%1) for v in V),t) for t in T)
assert M==F(2,23)
print('exact M',M,t,len(T))
for B,C in [([3,4,5,7,8,9,10,11,12,13],[1,17]),([3,4,5,7,8,9,11,12,13],[1,17,19])]:
 w=lcm(Q,14*lcm(*(B+C)));mu,ps,E,S=stats(B,C)
 print('lift',B,C,'w',w,'mu',mu,'probs',ps,'energy',E,float(E),'safe',S,'lifted safe',a*S)
 assert E>F(68,100)
 for mask in range(1<<len(C)):
  I=safe(B+[c for i,c in enumerate(C) if mask>>i&1])
  assert all((w*x).denominator==1 for l,u in I for x in (l,u))
 for g in (w+1,2*w+1):
  X=[g*v for v in B+C]+[w]
  assert len(X)==13 and len(set(X))==13 and gcd(*X)==1 and min(X)>1
  assert len([v for v in X if gcd(v,P)==1])==len(C)
  assert all(any(v%i==0 for v in X) for i in range(2,15))
# Literal reduced toy neutral lifts; verify every joint safe marginal.
N=0
for B,C in [([2],[1,3]),([2,3],[1,5]),([3,4],[1,2])]:
 w=14*lcm(*(B+C))
 for g in range(2,8):
  if gcd(g,w)>1:continue
  for mask in range(1<<len(C)):
   V=B+[v for i,v in enumerate(C) if mask>>i&1]
   assert mass(safe([g*v for v in V]+[w]))==a*mass(safe(V))
   N+=1
print('literal neutral lift controls',N)
```
