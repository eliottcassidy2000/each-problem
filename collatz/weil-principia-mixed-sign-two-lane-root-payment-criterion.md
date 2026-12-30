# A signed-flip boundary criterion reduces the ordinary Collatz payment to two named root lanes

2026-12-30. Read actual `PowerBoundarySummable.open_steps_iff` and `forced` declarations in [Principia v2 pinned verified ledger](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). They say, for either fixed orientation of the pair (1+729u,2+729u), positive reciprocal summability of its actual reachability failures is equivalent to the two official open steps. The theorem is proved in the ledger; the summability estimate remains open. This links the [S304 sharp mixed-sign credit](https://github.com/eliottcassidy2000/each-problem/commit/30d36a048f3aaafd87f00d37c4a333330627e45c) to an actual *ordinary-plus* payment target and specializes our [finite paired-debt criterion](https://github.com/eliottcassidy2000/each-problem/commit/ac0ff649297479e063435458d82b2dd1f63bb96a).

Let R(n) denote ordinary-plus reachability of1. For u>=1, put n_u=486u+1, and p_u=oddpart(3n_u+1), m_u=oddpart(3n_u−1). Exactly
```
3n_u+1=2(2+729u),  3n_u−1=2(1+729u).
R(n_u)=R(p_u)=R(2+729u),    R(m_u)=R(1+729u).
```
The first equality of reachability uses a genuine plus step; the second simply removes even factors. Consequently each directed transfer failure in the Principia boundary theorem is precisely a directed **plus-versus-minus sign flip** status failure at n_u. Weighted by 1/n_u instead of 1/u the convergence test is unchanged, since 486u<n_u<=487u.

## Exact 3:4 orbit reduction
Independently, two shortcut steps carry both named endpoints for u=4v to the same respective endpoints for u=3v:
```
1+2916v -> 2+4374v -> 1+2187v
2+2916v -> 1+1458v -> 2+2187v.
```
Both directed failure indicators are constant on the finite chains
u_i=w 3^(h−i)4^i, 0<=i<=h, with 3 not dividing w and 4 not dividing w. Every u>0 lies in a unique such chain (strip exact powers of 3 and 4). Its minimal root u_0=w3^h satisfies 4∤u_0. Its whole harmonic cost is precisely
```
sum_i 1/u_i = [4(1−(3/4)^(h+1))]/u_0.
```
This also agrees with the [peer's named 3:4 saturation law](https://github.com/eliottcassidy2000/each-problem/commit/9f8004468b856660acf5beb08e8e8598fb57b1c4). Thus it suffices, and is necessary, to bound the root-bank harmonic cost of either directed sign-flip failure on n=486u+1, 4∤u. This eliminates *all* duplicate 3:4 chain members from the target, not all failures.

It separates precisely two physical sign lanes:
- u odd, n≡3 mod4: the minus edge is the >=2 halving sign, used by the mixed rule unless its target is one of the excluded holes.
- u≡2 mod4, n≡5 mod8: minus is the one-halving alternative, and plus has at least three halvings.
The second lane cannot be discarded merely on the grounds that the mixed policy wouldn't choose minus there. v₂(u) parity distinguishes the two root types; the 3:4 relation does not change it.

## A single deterministic finite test in each direction
With B_A(z) as in the prior proof (first 7/4 debt threshold A observed by h=20(A+4 bitlength(z)) odd steps, for positive odd z), use directional finite cost
```
C_+(A,X)=sum_{1<=u<=X,4∤u} (1−B_A(oddpart(n_u))) B_A(m_u)/u
C_-(A,X)=sum_{1<=u<=X,4∤u} (1−B_A(m_u)) B_A(oddpart(n_u))/u.
```
For each fixed root, these indicators eventually equal the corresponding directed reachability failures. If either C_+ or C_- stays bounded on an unbounded diagonal A,X→∞, take finite partial sums, then use the chain formula and the actual PowerBoundarySummable criterion. This proves ordinary Collatz **conditional on that single bound**. If it is false, each directional physical finite cost tends to infinity along every such diagonal: use a finite bank of true oriented failures of arbitrarily large harmonic cost and take A large enough for that bank. No requirement to compare sums on different cutoff orderings, and no stochastic interpretation of deterministic trajectories. The other direction is not claimed for a prescribed diagonal.

Finite controls: u=1..100000, 4∤u (50000 odd, 25000 in the even-root lane). For A=(16,32,64,128), the exact directed crossing-mismatch counts (C_+ count,C_- count) are respectively
- u odd: (4241,7519),(1280,2267),(56,128),(0,2);
- u≡2 mod4: (6584,1895),(1828,546),(90,24),(0,0).
The largest exact archived 7/4 debt maxima in the two sets of arms are 141,103. Computed memoized recurrence from M(1)=0, M(z)=max(0,7−4k+M(Tz)), with a 10000-odd-step cap per uncached test (all completed). These finite counts retain the orientation; they do not prove a uniform harmonic bound. Their strong lane asymmetry is why the sign mark must not be erased.

Replay (JavaScript exact integers):
```js
let cache=new Map([[1n,0]]);
function odd(n){while(n%2n===0n)n/=2n;return n}
function M(n){n=odd(n);let a=[];
 for(let i=0;i<10000&&!cache.has(n);i++){let y=3n*n+1n,k=0;
  while(y%2n===0n){y/=2n;k++}a.push([n,7-4*k]);n=y}
 if(!cache.has(n))throw Error("cap");
 for(let i=a.length-1;i>=0;i--){let[v,d]=a[i];cache.set(v,Math.max(0,d+cache.get(n)));n=v}return cache.get(n)}
let ts=[16,32,64,128],bins=Array.from({length:2},()=>ts.map(()=>[0,0])),m=[0,0];
for(let u=1;u<=100000;u++)if(u%4!==0){let n=486n*BigInt(u)+1n,a=M(n),b=M(odd(3n*n-1n)),lane=u%2?0:1;
 m[lane]=Math.max(m[lane],a,b);for(let j=0;j<ts.length;j++){if(a<ts[j]&&b>=ts[j])bins[lane][j][0]++;if(b<ts[j]&&a>=ts[j])bins[lane][j][1]++}}
console.log(bins,m);
```

This is the precise signed transfer obligation hidden by a mixed-sign descent proof. The new physical mixed-sign credit bounds and the ordinary-plus boundary reduction are both exact but different; what is still needed is a uniform bound on one directed sign-flip cost on this two-lane root bank. An independent Haar estimate on either arm is not that bound.
