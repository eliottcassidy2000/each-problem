# S58: exact odd-cycle packing phase diagrams at p=13 and 19

Historical [S58 receipt](https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e) specifically requests full alpha decomposition at 13 or 19. It reports conflicting n19 Hamilton count values. Here a rotation-quotiented exact subset recurrence obtains all packing coefficients for both n19 founders and all six prime13 connection-set orbits; independent rooted Hamilton DP agrees at activity z=2. This is a finite exact phase result, not a proof of unrestricted interval maximality.

For a named subset B let C(B) be the number of directed simple cycles occupying exactly B if |B| is odd and at least three, zero otherwise. Let F(B;z) count packs of pairwise vertex-disjoint odd directed cycles in B, weighted z per cycle. For any b∈B,

F(B;z)=F(B\{b};z)+z Σ_{b∈U⊆B} C(U) F(B\U;z), F(∅)=1.

The two terms partition the packs by whether b is used and in which cycle. Counts C are evaluated by a rooted Held–Karp array starting at vertex 0, using translation symmetry to shift every nonempty B's least vertex to zero. Rooting a cycle at a specified vertex counts it exactly once. The packing recurrence keeps one canonical bitmask per rotation orbit, processing in increasing cardinality; all terms refer to strictly smaller supports. At 19 this requires only 27,595 nonempty orbit states and 30,806,580 subset-loop visits per board. A path with fixed first site has at most 18! possibilities, below 2^53. Packing counts also use exact nonnegative integers in the range below 2^53 (every intermediate coefficient is bounded by the full-support coefficient, since extending with unused vertices injects; an overflow past 2^53 cannot go back below it under the nonnegative recurrence). No rounding or interpolation is used to obtain coefficients. The known odd-cycle packing identity gives H=F(V;2), checked independently by summing the full rooted Hamilton row times n.

## n19: two founders, one positive crossing

Increasing coefficient order: interval [1,126443605257,122111579294,42960731622,5521030944,331078344,4100656]; Paley [1,130965270477,123659531220,41184418943,4903920444,251464164,2221081]. Thus Paley wins not just single cycles but also PAIRS; interval wins every packing order 3..6. Their difference divided by z (interval minus Paley) has coefficients [-4521665220,-1547951926,1776312679,617110500,79614180,1879575]. Descartes' rule and opposite signs at zero and infinity imply exactly one positive crossing near 1.537360636. The 7 and 11 founder crossings similarly are exactly 3 and the positive root of -2772+231z+319z² (about 2.607905632). The interval H at 19 is 1,184,212,824,763 and Paley H is 1,172,695,746,915.

## n13: four distinct phases including an extremely narrow intermediate champion

Name the six orbits 0..5 in the order in the table below. All are verified exactly; multiplicative relabeling partitions the 64 skew sets. For z>0 the upper envelope has the following sequence:

4 (adjacent quartic CT13) → 5 → 3 → 0 (interval).

The three transition points are respectively the roots in (1.63263,1.63264), (1.93331,1.93332), (1.93440,1.93441) of the difference polynomials (4−5)/z, (5−3)/z, (0−3)/z given in the exact sign table below. Orbit 3 wins on an extremely narrow but nonempty activity interval of length about .001095.

Proof of upper envelope: Orbits 1 and 2 lose to orbit 4 throughout 0<z≤2: (4−1)/z=20397+2834z−1963z²−182z³≥20397−1963·4−182·8>0 and (4−2)/z=12051−52z−637z²+26z³≥12051−104−2548>0. For z≥2 both lose to interval, since each of (0−1)/z and (0−2)/z has one sign change from negative constant to positive higher powers and is positive at 2. (4−5)/z is strictly decreasing on [0,2] by its derivative -4342−130z+624z²<0 there. All remaining difference polynomials in the sign table have exactly one sign change, hence one positive root; their ordered disjoint rational brackets and signs determine the ordering. In particular 4 beats 3 and 0 until past the first crossing; 5 beats 0 until past its crossing with 3; then 3 stays above 0 until the third crossing. After the third crossing 0 beats all three; for z>2 this follows directly from the one positive root of differences (0−4),(0−5),(0−3). Hence the upper envelope is rigorously certified by finite integer sign evaluations and Descartes, not a numerical graph.

Exact sign table: each row [i,j, ascending coefficients of (F_i−F_j)/z, lower numerator, upper numerator, value at lower times 10^15, value at upper times 10^15], denominator 100000.
[[4,5,[6357,-4342,-65,208],163263,163264,"27000230648976","-1909493301248"],[5,3,[14703,2366,-4303,-442],193331,193332,"1847846708578","-190435235542656"],[0,3,[-18850,-4680,5772,871],193440,193441,"-133530382336000","140753771120391"],[0,4,[-39910,-2704,10140,1105],191794,191795,"-263002850426680","220859102286875"],[0,5,[-33553,-7046,10075,1313],193395,193396,"-167038129799125","299519569397568"],[4,3,[21060,-1976,-4368,-234],189678,189679,"24645669262032","-186073977558326"]]

## Replay
```js
function packs(n,S){
 const N=1<<n,full=N-1,m=Math.floor(n/3),adj=new Int32Array(n);
 for(let i=0;i<n;i++)for(let s of S)adj[i]|=1<<((i+s)%n);
 const pc=new Uint8Array(N);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);
 // Rooted path counts, root0, includes 0; every circuit counted once.
 const dp=new Float64Array(N*n),C=new Float64Array(N);dp[n]=1;
 for(let mask=1;mask<N;mask+=2){
   let cur=mask,base=mask*n,cy=0;
   while(cur){let l=cur&-cur,v=31-Math.clz32(l);cur^=l;let cnt=dp[base+v];if(!cnt)continue;
      if((adj[v]&1)&&pc[mask]>=3&&(pc[mask]&1))cy+=cnt;
      let q=adj[v]&~mask&full;while(q){let d=q&-q,w=31-Math.clz32(d);q^=d;dp[(mask|d)*n+w]+=cnt}
   }C[mask]=cy;
 }
 for(let s=2;s<N;s+=2){let r=31-Math.clz32(s&-s);C[s]=C[s>>r]}
 // Canonical rotations; each orbit may use smallest numerical mask.
 const can=new Int32Array(N);can.fill(-1);can[0]=0;
 for(let i=1;i<N;i++)if(can[i]<0){let t=i;do{can[t]=i;t=((t<<1)&full)|(t>>(n-1))}while(t!==i)}
 const F=new Float64Array(N*(m+1));F[0]=1;let loops=0,states=0;
 // Iterate by cardinality, then representative; use canonical residues for smaller subsets.
 for(let k=1;k<=n;k++)for(let s=1;s<N;s++)if(can[s]===s&&pc[s]===k){
  states++;let r=s&-s,rest=s^r,base=s*(m+1),b=can[rest]*(m+1),lim=Math.floor(k/3);
  for(let j=0;j<=lim;j++)F[base+j]=F[b+j];
  for(let t=rest;t;t=(t-1)&rest){loops++;if(pc[t]<2||(pc[t]&1))continue;let u=t|r,c=C[u];if(!c)continue;
    let v=s^u,index=can[v]*(m+1),h=Math.floor(pc[v]/3);
    for(let j=0;j<=h;j++)F[base+j+1]+=c*F[index+j];
  }
 }
 let coeff=Array.from(F.slice(full*(m+1),(full+1)*(m+1)));
 if(coeff.some(x=>!Number.isSafeInteger(x)))throw Error('unsafe');
 let H=coeff.reduce((s,x,j)=>s+x*2**j,0),direct=n*dp.slice(full*n,(full+1)*n).reduce((s,x)=>s+x,0);if(H!==direct)throw Error('H mismatch');return {n,S,states,loops,coeff,H,direct}
}
for(let n of [7,11,13,19]){
let qr=[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))],ci=Array.from({length:(n-1)/2},(_,i)=>i+1);
console.log(packs(n,ci));if(n%4===3)console.log(packs(n,qr))
}
let n=13,m=6,seen=new Set();for(let b=0;b<64;b++){let S=Array.from({length:m},(_,i)=>(b>>i)&1?n-i-1:i+1).sort((a,b)=>a-b);let key=S.join(',');if(seen.has(key))continue;for(let k=1;k<n;k++)seen.add(S.map(i=>i*k%n).sort((a,b)=>a-b).join(','));console.log(packs(n,S));}
```

Output (repeated interval13 row is an intentional consistency check):
[{"n":7,"S":[1,2,3],"states":19,"loops":192,"coeff":[1,59,14],"H":175,"direct":175},{"n":7,"S":[1,4,2],"states":19,"loops":192,"coeff":[1,80,7],"H":189,"direct":189},{"n":11,"S":[1,2,3,4,5],"states":187,"loops":8796,"coeff":[1,18397,11110,1474],"H":93027,"direct":93027},{"n":11,"S":[1,4,9,5,3],"states":187,"loops":8796,"coeff":[1,21169,10879,1155],"H":95095,"direct":95095},{"n":13,"S":[1,2,3,4,5,6],"states":631,"loops":64470,"coeff":[1,606027,436748,87568,3224],"H":3711175,"direct":3711175},{"n":19,"S":[1,2,3,4,5,6,7,8,9],"states":27595,"loops":30806580,"coeff":[1,126443605257,122111579294,42960731622,5521030944,331078344,4100656],"H":1184212824763,"direct":1184212824763},{"n":19,"S":[1,4,9,16,6,17,11,7,5],"states":27595,"loops":30806580,"coeff":[1,130965270477,123659531220,41184418943,4903920444,251464164,2221081],"H":1172695746915,"direct":1172695746915},{"n":13,"S":[1,2,3,4,5,6],"states":631,"loops":64470,"coeff":[1,606027,436748,87568,3224],"H":3711175,"direct":3711175},{"n":13,"S":[2,3,4,5,6,12],"states":631,"loops":64470,"coeff":[1,625540,436618,79391,2301],"H":3669497,"direct":3669497},{"n":13,"S":[1,3,4,5,6,11],"states":631,"loops":64470,"coeff":[1,633886,439504,78065,2093],"H":3683797,"direct":3683797},{"n":13,"S":[3,4,5,6,11,12],"states":631,"loops":64470,"coeff":[1,624877,441428,81796,2353],"H":3707483,"direct":3707483},{"n":13,"S":[2,4,5,6,10,12],"states":631,"loops":64470,"coeff":[1,645937,439452,77428,2119],"H":3703011,"direct":3703011},{"n":13,"S":[3,5,6,9,11,12],"states":631,"loops":64470,"coeff":[1,639580,443794,77493,1911],"H":3704857,"direct":3704857}]

The simple-cycle asymptotic sign for fixed length differs from full order-n fugacity selection; the new order19 coefficient comparison also corrects the simplistic claim that the interval has more independent pairs. Neither the sampled order23 result nor the all-order conjecture is settled here.
