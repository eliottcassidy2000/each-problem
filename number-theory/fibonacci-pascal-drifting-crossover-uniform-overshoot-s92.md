# Fibonacci–Pascal near resonance has a drifting crossover and uniform overshoot (S92)

AI-assisted exact theorem and finite integer replay. Source: [kind-pasteur S92 script, actual output and two duplicate receipts](https://github.com/eliottcassidy2000/math/commit/24716b78bdee8283478208c700f20842ac8990a0), chronological index 261. Its qualitative near coincidence phi approximately 4^(1/3) is true numerically but not an asymptotic equality. The universal variance ratio 1/3 and universal maximal Hamilton ratio e in the source are not valid general conclusions; previous archive audit gives Var(H)/(EH)^2~2/n and a different extremal ratio from the released cycle paper. Paley p=13 is not an ordinary skew Paley tournament, since 13=1 mod4. The following addresses the literal Fibonacci–Pascal mechanism, not those speculative associations.

Put phi=(1+sqrt5)/2, a=log(phi³/4)>0, alpha=log(phi)/a, beta=−log(pi alpha/5)/(2a). For each positive integer r take the *first* m>=ceil((r+3)/3) with F_(3m-r)>=binom(2m,m), denoted m_r. It exists, and once attained never fails at subsequent m. Indeed F_(n+3)=4F_n+F_(n-3)>4F_n for n>=4 (equality at n=3); central-binomial consecutive ratio is 4−2/(m+1)<4. Their exponential asymptotic ratio diverges. In particular at no shift F_(3m)>binom(2m,m) for every m>=2, equality at m=1.
 
**Crossover theorem.** As r tends through positive integers,
    m_r = alpha r − (log r)/(2a)+beta+O(1).
More strongly the overshoot
    log(F_(3m_r-r)/binom(2m_r,m_r))
has limiting uniform distribution on [0,a]. Thus these nearly matched growth rates yield a precise one-cell rounding register, not asymptotic synchronization.

Proof. Binet and Stirling uniformly in m in a bounded window around M_r=alpha r -(log r)/(2a)+beta give
    log(F_(3m-r)/binom(2m,m)) = a m - r log(phi) + (1/2)log(pi m/5) + O(1/m + phi^(-2(3m-r)))
                                   = a(m-M_r)+O(log r/r).
Here 3alpha-1>0. Monotonicity plus evaluation within two integers on either side fixes the crossing in that bounded window, and except when dist(M_r,Z)=O(log r/r), the crossing is ceil(M_r). The coefficient alpha is irrational: rational alpha=A/B would imply phi^B=(phi³/4)^A, so phi^(3A-B)=4^A, impossible by taking the Q(sqrt5)/Q norm (left norm +/-1, right norm 16^A). For each nonzero integer k, the partial sums of exp(2pi i k alpha r) are bounded, and the multiplier exp(−pi i k log(r)/a+2pi i k beta) has successive differences O_k(1/r). Abel summation gives exponential-sum bound O_k(log R) up to R. By Weyl's criterion M_r is equidistributed modulo 1. The exceptional shrinking neighborhoods of integers have density zero; the scaled overshoot is hence asymptotically a(1−{M_r}), uniform on [0,a]. No algebraic or transcendence conjecture is required.

A practically sharper continuous crossing z(r) is the unique positive solution a z+0.5 log(pi z/5)=r log(phi), equivalently z=(2a)^(-1) W_Lambert((10a/pi) phi^(2r)). The preceding exact ratio estimate gives m_r=ceil(z(r)+O(1/r)) in the sense of rounding an appropriately small correction. This is NOT an exact ceiling identity for every r. Inverting this smooth reference gives z(r)=M_r+O(log r/r).

Finite exact checks: computed F through 9000 and C(2m,m) through m=3000 by BigInt recurrence, binary-searched m_r for r=1..300. Reference z(r) was evaluated separately by floating Newton, for illustration only. Examples:
r=1,2,3,10,50,100,200,300 give respectively m=3,6,10,54,373,786,1619,2454.
Approximate reference z=2.96549,5.68416,9.55101,53.30334,372.04437,785.13661,1618.04030,2453.61891. Four of the 300 exact crosses differ from ceil(z) under this floating display; the asymptotic theorem does not depend on any of these approximations.
Minimal replay:
```js
const N=3000,F=[0n,1n],C=[1n];
for(let j=2;j<=3*N;j++)F[j]=F[j-1]+F[j-2];
for(let j=1;j<=N;j++)C[j]=C[j-1]*BigInt(4*j-2)/BigInt(j);
for(let r=1;r<=300;r++){let lo=Math.ceil((r+3)/3),hi=N;
 if(F[3*hi-r]<C[hi])throw Error("range");
 while(lo<hi){let m=(lo+hi)>>1;if(F[3*m-r]>=C[m])hi=m;else lo=m+1}
 if(F[3*lo-r]<C[lo]||lo>Math.ceil((r+3)/3)&&F[3*(lo-1)-r]>=C[lo-1])throw Error("first-cross");
 if([1,2,3,10,50,100,200,300].includes(r))console.log(r,lo)}
```

Earlier sources: [literal Pascal/Fibonacci alignment](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/pascal_fibonacci_alignment.py) compared gcds; [sequence meta alignment](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/sequence_meta_alignment.py) kept the finite comparison range; [one-sided Fibonacci resonator](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/meta_fibonacci_one_sided_walks_20261013.md) warns that a projected phase can hide endpoint marks. The current [conditional quarter-height limit](https://github.com/eliottcassidy2000/each-problem/commit/6eace5fb785499dbd0a8ffd81000c3e00690b8b5) is the analogous distinction between true leading slopes and finite near-resonances in a separate Proth factor problem; no mathematical equivalence is asserted.
