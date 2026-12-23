# Session S119 recovery: unlabelled square-class tournaments and the first spectral collisions

Hadamard archive rotation step 6, S119 (2026-10-30). [Pinned source packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030), especially [labelled square-symbol classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/characters/SQUARE_QUOTIENT_CLASSIFICATION.md). The source proves 8192 labelled symbols at 231 and explicitly leaves isomorphism counts open. Resolve the squarefree family and its exact spectra at its first nonlinear modulus. No claim about all tournaments or a Ramsey extremal result.

## 1. Actual isomorphism count at every eligible squarefree order

Let N=prod_(i=1)^r p_i be squarefree with distinct primes p_i=3 mod4. Use CRT coordinates x_i∈F_(p_i). For each nonempty support J choose an arbitrary odd sign-function F_J:{±1}^J→{±1}; odd means F_J(-s)=-F_J(s). Orient differences of support J by F_J of their coordinate Legendre signs. This is the source family, with fixed stratum sign rescalings accounting for its different CRT representative convention.

The labelled count is 2^C, C=(3^r-1)/2. The multiplier-action kernel is the square units. Any nonsquare multiplier has some coordinate i where its Legendre sign is -1; on the singleton support {i} it reverses the nonzero odd sign-function. Thus the action of F2^r on the labelled symbol templates is free. There is precisely one representative with every singleton sign positive (or negative, by a different fixed convention).

For squarefree cyclic order, Muzychuk's classical Cayley isomorphism theorem says two directed circulants are isomorphic iff their connecting sets are related by a unit multiplier. We import this result, not infer isomorphism from spectra: [Muzychuk, 1995](https://www.sciencedirect.com/science/article/pii/0097316595900314), and its explicit directed-circulant formulation in [Muzychuk–Pöschel, Thm 3.5](https://wwwpub.zih.tu-dresden.de/~poesch-r/poePUBLICATIONSpdf/1999_Muzychuk_Poe.pdf).

Consequently the exact number of unlabelled tournaments in this specified family is
  2^((3^r-1)/2-r).
The stratumwise-character subfamily likewise has 2^(r·2^(r-1)-r) classes. Every such circulant is self-converse via x↦-x, so taking the additional converse quotient does not change this count.

In particular order21 has exactly 4 classes (recovers previous exact cycle check); every eligible squarefree triple has exactly 1024 classes, 512 character and 512 genuinely nonlinear. The first is order231=3·7·11. This answers the open labelled-versus-unlabelled question in the squarefree scope.

General prime-power exponents: if N=prod p_i^a_i, digitwise rescaling at each p_i-adic level independently changes the first differing digit by a specified Legendre sign; CRT carries this action through every stratum. It is free on the symbols because each single active prime and valuation level has an odd singleton symbol. Hence all digit-sign orbits have size 2^(sum a_i) and give the exact **upper bound** 2^(C-sum a_i) on actual isomorphism classes for that family, C=(prod(1+2a_i)-1)/2. Equality is known for squarefree N by the theorem above and one prime by S119's frame theorem (count1). We make no claim of equality for arbitrary mixed powers.

## 2. Exact multiquadratic spectral compiler

Expand each F_J in Walsh characters:
 F_J(s)=sum_(A⊆J, |A| odd) c_(J,A) prod_(i in A)s_i.
Fix an additive Fourier frequency with support K and local nonzero signs e_i=chi_i(y_i). The skew adjacency eigenvalue is
 lambda(K,e)=sum_(A⊆K, |A| odd) G_A prod_(i in A)e_i H_(K,A),
 G_A=prod_(i in A)G_i, G_i=i sqrt(p_i),
 H_(K,A)=sum_(J⊇A)c_(J,A) prod_(i in J\A) [p_i-1 if i is outside K; -1 otherwise].
It occurs prod_(i in K)(p_i-1)/2 times for each sign vector. Proof: for an active Legendre factor the local Fourier sum vanishes at frequency zero and otherwise is e_i G_i; for an active constant factor the local sum is p_i-1 at zero and -1 elsewhere. Zero coordinates contribute 1. Multiplication and summation over strata give the formula.

All G_A are distinct basis vectors of the multiquadratic extension because the squareclasses -p_i are independent: a nonempty product has an odd valuation at a prime it contains and is not square. Therefore the exact spectrum is a histogram of rational coefficient vectors in this fixed basis. No floating eigenvalue comparison, no moment cutoff assumption.

For r=3, spectra of character and nonlinear types never coincide, **for any eligible distinct triple**. Lower strata have at most two coordinates and hence only signed odd characters. The full 3-coordinate F has an odd Fourier support on the three singletons and the triple. In the nonlinear majority sector the coefficient of the triple G_{123} is ±1/2 at full frequencies, whereas the character sector has every coefficient integral. The exact multiquadratic basis detects it.

## 3. Order 231: the full spectral census and a uniform cospectral construction

For 1024 singleton-normalized symbols, exact rational histogram enumeration yields:
| Sector | Iso classes | Spectra | Singleton spectra | Two-class spectra |
|---|---:|---:|---:|---:|
| Character |512|474|436|38|
| Nonlinear |512|480|448|32|
| Total |1024|954|884|70|

There is no cross-sector collision. Thus there are 70 genuinely nonisomorphic cospectral pairs, and no larger spectral fibers in this family.

There is also a uniform all-triple cospectral production mechanism independent of enumeration. Normalize singleton signs positive. On each of the three pair-support strata choose either positive endpoint character. Choose the full support character either +s1s2s3 or its negative. The two symbols are distinct normalized representatives and hence nonisomorphic by Muzychuk. At a frequency of full support the singleton coefficient H_i is 1 minus the number of chosen pair characters assigned to i. Exactly three choices are distributed among three coordinates, each count at most two, so some coordinate receives exactly one. That coefficient vanishes. Flipping its frequency sign changes the triple sign without changing the remaining singleton terms. Frequencies not having full support see neither triple term. Hence flipping the full-support sign preserves the entire spectrum and multiplicities, for every eligible triple. This is a literal lost marked coordinate, not a guessed degeneracy of a few trace moments.

## 4. Reproduction
Use exact rational arithmetic (multiply all Fourier coefficients by two in r=3) and enumerate the pair/triple tables independently. The code below is the complete census engine; p_i=3,7,11.
```python
from collections import Counter,defaultdict
from itertools import product
p=(3,7,11); J=range(1,8); O=(1,2,4,7)
subs=lambda s:[x for x in range(8) if x&s==x]
def tables(j):
    reps=[x for x in subs(j) if x<(x^j)]
    for bits in product((1,-1),repeat=len(reps)):
        f={}
        for x,v in zip(reps,bits): f[x]=v;f[x^j]=-v
        yield {a:2*sum(v*(-1)**((x&a).bit_count()) for x,v in f.items())//len(f)
               for a in subs(j) if a.bit_count()%2}
def spectrum(c):
    h=Counter()
    for K in range(8):
        weight=1
        for i,q in enumerate(p):
            if K>>i&1:weight*=((q-1)//2)
        for y in subs(K):
            coeff=[]
            for a in O:
                v=0
                if a&K==a:
                    for j in J:
                        if j&a==a:
                            w=c[j].get(a,0)
                            for i,q in enumerate(p):
                                if (j&~a)>>i&1:w*=(-1 if K>>i&1 else q-1)
                            v+=w
                    v*=(-1)**((a&y).bit_count())
                coeff.append(v)
            h[tuple(coeff)]+=weight
    return tuple(sorted(h.items()))
bank=[list(tables(j)) if j.bit_count()>1 else [next(tables(j))] for j in J]
H=defaultdict(list)
for items in product(*bank):
    c=dict(zip(J,items))
    sector=sum(v!=0 for v in c[7].values())==4
    H[spectrum(c)].append(sector)
if Counter(map(len,H.values()))!=Counter({1:884,2:70}):raise RuntimeError("fiber")
if any(len(set(v))!=1 for v in H.values()):raise RuntimeError("sector")
for sector,target in [(False,{1:436,2:38}),(True,{1:448,2:32})]:
    if Counter(len(v) for v in H.values() if v[0]==sector)!=Counter(target):
        raise RuntimeError("sector fiber")
```
As independent arithmetic control, a pair with opposite full triple character and lower pair choices assigned to the larger prime endpoint has identical fourth and sixth skew traces 21,365,190 and -11,707,465,770 by direct integer circular convolution of all 231 entries. The histogram (rather than those traces alone) proves full equality.

## 5. Recovered S119 scope and transfer
- [Weighted arithmetic cycles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/arithmetic/WEIGHTED_CYCLE_OBSTRUCTIONS.md): scalar determinant/exponent multiset loses ordered carry. Here the Fourier basis retains it only as a histogram: a zero singleton leaves a sign relabeling unmarked.
- [Odd lattice classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/odd_functions/ODD_LATTICE_CLASSIFICATION.md): integral signed-cycle factors and valuation strata are exact, not just reflection symmetry slogans.
- [Prime-power valuation frames](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/characters/FRAME_ISOMORPHISM.md): arbitrary digit reflections are physical isomorphisms, but global multipliers are sufficient only in the squarefree CI theorem. This is why the isomorphism count changes from one-prime powers to the 231 family.
- Shannon's [S101 fixed-prime suffix denominator observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798041922083969) recovers a named coordinate missing in the marginal. Our uniform cospectral pair is the opposite kind of example: the missing Fourier sign cannot be recovered from the unmarked spectral histogram, even at every moment.

Next: exact mixed-power isomorphism counts or smallest extra marked spectral query that separates the 70 pairs. Neither Ramsey extremality nor Chan–Pak realization follows from the above enumeration.
