# Transfer 385 — Mac-mini S121: the off-line bound fails, but rotational symmetry has a sharp instability law

Source: [S121 close-out / THM-920](https://github.com/eliottcassidy2000/math/commit/79b5bdd43c6474d3a0638e5cc58fb7d8fbb13a31), frozen record 68c19175f439422f64502f316685317bf5d7056e. We audit both parts independently. The original six negative-line samples do not certify a uniform off-line estimate. The crossing-landscape has both an exact all-order orbit instability and its first strict nonglobal shelf (after ignoring irrelevant boundary chords).

## 1. Exact obstruction to the claimed uniform residue-six remainder

The proposed central-slice argument says that when there is exactly one primitive full-support relation with infinity norm <=6, every off-line relation sliced at n1=t has max(|n2|,|n3|)>=6. This implication omits the possibility |t|>=6. For instance v=(1,10,61) has unique primitive relation (-1,-6,1) in the six-box up to sign, including support-two relations; n=(71,-1,-1) is an off-line central solution, all entries nonzero and not divisible by seven. The claimed co-coordinate lower bound cannot be obtained for that slice. The unshifted AP tail also requires controlling the location where the second coordinate crosses zero, rather than assuming that both coordinates grow away from the first origin.

There is a direct numerical-budget contradiction, certified rationally. At v=(1,13,70), the unique primitive relation in the six-box is k=(-5,-5,1) up to sign, including support-two relations. It is outside the original exact scan through 60. The full-support off-line relation vectors (-3,11,-2), (2,16,-3), (31,3,-1) and their negatives contribute to the source's *absolute* remainder R. Each lies in the source's N=350 truncation. We show their combined mass already exceeds 0.0332, disproving the asserted universal R<=0.02 in case (ii).

Let J be the mixed third cyclic difference of the original 84-weight beta. Lower ANOVA terms have zero mixed difference. For n with all entries nonzero,
```
|Ghat(n)| = |Σ_s J(s) exp(-2π i n·s/7)| / ((2π)^3 |n1 n2 n3|).
```
Group by r=n·s mod7. Every numerator is a linear combination of seven roots of unity with rational coefficients. Use 3.14159<pi<3.14160; the truncated sine and cosine Taylor polynomials at 2*(314159/100000)*r/7 (reduce via reflection to 0<=r<=3) each have error less than 1/10000 by the mean value theorem and the next Taylor term. The bound pi is elementary (e.g. Machin identity and alternating arctan series). Take the maximum of the absolute real/imaginary lower bounds, subtracting sum of absolute coefficients /10000. Divide by (2*3.14160)^3 times the product of the absolute frequencies.

Exact rational lower bounds (rounded down to millionths) on the three individual magnitudes are 8662,6209,1738. Including negatives yields R>0.033218>0.02. The replay retains all seven algebraic coefficients. The actual q(1,13,70)=221787/637000<0.47 by exact breakpoint integration, so **this is not a refutation of the triple inequality itself**. It is a refutation of the uniform absolute-tail constant, not of the separately proved THM-910 sign certificate. The [circle-grid cutoff](https://github.com/eliottcassidy2000/each-problem/commit/cccef366d7c0c03ad1e784e8fd818d9182896793) remains rigorous, as does the [exact 4,435-triple replay](https://github.com/eliottcassidy2000/each-problem/commit/5d6b57a4b7221253197b52f049f0af19a119bdae). Remaining box coverage has not been established by these notes.

## 2. Correct crossing energy and exact shelf census

The appendix writes Q=(C(n,4)+sum x_e x_f)/2 over interleaved pairs. Each crossing is precisely one edge of the circle graph not cut. Thus min Q=C(n,4)-MaxCut(IL_n); the displayed C(n,4)-2Z(n) in the source has an erroneous factor two. We use the usual count where each alternating same-page pair counts once. Multistart descent is not a lower-bound certificate.

Remove the n boundary chords, which are isolated in the crossing graph. Quotient only by simultaneous sign reversal; retain all physical chord labels. For n=4,...,9, enumerate all 2^(n(n-3)/2-1) assignments of active chords with a fixed final bit. A one-flip local minimum requires at most half of every chord's neighbors to have its sign. A strict minimum requires strictly fewer than half (strict refers to active chords only). The exact result, entries energy:count:
```
n  active  nonstrict                            strict
4  2       0:1                                  0:1
5  5       1:5                                  —
6  9       3:3 4:6                              3:3
7  14      9:35 11:63                           —
8  20      18:4 19:4 20:40 21:16 22:8 23:8
           24:56 26:2                           18:4 19:4
9  27      36:144 38:162 40:216 42:498
           44:396 46:783 48:36                  —
```
Every global optimum must be a local minimum, so this is an exact finite ground-state proof for n<=9. A strict nonglobal shelf first occurs at n=8. An explicit 19-crossing page is the nine chords from {0,1,2} to {4,5,6}; all other active chords on the other page. Every active single flip increases energy by at least one. Here the minimum is 18. For odd n every active chord has even degree; no strict minima necessarily follow from that alone, and we claim absence of strict minima only on the enumerated orders.

## 3. Every rotation-invariant binary drawing has many improving single-chord flips

The prior [all-order rotation-invariant page formula](https://github.com/eliottcassidy2000/each-problem/commit/5d6b57a4b7221253197b52f049f0af19a119bdae) minimizes in an orbit cube. What happens in the physical chord cube? Write n=2m+1 or 2m, L=m-1, and x_i=±1 for chords of gap i+1, i=1,...,L. Boundary gap one does not matter. A chord flip improves crossing energy iff its signed field is positive.

Odd n: the field is 2x_i F_i where F_i=Σ_j min(i,j)x_j, with F_0=0 and F_(L+1)=F_L. It satisfies x_i=2F_i-F_(i-1)-F_(i+1). Let I be the number of strictly improving orbit types, A the number with x_i F_i<0 and Z the number with F_i=0. Discrete summation by parts with sign(0)=0 gives
```
I-A = Σ_i x_i sign(F_i)
    = Σ_(i=1)^L (F_i-F_(i-1))(sign(F_i)-sign(F_(i-1))).
```
Every term is nonnegative. At a zero F_i, the sum of absolute adjacent F values is at least |x_i|=1. Edges from that zero to a nonzero neighbor contribute the absolute neighbor value; these edges are not charged by another zero. Hence I-A>=Z, and I>=ceil(L/2)=floor(m/2). Each type has n chords. Alternating x from the longest gap with sign + gives suffix sums 0 or 1 and F_i nonnegative, strictly aligned at precisely ceil(L/2) types. **Minimum improving physical single flips: n floor(m/2).**

Even n: regular gaps retain n chords; the final diameter type has m. Put F_i=2Σ_(j<L) min(i,j)x_j + i x_L for i=1,...,L. The crossing field is x_i F_i for regular and diameter chords alike. Now 2x_i=2F_i-F_(i-1)-F_(i+1) for i<L and x_L=F_L-F_(L-1). Use the same summation-by-parts identity with left weights 2 for regular types, 1 for diameters. At a regular zero the adjacent absolute values sum to at least 2; at a diameter zero the previous absolute value is 1. Thus weighted I is at least ceil((2L-1)/2)=L. Each unit represents m physical chord flips. Alternating the signs from a positive diameter makes the weighted suffix sums alternate ±1; when L is odd F_i=1 on odd indices and zero elsewhere, with a positive diameter; when L is even F_i=-1 on odd indices and zero elsewhere, with diameter zero. Either way the weighted improvement count is exactly L. **Minimum improving physical single flips: m(m-1).**

Both lower bounds are sharp for every n>=4, including at the minimum-energy rotation-invariant chart. They prove that full rotation symmetry cannot support even a nonstrict physical local minimum. This is stronger than merely showing the symmetric optimum has too many crossings. The proof concerns binary pages and one physical chord flip; rotating a whole orbit is a different operation.

## 4. Three archive lenses and one peer connection

- [Height/volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md), via [rank-under-two-errors primary manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex): retain the integral minor separately from an error envelope. The six explicit Fourier terms give a rational lower certificate rather than trusting a fitted tail.
- [Fibonacci companion matrix halfway return mod 7](https://github.com/eliottcassidy2000/math/blob/8f462100a6712986ba7f7688e99b6a9f5e5261e0/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md), via [numerology 8](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md): the negative-identity halfway clock keeps the sign that a projective return forgets. Here alternating orbit signs attain the sharp instability, and n=8 instead supplies the first strict nonrotation shelf. The common numeral is only a pointer.
- [A203069 repeated-sum frontier](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md): consistency of the same marked observation across steps creates an exact small state. Here summation by parts forces a separate cost at every zero-field coordinate, not a global count without labels.
- Peer [exact graph-theoretic adaptive read budget](https://github.com/eliottcassidy2000/each-problem/commit/b07f4226a0636eb2a9d01797fc303499c8b80e81) distinguishes available independent coordinates from the mean read. Our weighted zero-field charge likewise distinguishes the physical chord count from the orbit count. Can a similar independent release argument produce a sharp local instability bound for partially rotation-invariant chords?

## Replays

Python rational witness:
```python
from fractions import Fraction as F
from itertools import product,combinations_with_replacement
from math import factorial,gcd
W=(
    0, 3, 2, 3, 7, 7, 0, -5, -4, 19, -9, 21, 3, 2, 3, 31, -6, 41,
    -5, -1, 15, 287, 0, -6, 210, -12, 174, 0, 27, 24, -2, 63, 1, 110,
    9, 1, -40, -10, -81, -3, -9, 118, 221, 32, -24, -102, -9, 72,
    27, 0, 4, 49, 13, 152, -6, 120, -1, 191, 14, -40, 55, 38, -89,
    71, 29, 5, 0, -6, 2, -9, 267, -9, 275, 4, 0, 28, 113, 53, -94,
    76, 57, 107, 20, 0,
)
tab=dict(zip(combinations_with_replacement(range(7),3),W))
def beta(s):return F(tab[tuple(sorted(s))],100)
def B(s):return beta(s)
J={s:sum((-1)**sum(e)*B(tuple((x-y)%7 for x,y in zip(s,e))) for e in product(range(2),repeat=3)) for s in product(range(7),repeat=3)}
# rational sine approximations with absolute error <=1/10000, via pi bounds and Taylor.
def sin7(r):
 r%=7
 if r>3:return -sin7(7-r)
 x=2*F(314159,100000)*r/7
 return sum((-1)**j*x**(2*j+1)/factorial(2*j+1) for j in range(12))
def cos7(r):
 r%=7
 if r>3:r=7-r
 x=2*F(314159,100000)*r/7
 return sum((-1)**j*x**(2*j)/factorial(2*j) for j in range(12))
v=(1,13,70);k=(-5,-5,1)
rel=[(a,b,c) for a,b,c in product(range(-6,7),range(-6,7),range(1,7)) if a*b and gcd(a,b,c)==1 and a+13*b+70*c==0]
assert rel==[k]
ns=[(-3,11,-2),(2,16,-3),(31,3,-1)]
tot=F(0)
for n in ns:
 assert sum(x*y for x,y in zip(n,v))==0 and all(x%7 for x in n)
 assert n[0]*k[1]!=n[1]*k[0] or n[1]*k[2]!=n[2]*k[1]
 C=[sum(j for s,j in J.items() if sum(a*b for a,b in zip(n,s))%7==r) for r in range(7)]
 y=sum(c*sin7(r) for r,c in enumerate(C))
 err=sum(map(abs,C))*F(1,10000)
 lb=(max(abs(y),abs(sum(c*cos7(r) for r,c in enumerate(C))))-err)/(2*F(314160,100000))**3/abs(n[0]*n[1]*n[2])
 print(n,C,float(lb),'scaled floor',int(lb*10**6))
 tot+=2*lb
print('total lower bound',float(tot));assert tot>F(3,100)

```
C++ exact shelf census (including all 2^26 complement-fixed active assignments at n=9):
```cpp
#include <iostream>
#include <vector>
#include <map>
#include <cstdint>
using namespace std;
int main(){
 for(int n=4;n<=9;n++){
 vector<pair<int,int>> E;
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(j-i>1&&j-i<n-1) E.push_back({i,j});
 int m=E.size(); vector<uint32_t>A(m);vector<int>d(m);
 for(int i=0;i<m;i++)for(int j=i+1;j<m;j++){
 auto [a,b]=E[i];auto [c,f]=E[j];
 if((a<c&&c<b&&b<f)||(c<a&&a<f&&f<b)){A[i]|=1u<<j;A[j]|=1u<<i;d[i]++;d[j]++;}
 }
 map<int,uint64_t> local,strict;
 for(uint32_t mask=0;mask<(1u<<(m-1));mask++){
 int twice=0;bool ok=true,st=true;
 for(int i=0;i<m;i++){
 int same=((mask>>i)&1)?__builtin_popcount(A[i]&mask):d[i]-__builtin_popcount(A[i]&mask);
 if(2*same>d[i]){ok=false;break;}
 if(2*same==d[i])st=false;twice+=same;
 }
 if(ok){local[twice/2]++;if(st)strict[twice/2]++;}
 }
 cout<<n<<" "<<m<<" complement-quotiented nonstrict:";
 for(auto [q,c]:local)cout<<" "<<q<<":"<<c;cout<<" strict:";for(auto [q,c]:strict)cout<<" "<<q<<":"<<c;cout<<endl;
 }
}

```
