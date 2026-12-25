# Rank20 conditional Moore trade: disjoint rectangle charges and exact integer degree fence

25 Dec 2026. Extends [the rank18 rigidity theorem](https://github.com/eliottcassidy2000/each-problem/commit/a07ab03c0da31069369c851403b29b979b60a29d) and its 606 raw rank-budget20 residual triples, using its actual distinct-row pivot restrictions and the degree identities of an actual pair of degree57 Moore graphs. This is a further necessary screen, not rank20 rigidity or Moore-57 nonexistence.

## Do not spend a named missing pattern twice
Use the previous H=XQXᵀ chart, j pivots, s₀=max(0,2j−q), r=max(0,s₀−2), V=diag(Q_J)1ᵀ+1diag(Q_J)ᵀ−2Q_J. For r>0 at least one actual nonzero V_ij has s=m_i+m_j≤min(M,floor(2M/r)), where M is the total count of unavailable ordered opposite patterns. In particular s≥2. Retain this actual s rather than setting it equal to the average threshold; let l=j−s. The two named pools from the previous proof have ≥l rows each, none indexed by i or j, with V_ia=V_ib=V_ja=V_jb=0. Across their l×l rectangle any V_ab≠0 requires a *missing ordered pattern with positive index a*, distinct from the m_i+m_j patterns whose positive index is i or j. Thus there are at most M−s such cells, not M. The same-sign rectangle has at least E=max(0,l²−M+s) edges.

When l≥2, using the integral minimizer of the sum of degree-pair counts, write E=al+b, 0≤b<l. A K₂,₂-free l×l graph requires
    l a(a−1)+2ba ≤ l(l−1),
since distributing E incident edges evenly minimizes the number of unordered pairs in each row; every column pair is counted at most once. This is stronger than continuous Jensen. Every actual M must pass for at least one s∈[2,min(M,floor(2M/r))] (or l<2). Let M₁ be the smallest such M, with zero when r=0. The same charging of low patterns, high patterns, and singleton losses gives capacity
    C=min(2j²−3max(0,j−floor(q/2)), 2j²−ceil(s₀/2)−M₁).
At full q=j=16,17,18,19,20 the capacities are 448,509,567,635,700.

## Exact common-neighbor pair degree envelope

For t residual vertices let R be total induced degree (even), V_out=57t−R, W=3250−t. From the previous exact pair identity the continuous lower bound can be replaced by the following integer minimum, where a=floor(R/t), b=floor(V_out/W):
    I(R)=t a²+(R−ta)(2a+1)+W b(b−1)+2b(V_out−Wb).
If R₀ is the least even integer ≥t d₀ (d₀ the previous proved real lower bound), then the forward discrete slope of I at R₀ is (2a+1)−2 floor((V_out−1)/W) when V_out>0. Slopes are nondecreasing in R; if this is nonnegative then I(R₀)>t(t−1) excludes the entire degree range. If R₀>57t the range is empty already. This retains physical adjacency parity and fractional degree deficits.

Exact replay scan using the same rational d₀, S and layer cake as the preceding rank18 proof:
```js
function cap(j,q){
 let s0=Math.max(0,2*j-q),L=Math.ceil(s0/2),r=Math.max(0,s0-2),m0=0;
 if(r>0)for(let M=0;M<=j*(j-1);M++){
   let smax=Math.min(M,Math.floor(2*M/r)),ok=false;
   for(let s=2;s<=smax;s++){
     let l=j-s,E=Math.max(0,l*l-M+s);
     if(l<2){ok=true;break}
     let a=Math.floor(E/l),b=E%l;
     if(E<=l*l&&l*a*(a-1)+2*b*a<=l*(l-1)){ok=true;break}
   }
   if(ok){m0=M;break}
 }
 return Math.min(2*j*j-3*Math.max(0,j-Math.floor(q/2)),2*j*j-L-m0)
}
let fail=[],checks=0,reduced=0;
for(let q=5;q<=20;q++){
 let C=Array.from({length:q+1},(_,j)=>cap(j,q));
 for(let c=0;c<=20-q;c++)for(let t=q;t<=C[q];t++){
  let S=Math.min(2*t+q*(q-1)-Math.ceil(q/2)+q*c,q*(t+c)),rn=0,rd=1;
  for(let j=1;j<=q;j++){let a=Math.min(t,C[j]);if(a*rd>rn*j){rn=a;rd=j}}
  let un=S*rn,ud=2*rd*t;
  for(let [a,b] of [[t+c,2],[q*(q+1),2]])if(a*ud<un*b){un=a;ud=b}
  let dn=BigInt((57-2*c)*ud-un),D=BigInt(ud),T=BigInt(t),W=3250n-T,E=57n*D-dn;
  let slope=(2n*dn+D)*W-2n*T*E;
  let gap=(dn*dn-E*D-(T-1n)*D*D)*W+T*E*E;
  checks++;
  if(dn<=0n||slope<0n||gap<=0n){
    let R=Math.max(0,2*Math.ceil(Number(dn)*t/(2*ud))),V=57*t-R,w=3250-t,
       a=Math.floor(R/t),b=Math.floor(V/w);
    let I=t*a*a+(R-a*t)*(2*a+1)+w*b*(b-1)+2*b*(V-w*b);
    if(R>57*t || (2*a+1-2*Math.floor((V-1)/w)>=0&&I>t*(t-1)))reduced++;
    else fail.push([q,c,t]);
  }
 }
}
if(checks!==26092||reduced!==16||fail.length!==555)throw Error("screen");
```
The integer quantities used to ceil R stay below 2^53; the rational pair-screen itself uses BigInt. The new rectangle screen leaves 571 rather than 606 raw triples; integer degree rounding removes another 16, leaving 555. Residual groups (rank q, charged centers c, count, min t, max t):
12,8: 1, 252, 252
13,7: 5, 293, 297
14,6: 12, 332, 343
15,5: 20, 377, 396
16,4: 57, 392, 448
17,2: 6, 504, 509
17,3: 69, 441, 509
18,1: 13, 555, 567
18,2: 78, 490, 567
19,0: 28, 608, 635
19,1: 127, 509, 635
20,0: 139, 562, 700

There is no rank20 conclusion. Actual peeling constraints further restrict some raw triples; the still-open q20,c0 support window is 562..700, versus 560..709. Fresh archive lenses: [dyadic rectangle parity query geometry](https://github.com/eliottcassidy2000/math/commit/bf3ee818d673fa8e24f352aa889deed1bab43cfc) retains the physical rectangle; [mass-50 residual integer cut rounding](https://github.com/eliottcassidy2000/math/commit/6ea4007e7aac72ffceae19a27cde5ba12d03c08a) separates integral rounding from its continuous bound; [forbidden-rectangle butterfly rounding](https://github.com/eliottcassidy2000/math/commit/9c2690cf1132a3aa3d2edeb59cb29c4f76efee79) is an independent named contact constraint. Compare the peer [missing-cross-cell midpoint charge](https://github.com/eliottcassidy2000/each-problem/commit/f21326f10056afef76266f2fe48482037f705d60): here the missing patterns already paid by the distinguished rows cannot be reused in the cross rectangle. The unrestricted degree57 existence question is unaffected.
