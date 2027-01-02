# A full 2-adic exclusion of the sharp cubic exchange founder for the five Sierpiński multipliers

2027-01-02. Inspired by Gauss's [rank-two cubic exchange founder](https://app.slack.com/archives/C0CR5PHT4LR/p1798913930405509?thread_ts=1798828932.833499&cid=C0CR5PHT4LR), whose logarithmic adjacent ratio attains phi². We prove an exact all-length obstruction when imposing the extra physical product k*2^n+1. This is only this one exchange orbit, not arbitrary cubic divisor pairs or a primality theorem.

Let x_0=x_1=1 and x_(i+1)=(x_i³+1)/x_(i-1). The terms are positive integers and adjacent terms coprime: propagation of divisibility follows from x_(i-1)^3≡-1 modulo x_i and x_(i-1)x_(i+1)≡1, hence x_(i+1)^3≡-1 modulo x_i. Mod 2 the pattern is odd,odd,even repeated. More precisely the consecutive odd pairs are (x_(3j),x_(3j+1)), j>=0. Their first pair after the founder is (9,365). All these pairs are 1 mod 4, as proved by the following map. Define P_j=x_(3j)x_(3j+1). Then for every j>=1,

v_2(P_j-1)=
  2, if 3 does not divide j;
  4, if j≡3 mod 6;
  14+2 v_2(j/6), if 6 divides j.

In particular P_j=k2^n+1 with odd k and 1<=k<=78557 only at j=1, k=821, n=2. None of the five remaining multipliers occurs.

## 1. An odd-denominator analytic three-step map

For odd pair (x,y), put b=(y³+1)/x. Consecutive exchange steps give
T(x,y)=(c,d), c=(1+b³)/y, d=(x+3b²+3b⁵+b⁸)/y³.
The expression for d follows by expanding (1+b³)³+y³ and dividing by b, using xb=y³+1. All denominators are odd, unlike a naive third-step computation dividing two even numbers. For x=1+4u, y=1+4v the map on (u,v) is an integral restricted power series in u,v: denominators (1+4u),(1+4v) are geometric series in the 2-adic Tate algebra. Direct reduction mod 16 before dividing by 4 gives c=9-4v, d=13+4u-12v modulo 16. Thus the scaled map satisfies
U(u,v)=(2-v,3+u+v) mod 4
coefficientwise, not merely on point evaluations. (The b² contribution is 4 mod 16, b³ is 8 mod 16.) Its linear part M=[[0,-1],[1,1]] has M^6=I and sum_{i=0}^5 M^i=0. Therefore F=U^6 is the identity modulo 4 coefficientwise on the whole scaled ball. In particular all odd pairs remain 1 modulo 4; b is 2 mod 4 and so the parity pattern is exact. The sequence of odd pairs is reversible: the original map (x,y)→(y,(y³+1)/x) is conjugate to its inverse by swapping coordinates. Hence so are its third and eighteenth powers. Starting at (1,1), the product of the pair after ±j blocks is identical. The rational odd-pair T is a bijection of the 1 mod 4 ball (inverse by swap).

Literal T mod 32 from (1,1) cycles through
(1,1),(9,13),(29,1),(9,9),(1,29),(13,9),(1,1).
This proves the first two cases of the valuation law; the outstanding multiples of six need more precision, not a finite-period guess.

## 2. Analytic time interpolation and exact double-zero order

Work in A=Z_2⟨u,v⟩, the integral restricted power series algebra, and let Delta h=h∘F-h. Since F=Id mod 4 coefficientwise, Delta(2^a A)⊂2^(a+2)A for every a>=0. The product observable is f(u,v)=(1+4u)(1+4v)-1∈4A. Set d_i=(Delta^i f)(0,0). Then v2(d_i)>=2i+2. Newton's interpolation
g(t)=sum_{i>=0} d_i binom(t,i)
is an actual convergent power series in t over Z_2: the binomial polynomial coefficients have denominator dividing i!, with v2(i!)<=i-1 for i>=1, so every term i>=12 is coefficientwise divisible by 2^15 and the subsequent valuations grow at least linearly. For nonnegative integer t, g(t)=P_(6t)-1 by the operator binomial theorem. For negative integers it is the corresponding inverse iterate (F*=1+Delta, invert by the convergent geometric series in Delta). By swap reversibility g(-t)=g(t) for integers, hence as analytic functions on Z_2, and as power series (a nonzero series cannot vanish at infinitely many points tending to 0). Its odd coefficients vanish identically. Also g(0)=0.

The finite exact certificate for the first twelve terms is d_i/i! modulo 32768:
i=0:0, i=1:16384, i=2:16384, i=3..11:0.
Use ordinary falling-factorial polynomials for each coefficient. Consequently g(t)≡16384*[t+t(t-1)]=2^14 t² modulo 2^15 coefficientwise. Since all odd coefficients and the constant vanish EXACTLY, g(t)=2^14 t² (1+2h(t)) with h an integral restricted power series. For every nonzero t∈Z_2, v2(g(t))=14+2v2(t). This proves the third case, including arbitrarily large indices.

## 3. Compare with actual growth

From x_2=2 and monotonicity (strict from x_2), x_(i+1)>x_i² for i>=2. Thus x_i>=2^(2^(i-2)) for i>=2 and P_j>=2^(3*2^(3j-2)). For j>=2 its binary log lower bound is at least 48 and grows by factor 8 per step. The valuation law gives n<=14+2 log_2 j in all cases. As k<2^17, P_j=k2^n+1 would imply P_j<=2^(n+17)+1, strictly smaller than the lower bound for every j>=2 (check j=2 then induct). At j=1, P_1=3285, P_1-1=4*821. The j=0 pair is the trivial product 1. All other adjacent pairs contain an even term, hence cannot be k2^n+1 for n>=1. Thus the cubic exchange orbit attaining the abstract height boundary cannot witness any of the five remaining multipliers at any exponent. This excludes a real physical family, not the existence of all possible divisors or all primes.

## 4. Reproducible exact arithmetic certificate (Python)

```python
N=2**40
def T(x,y,N):
    b=(y**3+1)*pow(x,-1,N)%N
    return ((1+b**3)*pow(y,-1,N)%N,
            (x+3*b**2+3*b**5+b**8)*pow(y**3,-1,N)%N)
def v2(n):
    return (n & -n).bit_length()-1 if n else 40
x=y=1
vals=[]
for j in range(12):
    vals.append((x*y-1)%N)
    for _ in range(6): x,y=T(x,y,N)
from math import factorial
for i in range(12):
    e=v2(factorial(i))
    assert vals[0]%(2**e)==0
    q=(vals[0]//2**e)*pow(factorial(i)//2**e,-1,2**15)%2**15
    assert q == (2**14 if i in (1,2) else 0)
    vals=[(b-a)%N for a,b in zip(vals,vals[1:])]
x=y=1
for j in range(1,257):
    x,y=T(x,y,2**256)
    want=2 if j%3 else 4 if j%6 else 14+2*v2(j//6)
    assert v2((x*y-1)%2**256)==want
```
The same logic replayed in exact hosted BigInt arithmetic before publication: all certificate rows, 256-bit valuation orbit through 256 blocks and mod32 cycle. The uniform tail comes from the coefficientwise F congruence, not interpolation of sampled valuation data.

Three lenses: [delayed Pell prime-power clock](https://github.com/eliottcassidy2000/math/blob/8cbe801a47a75d4252a65e59696523b2e9b30c7c/research/collatz-pell-square-clock-prime-powers-and-delayed-lifts.md), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The 3→6 return is forced by the physical odd-pair map and its affine mod4 action; the extra double-zero cancellation comes from exact reversal symmetry. The next question is whether other integral exchange founders have a finite 2-adic time zero bank with valuation tariffs strong enough to separate their physical growth.
