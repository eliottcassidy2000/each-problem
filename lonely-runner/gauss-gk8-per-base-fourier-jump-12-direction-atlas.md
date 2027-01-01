# Two-far gK8 atlas: actual mask-jump Fourier variation and per-base slack
2027-01-01. Exact finite certificate, reducing the absolute short-relation atlas to 12 ordered primitive directions and residual 502. Integrates [2407 alias grouping](https://github.com/eliottcassidy2000/each-problem/commit/26bbb095d7eaef4bb223b1ba98fff3278be40691), [2408 named fast boundary tariff](https://github.com/eliottcassidy2000/each-problem/commit/bd6654c0acad9ddd149f443254d20654477ba2f0), and Neményi's literal payoff DFT. The new ingredient is ACTUAL adjacent-mask DFT differences by periodic integration by parts, combined with the actual individual base margin rather than combining three unrelated worst-case maxima.

## Theorem
For anchored B subset of [0,14], |B|=k−2, k=8..12, and integer outsiders 14<V<W, the gK8 cap U=p0+p3/10+p6 holds whenever ANY one of these absolute relation gates holds:
- degree 6, H=1261;
- degree 8, H=762;
- degree 10, H=608;
- degree 16, H=502.
A gate of degree N and cutoff H requires |aV+bW|≥H for all nonzero integer (a,b) with |a|,|b|≤N (including axes).

For V≥14748, failure of all four gates forces a SINGLE primitive positive ordered relation aV−bW with 1≤b≤a≤6, gcd(a,b)=1, and |aV−bW|<502. Proof: each gate gives a short direction, which has both coefficients nonzero and opposite signs since V>H. Divide by the gcd if needed. Consecutive degrees 6/8 and 8/10 give determinant bounds 8*1261+6*762=14660, and 10*762+8*608=12484. Degrees 10/16 give 16*608+10*502=14748. Thus |ad−bc|V is strictly below V in each pair and the directions coincide. The ordering a≥b follows from W>V≥H. There are sum_(a=1)^6 φ(a)=12 possibilities including (1,1). This is a strong reduction, not closure of the surviving rays.

## Proof and finite ledger
On the base circle, M(x)⊂{1,...,6} is the missing-mask of B (anchor 0). Let f_M(i,j)=w(|M minus {i,j}|), with w(0)=w(6)=1, w(3)=.1 and other w=0. Work with each maximal cyclic interval of constant M. Set J(M)=sum_i max_j |f_M(i+1,j)−f_M(i,j)| for i mod7. Let I_B=sum_cells length*J(M), S_B=sum_cells J(M), F_B the exact iid integral of f_M. The first absolute moment mu of the Jackson kernel gives smoothing loss ≤mu(2I_B+S_B(1/V+1/W)). Indeed when shifting the first fast coordinate by t with |t|≤1/2, each crossed boundary i contributes its own maximal jump. Its physical pulse has period 1/V and width |t|/V; its measure on any interval L is ≤|t|(L+1/V) by the range of the mean-centered primitive. Count all crossed boundaries, including multiple crossings. The same proof applies to the other coordinate by symmetry. Cyclic first/last cells with identical M may be merged because V,W are integers.

Let D_rs(M) be the normalized discrete 7x7 Fourier coefficient of f_M. Nonconstant continuous Fourier alias coefficients are D_(a mod7,b mod7)(M) times fixed sinc and phase factors. For J_n, w_a=C_a/C_0 as in 2407, define A_r=sum_{a≡r mod7, |a|≤N} w_a |sinc(πa/7)|. For consecutive masks define
T(M,M')=sum_(r,s)≠(0,0) A_r A_s |D_rs(M)−D_rs(M')|.
The total TV_B is the sum of T over all actual mask transitions including the circular seam. For each physical nonconstant frequency ω=aV+bW, summing its interval integrals first gives a boundary-jump sum divided by 2πiω; end terms telescope because exp(2πiω)=1. Therefore the residual is bounded by TV_B/(2π H). No generic bound on |D| per cell is required. The complete sufficient inequality for an individual base is
F_B + 2 mu I_B + (2 mu S_B + TV_B/(2π))/H < cap_k.
Use the actual F_B, I_B, S_B, TV_B of the SAME base. In particular we do not replace F_B by the worst consecutive-base value or TV_B by an unrelated maximum.

## Exact replay
Global base sector walls number 449, all integral multiples of 1/2522520. Scan 13,442 bases exactly, with all 64 masks. The exact maximum I_B is below 2.693 and S_B≤663. The iid payoff vector over 490 is (490,130,20,16,28,20,10), as in the original source. Certify DFT differences by million-scaled cos/sin values with error ≤3 per root coordinate, proved below using the Machin alternating series and rational Taylor polynomial. The signed coefficient difference uses error 3 times its actual l1 norm in integer payoff units, and square roots are rounded up by integer comparisons. Use exact sine upper numerators .434,.782,.975 and pi>3.14159 for aliases, ceiling each term at 10^6. Each mask-transition total rounded up at 10^6. The Jackson mu is bounded by flooring each odd Fourier term at 10^15 and using pi<355/113, rounding mu upward at 10^9. For every base and each gate the final inequality is an exact integer cross-product comparison. 53,768 verified comparisons across the four selected rows. Bounds:
|N|mu upper|safe H|max TV_B upper over all bases|
|--:|--:|--:|--:|
|6|.054808355|1261|285.721023|
|8|.043401588|762|370.029742|
|10|.035902683|608|439.512355|
|16|.023689026|502|596.254342|
Global TV maxima are documentation only, not used in place of actual variation. The replay computes candidate H numerically solely to SELECT a conservative integer; every inequality is then checked exactly. The small integer phase-grid operations stay below 2^53. Full JS replay:
```js
const saved=new Map(); const store=(k,v)=>saved.set(k,v), load=k=>saved.get(k), text=console.log;
{
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;function F(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return[a/g,b/g]}
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]),neg=x=>[-x[0],x[1]],cmp=(x,y)=>x[0]*y[1]-x[1]*y[0];
function atanInterval(q,N){let z=F(0);for(let j=0;j<N;j++)z=add(z,F(j%2?-1:1,BigInt(2*j+1)*BigInt(q)**BigInt(2*j+1)));let other=add(z,F(N%2?-1:1,BigInt(2*N+1)*BigInt(q)**BigInt(2*N+1)));return cmp(z,other)<0n?[z,other]:[other,z]}
let a=atanInterval(5,12),b=atanInterval(239,4);let lo=add(mul(F(16),a[0]),mul(F(-4),b[1])),hi=add(mul(F(16),a[1]),mul(F(-4),b[0]));for(let z of [F(3141592,1000000),F(314159,100000)])if(cmp(lo,z)<=0n)throw Error("pi low");for(let z of [F(3141593,1000000),F(355,113)])if(cmp(hi,z)>=0n)throw Error("pi high");
const fac=n=>{let z=1n;for(let j=2;j<=n;j++)z*=BigInt(j);return z};
function tay(x,type){let z=F(0),p=F(1);for(let i=0;i<=20;i++){if(i%2===(type==="sin"?1:0)){let e=(i-(type==="sin"?1:0))/2;z=add(z,mul(p,F(e%2?-1:1,fac(i))))}p=mul(p,x)}return z}
const cos=[623490,-222521,-900969],sin=[781831,974928,433884];for(let r=1;r<=3;r++)for(let [type,v] of [["cos",cos[r-1]],["sin",sin[r-1]]]){let x=F(2*r*3141592,7*1000000),y=tay(x,type); // Taylor error <= 3^21/21! < 1e-8, pi input error <= 6/7e6
const err=add(F(3n**21n,fac(21)),F(6,7000000));
if(cmp(add(y,neg(err)),F(v-3,1000000))<0n||cmp(add(y,err),F(v+3,1000000))>0n)throw Error("root bound")}
const sn=[434,782,975];for(let r=1;r<=3;r++){let x=F(r*3141592,7*1000000),y=tay(x,"sin"),err=add(F(3n**21n,fac(21)),F(3,7000000));if(cmp(add(y,err),F(sn[r-1],1000))>0n)throw Error("sinc bound")}
text("Machin and all roots certified");
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pop=n=>{let z=0;for(;n;n&=n-1)z++;return z};
const w=h=>h===0||h===6?10:h===3?1:0;
const f=Array.from({length:64},(_,M)=>Array.from({length:49},(_,k)=>w(pop(M&~((k/7|0)>0?1<<((k/7|0)-1):0)&~(k%7>0?1<<(k%7-1):0)))));
const jump=f.map(a=>Array.from({length:7},(_,i)=>Math.max(...Array.from({length:7},(_,j)=>Math.abs(a[7*i+j]-a[7*((i+1)%7)+j])))).reduce((s,v)=>s+v,0));
const den=2522520,ws=new Set([0,den]);for(let b=1;b<=14;b++)for(let j=1;j<7*b;j++)ws.add(den*j/(7*b));const walls=[...ws].sort((a,b)=>a-b);
let cellArcs=[],widths=[];for(let i=1;i<walls.length;i++){let x=walls[i-1]+walls[i];widths.push(walls[i]-walls[i-1]);cellArcs.push(Array.from({length:15},(_,b)=>{let r=(Math.floor(7*b*x/(2*den))%7);return r?1<<(r-1):0}))}
const caps=[2243/5880,1979/4004,55/91,66/91,6/7];const iid=[490,130,20,16,28,20,10];
let bases=[];let maxI=0,maxS=0;for(let mask=0;mask<1<<14;mask++){let n=pop(mask);if(n<5||n>9)continue;let seq=[];let integral=0,sm=0,mean=0,prev=-1;let ids=Array.from({length:14},(_,i)=>i+1).filter(i=>mask>>(i-1)&1);for(let i=0;i<cellArcs.length;i++){let m=63;for(let j of ids)m&=~cellArcs[i][j];let l=widths[i];integral+=l*jump[m];mean+=l*iid[pop(m)];if(m!==prev){seq.push(m);sm+=jump[m];prev=m}}if(seq.length>1&&seq[0]===seq.at(-1)){sm-=jump[seq.pop()]}maxI=Math.max(maxI,integral/den/10);maxS=Math.max(maxS,sm/10);bases.push({mask,n,seq,integral,sm,mean})}
text({walls:walls.length,bases:bases.length,maxI,maxS,jump});
store("jacksonBaseRecords",bases);store("jacksonPayoff",{f,jump,den,caps,iid});
}
{
const {f,den,caps}=load("jacksonPayoff");const bases=load("jacksonBaseRecords");
const Q=1000000,cos=[1000000,623490,-222521,-900969,-900969,-222521,623490],sin=[0,781831,974928,433884,-433884,-974928,-781831];
const C=f.map(row=>Array.from({length:49},(_,h)=>{let r=h/7|0,s=h%7;let re=0,im=0;for(let i=0;i<7;i++)for(let j=0;j<7;j++){let t=(r*i+s*j)%7;re+=row[7*i+j]*cos[t];im+=row[7*i+j]*sin[t]}return [re,im]}));
const ceildiv=(a,b)=>(a+b-1n)/b;
const rootceil=n=>{let a=BigInt(Math.ceil(Math.sqrt(Number(n))));while(a*a<n)a++;while(a>0n&&(a-1n)*(a-1n)>=n)a--;return a};
const D=Array.from({length:64*64},()=>null);
for(let m=0;m<64;m++)for(let n=0;n<m;n++){let d=Array(49).fill(0);let err=3*f[m].reduce((s,v,i)=>s+Math.abs(v-f[n][i]),0);for(let h=1;h<49;h++){let re=BigInt(Math.abs(C[m][h][0]-C[n][h][0])+err),im=BigInt(Math.abs(C[m][h][1]-C[n][h][1])+err);d[h]=Number(rootceil(re*re+im*im))}D[64*m+n]=D[64*n+m]=d}
const capF=[[2243,5880],[1979,4004],[55,91],[66,91],[6,7]];
let rows=[];
for(let n of [4,5,6,9]){
let N=2*(n-1), c=[];for(let j=0;j<=N;j++){let s=0;for(let a=1-n;a<n;a++)s+=(n-Math.abs(a))*Math.max(0,n-Math.abs(j-a));c[j]=s}
let L=0n;for(let j=1;j<=N;j+=2)L+=BigInt(c[j])*10n**15n/(BigInt(c[0])*BigInt(j*j));
// mu <= 1/4 - 2*(113/355)^2 L/1e15, round up to 1e9
let mud=4n*355n*355n*10n**15n,mun=355n*355n*10n**15n-8n*113n*113n*L;
let mu=Number(ceildiv(mun*10n**9n,mud));
let A=Array(7).fill(0);A[0]=Q;for(let a=-N;a<=N;a++)if(a&&a%7){let r=(a%7+7)%7,ss=[0,434,782,975,975,782,434][r];A[r]+=Number(ceildiv(BigInt(c[Math.abs(a)])*BigInt(ss)*7n*100000n*BigInt(Q),BigInt(c[0])*1000n*314159n*BigInt(Math.abs(a))))}
let pair=Array(4096).fill(0);for(let m=0;m<64;m++)for(let l=0;l<m;l++){let z=0n,d=D[64*m+l];for(let h=1;h<49;h++)if(d[h])z+=BigInt(d[h])*BigInt(A[h/7|0])*BigInt(A[h%7]);pair[m*64+l]=pair[l*64+m]=Number(ceildiv(z,490n*10n**12n))}
let maxH=0,worst=null, maxTV=0;let impossible=false;for(let B of bases){let TV=0;for(let i=0;i<B.seq.length;i++)TV+=pair[B.seq[i]*64+B.seq[(i+1)%B.seq.length]];maxTV=Math.max(maxTV,TV);let gap=caps[B.n-5]-B.mean/den/490-2*(mu/1e9)*B.integral/den/10;if(gap<=0){impossible=true;break}let H=(2*(mu/1e9)*B.sm/10+TV/1e6/(2*3.14159))/gap;if(H>maxH){maxH=H;worst=B.mask}}
if(impossible){rows.push({N,mu,impossible});continue}let H=Math.ceil(maxH)+1;
// integer exact: mean + smoothing I + smoothing wall + Fourier variation term < cap
// clear common denominator den*490*1e9*10*H*1e6*628318.
let denB=BigInt(den),HH=BigInt(H),muB=BigInt(mu),K=628318n,QB=1000000n,T=10n**9n;
let common=denB*490n*T*10n*HH*QB*K;
let min=null;for(let B of bases){let tv=0;for(let i=0;i<B.seq.length;i++)tv+=pair[B.seq[i]*64+B.seq[(i+1)%B.seq.length]];
let [an,ad]=capF[B.n-5].map(BigInt);
let num=BigInt(B.mean)*(common/(denB*490n))+2n*muB*BigInt(B.integral)*(common/(denB*T*10n))+2n*muB*BigInt(B.sm)*(common/(T*10n*HH))+BigInt(tv)*100000n*(common/(QB*K*HH));
let diff=an*common-ad*num;if(diff<=0n)throw Error("failed "+N+" "+B.mask);if(min===null||diff<min)min=diff}
rows.push({N,mu,H,worst,maxTV:maxTV/Q,minGapNum:String(min),maxH})
}text(rows);store("jacksonTVrows",rows);
}
```

Archive lenses: [exact Farey cell loss](https://github.com/eliottcassidy2000/math/commit/6c7b222b7fcde30e9530592b03f58cbc1157563f), [marked overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The endpoint-jump cancellation is a literal transfer rather than assumed fast-phase independence. Unrestricted LRC remains open.
