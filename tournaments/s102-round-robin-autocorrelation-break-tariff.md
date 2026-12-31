# S102 transfer: exact round-robin break tariff for circulant tournaments

The [S102 application review](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d) proposes the Fano/Paley Hamilton maximizer as an optimal seven-team round-robin schedule. The objective must be specified. For the standard one-bye round-robin factorization and the usual consecutive-home/away break objective, a rigorous calculation gives the opposite answer: the cyclic interval tournament has zero breaks while the Paley tournament has twelve (linear seasons). This is a mathematical scheduling model, not a claim about a particular league calendar.

## Match factorization and home/away convention

Take n=2m+1 teams labeled by Z_n. In round r, team r has a bye and the unordered games are {r−i,r+i} for i=1,...,m (mod n). Every team plays exactly once or has the bye in each round; each unordered pair occurs exactly once because 2 is invertible and their unique midpoint is the round. A circulant tournament supplies home/away labels: team v is home versus w iff s(w−v)=+1, where s:Z_n→{0,±1}, s(0)=0 and s(−x)=−s(x). Each team therefore has m home and m away games. Its sign in round r≠v is s(2(r−v)).

For two consecutive rounds a,b, define a break as playing home-home or away-away in those rounds (exclude teams having a bye in either). Set d=2(b−a)≠0. As v varies, x=2(a−v) runs over the entire group; the two signs are s(x) and s(x+d). Exactly two of those pairs contain a zero. Therefore the precise cost of that round transition is
```
B(d) = (n−2+C(d))/2,  C(d)=sum_x s(x)s(x+d).
```
There is no independent-phase approximation. For an arbitrary ordering of all n rounds, the total consecutive-round break count is the sum of these n−1 tariffs. If one instead counts consecutive PLAYED games across the bye, each team has at most one extra bridge break (when its bye is internal), so the same tariff gives a lower bound. An arithmetic progression of rounds by a generator has zero EXTRA bye-bridge breaks: the two round signs surrounding its bye are s(−d) and s(d), which are opposite. Thus the following optimization holds under both definitions.

## Exact optimum over round orders for prime n

For any odd prime n, every nonzero d is a generator, so choose a minimizing d and order rounds with constant step d/2. This visits each round exactly once; all n−1 costs are minimal and bye bridge breaks vanish. Consequently the minimum number of breaks is
```
(n−1)/2 * [n−2+min_(d !=0) C(d)].
```
For composite odd n the same lower bound holds, and is attained whenever a minimizing d generates Z_n; we make no assertion about the general non-generator case. The model fixes the tournament orientations but optimizes the common round order, not venue restrictions or travel costs.

## Paley versus carousel

For prime p≡3 mod4, the Paley sign is the quadratic character chi. For every nonzero d, C(d)=−1. Indeed the number of solutions y²=x(x+d) equals p+sum_x chi(x(x+d)), while rewriting as (2x+d−2y)(2x+d+2y)=d² counts exactly p−1 via the first nonzero factor. Thus every consecutive round pair in Paley costs (p−3)/2, independent of ordering. The minimum linear-season total is (p−1)(p−3)/2, with or without bye-bridge counting. In cyclic season convention the minimum is p(p−3)/2. These minima are attained by the arithmetic round order.

For the cyclic interval tournament, s(x)=+1 for x=1,...,m and −1 on the remaining nonzero residues. If delta=min(d,n−d) with d nonzero, the two sign strings have 2delta−1 opposite-sign nonzero contacts and n−1−2delta equal-sign contacts (count the two moving boundary intervals, excluding the zero positions), so C(d)=n−4delta. At delta=m the tariff is zero. Since gcd(m,2m+1)=1, choose d=m and a constant round step d/2 mod n. There are NO breaks, including across every bye, for every odd n. Thus this is globally optimal for this particular objective, since breaks are nonnegative.

At n=7, Paley H=189 and cyclic interval H=175, verified below by subset DP. Paley's Fano cyclic-triple decomposition does not optimize this scheduling objective: its minimum is 12 breaks versus zero for the interval board. This is a literal counterexample to the inference from maximal Hamilton count to minimal home/away breaks, not to a different unspecified sports criterion.

## Independent replay

```js
function mod(x,n){return (x%n+n)%n}
for(let n of [3,5,7,9,11,13,15,17,19,21,23,25]){
 let m=(n-1)/2,s=x=>{x=mod(x,n);return x===0?0:x<=m?1:-1};
 for(let d=1;d<n;d++){let c=0;for(let x=0;x<n;x++)c+=s(x)*s(x+d);if(c!==n-4*Math.min(d,n-d))throw Error("interval")}
 let step=0;while(2*step%n!==m)step++;
 let order=Array.from({length:n},(_,i)=>i*step%n);
 for(let v=0;v<n;v++){let games=order.filter(r=>r!==v).map(r=>s(2*(r-v)));for(let i=1;i<games.length;i++)if(games[i]===games[i-1])throw Error("break")}
}
for(let p of [3,7,11,19,23,31]){let Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),s=x=>{x=mod(x,p);return !x?0:Q.has(x)?1:-1};
 for(let d=1;d<p;d++){let c=0;for(let x=0;x<p;x++)c+=s(x)*s(x+d);if(c!==-1)throw Error("Paley")}
}
function H(n,s){let dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++)if(dp[S][i])for(let j=0;j<n;j++)if(!(S>>j&1)&&s(mod(j-i,n))===1)dp[S|1<<j][j]+=dp[S][i];return dp.at(-1).reduce((a,b)=>a+b,0)}
if(H(7,d=>d>0&&d<=3?1:-1)!==175||H(7,d=>[1,2,4].includes(d)?1:-1)!==189)throw Error("H");
```

This is an exact autocorrelation observer attaching the named round transitions. It also illustrates why spectral / Hamilton / fairness / compression applications in S102 need their own task-specific loss functions. The S99 exponential observer collisions already refute the claimed generic injective hash inference, and no universal 27% lossless compression assertion follows. No empirical sports claim or general Chan–Pak theorem is made.
