# Collatz marked-high rank split: exact cutoffs through six high states

Continue [the bounded two-octave one/two-high certificate](https://github.com/eliottcassidy2000/each-problem/commit/1fa21220d2f47faa16f860523a54a2bc8594a755). At M=2^71 and M≤μ≤1.193812M, require odd positive units mod3, all states in [μ,4μ), and let high mean [2μ,4μ). The new result:

| exactly k high states | maximal odd transitions | marked solutions at maximum |
|--:|--:|--:|
|0|48|1|
|1|49|2|
|2|53|1|
|3|55|1|
|4|58|1|
|5|60|1|
|6|61|2|

Thus every 63-state window that stays in these two octaves at this cap has **at least seven actual high states**, without a free-phase independence assumption. This does not cover high states above 4μ or prove a cycle/convergence result. The earlier cycle-specific quota remains stronger on its own assumptions.

## Meet-in-the-middle on the rank of marks, not on their spatial halves

For the h odd transitions, as in the earlier proof each physical phase tape is an adjacent rational mechanical word from the h+1 chamber bank, even with high marks: P_i=B_i+E0−E_i, B_i=floor(θ+iK/H). At i≤62 the cumulative log perturbation remains <10^-18, much smaller than the separation of rational cuts ≥1/H. Fix the first/last high bits E0,Eh. Then the modulus m0=2^(P_h+1) is fixed. Define the base carry C=Σ_i 3^(h−1−i)2^(B_i+E0), with the initial correction for E0 if needed. Every interior high mark i subtracts exactly 3^(h−1−i)2^(B_i+E0−1) from the carry. Multiplied by the inverse of 3^h mod m0 these give the residue increments w_i. Thus each possible start is

    x0 ≡ r0 + Σ_(i marked interior) w_i mod m0.

Restrict initial low starts to [M,2capM], high starts to [2M,4capM]. At all checked h the modulus exceeds the entire start interval. For k' interior marks, enumerate any a=floor(k'/2) indices for the first half IN MARK ORDER and k'−a indices for the other half, both across the entire interior (not fixed spatial intervals). Sort the second half by residue and, for each first-half sum, find the complementary circular interval by binary search. Retain a pair only if max first-half index < min second-half index (empty sets permitted). Every physical mask has precisely one such split, so no phase or mask lost. Replay only the interval hits, including the exact existential μ intersection. Preprocessing per chamber uses O(h^ceil(k'/2) log h) rather than enumerating all k'-sets; interval output visits and exact replay are extra. No uniform bound on that hit count is presumed.

## Exact rank-split census

| k | h | marked interval hits before full replay | survivors |
|--:|--:|--:|--:|
|1|49|14|2|
|1|50|3|0|
|2|53|4|1|
|2|54|1|0|
|3|54|40|5|
|3|55|8|1|
|3|56|2|0|
|4|56|82|8|
|4|57|23|3|
|4|58|4|1|
|4|59|1|0|
|5|59|42|4|
|5|60|13|1|
|5|61|3|0|
|6|61|57|2|
|6|62|16|0|

The upper bounds follow successively by truncating any longer trajectory to a window whose number of high marks is ≤k: for each tested zero row, all smaller k have shorter maxima, so that window cannot exist. This avoids having to assume all marks fit into a shorter window.

The unique maximal starts for k=3,4,5 are 4265368936532215637611, 4798540053598742592313, 4265368936532215637611 respectively. The latter two at μ=2704820911452840622043 have marks [14,15,44,54] and [1,16,17,46,56]. The k=6 maximal pair starts at 5687158582042954183481 and 4265368936532215637611; marks [0,2,17,18,47,57] and [1,16,17,46,56,61], feasible with the same μ above. These are overlapping physical subtrajectories, not distinct periodic cycles.

## Exact replay

```js

const K=114208327604n,H=72057431991n,M=1n<<71n,N=1193812n,D=1000000n,hi=4n*M*N/D;
function inv(a,m){let t=0n,u=1n,r=m,s=a;while(s){let q=r/s;[t,u]=[u,t-q*u];[r,s]=[s,r-q*s]}return(t%m+m)%m}
function min(...x){return x.reduce((a,b)=>a<b?a:b)}function max(...x){return x.reduce((a,b)=>a>b?a:b)}
function solve(h,k){let cuts=[0n,H];for(let i=1;i<=h;i++)cuts.push((H-K*BigInt(i)%H)%H);cuts.sort((x,y)=>x<y?-1:x>y?1:0);
let pass=new Map(),hits=0,legal=0;const A=3n**BigInt(h);
function replay(x,marks,pp){let set=new Set(marks),P=0,tape=[],y=x,v=[x];if(x%3n===0n)return;for(let j=1;j<=h;j++){let p=pp[j]+Number(set.has(0))-Number(set.has(j)),a=p-P;if(a<1)return;tape.push(a);P=p;let z=3n*y+1n,b=1n<<BigInt(a);if(z%b||((z/b)&1n)!==1n)return;y=z/b;if(y<M||y>hi)return;v.push(y)}
let Hs=v.filter((_,i)=>set.has(i)),Ls=v.filter((_,i)=>!set.has(i));let U=min(4n*N*M,4n*min(...Ls)*D,2n*min(...Hs)*D),L=max(2n*max(...Ls)*D,max(...Hs)*D);
if(U>=4n*M*D&&U>L)pass.set(String(x)+":"+marks.join(","),{x:String(x),marks,tape:tape.join(""),muNum:String(U),muDen:String(4n*D),y:String(y),low:[String(min(...Ls)),String(max(...Ls))],high:[String(min(...Hs)),String(max(...Hs))]})}
function comb(lo,hi,q,w,mod){let out=[];function rec(i,n,sum,marks){if(!n){out.push({s:sum%mod,marks});return}for(let j=i;j<=hi-n+1;j++)rec(j+1,n-1,sum+w[j],[...marks,j])}if(q>=0&&q<=hi-lo+1)rec(lo,q,0n,[]);return out}
function lower(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m].s<x)l=m+1;else r=m}return l}
for(let i=1;i<cuts.length;i++){let q=cuts[i]+cuts[i-1],pp=[0];for(let j=1;j<=h;j++)pp.push(Number((2n*K*BigInt(j)+q)/(2n*H)));
for(let s0=0;s0<2;s0++)for(let sh=0;sh<2;sh++){let B=k-s0-sh;if(B<0)continue;let P=BigInt(pp[h]+s0-sh),mod=1n<<(P+1n),iv=inv(A%mod,mod),base=0n,w=[];for(let j=0;j<h;j++){let z=3n**BigInt(h-1-j)*(1n<<BigInt(pp[j]+s0));base+=z;if(j===0&&s0)base-=z/2n;if(j>0)w[j]=z/2n*iv%mod;}
let r0=((1n<<P)-base)*iv%mod;r0=(r0+mod)%mod;
let xl=s0?2n*M:M,xu=s0?hi:2n*M*N/D;if(xu-xl>=mod||xu>=mod)throw Error("interval cannot wrap");let a=Math.floor(B/2),L=comb(1,h-1,a,w,mod),R=comb(1,h-1,B-a,w,mod).sort((a,b)=>a.s<b.s?-1:a.s>b.s?1:0);
for(let l of L){let s=(r0+l.s)%mod,lo=(xl-s+mod)%mod,up=(xu-s+mod)%mod;function check(lo,up){for(let j=lower(R,lo);j<R.length&&R[j].s<=up;j++){if(l.marks.length&&R[j].marks.length&&l.marks.at(-1)>=R[j].marks[0])continue;hits++;let x=(s+R[j].s)%mod;if(x<xl||x>xu)throw Error("interval");let marks=[...(s0?[0]:[]),...l.marks,...R[j].marks,...(sh?[h]:[])];replay(x,marks,pp)}} if(lo<=up)check(lo,up);else{check(0n,up);check(lo,mod-1n)}}
}}
return {h,k,hits,pass:[...pass.values()]}}
for(let [h,k] of [[49,1],[50,1],[53,2],[54,2],[54,3],[55,3],[56,3],[56,4],[57,4],[58,4],[59,4],[59,5],[60,5],[61,5],[61,6],[62,6]])console.log(solve(h,k));
```

The [peer request for a high-mark tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798568775942489) is addressed here for a fixed cap by keeping the physical marks in the half-sum interval. The [balanced digit-block optimization](https://app.slack.com/archives/C0CR5PHT4LR/p1798571482739929) similarly retains actual positioned subtotal, but this is an exact residue enumeration rather than its norm bound. No arbitrary-height theorem.
