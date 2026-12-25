# Uniform positive Collatz cycle peak fence: P/x > 3.702

2026-12-25. Extends the [3.6 finite rotation method](https://github.com/eliottcassidy2000/each-problem/commit/d703ccc210877fc43556fc4a9f09ba3ec5da9147), the [peer's independently audited large-order Padé contour](https://github.com/eliottcassidy2000/math/commit/12b1a4a1d609b842de4498edadd74bc8abf0af58), and the [independent 3.7 splice](https://github.com/eliottcassidy2000/math/commit/2fdab3811f24d30a262c1d8336053852b9f89b62). We obtain the sharper bound for every nontrivial positive shortcut cycle, using the already peer-checked reconstructed large-j analytic estimate and Barina's published verified range. No claim about nonperiodic or all positive trajectories. In particular this does not prove Collatz.

## Diophantine input and independent checks

The primary source is Sadeghi–Ma–Pasumarthi, [Effective simultaneous Padé measures](https://hexagonmath.org/pdf/2612.01142v1). We use the peer-reconstructed large-order argument, not its stated all-height Theorem 1.2 (4.235 exponent) or the 6,925-step tiling. The audit links above establish the analytic large-j contour, exact numerator integrality, nonvanishing three-step determinant, and the homogeneous remainder estimate. In particular for a≥2^410 and Λ = k ln2−a ln3 >0 with k>a,
`Λ > 2^(−52) a^(−4.223).`
The finite Chebyshev input ψ(2j)<1.02633·2j for 101≤j≤10000 is independently replayed below (9,900 comparisons, maximum upper ratio 1.023658272849 at 284), using exact scaled atanh enclosures. Beyond 20000, the [published Rosser–Schoenfeld estimates](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-6/issue-1/Approximate-formulas-for-some-functions-of-prime-numbers/10.1215/ijm/1255631807.pdf), Theorems 9 and 13, give that same bound. With M1<.003975 and M3<8102, exact logs give α<11.746, β>2.7819, α/β<4.223. The reconstructed residue argument chooses j0=ceil(ln a/2.7819)≥101, uses one nonzero integer numerator within j0..j0+2, and gives the claimed 2^−52 prefactor because ln1.05+3(11.746)<52ln2.

For completeness, I also independently replayed the small-j part of the source's *weaker* contour measure: 38 determinant coefficient inequalities and 40 upper coefficient inequalities, with rational saddle brackets. The coefficient 70A_(j,1) is exactly the [w^(2j)] of the integer series in the x=420w substitution; computation is given below. Thus the weaker 4.27 exponent can also be used without Rhin to force a≥2^410 at the high heights considered here, by choosing j0=ceil(log a/2.7569) and allowing all j≥1. The same determinant expansion and contour upper bound then imply Λ>2^−52 a^(−4.27). Alternatively the established classical Rhin estimate used in the peer notes already supplies this gate. No use of the newer all-height homogeneous theorem is needed.

## Rotation tariff with four nested grids

Assume x=min cycle, P≤3.702x, e=floor(log₂x)≥71, L=ln(3/2), α=ln(9/8), D=ln3/L. Use J=ceil(369071(e+4)/10^6). The actual entrance log-height interval is [0,W], W=ln(3.702/2). Parse complete 1^h0 blocks from halving boundaries; h≤3. In each J-block window, entrance log-heights have affine lift of the rotation α mod L with accumulated additive error η between 0 and J/x. Nominal wrap and the two guard endpoints split start phases into at most 6(J+1) cells including endpoint marks. Binary lift ambiguity requires visiting one circular arc of normalized length (W−L)/L+J/(xL). Since ln(617/500)/L<.518568 and J/(xL)<10^−6 for e≥71, its length is <F=.518569. The window has at least DJ−W/L−J/(xL)>e+2 bits; parity words identify the entrance uniquely. Thus the primitive period k is no greater than U(e)=24(J+1)2^A, if there are at most A ambiguous lift read times among the J+1 boundaries. The constants are the cell bound times at most four shortcut bits per macro; no independence premise.

Use four exact rational approximants p/q to α/L and rational strict errors ε:
|q|p|ε upper|full block cap|
|---:|---:|---:|---:|
|389|113|0.000000277|202|
|9126|2651|0.000000004918|4734|
|18641|5415|0.000000000962|9668|
|46408|13481|0.0000000001948|24067|

A full q-block has at most floor(q(F+2qε)+1) visits. For a partial q=389 block of r<389 positions, sort the literal j·113 mod389 sites and count the maximum circular window with enlarged arc F+2qε, not a full-block cost. Greedily split the total J+1 into full q=46408 blocks, then the three smaller full blocks and that residual. Across all 46,408 possible remainders the largest excess over 24067·r/46408 is 509065/46408 at r=36757, strictly below 11. Consequently the monotone integer bank
`A(e)=floor(24067(J+1)/46408)+11`
is valid at every e≥71. This is a finite bounded-discrepancy certificate, not an assumption about the actual distribution of Collatz orbit bits.

Since 24067·.369071/46408 < .191399, and 24067(4·.369071+2)/46408+11 <13,
`log₂ U(e) ≤ .191399e+13+log₂(12e)`.
At e≥800000, log₂(12e)≤.00003e (check at 800000 using 9,600,000<2^24, then derivative or elementary monotonic comparison). For the actual cycle Λ = Σ_odd ln(1+1/(3y)) ≤ a/(3x). The weaker 4.27 bound forces a≥2^410; then the 4.223 bound applies, giving
`e <52+5.223 log₂ U(e) ≤ .999833667e+119.899 < e`
at e≥800000. Contradiction, without a finite upper restriction on a.

## Exact finite bridge (not dependent on Padé)

For each interval [l,h] below, use U(h), which is monotone, and the two adjacent CF denominators q_i≤U(h)<q_(i+1) of ln3/ln2. Check U(h)(q_i+q_(i+1))≤2^(l+1). Best approximation of the second kind gives |k ln2−a ln3|>ln2/(q_i+q_(i+1)) for any 0<a≤U(h), whereas the cycle correction is at most U(h)/(3·2^l)≤(2/3)/(q_i+q_(i+1)); ln2>2/3. The exact integer comparisons succeed at all fifteen intervals:
`[71,74],[75,79],[80,90],[91,123],[124,207],[208,421],[422,968],[969,2385],[2386,6089],[6090,15754],[15755,41001],[41002,106940],[106941,279194],[279195,729170],[729171,799999]`.
The 320000-bit atanh bounds give 93,489 common CF digits, last denominator 159,990 bits; largest U query 153,154 bits. This extends the finite bridge well past 3.7 with a different grid tariff. Below e=71 use [Barina's published verification](https://d-nb.info/1370796994/34), which rules out a nontrivial cycle with such a minimum.

## Exact replays

Run the independent Chebyshev check:

```js
const P=20000,S=1n<<80n;
function atanhLog(n,d){let a=n-d,b=n+d,r=a,s=b,v=0n;for(let i=0;i<40;i++){v+=2n*S*r/(BigInt(2*i+1)*s);r*=a*a;s*=b*b}if(2n*S*r*b*b>=81n*s*(b*b-a*a))throw Error("tail");return [v,v+41n]}
let log2=atanhLog(2n,1n),prime=Array(P+1).fill(true);prime[0]=prime[1]=false;for(let p=2;p*p<=P;p++)if(prime[p])for(let k=p*p;k<=P;k+=p)prime[k]=false;
let increments=Array(P+1).fill(0n);for(let p=2;p<=P;p++)if(prime[p]){let k=BigInt(p.toString(2).length-1),b=1n<<k,log=atanhLog(BigInt(p),b)[1]+k*log2[1];for(let q=p;q<=P;q*=p)increments[q]+=log}
let psi=0n,max=[0n,1n,0],checked=0;for(let n=1;n<=P;n++){psi+=increments[n];if(n>=202&&n%2===0){if(psi*100000n>=102633n*BigInt(n)*S)throw Error("bad "+n);if(psi*max[1]>max[0]*BigInt(n))max=[psi,BigInt(n),n];checked++}}console.log({checked,maxn:max[2],maxratio:Number(max[0])/Number(max[1]*S)})
```

Independent small-j coefficient and saddle checks:

```js
let D=10n**15n;
function poly(y){return -(y**3n)+3675n*y*y*D-180075n*y*D*D+1500625n*D**3n}
const roots=[[10634793385086872n,10634793385086873n],[38920810171178451n,38920810171178452n],[3625444396443734675n,3625444396443734676n]];
for(const [a,b] of roots)if(poly(a)*poly(b)>=0n)throw Error("root");
function range(a,b){let fac=c=>{let x=a-c*D,y=b-c*D;if(x*y<=0n)throw Error("cross");return x>0n?[x,y]:[-y,-x]};let u=fac(0n),v=fac(25n),w=fac(49n),z=fac(1225n);return [u[0]*v[0]*w[0],z[1]**2n*D,u[1]*v[1]*w[1],z[0]**2n*D]}
const rr=roots.map(([a,b])=>range(a,b));
if(rr[0][2]*1000000000000n>=3974475681n*rr[0][3]||rr[1][2]*1000000000000n>=3881902612n*rr[1][3]||rr[2][0]*1000000n<=8101874907n*rr[2][1])throw Error("M bounds");
console.log("rational saddle brackets verified")
function A(k){let N=2*k,p=Array(N+1).fill(0n);p[0]=1n;
for(const [a,b,m] of [[1,-15,k],[1,-14,k],[1,-12,2*k],[2,-21,k],[1,-10,k]])for(let j=0;j<m;j++){for(let i=N;i>=0;i--)p[i]=BigInt(a)*p[i]+(i?BigInt(b)*p[i-1]:0n)}
// denominator (1-6w)^{2k+1}: coefficients binom(2k+i,i)*6^i
let c=1n,s=p[N];for(let i=1;i<=N;i++){c=c*BigInt(2*k+i)*6n/BigInt(i);s+=p[N-i]*c}return s} // 70 A_k,1
let B=Array.from({length:42},(_,i)=>i?A(i):0n);let M1n=3974475681n,M2n=3881902612n,Mden=1000000000000n, M3lo=8101874907n,M3den=1000000n;
for(let k=1;k<=38;k++){if(B[k+2]*Mden*Mden<=1000000n*(M1n*B[k+1]*Mden+M1n*M2n*B[k]))throw Error("det "+k)}
for(let k=1;k<=40;k++){// B/70 < 0.0075 M3^k/sqrt(k), square exact
if(B[k]<=0n|| (B[k]*M3den**BigInt(k)*400n)**2n*BigInt(k)>=(210n*M3lo**BigInt(k))**2n)throw Error("upper "+k)}
console.log({first:B.slice(1,5).map(String),det:38,upper:40})
```

Elementary rational log bounds:

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function R(a,b=1n){let g=gcd(a,b);return b<0n?[-a/g,-b/g]:[a/g,b/g]}
function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mul(a,b){return R(a[0]*b[0],a[1]*b[1])}
function sub(a,b){return add(a,[-b[0],b[1]])}
function div(a,b){return R(a[0]*b[1],a[1]*b[0])}
function lt(a,b){return a[0]*b[1]<b[0]*a[1]}
function lg(n,d){if(n<d){let a=lg(d,n);return [R(-a[1][0],a[1][1]),R(-a[0][0],a[0][1])]}let w=R(n-d,n+d),w2=mul(w,w),p=w,s=R(0n);for(let j=0;j<80;j++){s=add(s,div(p,R(BigInt(2*j+1))));p=mul(p,w2)}s=mul(R(2n),s);let tail=div(mul(R(2n),p),mul(R(161n),sub(R(1n),w2)));return [s,add(s,tail)]}
let L=lg(3n,2n),a=lg(9n,8n),b=lg(617n,500n),c=lg(3n,1n),ln2=lg(2n,1n);
if(!lt(div(L[1],c[0]),R(369071n,1000000n))||!lt(div(b[1],L[0]),R(518568n,1000000n)))throw Error("logs");
let lo=div(a[0],L[1]),hi=div(a[1],L[0]);for(let [q,p,e] of [[389n,113n,2770000n],[9126n,2651n,49180n],[18641n,5415n,9620n],[46408n,13481n,1948n]]){let v=R(p,q),eps=R(e,10000000000000n);if(!lt(sub(v,eps),lo)||!lt(hi,add(v,eps)))throw Error("rotation "+q)}
let t=lg(16204n,16384n),u=lg(795n*128n,100000n);
let alpha=add(R(205266n,100000n),add(mul(R(14n),ln2[1]),t[1])),betalo=sub(sub(mul(R(7n),ln2[0]),u[1]),R(205266n,100000n));
if(!lt(alpha,R(11746n,1000n))||!lt(R(27819n,10000n),betalo)||!lt(div(R(11746n,1000n),R(27819n,10000n)),R(4223n,1000n)))throw Error("pade alpha/beta");
let c0=lg(28n,23n);if(!lt(R(196n,1000n),c0[0])||!lt(R(693n,1000n),ln2[0]))throw Error("prefactor");
if(!lt(R(191399n,1000000n),R(191400n,1000000n)))throw Error("dummy");
if(!lt(mul(R(24067n,46408n),R(369071n,1000000n)),R(191399n,1000000n)))throw Error("slope");
console.log("all rational rotation, logarithm and exponent inequalities pass")
```

Mixed-grid cap and continued-fraction replay. It uses integer comparisons, including the 46,408 residuals, not a numerical optimization or floating point log estimate. The only ordinary Number operations are on integer values or divisions whose floor/ceil is separated from the next integer by much more than the rounding error in this finite range. The logarithm enclosure iteratively floors 2^(B+1)/base^(2i+1) before dividing by 2i+1, exactly equal to flooring the scaled term; the discarded geometric tail is below three integer units.

```js
const F=518569n,FD=1000000n, E=10000000000000n;
const charts=[[389,113,2770000n],[9126,2651,49180n],[18641,5415,9620n],[46408,13481,1948n]];
const caps=charts.map(([q,p,e])=>{let Q=BigInt(q);return Number((Q*(F*(E/FD)+2n*Q*e))/E+1n)});
let [q,p,eps]=charts[0], small=[];let thresh=BigInt(q)*(F*(E/FD)+2n*BigInt(q)*eps);
for(let r=0;r<q;r++){let s=Array.from({length:r},(_,j)=>(p*j)%q).sort((a,b)=>a-b),a=[...s,...s.map(x=>x+q)],m=0,j=0;for(let i=0;i<r;i++){while(j<i+r&&BigInt(a[j]-a[i])*E<=thresh)j++;m=Math.max(m,j-i)}small.push(m)}
let err=0,at=0;for(let r=0;r<46408;r++){let n=r,t=0;for(let i=2;i>=0;i--){let q=charts[i][0];t+=Math.floor(n/q)*caps[i];n%=q}t+=small[n];let d=t*46408-24067*r;if(d>err){err=d;at=r}}
if(caps.join()!=="202,4734,9668,24067"||err>=11*46408)throw Error("cap "+caps+" "+err);
function U(e){let J=Math.ceil(369071*(e+4)/1000000),A=Math.floor(24067*(J+1)/46408)+11;return 24n*BigInt(J+1)*(1n<<BigInt(A))}
function logbounds(base,B){let S=1n<<BigInt(B+1),p=S/BigInt(base),q=BigInt(base*base),lo=0n,i=1n,count=0;while(p){lo+=p/i;p/=q;i+=2n;count++}return [lo,lo+BigInt(count+3)]}
let [l2,h2]=logbounds(3,320000),[l3,h3]=logbounds(2,320000);
function cfden(n1,d1,n2,d2){let qs=[],q0=1n,q1=0n;while(d1&&d2){let a=n1/d1,b=n2/d2;if(a!==b)break;let q=a*q1+q0;qs.push(q);[q0,q1]=[q1,q];[n1,d1]=[d1,n1%d1];[n2,d2]=[d2,n2%d2]}return qs}
let qs=cfden(l3,h2,h3,l2);let ptr=0;function works(a,b){let u=U(b);while(ptr+1<qs.length&&qs[ptr+1]<=u)ptr++;if(ptr+1>=qs.length)throw Error("CF too short");return u*(qs[ptr]+qs[ptr+1])<=1n<<BigInt(a+1)}
// use binary search with fresh pointer, only monotone U. 
let bins=[],a=71;while(a<800000){let lo=a,hi=799999;function ok(b){let u=U(b);let l=0,h=qs.length-1;while(l<h){let m=Math.ceil((l+h)/2);if(qs[m]<=u)l=m;else h=m-1}if(l+1>=qs.length)throw Error("CF short");return u*(qs[l]+qs[l+1])<=1n<<BigInt(a+1)}if(!ok(a))throw Error("first "+a);while(lo<hi){let m=Math.ceil((lo+hi)/2);if(ok(m))lo=m;else hi=m-1}bins.push([a,lo]);a=lo+1}
console.log({caps,err,at,cf:qs.length,lastbits:qs.at(-1).toString(2).length,bins,Umax:U(799999).toString(2).length})
```

The next task is to exploit cycle constraints outside this narrow peak band; tightening a bounded-peak exclusion by itself is not a convergence argument.
