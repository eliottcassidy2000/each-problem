# S77 transfer: exact all-height multiplicative far-doublet maxima (q=2,3)

## Source and scope
Actual source [Codex June21 S77](https://github.com/eliottcassidy2000/math/commit/06f5056ca9554053901295378f9a32580d315e44) and [literal kpswf9 script](https://github.com/eliottcassidy2000/math/blob/06f5056ca9554053901295378f9a32580d315e44/04-computation/lrc14_genuine_wide_true_maximizer_kpswf9.py). Its named "true genuine-wide" scan only checks adjacent pairs f,f+1 with 15<=f<=24; it does not normalize a one-port deletion, and its raw deletion guard follows from having two far ports. It correctly allows a nonprimitive B and requires primitive full E. The adjacent all-height extension is already in transfer 2358. Here we replace adjacency by exact dilation and prove the sharp maxima for every integer f>=15 at ratios 2 and 3, both without and with the primitive-full condition. No unrestricted two-far maximum or Lonely Runner conclusion is asserted.

Let E=B union {f,qf}, B subset {0,...,14}, 0 in B, |B|=k-2, k=8,...,12. Define p0(E) as the Lebesgue measure of x in [0,1) on which the seven sectors floor(7 e x) mod 7 for e in E cover all seven residues.

## General q port primitive and tail
Fix q>=2 and K=7q. Partition [0,1) by all walls of B. On an open cell let T be its set of missing sectors. Then the far pair succeeds iff T is contained in {floor(r/q), r mod 7} on the r-th subcell of the unit fast phase, r=0,...,K-1. Indeed put u=frac(f x), then floor(7u)=floor(r/q), floor(7q u) mod7=r mod7 for r=floor(Ku). Boundary points have measure zero.

Let I_T(r) be that success indicator and z_i=sum_{r<i} I_T(r), c_T=z_K. Its mean per unit fast phase is c_T/K. The centered primitive at i/K is (K z_i-i c_T)/K^2; it is periodic and piecewise linear, so its range is exactly R_T/K^2 where R_T=max_i(K z_i-i c_T)-min_i(K z_i-i c_T). Merge consecutive equal-mask cells. With M_B=sum cell-length*c_T/K and R_B=sum R_T over those runs, the exact tail is
  |p0(B union {f,qf})-M_B| <= R_B/(K^2 f).
Constants T with c=0 or K contribute no error. If target incumbent m>M_B, only f<=floor(R_B/[K^2(m-M_B)]) can reach m (including equality). This holds for every fixed q, not just 2 and 3. It uses the literal shared fast phase instead of independent port multiplication.

## Exact finite certificate
D=7*lcm(1,...,14)=2522520. Each bounded-core wall is x/D with x integral. For any endpoint x/D, write K f x=D a+b, 0<=b<D and j=a mod K. The uncentered integral numerator for the fast indicator is
  F_T(f,x)=D(floor(a/K)c_T+z_j)+b I_T(j).
In addition, f→f+D changes the uncentered endpoint primitive only by its complete unit-period mean. Therefore on each residue class mod D the entire deviation is exactly a constant divided by f: p0=M_B+C(r)/f. The extremum on any such ray is at its first admissible f or the limiting mean. The mean is actually attained at every positive multiple of D, so a finite unrestricted maximum always exists; for primitive rows the admissible residues are invariant under f→f+D because every element of B divides D. If B has gcd g>1, f coprime to g is the exact primitive restriction; in that bank the mean may be only a supremum unless a residue has a positive or zero correction. The adaptive certificate below avoids that issue by strict positive gaps. This is a full fixed-ratio all-height compiler even when the crude oscillation estimate is insufficient.

Thus the measure along a cell [x/D,y/D] is (F_T(f,y)-F_T(f,x))/(K f D). This uses integer quotients only; all actual integer products fit exactly in the 53-bit safe range for the reported banks, and comparisons use arbitrary precision. The full row primitive test is gcd(B,f)=1.

Start with all f=15,...,40, record both incumbents, and verify every core's plateau below the primitive incumbent, the smaller target. Read all f from 41 through its exact cutoff (if any); all other values are strictly below that target. No incumbent changes after 40. Exact results:

| q | k | cores | unrestricted max | primitive max | largest plateau | largest cutoff | exact reads |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 8 | 2002 | 1909/11760 | 13/84 | 523/5880 | 117 | 57935 |
| 2 | 9 | 3003 | 523/1680 | 1621/5880 | 145/588 | 257 | 93312 |
| 2 | 10 | 3432 | 1969/4410 | 1229/2940 | 16489/41160 | 502 | 103546 |
| 2 | 11 | 3003 | 379/735 | 379/735 | 19841/41160 | 202 | 98038 |
| 2 | 12 | 2002 | 1037/1764 | 1037/1764 | 23021/41160 | 193 | 76510 |
| 3 | 8 | 2002 | 23/140 | 37883/315315 | 145/1764 | 123 | 70168 |
| 3 | 9 | 3003 | 1789/5880 | 9354/35035 | 307/1260 | 277 | 88768 |
| 3 | 10 | 3432 | 2647/5880 | 53/126 | 821/2058 | 359 | 95822 |
| 3 | 11 | 3003 | 1139/2205 | 1139/2205 | 11843/24696 | 178 | 88782 |
| 3 | 12 | 2002 | 487/840 | 487/840 | 206891/370440 | 209 | 70784 |

All maximizers (the unrestricted column and primitive column are different optimization problems):
- q=2, k=8: unrestricted B={0,6,8,10,12,14}, f=16; primitive B={0,1,3,6,9,12}, f=18; B={0,3,6,8,9,12}, f=18; B={0,3,6,9,12,14}, f=18.
- q=2, k=9: unrestricted B={0,4,6,8,10,12,14}, f=16; primitive B={0,2,4,6,8,10,12}, f=21.
- q=2, k=10: unrestricted B={0,2,4,6,8,10,12,14}, f=18; primitive B={0,1,2,3,4,5,6,7}, f=21.
- q=2, k=11: unrestricted B={0,2,3,4,6,8,10,12,14}, f=18; primitive B={0,2,3,4,6,8,10,12,14}, f=18.
- q=2, k=12: unrestricted B={0,2,4,6,7,8,9,10,12,14}, f=18; primitive B={0,2,4,6,7,8,9,10,12,14}, f=18.
- q=3, k=8: unrestricted B={0,4,6,8,10,12}, f=16; primitive B={0,5,7,9,11,13}, f=15.
- q=3, k=9: unrestricted B={0,4,6,8,10,12,14}, f=16; primitive B={0,3,5,7,9,11,13}, f=15.
- q=3, k=10: unrestricted B={0,2,4,6,8,10,12,14}, f=16; primitive B={0,1,2,3,4,5,6,7}, f=21.
- q=3, k=11: unrestricted B={0,2,4,6,7,8,10,12,14}, f=18; primitive B={0,2,4,6,7,8,10,12,14}, f=18.
- q=3, k=12: unrestricted B={0,2,4,5,6,7,8,10,12,14}, f=20; primitive B={0,2,4,5,6,7,8,10,12,14}, f=20.

Total 843,665 exact reads across ratios and all cores. The ratio-2 results and the general primitive formula were independently rederived and the complete ratio-2 census independently reproduced. These two families have different maxima and different carriers; for example at k=10, the nonprimitive best (0,2,...,14) uses f=18 for ratio 2 and f=16 for ratio 3, while the primitive optimum uses the consecutive B and f=21 for both with different values. Every displayed maximum lies below the respective seven-sector cap; compare the [all-ratio strict cap, not sharp extrema](https://github.com/eliottcassidy2000/each-problem/commit/afbe04db29b777c0d8c76e78069b8dbc4af17437) and the [three-far general certificate](https://github.com/eliottcassidy2000/each-problem/commit/dd3ba3f96010f77b86010de56ef45adde45faa0f). Shared phase is explicit, so this is a precise obstruction to treating multiplication by two or three as two independent far clocks.

## Standalone JavaScript replay (Node or any BigInt-capable JS engine)
```javascript
function run(Q) {
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}function* comb(n,k,p=[0],a=1){if(k===0){yield p;return}for(let i=a;i<=n-k+1;i++)yield* comb(n,k-1,[...p,i],i+1)}const D=2522520,W=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)W.add(D*j/(7*e));let X=[...W].sort((a,b)=>a-b),cells=[];for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],m=Array.from({length:15},(_,e)=>1<<(Math.floor(7*e*(a+b)/(2*D))%7));cells.push([a,b,m])}const K=7*Q;let P=[];for(let T=0;T<128;T++){let z=[0],lo=0,hi=0;for(let r=0;r<K;r++){let m=(1<<Math.floor(r/Q))|(1<<(r%7));z.push(z.at(-1)+Number((T&m)===T))}let c=z[K];for(let i=0;i<=K;i++){let v=K*z[i]-i*c;lo=Math.min(lo,v);hi=Math.max(hi,v)}P.push({z,c,R:hi-lo})}function F(f,x,T){let Z=K*f*x,q=Math.floor(Z/D),j=q%K,u=Z-q*D,{z,c}=P[T];return Math.floor(q/K)*c*D+z[j]*D+(z[j+1]-z[j])*u}function mk(B){let L=[],M=0,R=0;for(let[a,b,m]of cells){let T=127;for(let e of B)T&=~m[e];let p=P[T];M+=(b-a)*p.c;if(p.R){if(L.length&&L.at(-1)[1]===a&&L.at(-1)[2]===T)L.at(-1)[1]=b;else{L.push([a,b,T]);R+=p.R}}else if(p.c===K){if(L.length&&L.at(-1)[1]===a&&L.at(-1)[2]===T)L.at(-1)[1]=b;else L.push([a,b,T])}}return{L,M,R}}function val(A,f){let s=0;for(let[a,b,T]of A.L)s+=F(f,b,T)-F(f,a,T);return[s,K*f*D]}function cmp(a,b){let d=BigInt(a[0])*BigInt(b[1])-BigInt(a[1])*BigInt(b[0]);return d<0n?-1:d>0n?1:0}function scan(){let out=[];for(let n=6;n<=10;n++){let Bk=[],best=[0,1],prim=[0,1],w=[],wp=[],reads=0,cut=0,plateau=0;for(let B of comb(14,n-1)){let A=mk(B);Bk.push({B,A});plateau=Math.max(plateau,A.M);for(let f=15;f<=40;f++){let v=val(A,f),c=cmp(v,best),d=cmp(v,prim),g=B.reduce(gcd,f);if(c>0){best=v;w=[]}if(c>=0)w.push({B,f});if(g===1){if(d>0){prim=v;wp=[]}if(d>=0)wp.push({B,f})}reads++}}let initial={best,prim,plateau,eq:w,eqp:wp};for(let {B,A}of Bk){let [p,q]=prim,gn=BigInt(p)*BigInt(K)*BigInt(D)-BigInt(q)*BigInt(A.M);if(gn<=0n)throw Error("plateau "+JSON.stringify({n,B,A,prim}));let L=Number( BigInt(A.R)*BigInt(q)*BigInt(D)/(BigInt(K)*gn));cut=Math.max(cut,L);for(let f=41;f<=L;f++){let v=val(A,f),c=cmp(v,best),d=cmp(v,prim),g=B.reduce(gcd,f);if(c>0){best=v;w=[]}if(c>=0)w.push({B,f});if(g===1){if(d>0){prim=v;wp=[]}if(d>=0)wp.push({B,f})}reads++}}out.push({n,bases:Bk.length,best,prim,w,wp,cut,reads,initial})}return out}
return scan()
}
for(const q of [2,3]) console.log(JSON.stringify({q,results:run(q)}))
```
