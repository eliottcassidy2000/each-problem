# Transfer 2363 — all-height width-14 two-far sector cap, with no ratio restriction

Historical source [Codex June21 S72](https://github.com/eliottcassidy2000/math/commit/38ff5ca44c9f8070cbe18b47ea432c57689ec13d), actual [THM-562](https://github.com/eliottcassidy2000/math/blob/38ff5ca44c9f8070cbe18b47ea432c57689ec13d/01-canon/theorems/THM-562-lrc14-l7-bounded-ratio-handoff-skeleton.md) and [HYP-2729](https://github.com/eliottcassidy2000/math/blob/38ff5ca44c9f8070cbe18b47ea432c57689ec13d/05-knowledge/hypotheses/HYP-2729-lrc14-l7-tail45-delsarte-bounded-ratio-bridge.md). The proposed bounded-ratio handoff used a finite resonance atlas and discrepancy lemma. The following direct one-port fractional union certificate bypasses that split for the precise width-14 two-far family. It does not assert a direct lonely-measure inequality or full LRC.

## Exact theorem
Let B⊂{0,...,14} contain 0, with |B| between 6 and 10. For ANY distinct integers f1,f2>14, E=B∪{f1,f2} satisfies the strict sector-cover cap
```
p0(E) < cap_|E|,  cap8..12 = 2243/5880,1979/4004,55/91,66/91,6/7.
```
Here p0 is the measure of x∈[0,1) for which floor(7e x) mod7, e∈E, hit all seven sectors. Thus the literal fixed-width two-far bank is covered at every height, all ratios (not just (1,43/20)), including nonprimitive rows. The proof is a finite exact rational certificate plus a uniform tail; no assumption of independent phases or uniform slow coordinate at high ratios.

## 1. Fractional union, pointwise
Let T_B(x) be the missing inner-sector set and t=|T_B(x)|. For s=1,...,6 put w_s(x)=1_{s∈T_B(x),t∈{1,2}}/t and define
```
H_B(f)=∫_0^1 Σ_s w_s(x) 1_{floor(7f x) mod7=s} dx.
```
If E covers all colors while B does not, t≤2, and the two new sector labels must hit each of the t missing colors. Their sum of fractional hit scores is at least one. Therefore **pointwise**, and so after integration,
```
p0(E) ≤ p0(B)+H_B(f1)+H_B(f2).
```
This drops all pair dependencies on purpose; it is an upper bound rather than a product formula. Literal distinctness is retained at the final two-port selection.

The mean value of H with a uniform independent sector is μ_B=(p1(B)+p2(B))/7. Write I_s(y) for the periodic sector indicator. Its centered primitive for I_s−1/7 has range 6/49 (it rises with slope 6/7 on length 1/7 and falls with slope −1/7 elsewhere). Shift the primitive to sup norm 3/49. Periodic Stieltjes integration by parts yields
```
|H_B(f)−μ_B|≤ 3 Σ_s Var(w_s)/(49 f).
```
There is no endpoint cost: each w_s is periodic and vanishes near both x=0 and x=1 since at most two sectors are then hit by B. Define V_B=2Σ_s Var(w_s), an integer measured exactly from the slow-cell word. Then for every integer f≥129,
```
H_B(f) ≤ U_B := μ_B+3 V_B/(98·129).
```
This is a one-dimensional uniform tail with no denominator or torus-line assumption. It works even in the short nonrelation cases illustrated by [transfer 2359](https://github.com/eliottcassidy2000/each-problem/commit/c7042f9762a190bc46fc99d78a1a0a5d7c993531).

## 2. Exact finite certificate
All slow boundaries are ticks a/D on D=7·lcm(1,...,14)=2522520, giving **448** common cells. On each, compute the exact missing mask at the midpoint (here midpoint is exact, because the word is constant). For f=15,...,128, the integer primitive
```
G_f(a,s)= D floor(fa/D)+clamp(7fa−7D floor(fa/D)−sD,0,D)
```
satisfies G_f(a,s)/(7fD)=∫_0^(a/D) I_s(fx) dx. Subtract adjacent values, count twice for t=1 and once per missing color for t=2, and divide by 14fD. Thus every H read is an exact fraction. V_B comes from absolute differences of the doubled weights (values 0,1,2). The tail upper bound U_B is also rational.

There are 13,442 possible B (all binom(14,|B|−1) without a primitive filter), and 114 finite f per base, totaling **1,532,388 exact one-port reads**. Take M_B=max(U_B,H_B(15),...,H_B(128)). The stronger, unnecessarily repeated-port bound p0(B)+2M_B is strictly below the prescribed cap for 13,431 bases; precisely 11 fail this sufficient test. For each of these 11, allow each finite f at most once, and allow U_B twice (representing two different arbitrarily large clocks). The sum of the largest two such entries bounds every distinct pair. All 11 pass strictly:

| B | largest two ports (T=tail) | certified upper bound | strict margin |
|---|---|---:|---:|
| 0,4,6,8,10,12 | 16,T | 5155/14448 | 12473/505680 |
| 0,2,4,8,10,12,14 | 20,T | 98533/221235 | 6185419/126546420 |
| 0,2,6,8,10,12,14 | 18,T | 2488627/5309640 | 19404109/759278520 |
| 0,3,5,7,9,11,13 | 15,T | 4086557/9039030 | 762071/18078060 |
| 0,4,6,8,10,12,14 | 16,T | 14489/29498 | 25899/8436428 |
| 0,4,7,8,10,12,13 | 16,T | 6691639/15338960 | 9787031/168728560 |
| 0,4,8,10,12,13,14 | 16,T | 377863/821730 | 622199/18078060 |
| 0,9,10,11,12,13,14 | 15,T | 365926433/759278520 | 9351337/759278520 |
| 0,1,4,6,8,10,12,14 | 16,T | 3752887/7079520 | 6837269/92033760 |
| 0,4,6,8,10,11,12,14 | 16,T | 10787341/19468680 | 12732767/253092840 |
| 0,4,6,8,10,12,13,14 | 16,T | 2404373/4382560 | 244427/4382560 |

In fact each exception needs only its strongest literal small clock and one tail port in this conservative calculation. The least margin among the exceptions is 25899/8436428>0 for B=(0,4,6,8,10,12,14). This is NOT a lower bound on the minimum margin across all bases; the rational scan establishes strict inequality individually. Distinctness is crucial to the simple certificate. No two-dimensional finite-window enumeration remains in this exact family.

## 3. Separate exact torus pair discrepancy
For comparison, the fixed-ratio Haar cell law used in S72 also has a simple exact CRT proof. Let A,B be positive coprime integers, sector count p=7. Partition the line into pAB unit ticks, with first-coordinate sector u and its within-sector tick i∈[0,B), second v and j∈[0,A). Their congruences n≡Bu+i mod pB, n≡Av+j mod pA are compatible iff j−i≡Bu−Av mod p, and each compatible pair gives one tick. Write a=A mod p,b=B mod p, and C_s=#{(j,i):0≤j<a,0≤i<b,j−i≡s}. Full residue cycles show the number of compatible pairs equals (AB−ab)/p+C_(Bu−Av). Since gcd(A,B,p)=1, every s has p named cell preimages. It follows that
```
D_{A,B}=Σ|Pr(u,v)−1/p²| = [Σ_s |p C_s−ab|]/(pAB).
```
The 49 seven-residue banks give numerator at most 44 (attained for a,b in {3,4}), so D≤44/(7AB). For B>A, the source's observed D·A≤12/7 now follows exactly: B≥4 gives 44/(7B)≤11/7; B=2,3 are literal small cases. Equality occurs at (A,B)=(2,3). For a test valued between 0 and 1 the expectation difference is at most **D/2**, by cancellation of the signed total mass. At margin .21 only three ratios in (1,43/20) retain D/2≥.21, namely 2/1,3/2,4/3 (the others from the unhalved five-port list are 5/3,5/4). Direct count: once AB≥15 the uniform upper bound D/2≤22/(7AB)≤22/105<.21; enumerate the remaining coprime pairs, and check 5/3 at AB=15 is already safe. (For B≤2.15A the possible ratios with AB<15 are exactly 2/1,3/2,4/3.) This sharp pair result applies to fixed-ratio Haar ports, not to a claim that a changing near-resonant physical line is decorrelated from the slow core. The theorem above needs neither.

## 4. Replay
Bounded integer grid arithmetic; every final rational comparison uses BigInt cross-multiplication. The finite H numerators, denominators, primitive intermediate counts, and doubled variation totals fit exact JavaScript integers; no floating approximation is used for comparisons. The scan records precisely 11 repeat-port exceptions and the distinct-port refinement checks every allowable combination of the finite candidates and one/two tail bounds.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function pop(a){let c=0;for(;a;a&=a-1)c++;return c}const D=2522520;let cuts=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=0;j<=7*e;j++)cuts.add(D*j/(7*e));let U=[...cuts].sort((a,b)=>a-b);let cells=[];for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b,m=Array.from({length:15},(_,e)=>1<<(Math.floor(7*e*u/(2*D))%7));cells.push([a,b,m])}function* comb(n,k,B=[],i=1){if(k===0){yield [0,...B];return}for(let j=i;j<=n-k+1;j++)yield*comb(n,k-1,[...B,j],j+1)}
const fmin=15,F=128;function fc(f,x,s){let q=Math.floor(f*x/D),r=7*f*x-7*D*q;return D*q+Math.max(0,Math.min(D,r-s*D))}let bank=[];for(let f=fmin;f<=F;f++){let A=new Int32Array(cells.length*7);for(let j=0;j<cells.length;j++){let [a,b]=cells[j];for(let s=1;s<7;s++)A[7*j+s]=fc(f,b,s)-fc(f,a,s)}bank.push(A)}let caps=[[2243,5880],[1979,4004],[55,91],[66,91],[6,7]];function compare(a,b,c,d){return a*d-b*c}function scan(){let results=[],bad=[],N=0;for(let n=6;n<=10;n++){let worst=null;for(let B of comb(14,n-1)){let z=[0,0,0,0,0,0,0],TV=0,prev=0,L=[];for(let j=0;j<cells.length;j++){let [a,b,m]=cells[j],M=0;for(let e of B)M|=m[e];let T=127^M,t=pop(T);z[t]+=b-a;let w=t===1?T:t===2?T<<7:0;let p1=prev&127,p2=prev>>7,n1=w&127,n2=w>>7;TV+=2*pop(p1^n1)+pop(p2^n2)-2*pop((p1&n2)|(p2&n1));prev=w;if(t===1||t===2){let ss=[];for(let s=1;s<7;s++)if(T&(1<<s))ss.push(s);L.push([7*j+ss[0],ss.length===2?7*j+ss[1]:-1])}}let mxN=14*(F+1)*(z[1]+z[2])+3*TV*D,mxD=98*D*(F+1),which="tail"; // mean /7 plus 3 TV/(98 f)
for(let i=0;i<bank.length;i++){let A=bank[i],sum=0;for(let [j,k]of L)sum+=k<0?2*A[j]:A[j]+A[k];let den=14*D*(i+fmin);if(BigInt(sum)*BigInt(mxD)>BigInt(mxN)*BigInt(den)){mxN=sum;mxD=den;which=i+fmin}}
let boundN=BigInt(z[0])*BigInt(mxD)+2n*BigInt(mxN)*BigInt(D),boundD=BigInt(D)*BigInt(mxD);let [cn,cd]=caps[n-6],diffN=BigInt(cn)*boundD-BigInt(cd)*boundN,diffD=BigInt(cd)*boundD;if(diffN<=0n)bad.push({B,which,margin:Number(diffN)/Number(diffD)});if(worst===null||diffN*worst.d<diffD*worst.n)worst={B,which,n:diffN,d:diffD,boundN,boundD};N++}results.push({n,worst});}return {N,results,bad}}
function refine(B){let z=[0,0,0,0,0,0,0],TV=0,prev=0,L=[];for(let j=0;j<cells.length;j++){let[a,b,m]=cells[j],M=0;for(let e of B)M|=m[e];let T=127^M,t=pop(T);z[t]+=b-a;let w=t===1?T:t===2?T<<7:0;let p1=prev&127,p2=prev>>7,n1=w&127,n2=w>>7;TV+=2*pop(p1^n1)+pop(p2^n2)-2*pop((p1&n2)|(p2&n1));prev=w;if(t===1||t===2){let ss=[];for(let s=1;s<7;s++)if(T&(1<<s))ss.push(s);L.push([7*j+ss[0],ss.length===2?7*j+ss[1]:-1])}}let values=[];for(let i=0;i<bank.length;i++){let A=bank[i],sum=0;for(let[j,k]of L)sum+=k<0?2*A[j]:A[j]+A[k];values.push([i+fmin,sum,14*D*(i+fmin)])}let tail=[0,14*(F+1)*(z[1]+z[2])+3*TV*D,98*D*(F+1)];values.push(tail);let [cn,cd]=caps[B.length-6];function fails(u,v){let n=BigInt(z[0])*BigInt(u[2])*BigInt(v[2])+BigInt(D)*(BigInt(u[1])*BigInt(v[2])+BigInt(v[1])*BigInt(u[2])),d=BigInt(D)*BigInt(u[2])*BigInt(v[2]);return n*BigInt(cd)>=d*BigInt(cn)}let pairs=[];for(let i=0;i<values.length;i++)for(let j=i+1;j<values.length;j++)if(fails(values[i],values[j]))pairs.push([values[i][0],values[j][0]]);if(fails(tail,tail))pairs.push([0,0]);return {B,tail,values,pairs}}
const R=scan();
if(R.N!==13442||R.bad.length!==11)throw Error("wrong frontier");
for(const b of R.bad)if(refine(b.B).pairs.length)throw Error("unresolved two-port bound");
```
Independent audit verified the fractional-union argument, primitive and TV bound, and exact residue-pair discrepancy tariff; all eleven exceptional bases were separately replayed, reproducing every distinct-port margin. The source's guardrail HYP-2732 remains: sector-cover cap does not directly imply L≥1−cap; other reductions and base shapes outside this literal width-14 family are not concluded.
