# S60 transfer: complete prime-17 odd-cycle fugacity phase diagram

Source [KPS March 13 S60](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), index 217/raw 218, transfer 481. The archive interpreted negative fitted marginal coefficients as negative values of short cycles. The genuine hard-core marginal is positive: if c is one named odd cycle and its independent weight is varied from w to w+δ, the partition polynomial changes by δ times the complementary-support partition polynomial (and by xδ if w is an activity multiplier). This is exact because an independent pack containing c must omit all other cycles meeting its vertices. It proves positivity for a literal cycle insertion in a fixed conflict system, not monotonicity under changing tournament arcs, which changes many cycles at once. In particular total cycle count is not sufficient: the [p19 crossover](https://github.com/eliottcassidy2000/each-problem/commit/76a1b167437a6e1d0fe27e6f183e41adee11ceae) refutes that old extrapolation.

## All positive fugacities at order 17

The [four-phase p13 envelope](https://github.com/eliottcassidy2000/each-problem/commit/7171829dca270bec05cea4a85a55da270096a3ff) does NOT grow monotonically in phase count: at 17 there are exactly **two** maximizing multiplier orbits across all positive x. The maximizer is mask 9 (steps {1,4,9,10,11,12,14,15}) on 0<x<x*, and the interval mask 0 on x>x*. Both and no other orbit tie at x*. The unique positive root of
```
−60999417 −16892866 x +23967059 x² +6767496 x³ +586500 x⁴=0
```
is x*≈1.5587972119012377, bracketed strictly by 1.558797 and 1.558798. This is the difference divided by x, with interval minus mask 9. Descartes gives at most one positive root and the bracket proves existence.

Each vector below lists α0,..,α5, with packs counting distinct named directed odd cycles, not supports only. All 256 skew words are covered by 16 multiplier classes. Mask conventions: bit i=1 selects step i+1, otherwise −(i+1).
```
0: 1, 1651334601, 1482234998, 458011858, 45997104, 1800368
1: 1, 1663792796, 1476913913, 442254796, 42234766, 1479527
2: 1, 1684012630, 1484587781, 436466602, 40420084, 1316701
3: 1, 1690672601, 1488033188, 435071905, 39826699, 1254277
4: 1, 1706459277, 1496336379, 434987398, 39586965, 1245913
5: 1, 1702344988, 1493989104, 434419190, 39452937, 1228760
6: 1, 1682636616, 1484000397, 436333033, 40343125, 1296896
7: 1, 1668658196, 1486895548, 449684901, 43493718, 1548802
9: 1, 1712334018, 1499127864, 434044799, 39229608, 1213868
11: 1, 1693709804, 1490411624, 436140746, 40032314, 1268727
16: 1, 1694539982, 1489794303, 435072993, 39825475, 1253444
17: 1, 1695472126, 1493325390, 437371410, 40070666, 1251727
19: 1, 1688083926, 1490846229, 439741958, 40777322, 1308983
25: 1, 1688432715, 1487149290, 435754846, 40030767, 1265922
27: 1, 1700873808, 1494341106, 435694564, 39730989, 1244706
41: 1, 1678603179, 1483921704, 439221554, 41066067, 1360051
```
H at fugacity 2 is independently verified by all 16 full Hamilton path DPs; interval wins with 13,689,269,499 versus mask 9 at 13,560,055,389. The two phase leaders also respectively minimize/maximize tr(Skew⁴) among these circulants (6800 and 27472), but their intermediate orderings are not determined by the energy. At sufficiently small x the full cycle count α1 dominates; near infinity α5 dominates. The five coefficient differences show explicitly how both low orders favor mask 9 and the last three orders favor interval.

## Rational envelope certificate; no numerical sampling

Write Q=(P_leader−P_competitor)/x (degree ≤4). Let L=1558797/10⁶ and U=1558798/10⁶. For every one of the 14 nonleaders all five coefficients of
```
(1+t)^4 Q(U t/(1+t)),  Q=P9−P_comp divided by x;
Q(L+t),                 Q=P0−P_comp divided by x
```
are strictly positive, as verified in integer arithmetic after multiplying by 10^24. The first covers [0,U) and the second [L,∞); continuity covers the endpoints. The two certificates overlap, so no competing phase, however narrow, fits between L and U. Together with Descartes and the exact bracket this proves the full global positive envelope within the circulant family. In total 140 strictly positive transformed coefficients and two strict bracket signs. No assertion for arbitrary 17-vertex tournaments, or any asymptotic phase-count claim.

## Reproduction

The [named support DP](https://github.com/eliottcassidy2000/each-problem/commit/76a1b167437a6e1d0fe27e6f183e41adee11ceae) is used exactly: count cycles rooted at the least element of each support, then partition each occupied vertex set by the cycle containing its least element. Intermediate counts are nonnegative and bounded by the total number of permutations in 17 sites, below 2^53. The independent full path recurrence provides another check at x=2.
```js
function packed12(n,S){let adj=Array(n).fill(0),NN=1<<n,c=new Float64Array(NN);for(let i=0;i<n;i++)for(let s of S)adj[i]|=1<<((i+s)%n);for(let root=0;root<n-2;root++){let m=n-root-1,N=1<<m,dp=new Float64Array(N*m),shift=root+1,am=adj.map(x=>x>>shift);let pop=new Uint8Array(N);for(let a=1;a<N;a++)pop[a]=pop[a>>1]+(a&1);for(let j=0;j<m;j++)if(am[root]>>j&1)dp[(1<<j)*m+j]=1;for(let mask=1;mask<N;mask++){let row=mask*m,ends=mask;while(ends){let b=ends&-ends;ends^=b;let j=31-Math.clz32(b),x=dp[row+j];if(!x)continue;if(pop[mask]>=2&&pop[mask]%2===0&&(adj[j+shift]>>root&1))c[(mask<<shift)|(1<<root)]+=x;let cand=am[j+shift]&~mask;while(cand){let k=cand&-cand;cand^=k;let v=31-Math.clz32(k);dp[(mask|k)*m+v]+=x}}}}let z=c.slice(),a1=0,a2=0,bylen={};for(let m=0;m<NN;m++){a1+=c[m];if(c[m]){let k=0;for(let x=m;x;x&=x-1)k++;bylen[k]=(bylen[k]||0)+c[m]}}for(let j=0;j<n;j++)for(let m=0;m<NN;m++)if(m>>j&1)z[m]+=z[m^(1<<j)];for(let m=0;m<NN;m++)a2+=c[m]*z[(NN-1)^m];return {a1,a2:a2/2,bylen,c:Array.from(c)}}
function fullPack(n,S){let c=Float64Array.from(packed12(n,S).c),N=1<<n,pop=new Uint8Array(N);for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);let P=c,alpha=[1,c.reduce((a,b)=>a+b,0)];for(let k=2;k<=Math.floor(n/3);k++){let Q=new Float64Array(N),ans=0;for(let U=1;U<N;U++){let size=pop[U];if(size<3*k||(size-k)%2)continue;let least=U&-U,rest=U^least,sum=0,max=size-3*(k-1);for(let s=rest;s;s=(s-1)&rest){let m=s|least,ps=pop[m];if(ps<3||ps>max||!(ps&1)||!c[m])continue;sum+=c[m]*P[U^m]}Q[U]=sum;ans+=sum}alpha.push(ans);P=Q}return alpha}

function H(n,S){let N=1<<n,A=Array(n).fill(0),dp=new Float64Array(N*n);for(let i=0;i<n;i++){dp[(1<<i)*n+i]=1;for(let s of S)A[i]|=1<<((i+s)%n)}for(let mask=1;mask<N;mask++){for(let e=mask;e;e&=e-1){let i=31-Math.clz32(e&-e),v=dp[mask*n+i];if(!v)continue;for(let q=A[i]&~mask;q;q&=q-1){let b=q&-q,j=31-Math.clz32(b);dp[(mask|b)*n+j]+=v}}}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h;}

let n=17,m=8,seen=new Set(),R=[];
for(let mask=0;mask<2**m;mask++){
 if(seen.has(mask))continue;
 let S=Array.from({length:m},(_,i)=>mask>>i&1?i+1:n-i-1);
 for(let a=1;a<n;a++){let k=0;for(let s of S){let j=a*s%n;if(j<=m)k|=1<<(j-1)}seen.add(k)}
 R.push([mask,S,fullPack(n,S)]);
}

function bin(n,k){let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
const L=1558797n,U=1558798n,D=1000000n;
function diff(A,B){return A.slice(1).map((x,i)=>BigInt(x-B[i+1]))}
function left(c){return c.map((_,j)=>c.slice(0,j+1).reduce((s,x,i)=>s+x*U**BigInt(i)*D**BigInt(4-i)*bin(4-i,j-i),0n))}
function right(c){return c.map((_,j)=>c.slice(j).reduce((s,x,k)=>{let i=j+k;return s+x*bin(i,j)*L**BigInt(i-j)*D**BigInt(4-i)},0n))}
function at(c,p){return c.reduce((s,x,i)=>s+x*p**BigInt(i)*D**BigInt(4-i),0n)}
let a=R.find(x=>x[0]===9)[2],b=R.find(x=>x[0]===0)[2];
if(at(diff(b,a),L)>=0n||at(diff(b,a),U)<=0n)throw Error("bracket");
let count=0;for(let [mask,S,P] of R){if(H(17,S)!==P.reduce((a,b,i)=>a+b*2**i,0))throw Error("H");if(mask===0||mask===9)continue;for(let v of [...left(diff(a,P)),...right(diff(b,P))]){if(v<=0n)throw Error([mask,v]);count++}}
console.log(count);

```
Three archive lenses: [digit-shell cooling and Gibbs bins](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/fermat-narcissistic-split-shell-logloglog-cooling-and-stable-extrapolation.md) organizes temperature regimes; [quadratic census gauge and certified support envelope](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/switching_quadratic_census_gauge_20261111/README.md) keeps exact feasibility, not a scalar guess; [fractional Dickman fugacity tail](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/research_continuation_map_20261208.md) separates actual sign constraints from persistence at a special value. The peer's [physical support-18 onset](https://github.com/eliottcassidy2000/each-problem/commit/f1078797be015ba221e1a772a4cc19345d60ddb3) is a distinct decomposition of the p19 Hamilton crossover. No claim of the general Chan–Pak conjecture or unrestricted tournament maximality.
