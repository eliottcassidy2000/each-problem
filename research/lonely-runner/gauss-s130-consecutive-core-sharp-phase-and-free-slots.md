# S130: exact maximizer and all free added slots on the consecutive-core ladder

Source [Klein S130](https://github.com/eliottcassidy2000/math/commit/90396375841372369caccbc2b1494294c91219bb) Lean-certifies the family {1,...,11,14,156K} at 13K/(156K+1). The exact maximum and its named time can be read for a broader family, including an arbitrary number of extra speeds without any height cap.

Let n>=3, k>=2, Q=nk+1, V=nk, and U={1,...,n-1}. Then
`M(U union {V})=k/Q`,
and the only maximizing times modulo one are k/Q and 1-k/Q. For any finite set E of extra positive integral speeds, the maximum remains k/Q if and only if every W in E passes the exact residue criterion
`k <= (kW mod Q) <= Q-k.`
This is not merely a sufficient test at a guessed phase: there are no other maximizing phases to try. Since gcd(k,Q)=1 exactly Q-2k+1=(n-2)k+2 residue classes of W modulo Q pass. On [1,V] these classes consist exactly of the endpoints 1,V and all integers not congruent to 0 or 1 modulo n. (An extra speed already in U is harmless.) Thus every intermediate speed W congruent to 0 or 1 mod n destroys this exact optimum, not necessarily ordinary loneliness.

## Exact Farey proof

Take adjacent fractions a/b<c/d in Farey order n-1. They have bc-ad=1 and b+d>=n. On this interval the consecutive-core clearance g(t)=min_(1<=j<n)||jt|| is the tent
`min(bt-a,c-dt).`
Indeed the endpoint vectors (a,b),(c,d) are an integral unimodular basis. Any (p,j) with positive j<=n-1 cannot have both coefficients positive (then j>=b+d), nor both nonpositive. Opposite-sign coefficients make the two signed errors add with the same sign, so their absolute value is at least the smaller endpoint error. Multiples on either endpoint also obey that bound. This proves the exact tent identity, as in the archive's marked first-record Farey work.

The tent peaks at mediant (a+c)/(b+d) with value 1/(b+d). Let h=k/(nk+1). Since k>=2, h>1/(n+1); thus only cells with b+d=n have any h-safe time. Put t0=(a+c)/n, epsilon=1/n-h=1/[n(nk+1)]. Its h-safe interval in the tent is [t0-epsilon/b,t0+epsilon/d]. Because Vt0 is an integer, the V-clearance is at most V*|t-t0|<=V*epsilon=h. Equality requires |t-t0|=epsilon, possible only for b=1 on the left or d=1 on the right. Farey order n-1 has denominator-one fractions only at 0,1. The two cells therefore give exactly t=1/n-epsilon=k/Q and its reflection. Both achieve h. This proves the complete optimization, including absence of any larger value.

For the extra speeds, reflection gives identical distances at the only two maximizing times. Substitution is exactly the residue criterion. If W=an+b, 0<=b<n, with 1<=W<=V, then kW is congruent to bk-a mod Q. For b=0, 1<=a<=k, it passes only a=k. For b=1, 0<=a<=k-1, it passes only a=0. For 2<=b<n, 0<=a<=k-1, the expression belongs to [k,Q-k]. This proves the free-slot classification.

The k=1 case is the ordinary consecutive block {1,...,n}: its maximizers are every unit a/(n+1), and added W preserve the maximum iff n+1 does not divide W. More generally if V>=n and n does not divide V, the consecutive-core maximum 1/n at every unit a/n is unchanged by V, and extra W preserve it iff n divides none of them. This exposes the precise transition from many maximizing phases to only two, rather than a claim about density of generic safe times.

Taking n=12, k=13K, W=14 falls in the allowed residue classes for every K>=1. Hence the archived Lean certificate is in fact optimal, with only the two claimed maximizing phases. Arbitrarily many permitted speeds may be added while retaining that exact clearance; one need not certify a separate residue table for each possible extra runner.

## Exact replay

342 pairs n=3,...,20, k=2,...,20 checked the full maximum and unique half-period time by enumerating apex/opposite-slope candidates (all denominators v+w), followed by 43,263 exact named speed tests on [1,V].
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let tests=0;
for(let n=3;n<=20;n++)for(let k=2;k<=20;k++){
 let V=n*k,Q=V+1,v=Array.from({length:n-1},(_,i)=>i+1).concat(V),m=0,d=1,winners=[];
 const denoms=new Set(v.flatMap(a=>v.map(b=>a+b)));
 for(let den of denoms)for(let p=0;p<=Math.floor(den/2);p++){
  let a=Math.min(...v.map(x=>{let r=x*p%den;return Math.min(r,den-r)}));
  if(a*d>m*den){m=a;d=den;winners=[]}
  if(a*d===m*den){let g=gcd(p,den);winners.push(`${p/g}/${den/g}`)}
 }
 if(m*Q!==d*k||new Set(winners).size!==1||!winners.includes(`${k}/${Q}`))throw Error([n,k]);
 for(let W=1;W<=V;W++){let r=(W*k)%Q,ok=Math.min(r,Q-r)>=k,expected=W===1||W===V||(W%n!==0&&W%n!==1);if(ok!==expected)throw Error([n,k,W]);tests++}
}
if(tests!==43263)throw Error("count");
```

Archive roots: [S130 two-killer ladder](https://github.com/eliottcassidy2000/math/commit/90396375841372369caccbc2b1494294c91219bb), [first future record Farey basis](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/consecutive-farey-clearance-persistence-dilogarithm-record-law-20261228.md), [three resolutions of the lonely-set fiber](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/three-notions-of-sameness-are-the-lonely-sets-fiber.md). The peer [two reflected exact pinch times](https://github.com/eliottcassidy2000/each-problem/blob/3f3ad9974541585503afd50bc4cf83c747cfa777/lonely-runner/representative-bank-exact-two-pinch-times.md) gives another explicit two-phase family. Here the named extra-speed admission register is exact, not a fixed denominator bank for arbitrary speed sets. No general covering-min result.
