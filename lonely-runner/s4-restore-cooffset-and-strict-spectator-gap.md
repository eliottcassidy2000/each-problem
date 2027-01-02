# S4 audit: restore the missing co-offset and close a strict witness subcase for arbitrary spectators

The [actual S4 script](https://github.com/eliottcassidy2000/math/blob/a713c1696e955384780ca5b7dc06ebfdb1b22898/04-computation/lrc14_rhostar_gw_doublet_claudeopus_0622s4.py) and [session letter](https://github.com/eliottcassidy2000/math/blob/a713c1696e955384780ca5b7dc06ebfdb1b22898/agents/broadcast/MSG-1252-from-claude-opus-2026-06-21-claude-opus-2026-06-22-s4-k9.md) address two different statements: a bounded-base doublet cap and the strict largest-gap witness in the spectator good set. The S3 cap is now established for arbitrary two far clocks [here](https://github.com/eliottcassidy2000/each-problem/commit/3c8bfb90917ea1d8c690a44a4f43e84eaab03c14). This note corrects a lost mark in the S4 rho/witness computation and proves a strict witness for arbitrary spectators on three orders.

## The lost co-offset

In the source, gw_cooffsets(B,M,g) constructs [0,g]+[Vmax-b for b in B if b>0]. But B contains the anchored b=0: its reflected offset Vmax is a distinct physical point and must remain. Dropping any point can increase the largest gap, so positivity for the smaller co-offset bank is not a valid proof of positivity on the full bank.

The corrected offsets are simply {Vmax-e:e in E_full}; the circular maximum gap is unchanged by reflection and common translation, so we compute it directly on E_full. The source uses one spectator set per k (not all possible spectators), three bases when even-AP exists, otherwise two, five M and four gaps. Exactly 200 rows, not all genuine-wide doublets. Recompute all with exact BigInt rational breakpoints: spectator threshold points and each pair difference crossing +/-1/7 or +/-2/7. Circular maxgap is continuous even at a phase crossing; the predicate can change only at a listed threshold. Hence midpoint testing is exact.

| k | rows | rho* min (gap>2/7) | witness min (gap>1/7) |
|---|---:|---:|---:|
| 9 | 60 | 11/420 | 439/840 |
| 10 | 60 | 183/14651 | 25/49 |
| 11 | 40 | 1/66 | 9504083/18517590 |
| 12 | 40 | 86109/1253665 | 1039/2205 |

All corrected rows still positive, but the global sample minima become 183/14651 (k=10, consecutive base M=20,g=3) and 1039/2205 (k=12, top base M=15,g=1). Thus the source's reported minima 2/147 and 1066/2205 are not valid lower bounds on even its specified corrected sample. No general 2/7 witness claim follows.

## Direct strict 1/7 witness for arbitrary spectators

Let E be any anchored config and P any positive spectator set of size 13-k. Put G_P={x: all p in P satisfy ||px||>=1/14}. If circular maxgap(E*x)<=1/7 then every one of the seven half-open equal sectors is hit (an empty sector would give a circular gap strictly greater than 1/7). Hence

    meas(G_P intersect {gap>1/7}) >= meas(G_P)-p0(E) >= (k-6)/7-p0(E).

The last inequality is simple union bound since each spectator bad set has measure 1/7; it is valid even for arbitrary unbounded speeds and without coprimality. This is the strict 1/7 witness, NOT rho* at threshold 2/7.

For k>=11 the entire S3 separable two-clock proof passes with the smaller cap replaced by (k-6)/7. That is, all bounded bases plus two arbitrary far clocks have p0(E)<(k-6)/7. Using the identical integer switching primitive, no residual base fails:

| k | bases | one-clock residue checks | largest tail cutoff | failing bases |
|---|---:|---:|---:|---:|
| 11 | 3003 | 69804 | 69 | 0 |
| 12 | 2002 | 37556 | 53 | 0 |
| 13 | 1001 | 13719 | 42 | 0 |

Thus for k=11,12,13 and every two-far bounded-base bank, *all* spectator configurations (of the indicated size) have a positive-measure strict 1/7 witness. Neither a fixed spectator shape nor the offset gap is needed. For k=8..10, the prior strict cap implies the same statement wherever meas(G_P)>=cap_k, but the simple union bound is smaller and the direct proof above is not sufficient. The 2/7 rho* question and larger arbitrary far families remain open.

## Exact replays

Full corrected 200-row threshold census:
```js
console.log((function(){
function gcd(a,b){return b?gcd(b,a%b):a}
function calc(E,P){let dif=[...new Set(E.flatMap((e,i)=>E.slice(i+1).map(f=>Math.abs(f-e))))].filter(x=>x);let D=1n;for(let d of dif.map(x=>7*x).concat(P.map(x=>14*x)))D=D*BigInt(d)/gcd(D,BigInt(d));let bp=new Set([0n,D]);for(let d of dif){let a=D/BigInt(7*d);for(let m=0;m<7*d;m++)if([1,2,5,6].includes(m%7))bp.add(BigInt(m)*a)}for(let p of P){let a=D/BigInt(14*p);for(let m=0;m<14*p;m++)if(m%14===1||m%14===13)bp.add(BigInt(m)*a)}let b=[...bp].sort((a,b)=>a<b?-1:a>b?1:0),G=0n,W=0n,R=0n,Q=2n*D;const Eb=E.map(BigInt),Pb=P.map(BigInt);
for(let i=1;i<b.length;i++){let x=b[i]+b[i-1],len=b[i]-b[i-1];if(Pb.some(p=>{let y=p*x%Q;return 14n*y<Q||14n*(Q-y)<Q}))continue;G+=len;let phase=Eb.map(e=>e*x%Q).sort((a,b)=>a<b?-1:a>b?1:0),m=phase[0]+Q-phase[phase.length-1];for(let j=1;j<phase.length;j++)if(phase[j]-phase[j-1]>m)m=phase[j]-phase[j-1];if(7n*m>Q)W+=len;if(7n*m>2n*Q)R+=len}let f=n=>{let h=gcd(n,D);return [(n/h).toString(),(D/h).toString()]};return {G:f(G),W:f(W),R:f(R)}}
const Ps={9:[1,2,3,12],10:[1,2,3],11:[1,6],12:[1]},less=(a,b)=>BigInt(a[0])*BigInt(b[1])<BigInt(a[1])*BigInt(b[0]);let rows=[];for(let k=9;k<=12;k++){let size=k-2,bases=[["consec",Array.from({length:size},(_,i)=>i)],["top",[0,...Array.from({length:size-1},(_,i)=>16-size+i)]]];if(2*(size-1)<=14)bases.push(["even",Array.from({length:size},(_,i)=>2*i)]);let mins={W:{v:["1","1"]},R:{v:["1","1"]}},count=0,zeroR=0,zeroW=0;for(let [name,B] of bases)for(let M of [15,20,30,50,200])for(let g of [1,2,3,4]){let E=[...B,M,M+g];let z=calc(E,Ps[k]);if(z.R[0]==="0")zeroR++;if(z.W[0]==="0")zeroW++;for(let s of ["W","R"])if(less(z[s],mins[s].v))mins[s]={v:z[s],name,B,M,g,E};count++}rows.push({k,count,zeroR,zeroW,mins})}return rows;
})());
```

Strict all-spectator union-floor certificate for k=11..13:
```js
console.log((function(){
const H=14;function gcd(a,b){return b?gcd(b,a%b):a}let L=1;for(let i=1;i<=H;i++)L=L*i/gcd(L,i);const D=7*L,pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const C=Array.from({length:128},(_,S)=>{let t=pc(S);return t===1?2:t===2?1:0});
const P=Array.from({length:128},(_,S)=>Array.from({length:8},(_,j)=>C[S]*(7*pc(S&((1<<j)-1))-pc(S)*j)));
const K=(S,T)=>Math.max(...P[S].map((x,j)=>x-P[T][j]));
const prim=(S,y)=>{let j=Math.floor(y/L);return C[S]*(7*(L*pc(S&((1<<j)-1))+((S>>j&1)?y-j*L:0))-pc(S)*y)};const rows=[];for(let [k,cn,cd] of [[11,5,7],[12,6,7],[13,1,1]]){let maxavg=0,maxK=0,maxcut=0,arg=[],count=0,bad=0,fail=0,checks=0,worst=0,worstE=[],fails=[];function rec(next,a){if(a.length===k-3){count++;let bp=new Set([0,D]);for(let e of a)for(let j=0;j<=7*e;j++)bp.add(j*L/e);let b=[...bp].sort((a,b)=>a-b),A=0,Corr=0,prev=null,marks=[];for(let i=1;i<b.length;i++){let mask=1;for(let e of a)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);let S=127^mask;A+=(b[i]-b[i-1])*(pc(S)===0?7:C[S]*pc(S));if(prev!==null&&S!==prev){Corr+=K(prev,S);marks.push([b[i-1],prev,S])}prev=S}let gap=7*D*cn-A*cd;if(gap<=0){bad++;return}let cutoff=Number(BigInt(Corr)*7n*BigInt(D)*BigInt(cd)/(49n*BigInt(gap)))+1;let maxnum=Corr*D/7,maxden=cutoff;for(let M=15;M<cutoff;M++){let sum=0;for(let [x,S,T] of marks){let y=M*x%D;sum+=prim(S,y)-prim(T,y)}checks++;if(sum*maxden>maxnum*M){maxnum=sum;maxden=M}}let u=(A*maxden+maxnum)/(7*D*maxden);if(u>worst){worst=u;worstE=a.slice()}if((A*maxden+maxnum)*cd>=cn*7*D*maxden){fail++;fails.push({a:a.slice(),A,Corr,cutoff,maxnum,maxden,u})}if(cutoff>maxcut){maxcut=cutoff;arg=a.slice()}maxavg=Math.max(maxavg,A);maxK=Math.max(maxK,Corr);return}for(let e=next;e<=H-(k-4-a.length);e++)rec(e+1,[...a,e])}rec(1,[]);rows.push({k,count,bad,maxavg:maxavg/(7*D),maxK:maxK/98,maxcut,arg,checks,fail,worst,worstE,fails})}return rows;
})());
```

Historical lenses: [grid aliasing and exact coefficients](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19517-L19525) motivates retaining literal phase crossings; [covering-code symmetry versus extremal target](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32477-L32485) distinguishes finite sampled symmetry from a general assertion; [cycle-expansion error bounds](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66073-L66081) warns against undocumented tail control. Atlas: joint switch legality, marked lattice and coherence versus cost. The preceding pair-loss work and Littlewood's strict marked-window formulation motivate the direct union gap rather than choosing one supposedly worst spectator.
