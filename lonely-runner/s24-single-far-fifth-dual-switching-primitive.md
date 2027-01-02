# S24: complete single-far fifth-degree seven-sector cap through the signed switching primitive

Source: [mac-mini S24](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1258-from-mac-mini-2026-06-21-mac-mini-s24-the-gk8-concentr.md). The source motivates a single-far extremality route for the quartic gK8; its claim about the other far strata is not an all-order certificate. Here we close the entire one-far row with base contained in [0,14], including nonprimitive bases, for the [fifth-degree dual from S22](https://github.com/eliottcassidy2000/each-problem/commit/825777c0db2fb94500c174910a4b3daad9c905ae). This is not a full unrestricted wide estimate or LRC proof.

## Exact switching identity

Take k=8,...,13, base E containing 0 and k-2 distinct clocks from 1,...,14, and one additional clock M>14. Let S(x) be the subset of the six missing inner sectors on the base at x (constant on a finite partition of the circle). Write t=|S| and g=(20,0,0,1,0,0,0). The full readout equals g_t+(g_(t-1)-g_t)*1_S({Mx}) for t>0; at t=0 it equals g_0. Its normalization by 20 is q0+q3/20, the fifth-degree bound.

Let C_t=g_(t-1)-g_t (C_0=0), and let P_S(y)=C_t (integral from 0 to y of 1_S(u) du -t y/7). This periodic primitive vanishes at integer y, and is piecewise linear with corners at j/7. Its values there are C_t(7*#(S intersect {0,...,j-1})-jt)/49.

For every interior base breakpoint x where the state changes S->R, integration by parts (equivalently summing the integrals across the constant intervals) yields the exact 20-scaled value

A(M) = A_ind + (1/M) sum_x [P_S(Mx)-P_R(Mx)],

where A_ind=integral [((7-t)g_t+t g_(t-1))/7] dx, interpreting t=0 separately. Initial and final boundary terms vanish. This is a literal CHAIN-OF-SWITCHES cost rather than the sum of independent interval variation bounds. In particular A(M)<=A_ind+K/M, K=sum_x max_{j=0,...,7}(P_S(j/7)-P_R(j/7)). The corner maximum is exact for each switch; different maximizing phases need not be compatible, so this is an upper bound, not a claimed sharp supremum.

For each physical base with A_ind<20 cap, it suffices to check M=15,...,floor(K/(20 cap-A_ind)) exactly; larger integer M clear the cap strictly. No period explosion: evaluate P at the actual residue Mx with a shared base LCM, not a full joint breakpoint refinement. Every endpoint is rational with denominator dividing 7 lcm(1,...,14).

## All 12805 bases and every M>14

All 12805 distinct admissible positive base sets were evaluated, without discarding a nonprimitive base. The maximum cutoff, max of A_ind/20 and max of K/20 are from the complete base census; the finite maximum is over the per-base finite exceptional ranges (not a claim about the maximum over all M). All remaining 31699 finite rows clear the cap, the six maximizing finite witnesses independently agree by direct BigInt joint breakpoint replay. Thus all M>14 clear for this exact single-far family. Note that some maximum cutoff witnesses contain a common factor; retaining them is deliberate.

| k | bases | independent max | switching max | max cutoff | finite checks | finite maximum |
|---|---:|---:|---:|---:|---:|---:|
| 8 | 3003 | 2987/14700 | 59/7 | 29 | 1521 | 1643/5880 |
| 9 | 3432 | 3781/10290 | 2533/245 | 45 | 7640 | 12373/29400 |
| 10 | 3003 | 31039/68600 | 10887/980 | 36 | 11829 | 169189/352800 |
| 11 | 2002 | 66109/123480 | 1573/140 | 31 | 8103 | 5183/9408 |
| 12 | 1001 | 93523/154350 | 5151/490 | 26 | 2449 | 489/784 |
| 13 | 364 | 205381/308700 | 2209/245 | 19 | 157 | 6710213/10090080 |

The very small finite tail bank (worst universal cutoff 45) contrasts with an LCM of millions. This supplies an exact one-far proof by a different dual, not a certificate that all genuinely wide strata are bounded by single-far.

## Standalone exact integer replay

```js
console.log((function(){
const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(a,b)=>{let g=gcd(a,b);return [a/g,b/g]};const H=14;let L=1;for(let i=1;i<=H;i++)L=L*i/gcd(L,i);const D=7*L;
const g=[20,0,0,1,0,0,0],pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const F=Array.from({length:128},(_,S)=>{let t=pc(S),C=t?g[t-1]-g[t]:0;return Array.from({length:8},(_,j)=>C*(7*pc(S&((1<<j)-1))-j*t))});
const mean=S=>{let t=pc(S);return (7-t)*g[t]+(t?t*g[t-1]:0)};
const cost=(S,T)=>Math.max(...F[S].map((x,j)=>x-F[T][j]));
const P=(S,y)=>{let t=pc(S),C=t?g[t-1]-g[t]:0,j=Math.floor(y/L);return C*(7*(L*pc(S&((1<<j)-1))+((S>>j&1)?y-j*L:0))-t*y)};const rows=[];for(let [k,cn,cd] of [[8,2243,5880],[9,1979,4004],[10,55,91],[11,66,91],[12,6,7],[13,1,1]]){let banks=0,maxMean=0,maxK=0,maxThreshold=0,arg=[],details=[],exactNum=0,exactDen=1,exactArg=[],checks=0;const visit=(next,a)=>{if(a.length===k-2){banks++;let bp=new Set([0,D]);for(let e of a){let s=L/e;for(let j=0;j<=7*e;j++)bp.add(j*s)}let b=[...bp].sort((a,b)=>a-b),prev=null,avg=0,K=0,marks=[];for(let i=1;i<b.length;i++){let mask=1;for(let e of a)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);let S=127^mask;avg+=(b[i]-b[i-1])*mean(S);if(prev!==null&&prev!==S){K+=cost(prev,S);marks.push([b[i-1],prev,S])}prev=S}maxMean=Math.max(maxMean,avg);maxK=Math.max(maxK,K);let gap=20*cn*7*D-avg*cd;if(gap<=0)throw Error("mean cap");let cutoff=Math.floor(K*7*D*cd/(49*gap))+1; if(!Number.isSafeInteger(K*7*D*cd))throw Error("overflow");for(let M=15;M<cutoff;M++){let corr=0;for(let [x,S,T] of marks){let y=M*x%D;corr+=P(S,y)-P(T,y)}let num=avg*M+corr,den=140*D*M;if(num*cd>=den*cn)throw Error('finite cap fail '+JSON.stringify([k,a,M,num,den]));checks++;if(BigInt(num)*BigInt(exactDen)>BigInt(exactNum)*BigInt(den)){exactNum=num;exactDen=den;exactArg=[...a,M]}}if(cutoff>maxThreshold){maxThreshold=cutoff;arg=a.slice();details=[avg,K]};return}for(let e=next;e<=H-(k-3-a.length);e++)visit(e+1,[...a,e])};visit(1,[]);rows.push({k,banks,maxMean:frac(maxMean,140*D),maxK:frac(maxK,980),maxThreshold,arg,details,checks,exact:frac(exactNum,exactDen),exactArg})}return rows;
})());
```

Historical lenses: [alignment not core size](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15191-L15200) keeps the actual alignment; [Toeplitz boundary chart versus scalar debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41171-L41180) motivates summing actual switches; [higher-cycle pairs on disjoint tiles](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62551-L62560) warns that pair and isolated tests miss joint contact. Atlas: coherence-vs-cost, cross-fold seams, radial-band-filter. Littlewood's actual marked local binder vs whole-row primitive distinction is the reason common-factor base sets are retained. Next: a joint multi-fast switch primitive rather than adding independent estimates.
