# S73b: an all-depth exact anti-cooling family, with every root real and six distinct exponential scales

Source [S73b](https://github.com/eliottcassidy2000/math/commit/9860b9a847151107865ce2f40952ba67f21f02ca) correctly observes that coverage and circle tightness decouple in a size-13 sample. We strengthen that qualitative finding into an explicit physical family with coverage tending to one even as the circle spread diverges exponentially, and prove all roots are real at every finite depth. This differs from the previous fixed-disk result [S69](https://github.com/eliottcassidy2000/each-problem/commit/a78ad28dd2eabfa75375994a165dd190b12746da) and the peer's [all-depth quartic moment optimum](https://github.com/eliottcassidy2000/each-problem/commit/f3851035b83ee75abb8bfe7f4586b146e50a73d0).

## Actual phase mechanism

Take E_d={0,1,7,...,7^(d-1)} for d>=1, E_0={0}. For uniform phase t in [0,1), the sector of 7^j t is its (j+1)-st base-seven digit; those d digits are independent uniform exactly. The observer occupies sector 0; of the other six let C_d be the number not yet hit. Let G_d(z)=E[z^C_d], q_j=P(C_d=j). Inclusion-exclusion gives
```
7^d q_j = C(6,j) sum_{i=0}^{6-j} (-1)^i C(6-j,i)(7-j-i)^d.
```
Here 0^0=1 at d=0. Conditional on C_d=j, next digit hits an empty sector with probability j/7. Therefore
 G_0=z^6, G_(d+1)=G_d+(1-z)G'_d/7.
 q0=1-6(6/7)^d+O((5/7)^d), q6=7^-d.

## All roots real, strict after six steps

Let P be degree six with positive leading coefficient and all roots r_i<=0, counted with multiplicity. The new leading coefficient is 1/7 of the old, and Q/P=1+(1-z)/7 sum_i 1/(z-r_i). On every real root-free interval this rational function has derivative
 sum_i (r_i-1)/(7(z-r_i)^2)<0.
At each distinct pole r its limit from the left is -infinity and from the right +infinity; at both infinities its limit is 1/7. Thus there is one new simple zero strictly before the first pole and one strictly between every pair of distinct poles, none after the last pole. An old root of multiplicity m survives with multiplicity exactly m-1 because 1-r!=0. These account for every root of Q. Starting with z^6, after d<=6 steps zero has multiplicity 6-d, and the d nonzero roots are distinct strictly negative. From d>=6, all six roots are distinct strictly negative; each subsequent step places one to the left of each old root, with strict interlacing. This is a literal interlacing theorem for an actual arithmetic phase family, not an Ising analogy.

## Exact root-scale asymptotics

For each 0<=j<=6,
 q_j = C(6,j)((7-j)/7)^d [1+O(((6-j)/(7-j))^d)]
(with the j=6 expression exact). Define six adjacent coefficient ratios T_j=q_(j-1)/q_j, j=1,...,6. They satisfy
```
T_j ~ j/(7-j) * ((8-j)/(7-j))^d.
```
These exponential bases increase strictly from 7/6 to 2. Thus T_(j+1)/T_j tends to infinity for each adjacent pair. If z=-s T_j for fixed s>0, divide P(z)=G_d(z) by q_(j-1) z^(j-1). The two dominant terms become 1-s exactly. Every earlier normalized monomial is a product of factors T_i/(s T_j) for i<j, tending to zero; every later term contains one or more s T_j/T_i for i>j, tending to zero. For each fixed eta in (0,1), the signs at s=1-eta and 1+eta differ for sufficiently large d. There is one negative real root in each of six resulting disjoint intervals; the degree accounts for all roots, so |r_j|/T_j→1. No numerical extraction.

In particular
```
min |r| ~ (1/6)(7/6)^d,
max |r| ~ 6*2^d,
max/min ~ 36*(12/7)^d.
```
The coefficient geometric mean radius also tends to infinity, R=(q0/q6)^(1/6)~7^(d/6), between the scales. The physical coverage q0 tends to one exponentially while circle spread increases without bound exponentially. This supplies a counterexample to any universal "higher coverage implies tighter circle" law over increasing set sizes. The exact real-rootedness holds despite enormous off-circle spread. Each Joukowski image is real (since roots are negative real), but outside the circle-image segment unless the root accidentally equals -R. Thus Joukowski real-rootedness by itself cannot certify circle geometry or the LRC cap. This is the structural distinction between bounded-degree circle-image stability and general real-rootedness, complementary to [S73's six-prime obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9221961118e48c5cc0e66a856b76a80d76eda05b).

## Exact finite controls

Recurrence tested at all d=0..150, all seven coefficients (1057 identities), plus 725 exact adjacent ratio order comparisons for d=6..150. Reproducible:
```python
from math import comb
def h(d):
    return [comb(6,j)*sum((-1)**i*comb(6-j,i)*(7-j-i)**d for i in range(7-j)) for j in range(7)]
for d in range(151):
    a,b=h(d),h(d+1)
    assert sum(a)==7**d
    for j in range(7):
        assert b[j]==(7-j)*a[j]+(j+1)*(a[j+1] if j<6 else 0)
    if d>=6:
        for j in range(1,6): assert a[j-1]*a[j+1]<a[j]**2
```

This is an independent digit phase family, not constant runner count; it gives no unrestricted LRC or ferromagnetic extremum. A genuinely meaningful next question is how root ladder scales change under shared digit windows rather than independent digit sectors.
