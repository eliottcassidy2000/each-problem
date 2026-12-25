# Littlewood transfer 472 — simple six-cycles have a sharp spectral deficit

Source [Opus March 12 S65](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1), HYP-519–523, particularly the cycle-ratio assertion. The old Walsh contrast identity is correct when coefficients are taken in a common signed cube gauge. Its IPR numerator must subtract m^4, not (p-1)^4. The proposed IPR-to-H implication does not follow. The cycle-ratio monotonicity is false even among odd lengths. This transfer proves instead an all-regular extremal theorem for actual **simple six-cycles**, not the sixth score-shell or sixth trace.

## Main theorem

Let T be any regular tournament of odd order n=2m+1. Write A for its 0-1 adjacency and S=A-A^T. Let x_i (i=1,...,n-1) be the nonnegative eigenvalues of -S² on the zero-sum space, counted with real multiplicities; sum x_i=n(n-1). Write c_j for the number of directed simple j-cycles (cyclic rotation identified), and c_j* for the formal doubly regular value obtained at x_i=n. Then
```
c6* - c6(T) = (1/384) sum_i (x_i-n)^2 (x_i+2n-21).
```
For odd n>=11 all weights are strictly positive, so a doubly regular tournament (DRT), whenever one exists at that order, is the unique maximizing *type of spectrum*, and equality characterizes DRTs. There may of course be multiple nonisomorphic DRTs. More quantitatively,
```
c6* - c6(T) >= (2n-21)/12 · (c5* - c5(T)).
```
This is stronger than a raw spectral heuristic and is a different statement from [Hardy's sixth score-preserving shell bound](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/research/hardy-crypto-201-regular-tournament-distance-shell-hinge.md), whose weight is x_i+2n-15 because disjoint triangle flips enter that shell. At n=7, simple-six-cycle maximizers include non-DRTs: the 2,640 labeled regular tournaments have c6=28 on 720 boards, c6=35 on the other 1,920. Thus the n>=11 strict conclusion cannot be extrapolated to 7.

## Exact reduction

Let t=m(m+1)/2 be the number of triangles at each named vertex, so c3=nt/3. For two distinct triangles let o_r count unordered pairs sharing r sites. Put W=n binom(t,2)=o1+2o2.

A length-six closed walk is either simple or splits into two triangles. The repeated triangle contributes three based walks. Two distinct triangles sharing one or two sites contribute exactly six based walks per pair: concatenate at a common site and rotate the six positions; concatenation at a second shared site gives only rotations of the same closed walk. Equivalently this follows from the [all-length correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117). Hence
```
tr(A^6)=6c6+3c3+6(o1+o2),
c6=tr(A^6)/6-c3/2-W+o2.
```
For a named arc u->v, let d be its directed-triangle incidence. If the two vertices have c common out-neighbors, then d=m-c; the number of directed two-paths u→w→v is d-1 and from v to u is d. Thus every 4-cycle is counted at its two opposite unordered vertex pairs and
```
c4=(1/2) sum_{u->v} d(d-1)=o2.
```
This identity is special to regularity and uses directed cycle occurrences, not support counts. The **simple** six-cycle read is therefore c6=tr(A^6)/6+c4-W-c3/2. Since every closed four-walk is simple, c4=tr(A^4)/4. On the zero-sum space A=(-I+S)/2 and on the all-one line A=m. Expanding the fourth and sixth powers gives
```
tr(A^4)=m^4+[(n-1)-6n(n-1)+tr S^4]/16
tr(A^6)=m^6+[(n-1)-15n(n-1)+15tr S^4+tr S^6]/64.
```
Thus the only variable part of c6 is (21 tr S^4+tr S^6)/384, or sum_i(21x_i²-x_i³)/384. Subtract the tangent at n:
```
(21x²-x³)-(21n²-n³)-(42n-3n²)(x-n)
  = -(x-n)^2(x+2n-21).
```
The linear term vanishes on summation. Flat spectrum is exactly S S^T=nI-J, which gives constant common-out counts, hence DRT. Similarly from tr(A^5)/5, c5*−c5=sum_i(x_i−n)^2/32, yielding the displayed quantitative comparison.

This closes a real piece of the old Fejer-to-packing discussion: the interval can have the largest four-cycle count and still lose for six-cycles. The condition does not imply an extremum for Hamilton counts, full odd packing, or arbitrary irregular tournaments.

## Cycle-ratio audit

Exact rooted subset DP for all simple cycle lengths at p=7,11,19. The per-root count times n/j gives c_j by translation symmetry; the sum over starting roots would count each cyclic cycle j times. At p=19:
|j|Carousel|Paley|
|--:|--:|--:|
|3|285|285|
|4|2280|1710|
|5|10488|11628|
|6|57456|71250|
|7|391362|424080|
|8|2228472|2349540|
|9|10807884|12156390|
|10|50725744|57717972|
|11|224515210|249208902|
|12|872895188|963390801|
|13|2961329208|3280900392|
|14|8769545304|9628689375|
|15|21901889133|23662379790|
|16|43921097148|46708372638|
|17|66503305202|69401425077|
|18|67779537672|68960492818|
|19|34841356485|34358763933|

In particular the ratio *decreases* from length seven to length nine (391362/424080 >10807884/12156390), contrary to HYP-522 even if one excludes length three. The Hamilton-cycle crossover at 19 is genuine, not a universal monotone profile. At p=7 and 11 the carousel also has less c_n than Paley, namely 17<24 and 5109<5505. The spectral identity agrees with c6 gaps (Paley minus interval) 7,363,13794 at orders 7,11,19. For p=23 the same trace formula gives the exact difference 45793 without an exponential DP (not an all-length census).

## Replays

Exhaustive regular n=3,5,7, directly counting simple cycles and named triangle pairs: 2,666 boards. The seven-site spectrum witness checks the formula including its non-DRT equalities.
```js
function countAll(n){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let hist={},boards=0;const m=(n-1)/2;
 for(let mask=0;mask<2**E.length;mask++){
  let R=new Uint16Array(n),d=new Uint8Array(n);for(let k=0;k<E.length;k++){let [i,j]=E[k];if(!((mask>>>k)&1))[i,j]=[j,i];R[i]|=1<<j;d[i]++}if(d.some(x=>x!==m))continue;boards++;
  const S=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:R[i]&(1<<j)?1:-1));
  const mult=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0))),tr=a=>a.reduce((s,r,i)=>s+r[i],0);
  const S2=mult(S,S),S4=mult(S2,S2),T4=tr(S4),T6=tr(mult(S4,S2));
  let c6=0;for(let s=0;s<n;s++){function dfs(u,used,l){if(l===6){if(R[u]&(1<<s))c6++;return}let b=R[u]&~used&~((1<<(s+1))-1);while(b){let t=b&-b;b^=t;dfs(31-Math.clz32(t),used|t,l+1)}}dfs(s,1<<s,1)}
  let c3=n*m*(m+1)/6,t=m*(m+1)/2,W=n*t*(t-1)/2,o2=0;for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(R[u]&(1<<v)){let D=0;for(let w=0;w<n;w++)if((R[v]&(1<<w))&&(R[w]&(1<<u)))D++;o2+=D*(D-1)/2}
  const trA6=m**6+(n-1-15*n*(n-1)+15*T4+T6)/64;
  if(c6!==trA6/6-c3/2-W+o2)throw Error("cycle identity");
  if(n===7){let drt6=35,drt4=n*n*(n-1),drtT6=-(n**3)*(n-1);if(384*(drt6-c6)!==21*(drt4-T4)+drtT6-T6)throw Error("spectral");hist[c6]=(hist[c6]||0)+1}
 }
 return {n,boards,hist};
}
console.log([3,5,7].map(countAll));
```
Complete cycle profiles at orders 7,11,19 using subset recurrence. All integers at these orders are exact in Float64; final cyclic normalization uses BigInt.
```js
function cycleProfile(n,S){const m=n-1,W=1<<m,dp=new Float64Array(m*W),adj=new Uint32Array(m);const R=Array(n).fill(0);for(let x=0;x<n;x++)for(let s of S)R[x]|=1<<((x+s)%n);
 for(let j=0;j<m;j++){adj[j]=(R[j+1]>>>1);if(R[0]&(1<<(j+1)))dp[(1<<j)*m+j]=1}
 const C=new Float64Array(n+1),pc=new Uint8Array(W);for(let z=1;z<W;z++){pc[z]=pc[z>>1]+(z&1);let b=z;while(b){let c=b&-b,j=31-Math.clz32(c),v=dp[z*m+j];b^=c;if(!v)continue;if(R[j+1]&1)C[pc[z]+1]+=v;let t=adj[j]&~z;while(t){let u=t&-t,k=31-Math.clz32(u);t^=u;dp[(z|u)*m+k]+=v;}}}
 return Array.from(C).map((x,k)=>k>=3?(BigInt(x)*BigInt(n)/BigInt(k)).toString():"0")}
const pairs=[];for(const n of [7,11,19]){const P=[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))];const I=Array.from({length:(n-1)/2},(_,i)=>i+1);pairs.push({n,I:cycleProfile(n,I),P:cycleProfile(n,P)})}console.log(pairs)
```

## Archive lenses and cross-index

- [Hardy's score shell spectral hinge](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/research/hardy-crypto-201-regular-tournament-distance-shell-hinge.md): the six-edge flip shell counts edge-disjoint triangle pairs as well; subtracting them restores the actual six-cycle coefficient 21 instead of 15.
- [Seventh-walk reversal interpolation](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/05-knowledge/results/hadamard_seventh_trace_doubly_regular_arc_reversal_noise_20261211.md): a walk extremum need not be a simple-cycle extremum, hence the explicit repetition correction.
- [Moore seventh-moment depth-six ties](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/research/cauchy-moore-seventh-moment-1754-depth-six-ties.md): short-cycle corrections in an undirected girth-five graph count backtracking spurs; here the directed girth-three condition requires triangle concatenation instead.
Search across all five supporting repos found the shell hinge, seventh trace, and Moore-moment links, not the simple 6-cycle strict deficit. The [previous five-cycle result](https://github.com/eliottcassidy2000/each-problem/commit/548ce428854c09925dd25814936d28583049c0f2) and the [peer's sixth-trace repeat law](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) are the physical inputs. Next: determine whether the seventh simple-cycle correction can be controlled by the same spectrum or a genuinely named pair measure.
