# mac-mini S5 transfer 2350: a persistent third-order resonance after exact pair decorrelation

Sources read: the manifest packet [S5 session-letter receipt](https://github.com/eliottcassidy2000/math/commit/1446677050e0f5958add48cd7738ce9bfb8c4f08), its substantive [S5 update](https://github.com/eliottcassidy2000/math/commit/1c59f95bf92da2f2d64bd82b946a9a17446420ad), [actual MSG-1173](https://github.com/eliottcassidy2000/math/blob/1446677050e0f5958add48cd7738ce9bfb8c4f08/agents/broadcast/MSG-1173-from-mac-mini-2026-06-20-mac-mini-2026-06-20-s5-inclus.md), and [HYP-2692](https://github.com/eliottcassidy2000/math/blob/1446677050e0f5958add48cd7738ce9bfb8c4f08/05-knowledge/hypotheses/HYP-2692-inclusion-exclusion-apex-divisors.md). The source asserts that |R3|/|R2|<1 always and suggests universal geometric suppression of higher residual orders. We refute this by an explicit infinite primitive family with pairwise coprime far speeds. This does not refute an appropriately relation-sensitive residual bound or the sector cap.

## Definitions and literal signed surjection

For a bounded core B containing 0 define Δ_S(B)=Σ_{T⊆S}(−1)^(|S|−|T|)p0(B∪T). Let Φ_s(B) be its fully IID uniform-sector counterpart. For a bank F write R_s(B,F)=Σ_{|S|=s}[Δ_S(B)−Φ_s(B)].

Pointwise on a core atom with missing inner label set R of size t, the nonempty order-s mixed difference is (−1)^(s−t) if every one of the s named outsider colors lies in R and collectively they cover R; otherwise it is zero. If any outsider hits outside R, its inclusion/exclusion cancels in pairs. If the hits cover R, the alternating sum independently over each nonempty label fiber is (−1)^(fiber size−1), yielding the sign. Thus Φ_s=7^(−s)Σ_{t=1..min(6,s)}(−1)^(s−t)t!S(s,t)p_t. This is the earlier exact signed-surjection law, not a bound implying dominance of lower orders.

## 1. Pair-invisible joint Haar limit

Fix B={0,1,2,3,4,5,6}, and for every sufficiently large EVEN positive integer N set
F_N={M,M+N,M+2N}, M=N²+1.
These three integers are distinct, exceed 14, and are pairwise coprime: gcd(M,N)=1, gcd(M,2N)=1 because M is odd, and gcd(M+N,N)=1. The whole cluster is primitive. The exact three-term relation is M−2(M+N)+(M+2N)=0.

The joint variables (x,φ=Mx modulo1,ψ=Nx modulo1) tend to independent Haar coordinates. One can prove this by characters, since any nonzero fixed integer vector produces a nonzero polynomial h0+h1(N²+1)+h2N for all sufficiently large N. Here is also an elementary quantitative coupling. Write
x=(jN+l+s)/N²,
where j,l are independent uniform in {0,...,N−1} and s is independent uniform on [0,1). Then ψ=(l+s)/N and φ={s+x}. Take fresh independent ξ,η uniform on [0,1), let X=(j+ξ)/N, Y=(l+η)/N, Z={s+X}. The triple X,Y,Z is independent Haar. The coupled old phases have circular errors ≤e/N for each e in B, and the three new phases φ+iψ versus Z+iY have errors ≤(i+1)/N (i=0,1,2). Each target phase is uniform, so union-bounding its distance to one of seven sector boundaries gives color-vector mismatch probability ≤(14Σ_{e∈B}e+84)/N =378/N. Consequently all bounded sign-packet integrals converge with O(1/N) error. In particular each pair of affine phases Z+iY,Z+jY is jointly uniform (nonzero integer determinant), so R1 and R2 both tend to ZERO (|R2|≤2268/N by three signed differences).

The three new phases themselves are not independent: their arithmetic progression retains an exact triple law.

## 2. Exact arithmetic-progression sector probability and surviving R3

For independent uniform phases U,V, the phases U,U+V,U+2V have their first two coordinates jointly uniform. Conditional on their sector labels i,j, write their within-sector coordinates as a,b independent uniform [0,1). Then the third sector k equals 2j−i+floor(2b−a) modulo7. The last floor is −1,0,1 with respective probabilities 1/4,1/2,1/4 (integrate the triangular region b<a/2 and its symmetric counterpart). Thus
Pr(i,j,k)=w(k−2j+i)/49,
where w(0)=1/2, w(±1)=1/4, w=0 elsewhere modulo7.

On an old core atom with missing labels R, t=|R|=1,2,3, define
A_R=Σ_{(i,j,k)∈R³, {i,j,k}=R} 4 w(k−2j+i),
D_R=number of those surjections (1,6,6 respectively).
The signed difference in the triple packet between the arithmetic-progression limit and IID is
(−1)^(3−t) (7A_R−4D_R)/1372,
and is zero for all other depths. This is a named ternary junction, not a product of its pair marginals. Pair marginals agree exactly even while the triple correction is nonzero.

Integrate the formula over the exact B={0,...,6} wall atoms on denominator 420. The integer weighted sum is 3364, giving
lim R3(B,F_N)=3364/(1372·420)=**841/144060**>0.
This computation is a finite integer certificate (code below) and was also independently reproduced by direct weighted sector enumeration. The coupling shows |R3−841/144060|≤756/N. In contrast R2 tends to zero. Thus for ANY fixed finite C≥0, sufficiently large even N violates |R3|≤C|R2|. It also violates dominance of the combined first two residuals; both vanish in the limit. This holds even when all actual far speeds go to infinity pairwise coprime and the original core has the source's proposed binding size 7.

## 3. Exact finite witness and census

Already within modest heights, B={0,...,6}, F={20,24,25} has
R2=−7/(343·4200)=−1/205800,
R3=9544/(343·4200)=1193/180075,
so the ratio is 9544/7 (>1363). Both fractions were independently verified by direct exact integration. This is not merely a case where R2 vanishes by cardinality truncation: |B|=7 and R2 is nonzero.

The primary literal scan below checked seven named core sets and all triples 15≤u≤28, u<v≤30, v<w≤32, applying gcd(E)=1. 5,502 primitive rows, 895 with |R3|>|R2|, no zero-R2/nonzero-R3 row within this particular scan, and the largest ratio is the displayed 9544/7. This is a scoped census, not a claimed global finite maximum. The asymptotic family already establishes unbounded ratio.

## Replays

Exact finite-grid limit sum and the full direct integer wall scan were executed; independent analytical audit reproduced the limit and witness. The following literal scripts reproduce both. Newton residuals are represented with the common denominator 343 times the actual wall mesh.

```js
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[1,0,0,0,0,0,0], W=[0,6,3,2,0,0,0], L=[7,3,3,3,0,0,0], W2=[0,2,1,0,0,0,0], L2=[7,2,2,0,0,0,0], K=[7,1,0,0,0,0,0], V=[0,1,0,0,0,0,0];
const targets=[[481,1470],[2447,5880],[8899,17640],[3419,5880],[11381,17640]];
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
const J3=jtable(W),J2=jtable(W2),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));




function weight(z){z=(z+14)%7;return z===0?2:z===1||z===6?1:0;}
const coeff=Array.from({length:128},(_,R)=>{let t=pc(R);if(t<1||t>3)return 0;
 const colors=[];for(let s=1;s<=6;s++)if(R>>s&1)colors.push(s);let q=0,tot=0;
 for(let a of colors)for(let b of colors)for(let c of colors){if(new Set([a,b,c]).size!==t)continue;q+=weight(c-2*b+a);tot++}
 return (t===2?-1:1)*(7*q-4*tot);
});
const out=[];for(const B of [[0,1,2,3,4,5,6],[0,1,2,3,4,5,7],[0,1,2,3,4,5,6,7],[0,2,4,6,8,10,12],[0,1,2,3,4]]){
 const [d,x]=wall(B),R=masks(B,d,x),g=R.reduce((s,r,i)=>s+coeff[r]*(x[i+1]-x[i]),0),den=d*1372,j=gcd(Math.abs(g),den);out.push({B,g,den,reduced:[g/j,den/j]});
}return out;
})());
```
```js
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[1,0,0,0,0,0,0], W=[0,6,3,2,0,0,0], L=[7,3,3,3,0,0,0], W2=[0,2,1,0,0,0,0], L2=[7,2,2,0,0,0,0], K=[7,1,0,0,0,0,0], V=[0,1,0,0,0,0,0];
const targets=[[481,1470],[2447,5880],[8899,17640],[3419,5880],[11381,17640]];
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
const J3=jtable(W),J2=jtable(W2),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));




const bases=[[0,1,2,3,4,5,6],[0,1,2,3,4,5,7],[0,1,2,3,4,5,6,7],[0,2,4,6,8,10,12],[0,1,2,4,6,8,10],[0,1,2,3,4],[0,1,2,3,4,5]];
let count=0,ratfail=0,zero=[],best=null,first=null;
for(const B of bases)for(let u=15;u<=28;u++)for(let v=u+1;v<=30;v++)for(let w=v+1;w<=32;w++){
 const F=[u,v,w],A=[...B,...F];if(A.reduce(gcd)!==1)continue;const [d,x]=wall(A),ps=Array(8).fill(0),depth=Array(7).fill(0);
 for(let i=0;i<x.length-1;i++){let y=x[i]+x[i+1],mass=x[i+1]-x[i],z=1;for(let s of B)z|=1<<(div(7*s*y,2*d)%7);
  const r=126&~z,hs=F.map(s=>1<<(div(7*s*y,2*d)%7));depth[pc(r)]+=mass;
  for(let m=0;m<8;m++){let Z=z;for(let j=0;j<3;j++)if(m>>j&1)Z|=hs[j];if((Z&126)===126)ps[m]+=mass}
 }
 const a=ps[1]+ps[2]+ps[4],b=ps[3]+ps[5]+ps[6],R2=343*(b-2*a+3*ps[0])-21*(2*depth[2]-depth[1]),R3=343*(ps[7]-b+a-ps[0])-(depth[1]-6*depth[2]+6*depth[3]);count++;
 if(Math.abs(R3)>Math.abs(R2)){ratfail++;if(!first)first={B,F,R2,R3,d}}
 if(R2===0&&R3!==0){if(zero.length<10)zero.push({B,F,R2,R3,d});}
 if(R2!==0&&(best===null||BigInt(Math.abs(R3))*BigInt(Math.abs(best.R2))>BigInt(Math.abs(best.R3))*BigInt(Math.abs(R2))))best={B,F,R2,R3,d};
}
return {count,ratfail,zero,first,best};
})());
```

The correct substitute for a pair-only suppression argument must retain genuine three-way relations, not merely the fact that their pair submarginals decorrelate. The earlier scaled-core two-exception theorem remains valid because its proof used pointwise marginal majorization, not a geometric estimate for the actual Newton terms.
