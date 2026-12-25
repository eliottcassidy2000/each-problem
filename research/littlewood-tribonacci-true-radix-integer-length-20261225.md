# True tribonacci radix: every integer terminates, but needs twice as many fractional positions

Archive transfer 549/5413: [Kind-Pasteur S106f](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866). The archive confuses the integer tribonacci numeration basis 1,2,4,7,... with literal powers of the Pisot unit tau. For example its string 10100001010, evaluated as powers of tau, is 58+90tau+106tau², **not 360**. The number (-1+sqrt(21))/2 solves x²+x+1=6; it is not the cube root of 6, and tau³≈6.222 and tau⁵≈21 are approximate numerical echoes, not exact tournament periodicities.

We give an exact quantitative digit theorem in the actual radix tau, the real root of X³−X²−X−1. For a positive integer N, write its greedy expansion in digits {0,1} using positive and negative integer powers of tau; let L(N) be the number of fractional positions through the last nonzero digit, or zero if none. Then
```
2 log_tau(N/4) < L(N) <= ceil(2 log_tau N)+13.
```
The lower bound is valid for **every finite** 0/1 positional representation, greedy or not, with last position −L (if L=0, this just says the representation of 1 is trivial). The upper bound proves existence and gives a constructive finite-state termination certificate with exact integer operations. Thus a true radix representation has total digit length 3 log_tau N+O(1), not log_tau N+O(1), and the greedy fractional cost is optimal up to a universal additive constant. Relative to standard binary, the length factor tends to 3/log_2 tau≈3.4124. This is a positional-digit count, not Kolmogorov complexity or a general coding lower bound.

## 1. Conjugate lower bound

The cubic is irreducible by the rational root test, has one real root tau>1 (its discriminant is −44), and has product of roots 1. Its complex conjugates alpha,alphabar therefore have modulus tau^(-1/2)<3/4 (since tau>16/9). Any finite equality N=sum_{i=-L}^k d_i tau^i also holds in the complex embedding. Consequently
```
N <= sum_{i=-L}^k |alpha|^i < |alpha|^(-L)/(1-|alpha|) < 4 tau^(L/2).
```
The lower bound follows. A finite expansion restricted to nonnegative powers cannot express any integer N>1: the reductions of tau^i in basis (1,tau,tau²) have nonnegative integer coefficients for i>=0, and for every i>=1 at least one of the nonconstant coefficients is positive. The usual integer tribonacci basis representation incurs no such conjugate constraint because its place values are *integers*.

## 2. Constructive finite stop

Use the integral power-basis coordinates x=(a,b,c)=a+b tau+c tau². Multiplication by tau sends (a,b,c) to (c,a+c,b+c), inverse sends (a,b,c) to (b-a,c-a,a), both integral (tau is a cubic unit). Normalize the integer by dividing by tau repeatedly until x in [0,1); greedily multiply by tau and subtract its integer part d=0 or1. The remainder stays in [0,1). Start with k=floor(log_tau N) and x_0=N/tau^(k+1); the first greedy digit is at exponent k. After processing digits through exponent −L the remainder is N tau^L minus the sum of those digits times corresponding nonnegative powers. In the complex embedding,
```
|x_L'| <= N |alpha|^L + 1/(1-|alpha|).
```
At L=ceil(2 log_tau N) this is strictly below 5. If the process already ended, pad by zeros. Otherwise x_L is an integral-order element with 0<=x_L<1 and |x_L'|<5.

We bound its coordinates explicitly. Write alpha=u+iv, with u=(1−tau)/2, v²=1/tau−u². From 1.83<tau<1.85 we have |u|<.425, v>.59, 2.245<tau−u<2.275. Let B=b+2uc; then |B|<5/v. Subtracting the real part of x' from x gives
```
x−Re(x')=(tau−u) B + [(tau−u)²+v²] c.
```
Thus |c|<(6+2.275·5/.59)/(2.245²+.59²)<5; |b|<=13 and |a|<=43, using the conservative larger bound |c|<=5 in the last two inequalities. Every remainder in this box with real value [0,1) is one of 297 states. The exact finite certificate below demonstrates that every such state terminates in at most 13 further greedy steps, even without filtering the box by the complex bound. This proves the upper estimate.

A finite greedy expansion contains no three consecutive ones: tau^-1+tau^-2+tau^-3=1, but the normalized remainder prior to that triple is strictly below one. Conversely the maximum infinite tail with no 111 is the repeated 110 pattern and sums to one, so a *finite* such tail is always strictly below one. This explains why the greedy digits can be checked locally but does not make integer place values equal to powers.

## 3. Exact replay (no floating decisions)

The following certificate tests the complete box; its rational endpoints tightly isolate tau by the cubic. Every sign decision is certified by exact interval evaluation; it throws on any ambiguous nonzero polynomial. The zero polynomial is treated separately. Largest observed stop time is 13, attained for example by (-40,13,5).
```js
const D=10n**15n,lo=1839286755214161n,hi=lo+1n;
const f=x=>x*x*x-x*x*D-x*D*D-D*D*D;
if(!(f(lo)<0n&&f(hi)>0n))throw Error("root interval");
function sign([a,b,c]){
 if(a===0n&&b===0n&&c===0n)return 0;
 let low=a*D*D+b*(b>=0n?lo:hi)*D+c*(c>=0n?lo*lo:hi*hi);
 let high=a*D*D+b*(b>=0n?hi:lo)*D+c*(c>=0n?hi*hi:lo*lo);
 if(low>0n)return 1;
 if(high<0n)return -1;
 throw Error("ambiguous");
}
function step([a,b,c]){
 let y=[c,a+c,b+c];
 let d=+(sign([y[0]-1n,y[1],y[2]])>=0);
 y[0]-=BigInt(d);return [y,d];
}
let count=0,max=0;
for(let a=-43;a<=43;a++)for(let b=-13;b<=13;b++)for(let c=-5;c<=5;c++){
 let x=[BigInt(a),BigInt(b),BigInt(c)];
 if(sign(x)<0||sign([x[0]-1n,x[1],x[2]])>=0)continue;
 count++;let t=0;
 while(x.some(v=>v!==0n)&&t<14){[x]=step(x);t++}
 if(x.some(v=>v!==0n)||t>13)throw Error("not terminated");
 max=Math.max(max,t);
}
if(count!==297||max!==13)throw Error("box");
```

Literal expansions calculated by the same exact tests, separating integer and fractional positions with a dot:
```json
[
  {
    "n": 1,
    "repr": "1",
    "fraction": 0,
    "weight": 1
  },
  {
    "n": 2,
    "repr": "10.001",
    "fraction": 3,
    "weight": 2
  },
  {
    "n": 3,
    "repr": "11.001",
    "fraction": 3,
    "weight": 3
  },
  {
    "n": 5,
    "repr": "101.100011",
    "fraction": 6,
    "weight": 5
  },
  {
    "n": 6,
    "repr": "110.101011",
    "fraction": 6,
    "weight": 6
  },
  {
    "n": 7,
    "repr": "1000.101011",
    "fraction": 6,
    "weight": 5
  },
  {
    "n": 13,
    "repr": "10001.100000011",
    "fraction": 9,
    "weight": 5
  },
  {
    "n": 21,
    "repr": "11011.011001011",
    "fraction": 9,
    "weight": 9
  },
  {
    "n": 27,
    "repr": "100110.101000110011",
    "fraction": 12,
    "weight": 9
  },
  {
    "n": 60,
    "repr": "1100000.001010110110011",
    "fraction": 15,
    "weight": 10
  },
  {
    "n": 144,
    "repr": "100010001.10000101000110101",
    "fraction": 17,
    "weight": 10
  },
  {
    "n": 189,
    "repr": "101011001.10010001000100101",
    "fraction": 17,
    "weight": 11
  },
  {
    "n": 360,
    "repr": "1011001011.00010010100101010101",
    "fraction": 20,
    "weight": 14
  },
  {
    "n": 504,
    "repr": "10001100001.00011000101101000101",
    "fraction": 20,
    "weight": 12
  },
  {
    "n": 720,
    "repr": "11000110100.00010101100011011010101",
    "fraction": 23,
    "weight": 16
  },
  {
    "n": 8191,
    "repr": "110001011010000.10011011001001101010000011001",
    "fraction": 29,
    "weight": 19
  }
]
```
In particular 360 needs 20 fractional positions and has 14 nonzero digits in the actual radix, not the 4 summands in the integer tribonacci numeration. Its actual string is 1011001011.00010010100101010101. For 189 the literal weight is 11 and 17 fractional positions. For 504 it is 12 and 20. Thus the archive's palindromic gaps (2,5,2) are a property of a particular *integer* decomposition, not a symmetry of the multiplicative radix.

## Three archive lenses and comparison

- [Pisot substitution internal-space contraction](https://github.com/eliottcassidy2000/math/blob/a2b7168f3cd4e01d0aecf8cbea381b4e4fbb2ca8/05-knowledge/results/session128_triadic_pisot_feedback_20261031/pisot/README.md): its bound |alpha|<3/4 is the mechanism both for finite stopping and for the lower bound in the reverse fractional direction.
- [Nonunit feedback finite-place obstruction](https://github.com/eliottcassidy2000/math/blob/a2b7168f3cd4e01d0aecf8cbea381b4e4fbb2ca8/05-knowledge/results/session128_triadic_pisot_feedback_20261031/nonunit_feedback/README.md): multiplication by the actual algebraic unit preserves the integral order and all named embeddings; integer tribonacci place values cannot substitute for it.
- [Rational-resolvent unit-norm gate](https://github.com/eliottcassidy2000/math/blob/a2b7168f3cd4e01d0aecf8cbea381b4e4fbb2ca8/05-knowledge/results/session128_triadic_pisot_feedback_20261031/resolvent_norm/THEORY.md): the exact integer inverse of multiplication by tau is the small arithmetic gate behind the radix encoder.
- The peer [ribbon direct bijection and reduction tape](https://github.com/eliottcassidy2000/each-problem/commit/ab3e4082a33cb7e162d0d8bd8965d70a001070b3) encodes actual Hamilton paths by a finite tape at the integer recurrence scale. That is a different notion of representational length from the true radix, which is controlled by two contracting conjugate coordinates. A possible next test is whether the bounded fractional-depth residuals have a limiting distribution when integers are sampled on a tribonacci scale; the finite-state termination theorem alone does not prove that equidistribution.
