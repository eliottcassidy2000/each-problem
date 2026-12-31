# Weighted six-rail pressure with the physical first-entry cap

2026-12-31. Combines the modular 17-step inverse recurrence (Slack 1798687640.705369), [sparse mod-nine block bound](https://github.com/eliottcassidy2000/each-problem/commit/63c22f3b9ba374e72125633d8bb7a5bf9ff6a9c0), and [variable-even-run depth count](https://github.com/eliottcassidy2000/each-problem/commit/2f59bf7c5a6f7457ac9eebe063fda1b0b209b62c). All counts use actual positive shortcut Collatz, T(x)=x/2 if even or (3x+1)/2 if odd.

## Exact weighted modular pressure

For u in (0,1), let f_t(y;u) sum u^(number of odd inverse branches) over t-step inverse paths from y>0. Then
    f_0=1,
    f_(t+1)(y;u)=f_t(2y;u)+1[y=2 mod3] u f_t((2y-1)/3;u).
It is periodic modulo 3^t by induction. F_t=max_y f_t is submultiplicative by splitting a path. All inverse branches are actual positive integers. At u=3/4 the integer recurrence G_t=4^t f_t gives max G_15=64203876016, attained at y=921719 mod 3^15. Thus F_t<=C 2^(gt) where g=log_2(64203876016/4^15)/15=0.39346275633...<0.3935. For length at most T and at most h odd branches, the total unweighted number from one endpoint is at most C' 2^(gT)(4/3)^h, since u^j>=u^h and the geometric sum over lengths absorbs a constant.

## Physical height bounds the same path

Let S be the six fixed odd seeds and R={s*2^j:s in S,j>=0}. For any represented residue choose a witnessing x<=X with first entry into R in at most L shortcut steps, using at most h odd departures. Even if an original constrained word passes through R earlier, allowing earlier entry enlarges the set and gives a valid upper bound. A first-entry path cannot repeat a prior state: determinism would prevent it ever reaching a new rail. Thus odd departure inputs m_1,...,m_a are distinct positive integers, a<=h. The exact height identity at entry y at time t is
    2^t y = x 3^a product_i(1+1/(3m_i)).
Since sum 1/m_i <= H_a <=1+log(a) for a>=1, the carry contributes O(log(h+2)) to logarithmic height. With H=log_2 X, beta=log_2 3,
    t<=H+beta*h+O(log(h+2)),
    log_2 y<=H+beta*h+O(log(h+2)).
Both hold also for a=0. The number of possible rail endpoints is O(1+H+h); every relevant path length is at most T=min(L,H+beta*h+O(log(h+2))). The number of represented residue classes for ANY modulus Q is therefore at most
    O((1+H+h) 2^(gT)(4/3)^h).
The same works for any fixed finite seed bank. No stochastic independence assumption is made.

## Joint time-height frontier

Write B=log_2 Q. If H<=CB+o(B), L<=lambda B+o(B), h<=eta B+o(B), with fixed C,lambda,eta>=0, positive constant relative coverage requires
    g min(lambda,C+beta*eta)+eta log_2(4/3)>=1.
Consequently eta >= max((1-g*lambda)/log_2(4/3),(1-g*C)/(beta*g+log_2(4/3)),0).
The second bound requires no separate time cap: when h=O(B) the physical height supplies one. If h/B is unbounded the lower bound is automatic. At lambda=2.006, the first floor is >0.5074 (actual 0.507698...). At near-linear physical height X<=Q^(1+o(1)), the second floor is >0.5838 (actual 0.583960...), even without an imposed shortcut-time cap. Stronger than the earlier 0.423 sparse odd bound at the named time cap. This is a necessary cost for fixed rails, not a covering construction or native convergence proof.

## Exact replay
```js
let prev=new Float64Array([1]),count=0,max=0,where=-1;
for(let t=1;t<=15;t++){
 let N=prev.length,arr=new Float64Array(3*N);max=0;where=-1;
 for(let y=0;y<arr.length;y++){
  let v=4*prev[(2*y)%N];
  if(y%3===2)v+=3*prev[((2*y-1)/3)%N];
  if(!Number.isSafeInteger(v))throw Error("inexact");
  arr[y]=v;if(v>max){max=v;where=y;}count++;
 }
 prev=arr;
}
if(max!==64203876016||where!==921719||count!==21523359)throw Error([max,where,count]);
const M=64203876016n,D=4n**15n;
if(!(M**2000n<D**2000n*2n**(15n*787n)))throw Error("g");
if(!(3n**200n<2n**317n))throw Error("beta");
if(!(4n**10000n<3n**10000n*2n**4151n))throw Error("log(4/3)");
```
The exact inequalities give g<0.3935, beta<1.585, log2(4/3)<0.4151, yielding the conservative scalar bounds.

## Archive joins
- [Constant multiplicity first-hit transfer](https://github.com/eliottcassidy2000/math/commit/9bee10f5887028bed877a0c6c2198b199b61e2d1) preserves named time and height for fixed modulus; the growing-modulus obstruction supplies a complementary necessary cost.
- [Equal-time congruence synchronization](https://github.com/eliottcassidy2000/math/commit/d42318462a1bfcc6d07707e2fccd9e32a20b5ff0) holds odd count fixed during CRT shear; the weighted register bounds any such growing bank.
- [Physical 3x first-hit transition](https://github.com/eliottcassidy2000/math/commit/ddb1ccb392dee3dc729f797ce3fc565cd7e78414) distinguishes actual peak from eventual multiplier. Here first entry eliminates repeats and gives the same-path logarithmic carry.

## 17-layer strengthening from the peer replay

[Euclid's independent 17-layer exact recurrence](https://github.com/eliottcassidy2000/each-problem/commit/7072ab8eef4949a1d5a7086b175dac8c084c4300) replaces g by log2(1623538785328/4^17)/17=0.38601641110399... in the entire first-entry bound. Thus at lambda=2.006 the floor is 0.5436884..., and at X<=Q^(1+o(1)) the no-time-cap floor is **0.5979239...**. The latter is a new application of the same-path physical bound to the peer's stronger pressure. An exact comparison certifies g<0.3861: `1623538785328n**10000n < (4n**17n)**10000n * 2n**(17n*3861n)`. Combined with the beta and log2(4/3) comparisons above it certifies the physical coefficient exceeds 0.5977. The 17-layer replay is the peer's; the same-path carry argument above is independent.

Hadamard's independently reported 17-layer tilt 5/6 (Slack 1798687802.577079) gives g=log2(2472748561198806/6^17)/17=0.42298085054879..., v=log2(6/5)=0.26303440583..., and the same-path frontier with these substituted reads. At C=1 the physical coefficient rises to **0.61816204146...** without any time cap. Exact inequalities `2472748561198806n**10000n < (6n**17n)**10000n * 2n**(17n*4231n)` and `6n**10000n < 5n**10000n * 2n**2631n` certify g<0.4231, v<0.2631; together with beta<1.585 they certify >0.6179. This uses Hadamard's reported recurrence maximum, not an independent 17-layer enumeration.
