# S21 transfer 2343: the bounded-core two-far cover theorem, exact wide overshoot

Sources read: [KPS S21 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1180-from-kind-pasteur-2026-06-20-kps-s21-tournaments-and-runne.md), [THM-557](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-557-lrc-single-block-decorrelated-extremality.md), [HYP-2694](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2694-lrc-single-block-extremal-wide-cover.md), [S67 exact survival gate](https://github.com/eliottcassidy2000/each-problem/commit/2e0ccc5fd814a0daa42cf62926544b8e52097e8f), and [S19 sharp one-far maxima](https://github.com/eliottcassidy2000/each-problem/commit/f30e6cf413b7ea1c7380ebd6461cce27880d936e).

Let E primitive, |E|=k in 8,...,12, 0 in E, p0(E) the measure of x in [0,1) for which the colors floor(7e x) mod 7 hit all six inner sectors. Assume exactly two offsets u,v exceed 14; all other offsets form B contained in {0,...,14}.

**Theorem.** At orders 8,9,10,12 every such E has strictly smaller p0 than the corresponding sharp single-far maximum M_k from S19. At order 11, there is exactly ONE E with p0 >= M_11: E={0,2,4,6,8,9,10,12,14,16,18}, with p0=1943/3528 and p0 − M_11=113/35280>0. In particular this is the unique global maximum for exactly two far offsets at order 11. No equality with M_k occurs at any order. At orders 8,9,10,12 we prove the strict bound, not the exact two-far maximum.

Combining with S19 yields the following **unique global maxima for at most two offsets exceeding 14**, at all heights:

| k | max p0 | set |
|---|---|---|
|8|481/1470|0,...,7|
|9|2447/5880|0,...,8|
|10|8899/17640|0,...,9|
|11|3419/5880|0,...,10|
|12|11381/17640|0,...,10,12|

The last is not a consecutive block. This scope does not cover three or more far offsets, or prove the unrestricted LRC14. It takes a direct upper route, rather than the S67 Bonferroni currency. Thus the source's hoped-for multi-carrier approximation need not be assumed on the bounded-core two-far branch, even when the two far carriers are strongly correlated.

## Pointwise upper certificate

Let on a core wall-atom R be the missing color set, t=|R|, and I_u,I_v indicate whether the corresponding far label is in R. For cover indicator F we have
F <= 1[t=0]+(W_t/2)(I_u+I_v), with W=(0,2,1,0,0,0,0).
For t=1 success means at least one of the two hits; for t=2 success requires two distinct hits; for t>=3 success impossible. If marginals were uniform the upper score would be L_t/7, L=(7,2,2,0,0,0,0). No independence is necessary to use the pointwise inequality.

As in S67 define H_R(y)=W_t integral_0^y (1[floor(7s) in R]−t/7) ds, periodic. Then P(R,j)=49 H_R(j/7)=W_t(7|R∩{0,...,j−1}|−jt). The seam from R to S contributes (H_R({ux})−H_S({ux}))/(2u). For an upper bound use J=sum over internal walls of max_j(P(R,j)−P(S,j)), with 0<=j<=7. Thus
p0(E) <= (L dot p(B))/7+J/(98u)+J/(98v).
The bound prices individual marginals even at an arbitrary joint resonance.

Take D=7 lcm(1,...,14)=2522520 and the 448 common core wall intervals. Their exact depth masses n_t in mesh units satisfy sum=D. With target N/Q=M_k the baseline slack numerator is G=7DN−Q(L dot n); exact census below has G>0 for every core. A sufficient cutoff for each far speed is
C2=floor(2 J 7 D Q/(98 G))+1,
ensuring its share of the upper error is strictly less than half the baseline slack.

For u=15,...,C2−1 compute E_u exactly from internal seams:
if m=ux mod D (x is mesh wall numerator), j=floor(7m/D), r=m−jD/7, set A(R,m)=W_t[D|R∩{0,...,j−1}|+7r 1[j in R]−tm].
Then E_u=sum(A(R,m)−A(S,m)), and the contribution is E_u/(14Du). A pair not strictly certified must have at least one marked member with uG<=QE_u. This is a finite bank with no correlation premise.

For each marked (B,u), promote u into the core. With one far left, the indicator is EXACTLY 1[t=0]+V_t I_v, V=(0,1,0,0,0,0,0). Its center is K=(7,1,0,...)/7. Using the actual new mesh d=7 lcm(B∪{u} positive), G1=7dN−Q(K dot n'), and the corresponding unsigned maximum seam J1, obtain
p0(E) <= (K dot n')/(7d)+J1/(49v).
All marked cores have G1>0. Consequently v>=C1=floor(J1 7dQ/(49G1))+1 is safe. The only remaining rows have 15<=v<C1, v≠u, with gcd of the whole E equal to 1. We retain any smaller v as well, rather than assuming the marked u is the smaller far offset.

## Exact census
| k | cores | min G | max C2 | tested marginals | marks | last marked u | max C1 | residual sets | primitive residual | >= target |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|8|2002|79847848080|195|138454|597|52|90|10807|10165|0|
|9|3003|4548103560|137|147088|276|24|110|5750|5617|0|
|10|3432|258978720|386|164169|219|42|218|6500|6178|0|
|11|3003|5804318520|406|166075|279|68|171|11382|11382|1|
|12|2002|4285481200|252|121601|196|21|121|9051|9051|0|

13,442 cores, 737,387 finite marginal tests, 1,567 marked cores, 43,490 distinct residual sets, 42,393 primitive. No equality anywhere. The largest p0 values INSIDE the residual bank are respectively 82169/366520,3852/11760,197998/435120,19430/35280,238949/388080. The order-11 row is globally sharp since it alone exceeds its target. The source thresholds for the other four orders plus that order-11 value are strictly below their corresponding bounded maxima, establishing the at-most-two-far theorem. Outside the finite bank all inequalities are strict by the two-stage seam proof.

Independent analytical audit checked the signs, scaling, cutoffs, and exact pointwise inequality. The independent numerical replay was interrupted by executor replacement; the census above is the completed primary exact replay, not claimed independently reproduced. The following unified executable reconstructs the tested stages.

```js
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[1,0,0,0,0,0,0], W=[0,2,1,0,0,0,0], L=[7,2,2,0,0,0,0], K=[7,1,0,0,0,0,0], V=[0,1,0,0,0,0,0];
const targets=[[23827,105105],[1331,3570],[233,490],[6439,11760],[4167,6664]];
const pc=n=>{let k=0;while(n){n&=n-1;k++}return k};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const div=(a,b)=>{assert(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>0);
 const q=Math.floor(a/b);assert(q*b<=a && a<(q+1)*b);return q};
const cut=(a,b)=>Number(BigInt(a)/BigInt(b))+1;
function wall(B){
 const d=7*B.filter(Boolean).reduce(lcm,1);
 const x=[...new Set([0,d,...B.filter(Boolean).flatMap(b=>Array.from({length:7*b+1},(_,j)=>d/(7*b)*j))])].sort((a,b)=>a-b);
 return [d,x];
}
function masks(B,d,x){
 return x.slice(1).map((b,i)=>{let z=1;for(let s of B)z|=1<<(div(7*s*(x[i]+b),2*d)%7);return 126&~z});
}
const P=(w,R,j)=>w[pc(R)]*(7*pc(R&((1<<j)-1))-j*pc(R));
function jtable(w){return Array.from({length:128},(_,R)=>Array.from({length:128},(_,S)=>
 Math.max(...Array.from({length:8},(_,j)=>P(w,R,j)-P(w,S,j)))));
}
const J2=jtable(W),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));

const H=Array.from({length:407},(_,u)=>{
 if(u<15)return null;const h=new Int32Array(xx.length*64);
 for(let i=0;i<xx.length;i++){const n=u*xx[i]%D,j=div(7*n,D),rem=n-j*(D/7);
  for(let r=0;r<64;r++){const R=r<<1,t=pc(R);h[64*i+r]=W[t]*(D*pc(R&((1<<j)-1))+((R>>j)&1)*7*rem-t*n)}}
 return h;
});
const rows={},seen=new Set(), flags=[];
for(let mask=0;mask<2**14;mask++){
 const k=pc(mask)+3;if(k<8||k>12)continue;
 const B=[0];for(let s=1;s<=14;s++)if(mask>>(s-1)&1)B.push(s);
 const R=labels.map(col=>{let z=1;for(let s of B)z|=col[s];return 126&~z});
 const [N,Q]=targets[k-8],p=hist(R,xx), G=7*D*N-Q*dot(L,p), J=seam(R,J2);assert(G>0&&Number.isSafeInteger(G));
 const c2=Number(BigInt(2*J*7*D)*BigInt(Q)/(98n*BigInt(G)))+1;assert(c2<=406);
 const a=rows[k]??={cores:0,minG:Infinity,maxCut2:0,halfTests:0,flags:0,last:0,maxCut1:0,pairs:0,primitive:0,failures:[],ties:0,max:null};
 a.cores++;a.minG=Math.min(a.minG,G);a.maxCut2=Math.max(a.maxCut2,c2);
 const edges=[];for(let i=1;i<R.length;i++)if(R[i-1]!==R[i])edges.push([64*i+(R[i-1]>>1),64*i+(R[i]>>1)]);
 for(let u=15;u<c2;u++){
  const h=H[u];let E=0;for(let [i,j] of edges)E+=h[i]-h[j];
  assert(Number.isSafeInteger(u*G)&&Number.isSafeInteger(Q*E));a.halfTests++;
  if(u*G>Q*E)continue;
  a.flags++;a.last=Math.max(a.last,u);
  const B1=[...B,u],[d,x]=wall(B1),RR=masks(B1,d,x);
  const G1=7*d*N-Q*dot(K,hist(RR,x)),j1=seam(RR,J1);
  assert(G1>0&&Number.isSafeInteger(G1)&&Number.isSafeInteger(j1*7*d));
  const c1=Number(BigInt(j1*7*d)*BigInt(Q)/(49n*BigInt(G1)))+1;
  a.maxCut1=Math.max(a.maxCut1,c1);flags.push({k,B,u,c1});
 }
}
for(const {k,B,u,c1} of flags){
 const a=rows[k],[N,Q]=targets[k-8];
 for(let v=15;v<c1;v++){
  if(u===v)continue;
  const F=[...B,Math.min(u,v),Math.max(u,v)],key=F.join(",");
  if(seen.has(key))continue;seen.add(key);a.pairs++;
  if(F.reduce(gcd)!==1)continue;a.primitive++;
  const [dd,y]=wall(F),num=dot(C,hist(masks(F,dd,y),y)),g=BigInt(N)*BigInt(dd)-BigInt(Q)*BigInt(num);
  if(a.max===null||BigInt(num)*BigInt(a.max[1])>BigInt(a.max[0])*BigInt(dd))a.max=[num,dd,F];
  if(g<0n)a.failures.push({F,num,den:dd});if(g===0n)a.ties++;
 }
}
const want=[[2002,79847848080,195,138454,597,52,90,10807,10165,0],[3003,4548103560,137,147088,276,24,110,5750,5617,0],[3432,258978720,386,164169,219,42,218,6500,6178,0],[3003,5804318520,406,166075,279,68,171,11382,11382,1],[2002,4285481200,252,121601,196,21,121,9051,9051,0]];
for(let k=8;k<=12;k++){const a=rows[k],actual=[a.cores,a.minG,a.maxCut2,a.halfTests,a.flags,a.last,a.maxCut1,a.pairs,a.primitive,a.failures.length];assert(actual.join()===want[k-8].join(),'count mismatch k='+k);assert(!a.ties)}
return rows;
})());
```

The upper result does not depend on the signed Bonferroni currency, arbitrary-shape rearrangement, or an unproved multi-carrier discrepancy. It leaves the genuinely different problem of at least three far speeds.
