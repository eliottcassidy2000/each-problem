# Nine-step unit-cylinder norm and uniform Collatz excess exponent 0.285

For any odd integer p>=3, either s=+1 or -1, let B_j(r,y) count reverse words of r valuations k>=1 with total r+j such that F_k(y)=(2^k y-s)/p at each step is integral (equivalently the terminal congruence modulo p^r). The earlier [joint excess register](https://github.com/eliottcassidy2000/each-problem/commit/06a3044094ad99c53cdba1786480951ce510ecd3) bounds the whole probability but uses a crude infinite tail. The [literal valuation progression](https://github.com/eliottcassidy2000/each-problem/commit/08ab3f6b2b1983cbc59a4504f5da69507113f904) and [recursive prefix induction](https://github.com/eliottcassidy2000/each-problem/commit/8feac52b7cce5b471e47c37fdde6e01f1a000f98) improve the tail. Here the new ingredient is a *block norm on actual intermediate unit states*, not merely weak compositions.

**Theorem.** Uniformly in p,r,y,s,
    sum_(j>=J) 2^(-j) B_j(r,y) = O(2^(-57J/200)).
The constant is absolute. In particular the base-two exponent at p=3 increases from 0.169 to 0.285. This is a terminal concentration/large-deviation theorem, not a deterministic positive orbit descent theorem.

## 1. Exact nine-step norm

The sign can be removed by y -> s y. For p=3, define U_h(y) = sum t^(total excess) over h reverse steps whose **every predecessor remains a unit mod 3**. This imposes a necessary condition on any non-final reverse step. U_0(y)=1 on units and 0 elsewhere. U_h depends exactly on y modulo 3^(h+1). For t=69/100,
    U_h(y)=sum_(k>=1, 2^k y = 1 mod3) t^(k-1) U_(h-1)((2^k y-1)/3).
When using a reduced representative u=2^k y mod 3^(h+1), the lower residue is (u-1)/3. The recursion holds just as well at nonunit y (no inverse step). With directed residue recursion and **upward** rounding we get
    sup_y U_9(y) <= 23011108296231327 / 2^52 < 511/100.
This is a rigorous bound on the infinite k sum: each step uses the first 96 k values and adds the maximum omitted geometric mass times the previous state's maximum. There are 39,366 unit residue states at the ninth depth. The replay below also provides all intermediate maxima.

For an arbitrary reverse suffix of length h, all except possibly the final predecessor must be units modulo p. Submultiplicativity at blocks of nine bounds its generating sum by C_0 M^h for M=(511/100)^(1/9), C_0 an absolute constant for the last at most nine unblocked steps. One unrestricted last step has sum <=1/(1-t). The same bound works if the suffix consists of the whole word. No final-unit assumption is imposed on the root.

For p>=5 (including composite multipliers), d=ord_p(2)>=3, because otherwise p would divide 1 or 3. For a unit terminal the allowed valuations occupy at most one class modulo d, so t=7/10 gives the simpler free one-step norm M=1/(1-t^3)=1000/657. A nonunit has no inverse. No finite list of multipliers is assumed.

## 2. Induction with two actual budgets

Set b_j=sup 2^(-j)B_j over all r,y and both signs, with p in the relevant regime. Split a reverse word after r-h steps, leaving h inverse steps nearest the root. For prefix excess >=L, the earlier [unsigned inverse endpoint window](https://github.com/eliottcassidy2000/each-problem/commit/7e31b16a13e5d9c1022c2af99ea5decca3adb412) gives normalized count at most
    ((2/p)^h + 2^(-L))/[2(p-2)] + 2^(-j).
Indeed in x_0=2^(r+j)y/p^r-s sum_i 2^(K_i)/p^(i+1), K_i is the forward cumulative cost. In the first h forward steps the excess is at most j-L, and in later ones it is at most j. All fixed-cost inverse endpoints are odd, and distinct words give distinct endpoints (choose an arbitrarily large odd terminal representative with the same residue to make trajectories positive if desired). Thus the window counts words, not just potential residues.

For prefix excess e<L, multiply the inductive b_e bound by the suffix generating bound:
    b_j(low) <= C_0 M^h sum_(e<L) b_e (2t)^(-(j-e)).
For r<=h there is no separate prefix and the whole word obeys the same generating bound C_0 M^h (2t)^(-j).

Choose gamma=57/200=0.285, h=floor(a j), L=floor(b j), with
    p=3: a=.488, b=.286, t=.69, M=(5.11)^(1/9);
    p>=5: a=.216, b=.286, t=.7, M=1000/657.
All rates in base 2. The high branch exponents a log2(p/2), b, 1 are strictly greater than gamma. In the low branch use b_e<=C 2^(-gamma e) for e<j. Since log2(2t)>gamma, the weakest exponent occurs at e=L. That rate is
    gamma*b+(1-b)log2(2t)-a log2 M.
For p=3 it exceeds .285595, and for p>=5 it exceeds .296973. The short-word case has larger exponent because e=0 rather than L. Floors contribute only constant factors and summation contributes at most O(j), so beyond a fixed j_0 the high branch is <=(C/2)2^(-gamma j) and low branch <=(C/2)2^(-gamma j); choose C large enough on the finite initial bank (the crude endpoint window suffices uniformly). This proves all-depth induction and geometric summation proves the claimed tail. No upper bound on the length r is used.

The log inequalities are rational-certified: log2(3/2)>.5849, log2(69/50)>.4646, log2(511/100)<2.354, log2(5/2)>1.3219, log2(7/5)>.4854, log2(1000/657)<.607.

## 3. Exact integer replay
```js
const S=1n<<52n, K=96;
const ceil=(a,b)=>(a+b-1n)/b;
const w=[];for(let j=0;j<K;j++)w.push(ceil(S*69n**BigInt(j),100n**BigInt(j)));
const tail=ceil(S*69n**BigInt(K)*100n,100n**BigInt(K)*31n);
let prev=[0n,S,S],den=3;
for(let h=1;h<=9;h++){
 let m=den*3,cur=Array(m).fill(0n),mp=prev.reduce((a,b)=>a>b?a:b),err=ceil(tail*mp,S),max=0n,idx=0;
 for(let y=1;y<m;y++)if(y%3){
   let u=y,sum=0n;for(let k=1;k<=K;k++){u=(2*u)%m;if(u%3===1)sum+=w[k-1]*prev[(u-1)/3]}
   cur[y]=ceil(sum,S)+err;if(cur[y]>max){max=cur[y];idx=y}
 }
 console.log(h,m,idx,String(max));
 if(h===9&&!(100n*max<511n*S))throw Error("bound");
 prev=cur;den=m;
}
const ge=(a,b,d,n)=>BigInt(a)**BigInt(d)>BigInt(b)**BigInt(d)*2n**BigInt(n);
if(!ge(3,2,10000,5849)||!ge(69,50,10000,4646)||ge(511,100,1000,2354)||!ge(5,2,10000,13219)||!ge(7,5,10000,4854)||ge(1000,657,1000,607))throw Error("logs");
```
At the ninth depth the largest upper bound is at y=51668; the full list of maxima divided by 2^52 is approximately 1.654669,2.041706,2.398124,2.743104,3.140856,3.550672,4.018233,4.543606,5.109493. Each upper bound includes the entire geometric tail. This is a nine-step analytic operator norm, unlike a finite-depth orbit test: its submultiplicative application is uniform in suffix length.

## 4. Multifractal consequence

For the stationary p-adic terminal law, write alpha=log_p 2. A cylinder with mass >=2^(-r) exp(-delta ln(p) r) must contain some word with excess <=(delta ln(p)/(gamma ln2)+o(1)) r; otherwise the uniform tail forbids it. Counting weak compositions yields the upper dimension bound
    dim_H{lower local dimension <= alpha+delta} <= min(1,g(delta ln(p)/(gamma ln2))/ln(p))
where g(u)=(1+u)ln(1+u)-u ln u. At a liminf boundary use delta+epsilon and then continuity. Thus the logarithmic onset coefficient improves to 200/(57 ln2), from about 1/(.169 ln2). This bounds a sublevel, not an exact level spectrum. It does not assert the greedy binary representative minimizes cost.

## Archive connections
- [27 and the marked Berggren inverse circle](https://github.com/eliottcassidy2000/math/commit/a579ec3cc517e62d9434e9a25160ad2f9de0dbdf): unlike the unmarked parity progression, the third ternary lift distinguishes the forbidden nonunit predecessor in this block recursion.
- [The shared 56-state early-landing veto](https://github.com/eliottcassidy2000/math/commit/620c27929ee902fe355287ad7da7a5915aabfd71): the intermediate square join has a physically named numerator residue; this proof likewise propagates the actual state before charging a suffix norm.
- [Zero-regiment exact handoff cylinders](https://github.com/eliottcassidy2000/math/commit/9b8ae3c02308cbbb63856099c1d7bcbafb9ff9a9): literal signed valuations define the cylinder, but the additive height needed for individual convergence cannot be replaced by a mass bound.