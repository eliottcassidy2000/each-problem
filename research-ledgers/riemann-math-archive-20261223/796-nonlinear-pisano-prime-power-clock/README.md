# Transfer 796 — all-height nonlinear Pisano clocks at 2, 3, 5 and 7

Source [kind-pasteur S128c100](https://github.com/eliottcassidy2000/math/commit/71d54bd8fc1150df722babf9250f7c039d99db98) and the actual [archived clock program](https://github.com/eliottcassidy2000/math/blob/6db40e64df6dec21c5bb7ab11d2d6ec6c6ef6a30/04-computation/jacobian_pisano_clock_kps_S128c100.py). The Fibonacci last-digit period is 60; the source's nonlinear period modulo 10 is 24. The lack of a simple toral split/inert rule across *different primes* does not preclude an exact prime-power law. Here are all-height rules at four primes and the exact decimal clock. All statements concern the specified integral polynomial map, not any claimed general Jacobian-conjecture resolution.

Use the literal F with u=1+xy, v=4+3xy:

```
F(x,y,z)=(u³ z+y²uv, y+3xu²z+3xy²v, 2x−3x²y−x³z).
```

Its determinant is −2, checked by exact symbolic differentiation. Let C(m) be its periodic core of residue states modulo m; π_F(m) the lcm of its cycle lengths on C(m). A finite functional graph's periodic core is the stable image under iterating the map, not the first image. Both core and period split over coprime CRT factors (the period is an lcm, cardinality a product).

## 1. The finite seeds

The exact residue census gives:

| prime p | core size at p | π_F(p) | core size at p² | π_F(p²) |
|---|---:|---:|---:|---:|
|2|2|1|6|1|
|3|15|12|405|72|
|5|17|24|2125|3720|
|7|40|24|13720|336|

At p=2 the two base core points are (0,0,0),(0,1,0); at mod 4 all six core points are fixed. At mod 16 the period is 4, at mod 32 it is 8. At odd primes the base core lifts smoothly: no p-power above a recurrent residue can be transient, since the derivative is invertible modulo p and each finite first-return map permutes all higher lifts. Thus |C(p^k)|=|C(p)|·p^{3(k−1)} for EVERY odd prime, even where no specific period formula is established.

For each listed odd prime, let L=π_F(p²). A single return measurement modulo p³ detects exact first growth:

```
p    L       a             F^L(a) mod p³
3    72      (0,2,0)       (9,2,9)
5    3720    (0,0,1)       (0,0,101)
7    336     (0,0,1)       (0,0,50)
```

All a reduce to the base core; every displacement is divisible by p² but not p³.

## 2. Exact odd-prime lift lemma

For an integral polynomial map with everywhere p-unit Jacobian determinant, p odd, let L=π_F(p²), and G=F^L. For every a reducing to the periodic mod-p core, G(a)≡a mod p². IN PARTICULAR DG(a)≡I mod p: G fixes all points in the p-adic first-digit fiber modulo p², and subtracting the equations at a and a+p e_j reads each Jacobian column.

If G(a)−a=δ has exact valuation e≥2 (minimum over coordinates), Taylor expansion gives, for j≤p,
G^j(a)−a≡∑_{i=0}^{j−1} DG(a)^i δ mod p^(e+2), because quadratic error is divisible by p^(2e)≥p^(e+2). As DG(a)≡I modp and p odd, the sum to p−1 is pI mod p². Thus G^p(a)−a≡pδ mod p^(e+2), of exact valuation e+1. For a displacement with valuation at least e this remains an at-least-e+1 bound. The derivative of G^p(a) is still identity modp by the chain rule because all points of the trajectory reduce to a. Induction proves the global period divides L·p^(k−2) for k≥2. If one a has e=2 initially, for G at the residue of this point the period modulo p^k is exactly p^(k−2) (it is a divisor of this power, and the previous power does not fix it). Since reduction of core onto the preceding core is surjective, π_F(p²) divides π_F(p^k); the quotient is a p-power and the witness forces equality.

Consequently, for all k≥2:

```
π_F(3^k) = 8·3^k
π_F(5^k) = 744·5^(k−1)
π_F(7^k) = 48·7^(k−1)
```

The same one-rung certificate works at any odd prime with determinant unit; no uniform across-prime formula is asserted.

### Where 31 enters the five-adic clock

This is a new linearized return order, absent from π_F(5). The mod-5 base cycles have lengths 1,2,6,8. The exact derivative orders of their first returns are 8,12,62,1 respectively. On the 6-cycle starting (0,3,0), the derivative is

```
[2 3 1]
[2 1 2]
[2 1 1]
```

with characteristic polynomial X³+X²+1 irreducible over F5 and order 62=2·31 in F125^×. In particular the affine first-lift map on this cycle is conjugate to its linear part (no eigenvalue one); it contributes periods 6 and 372. The return at (0,0,1) of length 8 has derivative identity, so its first-digit affine displacement can contribute 5. Exact census confirms the full 3720 lcm. The nonlinear clock introduces an actual irreducible cubic field frequency, rather than the quadratic 5-ramification giving Fibonacci's 20.

## 3. The singular dyadic core and its exact all-height period

On the two mod-2 recurrent points the Jacobian reductions are

```
(0,0,0): [0 0 1; 0 1 0; 0 0 0]
(0,1,0): [1 0 1; 0 1 0; 0 0 0].
```

The stable (invertible) subspaces have dimensions 1 and 2, respectively, and the restriction of either matrix to its own stable subspace is the identity. If a base cycle at any height has length ℓ, its lift to the next digit is an affine return map with linear part the ℓth power of the appropriate mod-2 Jacobian (the initial mod-2 residue is fixed). For any linear endomorphism over a finite field, split into invertible and nilpotent components; the affine map on the nilpotent component has exactly one recurrent point, its unique fixed point, while the affine invertible component is a permutation. Thus each recurrent state at height k has exactly 2 or 4 recurrent lifts under the respective base residue, and lift orders divide 2. It follows without assuming a global smooth center manifold that

```
|C(2^k)| = 2^(k−1)+4^(k−1), k≥1,
π_F(2^k) divides 2^(k−2) for k≥2.
```

For the lower bound we must keep the actual recurrent lift, not every residue point. Write C∞ for the inverse limit of the finite cores; its maps onto each finite core are surjective (any finite cycle has a recurrent lift by taking a cycle of its finite return map on the higher fiber). F is a bijection on C∞, levelwise. Choose a in C∞ reducing to (0,1,24) mod32. That point is in C(32) and F⁴(0,1,24)≡(16,1,24) mod32. Thus e=v₂(F⁴(a)−a)=4.

For every G=F^(4·2^j) the derivative mod4 at this point or any of its preimages in C∞ reducing to it mod4 is the same idempotent P. Indeed F fixes C(4), so the chain derivative at a mod4 is B^L where B=DF(a) mod4, L=4·2^j. Since B² mod2 is idempotent, for the integral lift C=B² write C²=C+2D, where C,D commute. Squaring gives C⁴≡C² mod4, hence B⁴ is idempotent mod4, and every such L has B^L=B⁴=P mod4.

Suppose δ=G(a)−a has exact valuation e≥4. Let b=G(a), and let a',b' be their unique G-preimages in C∞. They are congruent modulo 2^e because G is a permutation on that finite core. Their reductions modulo 4 are the same fixed residue as a. Taylor expansion at a' modulo 2^(e+2) shows δ≡P(b'−a') mod 2^(e+2) (P interpreted on divided differences, with 2^e factored out). Therefore δ/2^e mod4 is in im P. Apply Taylor at a again:

G²(a)−a = δ+DG(a)δ+O(δ²) ≡ 2δ mod 2^(e+2),

using P²=P. The valuation is EXACTLY e+1. Induct on j; the initial e=4 yields the full doubling lower bound for every k≥5, and the initial finite seeds cover k≤4. Thus

```
π_F(2^k)=2^max(0,k−2) for all k≥1.
```

The idempotent transport on the recurrent core is crucial: the usual invertible-derivative odd-prime argument cannot be blindly applied at 2.

## 4. Decimal clock and the connection to period 60

CRT now gives an exact all-height result, not a sampled 10-adic extrapolation:

```
π_F(10)=24,
π_F(10^k)= 3·31·5^(k−1)·2^max(3,k−2), k≥2.
|C(10^k)| = 17·5^(3(k−1))·(2^(k−1)+4^(k−1)).
```

Hence the periods are 24,3720,18600,93000,465000,4650000,...; after the fifth decimal rung each subsequent period multiplies by 10. Fibonacci's unimodular period 60 and the nonlinear period 24 separate at the first step, but both have an exact prime-power growth mechanism. At fixed odd p, core density is constant across p-powers, not a birthday-size law; at p=2 the core has two different stable dimensions, so the entire ambient map is emphatically not a permutation. The source's Lucas/Chebyshev identity is valid as an algebraic identity, not a conjugacy of these dynamical systems. No inference from this finite-ring model to the characteristic-zero Jacobian conjecture or to Collatz termination is made.

## 5. Archive and peer lenses

- [Top-digit affine translation lift](https://github.com/eliottcassidy2000/abstract-structures/commit/575ada6da86ad35cde3a31fd37344654e8c66f01) lifts spanning affine translations at odd primes. Here an analytic higher-return displacement lifts by p, with an exact primitive valuation; the singular dyadic register instead requires a projector and recurrent preimages.
- [Pisano divisor balance at 342 and prime 19](https://github.com/eliottcassidy2000/numerology/commit/ff98acc40b031018a3925accf516693fdfc7cc5b) separates full period from defective named return times. Our full period lcm similarly differs from a named cycle period, and 31 has a genuine derivative-order mechanism.
- [Nemenyi succession prime-power clocks](https://github.com/eliottcassidy2000/translations/commit/b89ff290fe2de8d1bbcd5a79d82bb79d710104de) use p-adic divided differences for factorial energy; here the Taylor divided difference is the physical dynamical displacement. Neither gives an absolute H selector.
- The [peer's mod-8 nonlinear memory](https://app.slack.com/archives/C0CR5PHT4LR/p1798436641687859) separates the 512 low-bit fibers of 512 lifts each from mixed short reads. The two dyadic stable ranks here distinguish recurrent lift multiplicity before the first-return clock can be read. For the two-apex counter automaton, is there a comparable stable linear subregister behind the nonlinear memory, or does each rung grow new defect directions? This is a question, not a claimed identification.

## Replay

The finite C++ scans retain literal cycles by peeling transients; 5,035,491 residue visits across the listed moduli. Independent Python checks the small core seeds, symbolic constant determinant, mod-5 return derivatives, and all four primitive displacement witnesses. The all-height conclusions follow from the preceding proofs, not extrapolation.

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
 for(int n:{2,4,8,16,32,64,128,5,25,125,3,9,27,81,7,49}){
  int N=n*n*n; vector<int> nxt(N),d(N);
  auto mod=[&](long long x){return (x%n+n)%n;};
  for(int x=0;x<n;x++)for(int y=0;y<n;y++)for(int z=0;z<n;z++){
   long long u=mod(1+x*y),v=mod(4+3*x*y);
   int a=mod(u*u*u*z+y*y*u*v),b=mod(y+3*x*u*u*z+3*x*y*y*v),c=mod(2*x-3*x*x*y-x*x*x*z);
   int s=(x*n+y)*n+z,t=(a*n+b)*n+c;nxt[s]=t;d[t]++;
  }
  queue<int>q;for(int i=0;i<N;i++)if(!d[i])q.push(i);while(!q.empty()){int i=q.front();q.pop();if(!--d[nxt[i]])q.push(nxt[i]);}
  map<int,int> cycles;long long core=0; map<int,int> factors;
  for(int i=0;i<N;i++)if(d[i]){int j=i,l=0;do{d[j]=0;j=nxt[j];l++;}while(j!=i);cycles[l]++;core+=l;int a=l;for(int p=2;p*p<=a;p++){int e=0;while(a%p==0)a/=p,e++;if(e)factors[p]=max(factors[p],e);}if(a>1)factors[a]=max(factors[a],1);}
  cout<<n<<": "<<core<<" periods";for(auto [l,c]:cycles)cout<<" "<<l<<"^"<<c;cout<<" lcm";for(auto [p,e]:factors)cout<<" "<<p<<"^"<<e;cout<<endl;
 }
}

```

```python
from itertools import product
from math import lcm
import sympy as s
def F(a,n):
 x,y,z=a;u=(1+x*y)%n;v=(4+3*x*y)%n
 return ((u**3*z+y*y*u*v)%n,(y+3*x*u*u*z+3*x*y*y*v)%n,(2*x-3*x*x*y-x**3*z)%n)
def it(a,n,l):
 for _ in range(l):a=F(a,n)
 return a
def core(n):
 C=set(product(range(n),repeat=3))
 while True:
  Q={F(a,n) for a in C}
  if Q==C:return C
  C=Q
def lens(C,n):
 seen=set();out=[]
 for a in sorted(C):
  if a in seen:continue
  b=a;k=0
  while b not in seen:
   seen.add(b);b=F(b,n);k+=1
  assert b==a
  out.append((a,k))
 return out
for n,card,per in [(2,2,1),(4,6,1),(8,20,2),(16,72,4),(32,272,8),(3,15,12),(9,405,72),(5,17,24),(25,2125,3720),(7,40,24),(49,13720,336)]:
 C=core(n);assert len(C)==card and lcm(*(k for a,k in lens(C,n)))==per
x,y,z=s.symbols('x y z');u=1+x*y;v=4+3*x*y
Q=s.Matrix([u**3*z+y*y*u*v,y+3*x*u*u*z+3*x*y*y*v,2*x-3*x*x*y-x**3*z]);J=Q.jacobian([x,y,z]);assert s.expand(J.det())==-2
def jac(a,p):return J.subs(dict(zip((x,y,z),a))).applyfunc(lambda t:t%p)
assert set(core(2))=={(0,0,0),(0,1,0)}
for a,k in lens(core(5),5):
 b=a; A=s.eye(3)
 for _ in range(k):
  A=(jac(b,5)*A).applyfunc(lambda t:t%5);b=F(b,5)
 d=1;B=A
 while B!=s.eye(3):B=(A*B).applyfunc(lambda t:t%5);d+=1
 assert (a,k,d) in [((0,0,0),1,8),((0,0,1),8,1),((0,3,0),6,62),((2,1,2),2,12)]
 if k==6:assert s.Poly(A.charpoly().as_expr(),modulus=5).all_coeffs()==[1,1,0,1]
for p,L,a,b in [(2,4,(0,1,24),(16,1,24)),(3,72,(0,2,0),(9,2,9)),(5,3720,(0,0,1),(0,0,101)),(7,336,(0,0,1),(0,0,50))]:
 n=32 if p==2 else p**3
 assert a in core(32) if p==2 else tuple(t%p for t in a) in core(p)
 assert it(a,n,L)==b
 print(p,L,a,b)

```
