# An explicit frozen inverse-pressure interval through z=18/125

For the odd-unit inverse operator A_z and uniform pressure Lambda(z) as in [the low-tilt log-square bound](https://github.com/eliottcassidy2000/each-problem/commit/d008faebc7505a03bc26f6089016b8d861c92499), one can prove an exact frozen interval by a surplus-segment coding argument with a bounded generating function.

**Theorem.** For every 0<z<=18/125=0.144, Lambda(z)=z. More strongly there is a finite constant independent of both unit root and odd inverse length r such that
```
sum_(legal words of r steps) z^(sum(e-1)) <= constant.
```
Consequently the uniform exponential counting rate of near-fast literal inverse histories spending at most (1+epsilon)r halvings is at most epsilon log(125/18), i.e. O(epsilon). This is a low-tilt freezing result, not a proof of the critical 3/4 radius or ordinary Collatz.

## Canonical segmentation and negative shadow

Fix a unit root y and remaining odd-step horizon r'. Let M be the smaller of r' and the maximum number of consecutive legal e=1 steps from y. If the word has no further defect, complete the remaining default run. Otherwise the first defect e>1 follows i<=M default letters. When i=M<r', encode that mandatory defect alone, with a mandatory flag; resume from its actual output. When i<M, encode the complete segment of length d=M-i starting at the defect and ending at the default-run horizon. Use an early flag and resume afterward. Given a segment, root and remaining horizon, its flag and length reconstruct i, so the original word is uniquely recovered by this iterative code without encoding positions of the unmarked default letters.

Let s>=1 be the surplus of a segment. A mandatory segment has d=1 and one possible exponent e=s+1. An early segment always begins at a unit where e=1 is legal, so that first defect is odd and surplus at least two. If d>=2, the starting value agrees with -1 mod3^d, since d default steps were legal there. For its first d-1 steps the inverse word agrees with an exact negative integer shadow, integral and unit, through at least one trit. The first defect cannot be 3 since I_3(-1)=-3 is not a unit; it must have e>=5. Its magnitude after departure is at least 5, bounded above by 2^(e-1).

After leaving -1 the negative odd unit magnitude a never becomes one. If e=1 is legal then a=1 mod3, so a>=7, and a'/a=(2a+1)/(3a)<=5/7. If e>=2 and a>=5, then a'/(2^(e-1)a)<=2/3+1/(3*2^(e-1)*5)<=7/10<5/7. Thus in all subsequent steps
```
a' <= (5/7) 2^(e-1) a.
```
At j=d-1>=1 the shadow magnitude lies between 5 and 2^s(5/7)^(j-1). Therefore
```
d <= 2 + (s log 2 - log 5)/log(7/5) < (33/16)s.
```
The final strict inequality uses 2^16 < (7/5)^33 and log5/log(7/5)>2; both are elementary integer comparisons. The d=1 cases also meet d<=floor(33s/16). Set D_s=floor(33s/16).

## Exact upper segment generating function

A mandatory segment contributes one option per s. An early d=1 segment contributes at most one option, only for positive even s. For early d>=2, the first excess is at least 4; ignoring its even parity and all later guards overcounts possible excess words by
```
binom(s-4+d-1,d-1) for s>=4, 2<=d<=D_s.
```
Thus a rigorous count upper bound is
```
a_s = 1 + 1_(s even)                         for s<4,
a_s = 1 + 1_(s even) + binom(s-4+D_s,D_s-1)-1 for s>=4.
```
The sum in d was evaluated by the hockey-stick identity. This count includes flags where necessary. Each encoded segment has positive surplus, so a sequence of segments of total surplus K is represented by the coefficient of 1/(1-A(z)), where A(z)=sum_(s>=1) a_s z^s. The empty code is allowed; the default completion adds no surplus and is deterministic. If A(z)<1, the sum of z^K over all encoded sequences is bounded by 1/(1-A(z)) independently of root and horizon.

For the tail use a_s<=2+binom(s+D_s,s). By the binomial theorem with auxiliary t=1/2,
```
binom(s+D_s,s) <= 2^s(3/2)^(s+D_s)
               <= [2(3/2)^(49/16)]^s < (693/100)^s.
```
The last inequality is exact by taking sixteenth powers. Therefore a_s<=3(693/100)^s. At z0=18/125 the product (693/100)z0=6237/6250<1.

The exact rational prefix through s=5000 is less than 1/2 (approximately 0.436068); the geometric tail 3*(6237/6250)^5001/(1-6237/6250) is less than 1/2 (approximately 0.043329). So A(z0)<1; monotonicity gives the same for every z<=z0. It follows from the injective code that Lambda(z)<=z, while the all-1 path at -1 gives Lambda(z)>=z. For positive integer roots, the same uniform upper bound applies, and arbitrary finite all-1 corridors occur at positive representatives of -1 mod3^(r+1).

## Exact rational replay

The recurrence for the binomial coefficient increments its lower index by one each step and its upper index by three or four; it avoids massive repeated factorial calculations.

```js
if(!(2n**16n*5n**33n<7n**33n))throw Error("slope");
if(!(3n**49n*100n**16n<693n**16n*2n**33n))throw Error("tail base");
const N=5000;let acc=0n,pow18=1n,pow125=1n,B=0n,n0=0,k0=0;
for(let s=1;s<=N;s++){
 let a=1n+(s%2===0?1n:0n);
 if(s>=4){
  const D=Math.floor(33*s/16),n=s-4+D,k=s-3;
  if(s===4)B=BigInt(n);
  else{
   const delta=n-n0;let num=1n,den=BigInt(k);
   for(let i=1;i<=delta;i++)num*=BigInt(n0+i);
   for(let i=1;i<delta;i++)den*=BigInt(n0-k0+i);
   const x=B*num;if(x%den)throw Error("binomial");B=x/den;
  }
  n0=n;k0=k;a+=B-1n;
 }
 pow18*=18n;pow125*=125n;acc=125n*acc+a*pow18;
}
const p=6237n,q=6250n;
const tailN=3n*p**BigInt(N+1),tailD=(q-p)*q**BigInt(N);
if(!(2n*acc<pow125&&2n*tailN<tailD))throw Error("segment sum");
```

This proof intentionally does not locate the transition out of the frozen regime. It overcounts many impossible segments, so the true interval can be larger. The mechanism relies on actual unit admissibility and the negative comparison shadow; it does not transfer the mean-four stationary distribution or an assumed independence law to physical histories.
