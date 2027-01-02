# S3: all arbitrary two-far clocks over the bounded base clear the seven-sector cap

Source [claude-opus June 22 S3](https://github.com/eliottcassidy2000/math/commit/2ac7e8b1a20bd644f372559aa107e55a3213a413), specifically [actual leg-C closure code](https://github.com/eliottcassidy2000/math/blob/2ac7e8b1a20bd644f372559aa107e55a3213a413/04-computation/lrc14_legC_closure_claudeopus_0622.py), limits its finite sweep to gaps 1..4 and M in [15,50]. Its docstring explicitly notes that the quoted rigorous cutoff 116 is not covered by that empirical window. This note replaces that tail issue by a finite separable upper bound and exact residual checks, and removes the gap restriction entirely. It builds on the [actual switching primitive](https://github.com/eliottcassidy2000/each-problem/commit/1645cf55d08c1a39e8d83db79d422c3df50b06de), but requires no correlated-pair tail estimate, no assumption that a doublet maximizes all genuinely wide shapes, and no primitive filter.

**Theorem (bounded base, arbitrary pair).** For every k=8,...,13, anchored base {0} plus k-3 distinct positive integers in [1,14], and arbitrary distinct integers M,N>14, the seven-sector all-hit probability p0 lies strictly below the archived cap_k.

## A separable two-clock majorant

At slow time x let S(x) be the missing inner-sector mask and t=|S|. Define C_S=2 if t=1, C_S=1 if t=2, and 0 otherwise. If t=1, either new clock may fill it; if t=2, a success requires both new clocks to hit the missing set. Thus pointwise
    1[all hit] <= 1[t=0]+(C_S/2)(1_S({Mx})+1_S({Nx})).
When t>=3 no two-clock success is possible. This is a simple exact marked union/half-incidence bound, not a claim that the two phases are independent.

The mean A_ind under separately uniform clocks equals integral (1[t=0]+C_S t/7) dx. For each actual switch S->T, let P_S be the periodic primitive of C_S(1_S(y)-t/7), vanishing at integers. Its corners P_S(j/7)=C_S(7*#(S intersect {0,...,j-1})-jt)/49 are exact. Set K=sum_switch max_j(P_S(j/7)-P_T(j/7)). The upper bound is
    A_ind + E(M)/2 + E(N)/2,
    E(M)=(sum_switch[P_S(Mx)-P_T(Mx)])/M <= K/M.
Crucially the two one-clock reads are independently bounded, regardless of the ratio or relative phase of M,N. This is a separable *upper* bound, not an independent probabilistic assertion.

For each of the 14443 bases, use T=floor(K/(cap-A_ind))+1. Every M>=T has E(M)<=K/T; compute every M in [15,T) exactly using the actual switch residue, retaining the maximum R of these values and K/T. Then p0<=A_ind+R; if this is below cap the whole infinite two-clock family clears. For each of the remaining eleven bases A_ind+R/2<cap, so a second integer cutoff N*=floor(K/[2(cap-A_ind-R/2)])+1 proves clearance whenever max(M,N)>=N*. Directly evaluate remaining distinct 15<=M<N<N* by joint rational breakpoints.

## Exact census

| k | bases | one-clock residue checks | largest first cutoff | residual bases |
|---|---:|---:|---:|---:|
| 8 | 2002 | 34285 | 57 | 1 |
| 9 | 3003 | 68415 | 63 | 7 |
| 10 | 3432 | 81771 | 81 | 3 |
| 11 | 3003 | 66538 | 66 | 0 |
| 12 | 2002 | 37556 | 53 | 0 |
| 13 | 1001 | 13719 | 42 | 0 |

All 302284 individual checks were exact integer evaluations. Only 11 bases require the second finite bank; the full residual pair check has 9502 distinct rows, all strictly pass.

| k | positive base | N* | residual pairs | maximum p0 |
|---|---|---:|---:|---:|
| 8 | 4,6,8,10,12 | 49 | 561 | 199/980 |
| 9 | 2,4,8,10,12,14 | 56 | 820 | 179/588 |
| 9 | 2,6,8,10,12,14 | 58 | 903 | 718/2205 |
| 9 | 3,5,7,9,11,13 | 48 | 528 | 1729558/5360355 |
| 9 | 4,6,8,10,12,14 | 76 | 1830 | 1271/3528 |
| 9 | 4,7,8,10,12,13 | 48 | 528 | 995/3822 |
| 9 | 4,8,10,12,13,14 | 62 | 1081 | 727/2548 |
| 9 | 9,10,11,12,13,14 | 64 | 1176 | 140177/458640 |
| 10 | 1,4,6,8,10,12,14 | 45 | 435 | 113/280 |
| 10 | 4,6,8,10,11,12,14 | 56 | 820 | 167183/388080 |
| 10 | 4,6,8,10,12,13,14 | 56 | 820 | 8009/19110 |

Thus the entire claimed bounded-base two-far family, not just gaps 1..4, is rigorously covered. This does not settle configurations with a differently shaped base or more than two arbitrary far clocks, nor the full LRC.

## Replay

First recover data, including the eleven exceptional bases. Replace the diagnostic output with the second stage, which reproduces all pair checks. All phase sums are integer at the fixed base denominator D=7*lcm(1,...,14); cutoff divisions use BigInt. Joint breakpoint products fit safe JS integer limits in the named small residual ranges. No floating LP or quadrature is used.

```js
const data=(function(){
const H=14;function gcd(a,b){return b?gcd(b,a%b):a}let L=1;for(let i=1;i<=H;i++)L=L*i/gcd(L,i);const D=7*L,pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const C=Array.from({length:128},(_,S)=>{let t=pc(S);return t===1?2:t===2?1:0});
const P=Array.from({length:128},(_,S)=>Array.from({length:8},(_,j)=>C[S]*(7*pc(S&((1<<j)-1))-pc(S)*j)));
const K=(S,T)=>Math.max(...P[S].map((x,j)=>x-P[T][j]));
const prim=(S,y)=>{let j=Math.floor(y/L);return C[S]*(7*(L*pc(S&((1<<j)-1))+((S>>j&1)?y-j*L:0))-pc(S)*y)};const rows=[];for(let [k,cn,cd] of [[8,2243,5880],[9,1979,4004],[10,55,91],[11,66,91],[12,6,7],[13,1,1]]){let maxavg=0,maxK=0,maxcut=0,arg=[],count=0,bad=0,fail=0,checks=0,worst=0,worstE=[],fails=[];function rec(next,a){if(a.length===k-3){count++;let bp=new Set([0,D]);for(let e of a)for(let j=0;j<=7*e;j++)bp.add(j*L/e);let b=[...bp].sort((a,b)=>a-b),A=0,Corr=0,prev=null,marks=[];for(let i=1;i<b.length;i++){let mask=1;for(let e of a)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);let S=127^mask;A+=(b[i]-b[i-1])*(pc(S)===0?7:C[S]*pc(S));if(prev!==null&&S!==prev){Corr+=K(prev,S);marks.push([b[i-1],prev,S])}prev=S}let gap=7*D*cn-A*cd;if(gap<=0){bad++;return}let cutoff=Number((BigInt(Corr)*7n*BigInt(D)*BigInt(cd))/(49n*BigInt(gap)))+1;let maxnum=Corr*D/7,maxden=cutoff;for(let M=15;M<cutoff;M++){let sum=0;for(let [x,S,T] of marks){let y=M*x%D;sum+=prim(S,y)-prim(T,y)}checks++;if(sum*maxden>maxnum*M){maxnum=sum;maxden=M}}let u=(A*maxden+maxnum)/(7*D*maxden);if(u>worst){worst=u;worstE=a.slice()}if((A*maxden+maxnum)*cd>=cn*7*D*maxden){fail++;fails.push({a:a.slice(),A,Corr,cutoff,maxnum,maxden,u})}if(cutoff>maxcut){maxcut=cutoff;arg=a.slice()}maxavg=Math.max(maxavg,A);maxK=Math.max(maxK,Corr);return}for(let e=next;e<=H-(k-4-a.length);e++)rec(e+1,[...a,e])}rec(1,[]);rows.push({k,count,bad,maxavg:maxavg/(7*D),maxK:maxK/98,maxcut,arg,checks,fail,worst,worstE,fails})}return rows;
})();
function gcd(a,b){return b?gcd(b,a%b):a}
const caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7],13:[1,1]},D=2522520;let results=[];
for(let r of data)for(let f of r.fails){let [cn,cd]=caps[r.k];let den=14*D*f.maxden,num=f.A*2*f.maxden+f.maxnum,gap=cn*den-cd*num;if(gap<=0)throw Error("gap");let Ncut=Number(BigInt(f.Corr)*BigInt(den)*BigInt(cd)/(98n*BigInt(gap)))+1;
let count=0,best=0,bestDen=1,arg=[];for(let M=15;M<Ncut;M++)for(let N=M+1;N<Ncut;N++){let E=[...f.a,M,N],L=1;for(let e of E)L=L*e/gcd(L,e);let D=7*L;if(!Number.isSafeInteger(D))throw Error("overflow");let bps=new Set([0,D]);for(let e of E)for(let j=0;j<=7*e;j++)bps.add(j*(L/e));let b=[...bps].sort((a,b)=>a-b),q=0;for(let i=1;i<b.length;i++){let mask=1;for(let e of E)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);if(mask===127)q+=b[i]-b[i-1]}count++;if(BigInt(q)*BigInt(cd)>=BigInt(D)*BigInt(cn))throw Error("actual cap fail");if(BigInt(q)*BigInt(bestDen)>BigInt(best)*BigInt(D)){best=q;bestDen=D;arg=[M,N]}}let g=gcd(best,bestDen);results.push({k:r.k,a:f.a,Ncut,count,max:[best/g,bestDen/g],arg})}console.log(results);

```

Three historical lenses: [single versus multi-killer split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13327-L13335) warns against a single-offset model; [phase comb pair law](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31239-L31247) distinguishes independence from forced overlap; [conflict discriminant question](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64717-L64725) contrasts a global polynomial claim with an exact small read. Atlas: adaptive pivot charging, radial band filter, coherence versus cost. Peer Erdős's pair-loss and Littlewood's finite marked binding banks suggest pricing the actual switch residual rather than assuming the worst two-fast cluster.
