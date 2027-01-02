# GS charts of the geodesic core have a palindromic tribonacci law

Transfer 1014, [kind-pasteur S77 actual archive](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266). AI-assisted theorem and exact replay. S77 calculates the blue weighted skeleton and treats the even weights as a conjecture; its literal census counts both orientations of each fixed-point-free complement pair, so these weights are always even by the flip involution itself, not by a second GS transpose (which already fixes its GS tilings).

Use the peer geodesic core Q_n: on 1,...,n, consecutive arcs point downward, every other arc upward. The decreasing named spine is the unique length n−1 shortest path from n to 1. For n≥4 every other ordered distinct pair has distance≤n−2: downward can follow the decreasing chain, and upward is direct except a consecutive pair which has a two-step detour through the next/previous vertex. Thus every automorphism fixes n,1 and the unique spine, hence is trivial. Reflection R(i)=n+1−i is then the unique anti-automorphism, and any GS tiling chart of Q_n is precisely a Hamilton path invariant under R followed by reversal.

## The palindrome enumerator
Every Hamilton path splits into maximal runs of decreasing consecutive vertices. Each run is one integer interval, traversed in decreasing order. Between runs the arc must jump upward by at least two, so the disjoint intervals are in increasing order; they exhaust the entire label set. Conversely every composition of n into positive block lengths with no consecutive singleton parts is an admissible Hamilton path. The gap between successive blocks of sizes a,b equals a+b−1. This yields the known tribonacci Hamilton count.

The reflection/reversal maps a composition to its reversal, so GS charts correspond exactly to palindromic compositions without consecutive singleton parts. At n≥4 there is no quotient by automorphisms, while n=3 has one GS chart of the cyclic triangle (the composition [3] realizes that chart). Define B(y) as the generating function of all admissible compositions whose last part is not a singleton, together with the empty composition. Their full generating function F(y) satisfies F=(1+y)B, B=1+y² F/(1−y). Thus B=(1−y)/(1−y−y²−y³). For a palindrome, choose the left-half composition and central part. Central part 0 (absent) or 1 requires the left half not to end in 1; any central part ≥2 permits all halves. Hence the exact GS chart generating function is
P(x)=(1+x)B(x²)+x²F(x²)/(1−x)=(1+x)(1+x⁴)/(1−x²−x⁴−x⁶).
In particular P_(2m)=P_(2m+1)=a_m, with a_0=1,a_1=1,a_2=3 and a_m=a_(m−1)+a_(m−2)+a_(m−3). The limiting exponential rate per physical vertex is sqrt(tribonacci constant), not the full path growth rate.

## Exactly which chart can have a triangle-neutral flip?
The prior [GS triangle-gap identity](https://github.com/eliottcassidy2000/each-problem/commit/1bbd6fe56575f3bec6458dd4ddbd909afe967c5d) says c3(T)−c3(flip(T))=2d_1−n+2, where first labeled vertex is terminal of the decreasing-spine path chart. For palindrome composition with first part a, last vertex of the physical Hamilton path is n+1−a. If 1<a<n its score is a−1. If a=1 score is 1; if a=n score is n−2. Since c3(Q_n)=n−2 (exactly the consecutive triples), the flip triangle counts are respectively 2n−2−2a,2n−6,0. For n≥5, a triangle-neutral flip thus requires n even and a=n/2, forcing the unique two-block composition [n/2,n/2]. At n=4 the palindrome [1,2,1] is also neutral.

For n=2m≥6 the unique neutral chart flips to the following tournament: each half is transitive descending; between halves all arcs point high-to-low except the two low-to-high bridges 1→n and m→m+1. This follows because the chart retains its two descending runs and the single bridge 1→n, and flips all other arcs. Its directed diameter is at most 3: any low-to-high pair routes through 1→n; upward within either half routes via the other half and that bridge; the two missing downward cross directions n→1 and m+1→m route via m+1 and via 1,n respectively. Thus it is not Q_n (diameter n−1). For n4 every strong board is the single Q4 class; both neutral palindromes yield a strong board. Consequently Q_n has no blue self-loop at n≥5, even when the triangle read ties, while Q4 has exactly two blue-self charts. The total nonloop incident oriented chart weight in S77's convention equals 2a_floor(n/2) for n≥5. This is an exact infinite row-count family, not a formula for the entire skeleton or a Chan–Pak realization theorem.

The distinguished first/last interval is the analogue of the peer's geometric chirp factor-free order menu: the total count is not enough, and retaining the boundary mark makes a previously hidden subdivision exact. Also relates to [GS covariance](https://github.com/eliottcassidy2000/each-problem/commit/b63ad9b10c81ffb66e5f24294090fa6654ca2468), [score-code radius](https://github.com/eliottcassidy2000/each-problem/commit/7f84fc5800ce5459d6b055c8e85a157d5f91f6fb), and [conditional degree-support decoder](https://github.com/eliottcassidy2000/each-problem/commit/18cdb16aaf2b2dc9edec61c8e8c5280ad9fb5e63).

## Finite replay
Actual physical path enumeration through n12 verifies 1,428 Hamilton paths, symmetric counts 1,3,3,5,5,9,9,17,17,31 for n3..12. For each symmetric path compare literal coordinate chart and actual flipped triangle count; for neutral cases calculate directed diameter (two Q4 ties, no larger Q_n isomorphism).

```js
for(let n=3;n<=12;n++){
 let a=(i,j)=>i<j?j-i>=2:i-j===1;
 let count=0,rev=0,seen=new Set(),ties=0,isom=0;
 function rec(P,mask){
  if(P.length===n){
   count++;
   if(P.some((x,i)=>x+P[n-1-i]!==n-1))return;
   rev++;let bits=0n,k=0n;
   for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
    if(a(P[n-1-i],P[n-1-j]))bits|=1n<<k;k++;
   }
   seen.add(String(bits));
   let F=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?false:Math.abs(P.indexOf(i)-P.indexOf(j))===1?a(i,j):!a(i,j)));
   let c=0;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let h=j+1;h<n;h++)
    if(F[i][j]&&F[j][h]&&F[h][i]||F[j][i]&&F[h][j]&&F[i][h])c++;
   let b=P[0]+1,pred=b===1?2*n-6:b===n?0:2*n-2-2*b;
   if(c!==pred)throw Error("triangle tariff");
   if(c===n-2){
    ties++;let d=F.map((r,i)=>r.map((v,j)=>i===j?0:v?1:100));
    for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
    if(Math.max(...d.flat())===n-1)isom++;
   }
   return;
  }
  for(let v=0;v<n;v++)if(!(mask>>v&1)&&(!P.length||a(P.at(-1),v)))rec(P.concat(v),mask|1<<v);
 }
 rec([],0);
 let r=[1,1,3];for(let j=3;j<=n/2;j++)r[j]=r[j-1]+r[j-2]+r[j-3];
 if(rev!==r[n>>1]||seen.size!==rev||ties!==(n===4?2:n>=6&&n%2===0?1:0)||isom!==(n===4?2:0))throw Error("census");
 console.log(n,count,rev,seen.size,ties,isom);
}
```
