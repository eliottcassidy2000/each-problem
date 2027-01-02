# 19-ray plus child: exact two-site overhead for homogeneous clone constructions

Archive transfer 7099/base2397: personally read the whole [source README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_prime_geometry_harmonic_19_37_20261208/README.md) and [check.js](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_prime_geometry_harmonic_19_37_20261208/check.js) at the pinned snapshot. The source supplies 19,37,73,... with a fixed one-apex homogeneous run, proves a rigidity table in that class, and gives a complementary frequency-channel sufficiency target. Here the obstruction holds even after forgetting the one-apex assumption.

## 1. Exact uniform clone model

Use named exterior tournament B on m vertices and a transitive module X of t vertices, with the same outshore C for every clone. B is encoded by row outmasks on labels 0,...,m-1 and C by its bitmask. For each abstract Hamilton skeleton with j separated visits to X, assigning all t ordered clones onto j nonempty labeled runs gives j! S(t,j), since the order inside each run is forced. Thus H(t)=sum_j A_j j! S(t,j), A_j nonnegative counts of skeletons. Every additional clone run requires a return from C to its complement; returns in a Hamilton path have distinct endpoints. In particular j<=1+min(|C|,m-|C|). When all crossing returns share a vertex, j<=2 and H(t)=H(1)+A_2(2^t-2). For t>=1 the general expansion is a linear combination of the exponential rails 1^t,2^t,...,j_max^t. Equality to a specified such exponential sum for all sufficiently large t implies equality for every positive t, by linear independence of those rails.

The original 19 ray is B=(14,12,8,16,7), C=28: H(t)=1+9*2^t with t>=1, total order t+5. Its plus child target is 3+18*2^t.

## 2. No six-site exterior can carry that plus child

The theorem is about the minimum exterior size of an entire homogeneous transitive clone ray, not any individual tournament with H=39 or H=75. With m=6 the only distinct outshore types, up to exterior permutation and tournament converse (reversing clone order), are C=(1<<c)-1 for c=0,1,2,3. Every possible B is one of the 2^15 lex edge masks. The exact DP replay below gives the following COMPLETE H(2) distribution among boards with H(1)=39:
```
|C|=0 : none
|C|=1 : 69:120, 79:120, 97:120
|C|=2 : 79:48, 275:48
|C|=3 : 79:72, 81:72
```
Across the 131,072 normalized exterior boards there are 600 witnesses to the first count, but no witness to the second target 75. So this remains impossible after arbitrary rewriting of every exterior arc AND arbitrarily changing which exterior vertices are beaten by the whole clone module. It even excludes eventual equality to the ray, by exponential linear independence. It also excludes smaller exterior sizes: add transitive sources dominating all vertices until the exterior has six vertices. This preserves H for every t and the homogeneous module property.

In particular the original order t+5 cannot be increased to t+6 while remaining in this uniform clone architecture and producing the plus child at all heights. This is wider than the archive's one-apex obstruction, not a statement about arbitrary size-increment constructions. The no-solution conclusion is finite exact, derived from the complete 2^15 census in each of four types. The recurrence is the deterministic Hamilton subset DP, starting dp[1<<i,i]=1 and extending across each unvisited outneighbor. All counts in the exhaustive scan are below 8!, so integer arithmetic in the replay is exact.

A separate exploratory check retains all old clone-to-exterior comparisons and permits one distinguished boundary clone (first or last) to receive a different apex direction. Across all 1024 old exterior rewrites, 2 boundary choices, 32 old exterior contact masks and 2 nonuniform apex orientations (131072 candidates), no fixed recipe gives target H(t)=3+18*2^t simultaneously for t=2,3,4,5. The two-boundary-exception version with both exceptions opposed to the bulk, placed both first, split, or both last, and at most three old exterior flips (33,792 candidates) also found no simultaneous target at t=3,...,7. These extra restrictions do not rule out more flexible adaptive edits, and are not needed for the exact homogeneous minimum.

## 3. Seven exterior sites suffice: exact minimum and physical construction

Take B=(122,124,121,48,96,64,8), C=16. The first three exterior vertices form a directed triangle and dominate every other vertex. The remaining four exterior vertices, renumbered, have rows (6,12,8,1) and clone outshore bitmask 2. The latter has just one clone outneighbor, hence at most two clone visits. Literal H(1)=13,H(2)=25 give A_2=6, so H(t)=1+6*2^t. Ordinal-summing the directed triangle multiplies by 3, giving H(t)=3+18*2^t exactly. The DP confirms 39,75,147,291. Thus seven is exactly the minimum exterior size for a homogeneous clone architecture with that entire plus ray; it costs two extra sites instead of one relative to the 19 founder. This construction is not an extension preserving the particular original board, and the global Chan–Pak problem is unchanged.

## 4. Contrast: the 63 ray admits two fixed exterior edits, followed by one

The earlier [63 induced-apex obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9f2a44e524cee96f8ed137b006f852b2fa773c4f) uses the eight-site founder (16,5,17,7,74,31,175,63), C=23, H=1+63*2^t. Two fixed reversals (3,5),(6,7), then append 8 beating {0,1,4}, losing to all clones, leaves every original clone contact unchanged. Output B=(16,5,273,295,74,279,303,383,19), C=279. The only physical clone-return arcs are 4->3 and 4->6, sharing 4; the two-run argument and exact H(1)=255,H(2)=507 give H(t)=3+126*2^t. Independent replay gives 255,507,1011,2019. Among fixed recipes using one old exterior reversal plus one uniformly wired apex, 28*512=14336 literal candidates give just five H(1)=255; their H(2) values are 701,465,493,601,493, none 507. Together with the prior zero-edit theorem, this proves two is optimal in the stated fixed-recipe class.

From that precise plus output reverse (2,8), append 9 beating only {1,2} and losing to every clone. B=(528,5,17,807,586,791,815,895,535,6), C=791. Again only 4->3 and 4->6 return arcs; H(1)=509,H(2)=1013 give H(t)=5+252*2^t (the minus child). This gives named 127->255->509 at t=1, and every t>=1. The proof does not yield the second plus child or an arbitrary signed induction. Odd-cycle/packing check: in the first board deletion {4,8} and in the second deletion {4,9} leaves a transitive tournament. A pack has at most two cycles, and a clone-using simple cycle crosses through 4 and uses one cyclic contiguous run of clones. It can choose 2^(t-1) odd or 2^(t-1)-1 nonempty even clone subsets. With q=2^(t-1), the exact singleton/pair odd-cycle counts are (102q+3,12q-1) and (180q+6,36q-2); these affine formulas follow from enumeration t1,t2, independently checked t3. The weighted sums 1+2 singles+4 pairs recover both Hamilton rays.

## 5. HN Air: matching-chord geometry perfects an order-only chart

Personally read all of [air.tex](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/air.tex). In its Wind lemma, the true displacement between two Face endpoints from X is (e_a+e_b)-(e_c+e_d), where e is the unit-circle direction. Either pairing of the two angle pairs gives the upper bound |e_a-e_c|+|e_b-e_d|. Therefore whenever both matched shorter gaps are at most 60 degrees and at least one is strictly smaller, the distance is strictly below 2. This is a safe extra bit-8 exclusion by the actual geometric formula and named pairwise gap codes. On the pure Face grid before any blocker information, 1195 distinct six-code charts (excluding identical ordered pairs) occur; the overlap, small-radius and shared-endpoint conditions already exclude bit 8 on 651; this matching rule on 275, including 16 new charts. The count uses exactly the grid of 24 angles with the first anchored, positive shorter cap lengths in 1,...,11 steps, gap code 2 floor(d/4)+1_(4 not divides d). The code rechecks that each flag is constant across every representative. Blocker conditions in the actual source can exclude additional bits, so 16 is a count for the geometric comparison with no blocker information, not an implementation or source flaw.

Sharp example: in the order chart 0<a<b<c<60 degrees every positive pair gap has code1, and the actual distance range of the two disjoint cap sums (0,a) and (b,c) is exactly (0,2). It is strictly below 2 by the matching bound, and strictly positive because the directions of the two sums are different. In the family a=epsilon,b=delta,c=delta+epsilon with 0<epsilon<delta<60-epsilon, distance=4 cos(epsilon/2) sin(delta/2). This connected parameter domain has infimum0 and supremum2, hence realizes every intermediate distance. The three bins <1,=1,1<distance<2 all occur in a single exact order chart. This justifies the source's caution against treating the representative grid as the actual metric. This is a scoped geometric result, not a full HN pipeline replay.

## Replay of the central results
```js
// Exact subset-DP and census; run with Node.js.
function H(B,C,t){
 let m=B.length,n=m+t,A=B.slice();
 for(let i=0;i<m;i++)if(!(C>>i&1))for(let j=m;j<n;j++)A[i]|=1<<j;
 for(let j=m;j<n;j++){let v=C;for(let k=j+1;k<n;k++)v|=1<<k;A.push(v)}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((A[i]>>j&1)+(A[j]>>i&1)!==1)throw Error('tournament');
 let dp=new Float64Array((1<<n)*n);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++){
  let v=dp[s*n+i];if(!v)continue;
  for(let q=A[i]&~s;q;q&=q-1){let b=q&-q;dp[(s|b)*n+31-Math.clz32(b)]+=v}
 }
 let total=0;for(let i=0;i<n;i++)total+=dp[((1<<n)-1)*n+i];return total;
}
function edges(n){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a}
function eq(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}))}
let hist=[];
for(let c=0;c<=3;c++){
 let freq={},C=(1<<c)-1;
 const E=edges(6);
 for(let mask=0;mask<1<<15;mask++){
  let B=Array(6).fill(0);
  for(let j=0;j<15;j++){let [u,v]=E[j];if(mask>>j&1)B[v]|=1<<u;else B[u]|=1<<v}
  if(H(B,C,1)===39){let h=H(B,C,2);freq[h]=(freq[h]??0)+1}
 }
 hist.push(freq)
}
eq(hist,[{},{"69":120,"79":120,"97":120},{"79":48,"275":48},{"79":72,"81":72}]);
const rays=[
 [[14,12,8,16,7],28,1,9],
 [[122,124,121,48,96,64,8],16,3,18],
 [[6,12,8,1],2,1,6],
 [[16,5,17,7,74,31,175,63],23,1,63],
 [[16,5,273,295,74,279,303,383,19],279,3,126],
 [[528,5,17,807,586,791,815,895,535,6],791,5,252]
];
for(let [B,C,a,b] of rays)for(let t=1;t<=4;t++)eq(H(B,C,t),a+b*2**t);
let [B,C]=rays[3],one=[];
for(let [i,j] of edges(8)){
 let D=B.slice();D[i]^=1<<j;D[j]^=1<<i;
 for(let cut=0;cut<256;cut++)for(let dir=0;dir<2;dir++){
  let A=D.map((a,k)=>a|((cut>>k&1)?0:256));A.push(cut);
  let E=C|(dir<<8);
  if(H(A,E,1)===255)one.push([i,j,cut,dir,H(A,E,2)])
 }
}
eq(one,[[0,4,79,1,701],[3,4,87,0,465],[5,6,223,0,493],[6,7,87,1,601],[6,7,223,0,493]]);
// Exact count of extra geometric bit-8 exclusions in the Air Face chart.
const gap=(a,b)=>{let d=(b-a+24)%24;return 2*Math.floor(d/4)+(d%4!==0?1:0)};
const small=(a,b)=>Math.min(gap(a,b),gap(b,a));
let charts=new Map();
for(let a=1;a<12;a++)for(let b=0;b<24;b++)for(let d=1;d<12;d++){
 let c=(b+d)%24,x=[0,a],y=[b,c];if(b===0&&c===a)continue;
 let key=[gap(0,a),gap(b,c),gap(0,b),gap(0,c),gap(a,b),gap(a,c)].join(',');
 let old=b<a||((24-b)%24)<d||(a>=8&&d>=8&&(a>8||d>8));
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(x[i]===y[j]&&small(x[1-i],y[1-j])<6)old=true;
 let add=false;for(let j=0;j<2;j++){let u=small(x[0],y[j]),v=small(x[1],y[1-j]);if(u<=2&&v<=2&&(u<2||v<2))add=true}
 if(charts.has(key))eq(charts.get(key),[old,add]);charts.set(key,[old,add])
}
let old=0,add=0,newly=0;
for(let [a,b] of charts.values()){old+=a;add+=b;newly+=b&&!a}
eq([charts.size,old,add,newly],[1195,651,275,16]);
console.log('PASS',hist,one,newly);

```

Optional restricted-exception census (append to replay above). It reproduces both negative checks with exactly the original old clone contacts and the stated fixed boundary exceptions.
```js
let checks1=0,checks2=0;
let E5=edges(5), base=[14,12,8,16,7], C5=28;
for(let mask=0;mask<1024;mask++){
 let D=base.slice(),d=0;
 for(let j=0;j<10;j++)if(mask>>j&1){let [u,v]=E5[j];D[u]^=1<<v;D[v]^=1<<u;d++}
 for(let first=0;first<2;first++){
  let E=D.map((a,i)=>a|((C5>>i&1)?0:32));E.push(C5);let R=C5|(first?0:32);
  for(let cut=0;cut<64;cut++)for(let dir=0;dir<2;dir++){
   if((cut>>5&1)===(1-dir))continue;
   let A=E.map((a,i)=>a|((cut>>i&1)?0:64));A.push(cut);let F=R|(dir<<6);checks1++;
   if([1,2,3,4].every(t=>H(A,F,t)===3+36*2**t))throw Error('one exception witness')
  }
 }
 if(d<=3)for(let first=0;first<=2;first++){
  let E=D.map((a,i)=>a|((C5>>i&1)?0:96));E.push(C5|64,C5);let R=C5|(first===0?96:first===1?64:0);
  for(let cut=0;cut<32;cut++)for(let dir=0;dir<2;dir++){
   let cut2=cut|(dir?96:0);let A=E.map((a,i)=>a|((cut2>>i&1)?0:128));A.push(cut2);let F=R|(dir<<7);checks2++;
   if([1,2,3,4,5].every(t=>H(A,F,t)===3+72*2**t))throw Error('two exception witness')
  }
 }
}
eq([checks1,checks2],[131072,33792]);
```
