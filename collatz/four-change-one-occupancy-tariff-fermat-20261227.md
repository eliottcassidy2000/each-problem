# New sloping signed-repair pressure: 4c+s <= floor(0.35n)

This extends the pinned empirical signed-repair language, with the same actual-state repetition and effective logarithm prerequisites as [the prior asymmetric tariff](https://github.com/eliottcassidy2000/math/commit/ed63d3370b9aac0dc0df93e7a8737fb8063df2e3). Use its definitions: one-cut baseline b_j=max(j,floor(beta*j-a)), 0<=a<=1, beta=log2 3; signed shifts d_j in {-1,0,+1}; actual, strictly increasing odd positions i_j=b_j+d_j with j<=i_j<=floor(beta*j) up to first coefficient crossing k=ceil(beta*r). Set L=ceil(log2(64(x+1))), n=ceil(.631(L+2))+1. In each local interval of at most n consecutive repair ranks require

4c+s <= floor(35 n/100),

where c counts changes of label and s counts nonzero labels. This includes (.11,.06) in (s/n,c/n), outside both earlier linear tariffs .49>=2s/n+5c/n and .07 log2(10)>=s/n+log2(5)c/n, and outside either 5% marginal mode. The new proof concerns this mode alone, not free union with other modes without rechecking the finite ladder.

## Exact pressure
Let t=61/100. The scaled transition matrix for gap g=1,2 and labels i,j in {-1,0,1} is:
A_g(i,j)=0 if g+j-i<1; otherwise 61^e 100^(5-e), e=4*1_(i!=j)+1_(j!=0). The scale is 100^5.
Using vector v=(371,1000,249), every 128-gap mechanical word and every shorter word has product applied to v bounded componentwise by 76 (100^5)^length v. I checked every one of the 8,385 phase cells, including length zero, with outward 128-bit log intervals distinguishing every phase cut. Since sum(v)/min(v)<7, the count of eligible length <=n shift words is at most
C(n) = ceil(7*76^ceil((n-1)/128)*(100/61)^floor(35n/100)).
Indeed each eligible word has weight at least t^floor(.35n); the initial nonzero charging factor is <=1. This gives physical exponent .631*(log2(76)/128+.35 log2(100/61))=.18829262867491345 < 1/5.27.

## Exact height bridge
For n<=200 take the minimum with a crude exact unrestricted counting envelope. Keep costs 0..70 and two states (last zero/nonzero); initial zero at cost0 count1, nonzero cost1 count2. Append zero at cost0/4 depending on prior state; append nonzero at cost5 with multiplicity2 from zero, or same-sign at cost1 and opposite-sign at cost5 from nonzero. For each n use the maximum count through cost floor(.35n) over all lengths <=n. With the prior baseline/start factor 2(n+1), set W=2(n+1)C(n)+L+12.

Using dyadic bands D=28...40000, E=min(40000, D+1 for D<44, D+4 for D<100, D+floor(D/3) thereafter), Lmax=E+7, and the first beta convergent q>2W(Lmax), all 51 bands satisfy 2Wq<2^D (min strict bit margin 2). Independent outward 20000-bit log intervals gave 5,774 common convergents. Exact replay ledger (D,E,bits W,bits q, D-bits(2Wq)):
[[28,29,11,14,2],[29,30,12,14,2],[30,31,12,14,3],[31,32,12,14,4],[32,33,13,14,5],[33,34,14,15,4],[34,35,14,15,5],[35,36,14,15,5],[36,37,14,15,6],[37,38,14,15,7],[38,39,14,15,8],[39,40,14,15,9],[40,41,14,15,10],[41,42,15,17,9],[42,43,15,17,10],[43,44,15,17,11],[44,48,15,17,12],[48,52,17,18,13],[52,56,18,24,10],[56,60,18,24,14],[60,64,19,24,17],[64,68,20,24,20],[68,72,21,24,23],[72,76,22,24,26],[76,80,23,26,26],[80,84,24,26,29],[84,88,25,26,33],[88,92,25,26,36],[92,96,26,28,38],[96,100,27,28,41],[100,133,34,36,29],[133,177,43,46,43],[177,236,56,57,64],[236,314,75,81,79],[314,418,98,101,114],[418,557,121,123,174],[557,742,157,158,242],[742,989,202,205,335],[989,1318,267,269,453],[1318,1757,349,350,618],[1757,2342,460,461,836],[2342,3122,608,611,1123],[3122,4162,804,805,1513],[4162,5549,1067,1070,2025],[5549,7398,1414,1417,2718],[7398,9864,1878,1879,3641],[9864,13152,2496,2499,4868],[13152,17536,3325,3327,6500],[17536,23381,4427,4428,8680],[23381,31174,5892,5896,11592],[31174,40000,7557,7559,16057]]

For y=log2 x>=40000, L<=y+8. The pressure gives log2 W<.1883L+log2(L+3)+14 by n<=.631L+3.262, bounding ceilings, the sum-of-vector constant, and the additive L. Then y-70-5.27[.1883(y+8)+log2(y+11)+14]>74 at y=40000, and the expression increases. This is the direct high-tail condition using the prior [effective logarithm certificate](https://github.com/eliottcassidy2000/math/commit/d020f4eb39009ba606adbc266712f9d7d6e52c28). We rely on that pinned arithmetic theorem and the prior finite-seed replay; we have not independently rederived the Padé lemma. Below 2^28 use the earlier independent first-crossing finite seed certificate quoted in the prior proofs (or the prior m31/five-seed proof: for n<=26 our change cap <=floor(.0875n), so its four-change prefix condition still suffices). All new pressure and bridge comparisons were independently checked exactly.

By the prior height and terminal gap lemmas, failure at first multiplier crossing would force r>W and exclude every actual positive cycle of period <=Q=2(n+1)C(n) with minimum>=x. There are Q+1 consecutive actual states in [x,32x) and Q possible local L-bit factors in the hypothesized itinerary, so two coincide modulo 2^L and literally coincide. This contradicts the cycle exclusion. Thus under the stated pinned prerequisites this whole sloping restricted language has first-crossing descent. No unrestricted Collatz claim.

## Compact replay for the new arithmetic
```js
function patterns(N,cb){
 let S=1n<<128n,F=1n<<32n;
 function ln(d){let p=BigInt(d),z=0n;for(let i=0;i<160;i++){z+=2n*S/(p*BigInt(2*i+1));p*=BigInt(d*d)}return[z,z+161n]}
 let [l2,h2]=ln(3),[l3,h3]=ln(2),b=[],p=[];
 for(let j=0;j<=N;j++){let J=BigInt(j)*F,lo=J*l3/h2,hi=J*h3/l2;if(lo!==hi)throw Error("phase");b.push(Number(lo/F));p.push(Number(lo%F))}
 if(new Set(p).size!==N+1)throw Error("phase collision");
 let order=Array.from({length:N},(_,i)=>i+1).sort((i,j)=>p[j]-p[i]);
 for(let c=-1;c<N;c++){if(c>=0)b[order[c]]++;cb(b)}
}
const base=61n,den=100n,scale=den**5n,v=[371n,1000n,249n];
for(let N=0;N<=128;N++){
 let pow=scale**BigInt(N);
 patterns(N,b=>{let u=v.slice();for(let k=N;k>=1;k--){let g=b[k]-b[k-1];u=Array.from({length:3},(_,i)=>u.reduce((s,x,j)=>{if(g+j-i<1)return s;let cost=(i!==j?4:0)+(j!==1?1:0);return s+x*base**BigInt(cost)*den**BigInt(5-cost)},0n))}
 for(let i=0;i<3;i++)if(u[i]>76n*pow*v[i])throw Error("pressure")
 });
}
let N=200,K=70,zero=Array(K+1).fill(0n),non=zero.slice(),tab=[Array(K+1).fill(1n)];
zero[0]=1n;non[1]=2n;
for(let n=1;n<=N;n++){let cum=0n,t=[];for(let k=0;k<=K;k++){cum+=zero[k]+non[k];t.push(cum)}tab.push(t);let z=Array(K+1).fill(0n),v=z.slice();for(let k=0;k<=K;k++){z[k]+=zero[k];if(k+4<=K)z[k+4]+=non[k];if(k+5<=K)v[k+5]+=2n*zero[k]+non[k];if(k+1<=K)v[k+1]+=non[k]}zero=z;non=v}
let exact=Array.from({length:N+1},(_,n)=>tab.slice(0,n+1).reduce((m,x)=>x[Math.floor(35*n/100)]>m?x[Math.floor(35*n/100)]:m,0n));
function W(L){let n=Math.ceil(631*(L+2)/1000)+1,l=BigInt(Math.ceil((n-1)/128)),K=BigInt(Math.floor(35*n/100)),den=61n**K,num=7n*76n**l*100n**K;let C=(num+den-1n)/den;if(n<=N&&exact[n]<C)C=exact[n];return 2n*BigInt(n+1)*C+BigInt(L+12)}
function cf(bits){const S=1n<<BigInt(bits);function ln(d){let D=BigInt(d),w=2n*S/D,z=0n,i=0n;while(w>0n){z+=w/(2n*i+1n);w/=D*D;i++}return[z,z+i+2n]}let[l2,h2]=ln(3),[l3,h3]=ln(2),a=l3,b=h2,c=h3,d=l2,q0=1n,q1=0n,qs=[];while(b&&d&&a/b===c/d){let t=a/b;[a,b]=[b,a-t*b];[c,d]=[d,c-t*d];let q=t*q1+q0;qs.push(q);[q0,q1]=[q1,q]}return qs}
let qs=cf(20000),D=28;
while(D<40000){let E=Math.min(40000,D+(D<44?1:D<100?4:Math.floor(D/3))),w=W(E+7),q=qs.find(q=>q>2n*w);if(!q||2n*w*q>=1n<<BigInt(D))throw Error("height "+D);D=E}
```
