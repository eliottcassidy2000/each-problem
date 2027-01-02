# S78: arbitrary two-far clocks clear the full gK8 dual, not only p0

Source [June 22 S78](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51008-L51020), actual [generalized-doublet script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_genuinewide_generalized_doublet_exact_codex_s78.py) and [gK8 overlay](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_genuinewide_gK8_overlay_codex_s78.py) read, with stored output limited to span<=18. The archive asks for the wide dual L=10q0+q3+10q6, not just full-hit q0 (the over-Q obstruction at k=12 is real).

**Theorem.** For k=10,11,12, E={0} union A union {M,N} with A a (k-3)-subset of {1,...,14}, 15<=M<N arbitrary, let q_j be the measure of phases with exactly j of the seven sectors missing. Then
```
10q0 + q3 + 10q6 < 10 cap_k,
(cap_10,cap_11,cap_12) = (55/91,66/91,6/7).
```
No restriction on M,N, gap, gcd or genuine-wide status. This covers the full arbitrary two-far family of S78; it does not imply general LRC or the unrestricted gK8 concentration extremality.

## First reduction: joint cap from the actual base
q3<=1-q0-q6 and q6 of any enlarged set is <=q6 of the marked base alone. So L<=1+9(q0+q6(base)). Apply the [S3 two-clock separable bound](https://github.com/eliottcassidy2000/each-problem/commit/3c8bfb90917ea1d8c690a44a4f43e84eaab03c14) with the new base-dependent target q0<(10 cap-1)/9-q6(base). For a base missing set S, t=|S|, full hit with two new clocks is certain when t=0; bounded by their sum of hit indicators if t=1, half that sum if t=2, impossible otherwise. Write C(t)=2,1,0 respectively for t=1,2,other. The scaled mean numerator A, over D=7*lcm(1,...,14), is the same as S3, and the switch correction primitive has boundary values C(t)[7*#initial missing sectors-t*j]L (L=D/7). The exact upper q0 = (A+Emax)/(7D) uses one far clock's maximal signed correction (averaging the two clocks), with tail <=Corr*L/M. The integer cutoff T=floor(9 Corr L cap_den/gap)+1, gap=7D(10 cap_num-cap_den)-9 cap_den A-63 cap_den q6numerator, suffices when BOTH far clocks >=T. Below it scan every individual M, with the maximum of the exact switch correction/M and the upper tail; this handles all pairs whenever their common separable bound clears the cap.

Exact pass on 8,437 bases, 229,329 one-clock phase corrections. For k=11,12 every base passes this stronger bound. For k=10 exactly 32 residual bases (no bad asymptotic means); the largest cutoff is 123, no artificial cutoff of 500 was reached.

## Residual closure carries the whole dual
For each residual base and 15<=M<T fix M as the smaller far clock. For the augmented base missing t, the value g(t) of the dual is [10,0,0,1,0,0,10]. With the remaining far clock, the exact reading is g(t)+(g(t-1)-g(t))1[clock hits S], B(0)=0. Therefore a single-clock switch-bound now controls the actual dual, not an upper surrogate. Its independent mean numerator is sum duration*(7g(t)+tB(t)); use the signed primitive B(t)[7*#initial missing-t*j] and transition max to bound the remaining error. This gives a finite cutoff for N on each actual augmented base. All 1,451 augmented-base means pass, largest cutoff N=86; check the remaining 2,681 literal pairs M<N<cutoff exactly. All pass; largest residual-window L=37/7 at base {0,2,4,6,8,10,12,14}, M=16,N=18 (nonprimitive allowed). All strict inequalities compare integer-scaled lengths.

Here are the two replays. Integer values and products in these bounded cases stay below 2^53; no floating-point approximations of rational phase breakpoints are used.
```javascript
// first pass
const H=14;function gcd(a,b){return b?gcd(b,a%b):a}let L=1;for(let i=1;i<=H;i++)L=L*i/gcd(L,i);const D=7*L,pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const C=Array.from({length:128},(_,S)=>{let t=pc(S);return t===1?2:t===2?1:0});
const P=Array.from({length:128},(_,S)=>Array.from({length:8},(_,j)=>C[S]*(7*pc(S&((1<<j)-1))-pc(S)*j)));
const K=(S,T)=>Math.max(...P[S].map((x,j)=>x-P[T][j]));
const prim=(S,y)=>{let j=Math.floor(y/L);return C[S]*(7*(L*pc(S&((1<<j)-1))+((S>>j&1)?y-j*L:0))-pc(S)*y)};const rows=[];for(let [k,cn,cd] of [[10,55,91],[11,66,91],[12,6,7]]){let maxavg=0,maxK=0,maxcut=0,arg=[],count=0,bad=0,fail=0,checks=0,worst=0,worstE=[],fails=[];function rec(next,a){if(a.length===k-3){count++;let q6=0;let bp=new Set([0,D]);for(let e of a)for(let j=0;j<=7*e;j++)bp.add(j*L/e);let b=[...bp].sort((a,b)=>a-b),A=0,Corr=0,prev=null,marks=[];for(let i=1;i<b.length;i++){let mask=1;for(let e of a)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);let S=127^mask;if(pc(S)===6)q6+=b[i]-b[i-1];A+=(b[i]-b[i-1])*(pc(S)===0?7:C[S]*pc(S));if(prev!==null&&S!==prev){Corr+=K(prev,S);marks.push([b[i-1],prev,S])}prev=S}let gap=7*D*(10*cn-cd)-9*cd*A-63*cd*q6;if(gap<=0){bad++;fails.push({a:a.slice(),A,q6,Corr,reason:'mean'});return}let cutoff=Math.min(500,Math.floor(9*Corr*7*D*cd/(49*gap))+1);let maxnum=Corr*D/7,maxden=cutoff;for(let M=15;M<cutoff;M++){let sum=0;for(let [x,S,T] of marks){let y=M*x%D;sum+=prim(S,y)-prim(T,y)}checks++;if(sum*maxden>maxnum*M){maxnum=sum;maxden=M}}let u=(A*maxden+maxnum)/(7*D*maxden);if(u>worst){worst=u;worstE=a.slice()}if(9*cd*(A*maxden+maxnum+7*q6*maxden)>=7*D*maxden*(10*cn-cd)){fail++;fails.push({a:a.slice(),A,q6,Corr,cutoff,maxnum,maxden,u})}if(cutoff>maxcut){maxcut=cutoff;arg=a.slice()}maxavg=Math.max(maxavg,A);maxK=Math.max(maxK,Corr);return}for(let e=next;e<=H-(k-4-a.length);e++)rec(e+1,[...a,e])}rec(1,[]);rows.push({k,count,bad,maxavg:maxavg/(7*D),maxK:maxK/98,maxcut,arg,checks,fail,worst,worstE,fails})}return rows;
```
```javascript
// second pass: rows = result[0].fails, run wrapper Function("rows", code)(rows)

function gcd(a,b){return b?gcd(b,a%b):a}const lcm=(a,b)=>a/gcd(a,b)*b;
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const g=[10,0,0,1,0,0,10],B=g.map((x,t)=>t?g[t-1]-x:0);
const P=Array.from({length:128},(_,S)=>Array.from({length:8},(_,j)=>B[pc(S)]*(7*pc(S&((1<<j)-1))-pc(S)*j)));
const K=(S,T)=>Math.max(...P[S].map((x,j)=>x-P[T][j]));
const intervals=a=>{let L=1;for(let e of a)L=lcm(L,e);let D=7*L,bp=new Set([0,D]);for(let e of a)for(let j=0;j<=7*e;j++)bp.add(j*L/e);let b=[...bp].sort((a,b)=>a-b),arr=[];for(let i=1;i<b.length;i++){let mask=1;for(let e of a)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);arr.push([b[i-1],b[i],127^mask])}return {L,D,arr}}
let count=0,checks=0,bad=0,fail=[],maxN=0,max=-1,arg=[];
for(let row of rows){for(let M=15;M<row.cutoff;M++){count++;let {L,D,arr}=intervals([...row.a,M]),A=0,Corr=0,prev=null;for(let [p,q,S] of arr){let t=pc(S);A+=(q-p)*(7*g[t]+B[t]*t);if(prev!==null&&S!==prev)Corr+=K(prev,S);prev=S}
let gap=7*D*550-A*91;if(gap<=0){bad++;fail.push({a:row.a,M,A,D,Corr});continue}
let Ncut=Math.floor(Corr*L*91/gap)+1;maxN=Math.max(maxN,Ncut);for(let N=M+1;N<Ncut;N++){checks++;let {D,arr}=intervals([...row.a,M,N]),V=0;for(let [p,q,S] of arr)V+=(q-p)*g[pc(S)];if(V*91>=550*D)fail.push({a:row.a,M,N,V,D});if(V/D>max){max=V/D;arg=[row.a,M,N,V,D]}}}}
return {count,checks,bad,fail,maxN,max,arg};

```
First-pass counts: k10 3432 bases/107394 checks/32 residual; k11 3003/79937/0; k12 2002/41998/0. Their sum is 8437 bases and 229329 checks. Second pass count1451/checks2681/bad0/fail[]/maxN86.

This is a genuine extension of the S78 concentration overlay and earlier two-far p0 bound, including the over-Q k12 regime, not a proof of an arbitrary number of far clocks. The [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) and peer's [homometric counterexample](https://github.com/eliottcassidy2000/each-problem/commit/b83b7c0b60cc438e87a18073945726c225599e52) indicate why the physical missing subset must be retained in the switch read. An aggregate difference histogram cannot recover this.
