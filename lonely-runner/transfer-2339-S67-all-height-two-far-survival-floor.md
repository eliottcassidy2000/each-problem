# S67 transfer: all-height true-wide two-far survival gate, including exact five floor exceptions

**Theorem.** Let E be a primitive set of k distinct nonnegative integer offsets, 0 in E, 8<=k<=12, exactly two offsets u,v greater than 14. Label x in [0,1) by floor(7 e x) mod 7 for each e in E. Let p_t be the Lebesgue mass on which exactly t of the six inner colours 1,...,6 are missing. Let
C(E)=p1+p2+p3+p4-4p6=1-U4(E).
Then:
* For k=9,10,11,12, C(E)>(13-k)/7, hence U4(E)<(k-6)/7 at **all** heights.
* For k=8, the strict floor C(E)>5/7 holds except on precisely five primitive sets:
  - {0,2,3,6,9,12,15,18}: C=179/252;
  - {0,3,6,7,9,12,15,18}: C=6211/8820;
  - {0,1,4,7,10,13,16,19}: C=685921/968240;
  - {0,2,5,8,11,14,17,20}: C=259249/366520;
  - {0,3,6,9,12,14,15,18}: C=6193/8820.
  There are no equality rows. All five still have C>2/3, as do all other rows, so U4<1/3< the archived cap8=2243/5880. In particular the Bonferroni upper bound p0<=U4 is cap-safe on this entire k=8 branch.

The last two shifted progressions with largest offsets 19 and 20 are beyond the historical S64 height-18 scan. The maximum floor debt is exactly 107/8820 on its known worst row. Primitive means gcd of the positive offsets is 1; this guard is essential.

Sources read: [S67 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52621), [HYP-2708](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2708-lrc14-twofar-live-depth-kernel.md), [HYP-2711](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2711-lrc14-phase-carrier-analogy-filter.md), both S67 reflections, both exact S67 scripts and outputs, and the source S64 boundary script. The historical cap is explicitly given by [CASE-p0-route-insufficiency](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/02-court/active/CASE-p0-route-insufficiency.md). The single- and two-far ledger below closes precisely the bounded-core two-far survival branch of HYP-2708. It does not assume phase independence, does not require all phase defects to be small, and does not claim unrestricted LRC14 or the entire OPEN-Q-108.

## 1. Eliminate arbitrary correlation by a pointwise minorant

Let B=E\{u,v}; on any bounded-core wall atom, write R for the missed inner colours, t=|R|, I_u=1[the far colour of u belongs to R], I_v similarly. Actual h is the number of DISTINCT missed colours hit by u,v. Write
c=(0,1,1,1,1,0,-4), W=(0,-2,-1,0,0,1,4).
The following lower bound is exact pointwise for every pair of colour choices:

c(t-h) >= c(t)+(W_t/2)(I_u+I_v).

At depth 1 the score falls from 1 to 0 iff either hits, so the union bound suffices. At depth 2 the score falls iff both hit different missing colours, requiring two indicators. Depths 3 and 4 are exactly silent. Depth 5 rises from 0 to 1 iff at least one hits, hence exceeds half the sum of the indicators. At depth 6 the scores after zero, one, two distinct hits are -4,0,1, which dominate -4+2(I_u+I_v). Depth 0 is silent. This proves the minorant for actual correlated colours without any restriction on their joint law.

If each individual far colour were uniform conditional on the core, the expected lower score by depth would be L_t/7 where
L=(0,5,5,7,7,5,-4).
Indeed E[I]=t/7. This is also sharp over arbitrary pairs with uniform marginals: choose each depth's coupling to attain equality in the minorant (at t=1 use a derangement, t=2 swap the two missed labels, t=5 and 6 use identity; t=3,4 automatic). We only use the lower bound.

## 2. Signed endpoint tariff for actual one-colour marginals

All speeds are actual positive integers, not independent draws. Let
H_R(y)=W_t integral_0^y [1[floor(7s) in R]-t/7] ds, 0<=y<=1,
extended periodically. It is affine on each sector and zero at 0 and 1. At a sector endpoint j/7,
49 H_R(j/7)=W_t(7|R intersect {0,...,j-1}|-jt)=:P_W(R,j).
On a core atom (a,b) the weighted marginal discrepancy at speed u is (H_R({ub})-H_R({ua}))/u. The half factor in the minorant halves this. When adjacent atoms meet at x, with missing masks R before and S after, the contributions telescope to (H_R({ux})-H_S({ux}))/(2u). The endpoints vanish because u is integral. The exact worst negative seam bound is
j_W(R,S)=max_{j=0,...,7}(P_W(S,j)-P_W(R,j)).
The maximum over the whole sector is attained at an endpoint by affinity. Hence J_W(B)=sum of these nonnegative seam tariffs gives an analytic bound independent of u:
C(E) >= (L dot p(B))/7 - J_W(B)/(98u) - J_W(B)/(98v).
There is no two-far correlation assumption, so fixed difference, rational ratio, resonance and general separated speeds are all treated at once.

For the bounded cores B, take D=7 lcm(1,...,14)=2,522,520. The union of all bounded-core walls gives 448 intervals on this common mesh. Let n_t be the integer sum of their lengths in mesh units. The uniform-marginal slack over the target is G/(7D), where
G= L dot n - (13-k)D.
Every one of the 13,442 cores has G>0. For u or v at least
M(B)=floor(2 J_W(B) 7D/(98G))+1
its individual half-slack is strictly positive, even if the other far speed is not yet controlled.

For the finite u in [15,M(B)-1], evaluate the literal seam at the actual phase instead. If m=ux mod D denotes the integer numerator of the phase at a mesh endpoint x/D, j=floor(7m/D), r=m-jD/7, the integer
A_W(R,m)=W_t[D |R intersect {0,...,j-1}|+7r 1[j in R]-tm]
equals 7D H_R(m/D). Let E_u=sum_internal(A_W(R,m)-A_W(S,m)). Then its half-slack is (uG+E_u)/(14Du). Retain only the finite half-fail marks uG+E_u<=0. If neither far speed is on this bank, the floor is proved strictly. This is an exact separation into unmarked-high and finitely marked branches, rather than a numerical decorrelation assertion.

## 3. One far mark, one still-unbounded speed

For each flagged (B,u), enlarge the core to B'=B union {u}; the remaining v is still arbitrary, not necessarily larger than u. Now a single far hit changes the currency EXACTLY by V_t I_v for
V=(0,-1,0,0,0,1,4).
The uniform-marginal score is K_t/7, K=(0,6,7,7,7,5,-4). Repeat the same signed endpoint calculation with V and the actual rational wall mesh of B', d=7 lcm(B' positive). The exact score satisfies
C(B' union {v}) >= K dot n'(B')/(7d) - J_V(B')/(49v).
Every flagged enlarged core has positive margin G1=K dot n'-(13-k)d, so all v at least floor(J_V 7d/(49 G1))+1 are certified. Only a finite collection of integer v>=15 smaller than that cutoff remains. Do not discard small v merely because u was the flagged one. Duplicates are removed by the full sorted set, and the primitive guard is checked only on the entire E, not the core.

The exact residual census is:

| k | cores | min G (denominator 7D) | max M(B) | exact marginal checks | flagged (B,u) | last flagged u | max v cutoff | distinct residual sets | primitive residual sets | primitive floor fails |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|8|2002|780780|202|113644|827|82|109|13354|12210|5|
|9|3003|1285284|158|132408|379|28|111|7009|6770|0|
|10|3432|1398540|167|119791|107|24|93|2372|2254|0|
|11|3003|2721576|79|85183|10|18|43|183|183|0|
|12|2002|4096235|60|45731|0|—|—|0|0|0|

Total 13,442 bounded cores, 496,757 finite single-marginal tests, and 22,918 distinct full residual sets, 21,417 primitive. No equality rows. At k=9–11 the least residual margins were 29/980, 29/588,103/630; these are *residual* minima, not asserted global minima. At k=8 all outside this bank are strictly above 5/7, so the five exceptions give the exact global floor-failure census and minimum. An independent implementation reproduced the counts and exceptions, including six nonprimitive floor failures at k=9,10, all gcd2. No finite height assumption on the theorem remains.

## 4. Reproducible integer replay

The following JavaScript (Node or compatible V8) performs the full unified replay. Mesh endpoints are integers, division guards verify the integer quotient, ratios for cutoff use BigInt, the minima compare by BigInt cross-products. The source score is integrated exactly on each wall interval. The return value includes every exceptional set and exact ratio; no stochastic simulation.

```js
console.log((()=>{

const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[0,1,1,1,1,0,-4], W=[0,-2,-1,0,0,1,4],
      L=[0,5,5,7,7,5,-4], K=[0,6,7,7,7,5,-4], V=[0,-1,0,0,0,1,4];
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
 Math.max(...Array.from({length:8},(_,j)=>P(w,S,j)-P(w,R,j)))));
}
const J2=jtable(W),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));
const H=Array.from({length:203},(_,u)=>{
 if(u<15)return null;const h=new Int32Array(xx.length*64);
 for(let i=0;i<xx.length;i++){const n=u*xx[i]%D,j=div(7*n,D),rem=n-j*(D/7);
  for(let r=0;r<64;r++){const R=r<<1,t=pc(R);h[64*i+r]=W[t]*(D*pc(R&((1<<j)-1))+((R>>j)&1)*7*rem-t*n)}}
 return h;
});
const rows={}, seen=new Set();
for(let mask=0;mask<2**14;mask++){
 const k=pc(mask)+3;if(k<8||k>12)continue;
 const B=[0];for(let s=1;s<=14;s++)if(mask>>(s-1)&1)B.push(s);
 const R=labels.map(col=>{let z=1;for(let s of B)z|=col[s];return 126&~z});
 const p=hist(R,xx), G=dot(L,p)-(13-k)*D, J=seam(R,J2);assert(G>0);
 const c2=cut(2*J*7*D,98*G);assert(c2<=202);
 const a=rows[k]??={cores:0,minG:Infinity,maxCut2:0,halfTests:0,flags:0,last:0,maxCut1:0,pairs:0,primitive:0,failures:[],ties:0,min:null};
 a.cores++;a.minG=Math.min(a.minG,G);a.maxCut2=Math.max(a.maxCut2,c2);
 const edges=[];for(let i=1;i<R.length;i++)if(R[i-1]!==R[i])edges.push([64*i+(R[i-1]>>1),64*i+(R[i]>>1)]);
 for(let u=15;u<c2;u++){
  const h=H[u];let E=0;for(let [i,j] of edges)E+=h[i]-h[j];
  a.halfTests++;if(u*G+E>0)continue;
  a.flags++;a.last=Math.max(a.last,u);
  const B1=[...B,u],[d,x]=wall(B1),RR=masks(B1,d,x);
  const G1=dot(K,hist(RR,x))-(13-k)*d,j1=seam(RR,J1);assert(G1>0);
  const c1=cut(j1*7*d,49*G1);a.maxCut1=Math.max(a.maxCut1,c1);
  for(let v=15;v<c1;v++){
   if(u===v)continue;
   const F=[...B,Math.min(u,v),Math.max(u,v)],key=F.join(",");
   if(seen.has(key))continue;seen.add(key);a.pairs++;
   if(F.reduce(gcd)!==1)continue;a.primitive++;
   const [dd,y]=wall(F),num=dot(C,hist(masks(F,dd,y),y)),g=7*num-(13-k)*dd;
   if(a.min===null||BigInt(g)*BigInt(a.min[1])<BigInt(a.min[0])*BigInt(dd))a.min=[g,dd,F];
   if(g<0)a.failures.push({F,num,den:dd});if(g===0)a.ties++;
   assert(3*num>2*dd || k!==8);
  }
 }
}
const want=[[2002,780780,202,827,82,109,13354,12210,5],[3003,1285284,158,379,28,111,7009,6770,0],[3432,1398540,167,107,24,93,2372,2254,0],[3003,2721576,79,10,18,43,183,183,0],[2002,4096235,60,0,0,0,0,0,0]];
for(let k=8;k<=12;k++){const a=rows[k],actual=[a.cores,a.minG,a.maxCut2,a.flags,a.last,a.maxCut1,a.pairs,a.primitive,a.failures.length];assert(actual.join()===want[k-8].join(),'count mismatch k='+k);assert(a.ties===0)}
return rows;

})());
```

## Scope

This is a proof with finite exact certificate, not a finite-height extrapolation. All possible heights are covered because an offending pair must contain a half-fail mark; its partner is then confined by the second positive margin. The remaining genuinely different problem is at least three far speeds (or a core not contained in 0,...,14); additional far hits activate more depths, and the simple minorant must be replaced or audited separately. The mathematical gain is that the four-depth two-far debt can be dominated by attainable individual marginal inequalities, rather than controlling an unproved projective or Fourier decorrelation of the entire joint law.
