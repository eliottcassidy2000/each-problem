# Polynomial first-return fringe cutoff for the all-clock odd-budget compiler

Uses the actual [Plasma L3914 inverse divisibility proof](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3914_unbounded_inverse_return_budget/_proof.md) and the [finite compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798691861563889). The new point is that one need not retain the exponential worst-case affine intercept when searching the finite fringes.

Use shortcut T, with odd step (3n+1)/2 and even step n/2. Say x is admitted at budget Q if some smaller positive predecessor reaches x in a word with q<=Q odd steps. The nominal inverse multiplier for a word of L shortcuts is 2^L/3^q. A word with multiplier <1, integral at x, always supplies a smaller predecessor by the source's literal inverse induction; its class is thus admitted throughout its positive residue class. Let C_Q be the finite union of such classes (mod 3^Q). For all admissible smaller heads L<=2q−1.

**Theorem.** Define L_q=min{L:2^L>3^q}, and write
```
B_Q = max({1} union {
 ceil((1+q*2^L_q/(2^L_q−3^q))/2):
 1<=q<=Q, L_q<=2q−1
}).
```
For every integer x>=B_Q, admission at odd budget Q is equivalent to x belonging to C_Q. In particular an exact finite compiler need only replay the exceptional initial range x<B_Q, rather than all affine intercept fringes.

Proof. Given any smaller predecessor, traverse its literal inverse history backwards from x until the first value u<x. This truncated head uses no more odd steps than the original and has q>=1. Every intermediate value before first crossing is >=x. The final inverse step cannot double, so it is u=(2v−1)/3 with v>=x, and u>=(2x−1)/3. In forward direction every odd input n of the truncated head is at least (2x−1)/3. The product formula gives
```
x/u = (3^q/2^L) product_{odd inputs n}(1+1/(3n)).
```
If its nominal inverse multiplier is >1 yet x/u>1, take logs, using log(1+t)<=t:
```
0 < log(2^L/3^q) < q/(2x−1).
```
Since L>=L_q, log(2^L/3^q)>=log(2^L_q/3^q)>=(2^L_q−3^q)/2^L_q (integrate 1/t). Rearranging gives x<(1+q*2^L_q/(2^L_q−3^q))/2<=B_Q, contradiction. Equality 2^L=3^q is impossible for q>=1. Therefore the first-crossing truncated head is nominally contracting if x>=B_Q, proving the equivalence. Notice that we truncate a *specific physical head*, not an averaged affine word.

The same first-return calculation and the effective lower bound for the nonzero linear form L log 2−q log 3 from [Baker's linear forms theorem](https://doi.org/10.1112/S0025579300002588) give B_Q=O(Q^C) for an absolute effective exponent C (not optimized here). In fact L<=2q and the logarithmic gap is >=c Q^(−D) for some effective constants, and log(2^L_q/3^q)<=log 2 implies its relative integer gap is comparable to that logarithm. Thus the bound is polynomial, not an exponential all-affine-word tariff.

Exact finite integer replay (no approximation of log ratios):
```js
let B=0n,best=0,old=0n;
for(let q=1;q<=100;q++){
 let p=3n**BigInt(q),L=0;while(2n**BigInt(L)<p)L++;
 let t=2n**BigInt(L);
 if(L<=2*q-1){
  let num=(t-p)+BigInt(q)*t,den=2n*(t-p),z=(num+den-1n)/den;
  if(z>B){B=z;best=q}
  let a=2n**BigInt(L-q)*(p-2n**BigInt(q)),o=(a+t-p-1n)/(t-p);
  if(o>old)old=o;
 }
 if([6,10,20,32,50,100].includes(q))console.log(q,String(B),best,String(old));
}
```
```
Q    B_Q   extremal q   old raw affine cutoff
6    50        5        130
10   52       10        573
20   226      17        26018
32   588      29        5174657
50   1800     41        2044644116
100  5038     94        4544737965957296991
```
Here the old raw bound maximizes the affine numerator intercept A at fixed q,L by placing the q odd positions last, yielding A<=2^(L−q)(3^q−2^q); then take the smallest expanding clock L_q. It is a comparison upper tariff, not a claim that all such words realize the worst fringe.

In particular outside the all-budget nominal union, if x has a smaller predecessor at all, its first-return odd budget must satisfy x<B_Q, hence Q grows at least as a positive power of x in this effective bound. This complements the [nominal union Haar bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798691941013699) by pricing the separate physical fringe. It does not imply that the union of unbounded-budget physical fringes is null, nor that any outside point has a smaller predecessor, nor ordinary Collatz convergence.
