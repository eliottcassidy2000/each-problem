# KP S27: tangent/secant imaginary evaluation, all even orders excluded and exact regular n9 result

Pinned [kind-pasteur Mar7 S27](https://github.com/eliottcassidy2000/math/commit/a146ff9ba5bff33b661ee08898b8436e61fe4cac), THM-064 asks whether W(i/2)=0 characterizes maximizers beyond n7. We give all-order arithmetic, and a complete regular order-nine census showing that not even ONE regular tournament has this zero. The ordinary H=21 gap is separate and is not reopened here.

## Exact evaluation by tangent AND secant numbers

From the master generating series [rotation321](https://github.com/eliottcassidy2000/each-problem/commit/bd159f83c06fa354d2cffaa015a6fdd03e968f15),
Σ_(b>=1) F_(b−1)(r) z^b/b! = 2 tanh(z/2)/(1−2r tanh(z/2)).
Set r=i/2, y=tanh(z/2). The odd and even parts in z are exactly
2y/(1+y²)=tanh z,
2i y²/(1+y²)=i(1−sech z).
Therefore
- for odd b: F_(b−1)(i/2)=(-1)^((b−1)/2) E_b;
- for even b: F_(b−1)(i/2)=i(-1)^(b/2+1) E_b;
where E_b is the positive Euler zigzag number (tangent on odd shore, secant on even shore).
The full odd-cycle-packing master sum gives W_T(i/2)=Σ_P 2^|P| F_(n−l(P)+|P|−1)(i/2). Every b here has parity n, so W(i/2) is a literal INTEGER for odd n and i times an INTEGER for even n. There are no hidden dyadic fractions, despite the complex evaluation point.

## All even orders: universal odd imaginary integer, hence never zero

Secant numbers E_(2m) are odd. For example, convolving sec z with cos z and reducing coefficient identities modulo2 gives this by induction: all earlier even entries odd, and Σ_{j=1..m} binom(2m,2j) =2^(2m−1)−1 odd. The empty cycle packing's term iE_n (up to sign) is therefore an odd imaginary integer. Every nonempty packing has the factor2^|P| and thus is an even imaginary integer. Consequently for EVERY even tournament n>=2, W_T(i/2)/i is odd, never zero. This excludes the H-maximizer characterization on the entire even shore independently of any H census.

## Odd orders: exact Hamilton-cycle parity gate

For odd n>=5, all Euler tangent numbers E_b at odd b>=5 have v2>=4 (the valuation formula from rotation320). Only b=1 and b=3 contribute modulo8. At b=1 excess is n−1, so only one spanning odd cycle is possible (more cycles would require >n vertices). At b=3 excess n−3, one cycle of length n−2 contributes −4 C_(n−2); two or more cycles contribute multiples of8. Hence exactly
W_T(i/2) ≡ 2 C_n(T) − 4 C_(n−2)(T) (mod8), n odd>=5.
In particular a zero requires C_n even and C_n ≡2 C_(n−2) mod4. Mod16 the two-cycle packs at excess n−3 add −8 times their literal count; all other terms vanish mod16. This is an integral high-cycle observer, very different from the LOW-cycle signed-trace parity at r=0 in rotation322. It gives a concrete necessary test before searching for zeros, not a sufficient condition for them.

## Complete regular order-nine test

Use the same root-neighborhood normalization as [rotation316](https://github.com/eliottcassidy2000/each-problem/commit/bb5c80c52bbf7e37e66445c0299b54cbc8d4063d): fix vertex0 to beat1..4, recursively orient remaining pairs maintaining attainable degree4. For each regular board use endpoint subset DP with each forward step multiplying1, backward multiplying i. This calculates A(i) for exact forward/backward count polynomial (up to reversal which is immaterial here), and W(i/2)=((1+i)/2)^(n−1) A(i); for n9 the prefactor is +1/16. Count ordinary H by a simultaneous DP.

Exact results: **46,144 regular named boards, ZERO roots at i/2.** Minimum absolute value is342. Largest regular H is3357 on exactly576 normalized boards; all of them have W(i/2)=342 (the single regular maximum class from rotation316). The explicit representative bit masks [30,108,184,368,450,209,389,267,39] gives A(i)=5472, W=342. The n9 regular maximizer is therefore not even a zero of the observable, regardless of which board is the unrestricted maximizer. Separately 10,000 deterministic pseudorandom unrestricted n9 boards yielded no zeros; this is only sampling, and the full order-nine problem is not settled by it.

### Exact regular census code
```js
function regularRootCensus(n=9){
const N=1<<n,F=N-1,half=(n-1)/2,pairs=[],A=Array(n).fill(0),score=Array(n).fill(0),left=Array(n).fill(0);
for(let j=1;j<n;j++){let u=j<=half?0:j,v=j<=half?j:0;A[u]|=1<<v;score[u]++}
for(let i=1;i<n;i++)for(let j=i+1;j<n;j++){pairs.push([i,j]);left[i]++;left[j]++}
let Hdp=new Int32Array(N*n),R=new Int32Array(N*n),I=new Int32Array(N*n),total=0,zero=0,maxH=0,maxHcount=0,maxHzeros=0,minAbs=Infinity,zeroH={},ex=null,maxEx=null;
function inspect(){total++;Hdp.fill(0);R.fill(0);I.fill(0);for(let i=0;i<n;i++){Hdp[(1<<i)*n+i]=1;R[(1<<i)*n+i]=1}
for(let s=1;s<=F;s++)for(let i=0;i<n;i++){let ix=s*n+i,h=Hdp[ix],r=R[ix],im=I[ix];if(!(s>>i&1)||(!r&&!im&&!h))continue;for(let q=F^s;q;q&=q-1){let j=31-Math.clz32(q&-q),v=(s|1<<j)*n+j;if(A[i]>>j&1){R[v]+=r;I[v]+=im;Hdp[v]+=h}else{R[v]-=im;I[v]+=r}}}
let h=0,re=0,im=0;for(let i=0;i<n;i++){let j=F*n+i;h+=Hdp[j];re+=R[j];im+=I[j]}
let isZero=re===0&&im===0;if(isZero){zero++;zeroH[h]=(zeroH[h]||0)+1;if(!ex)ex={A:A.slice(),h,re,im}}let w=Math.hypot(re,im)/2**((n-1)/2);minAbs=Math.min(minAbs,w);
if(h>maxH){maxH=h;maxHcount=0;maxHzeros=0;maxEx={A:A.slice(),h,re,im,w}}if(h===maxH){maxHcount++;if(isZero)maxHzeros++}}
function go(k){if(k===pairs.length){inspect();return}let [i,j]=pairs[k];left[i]--;left[j]--;for(let f=0;f<=1;f++){let u=f?j:i,v=f?i:j;score[u]++;A[u]|=1<<v;if(score[i]<=half&&score[j]<=half&&score[i]+left[i]>=half&&score[j]+left[j]>=half)go(k+1);score[u]--;A[u]^=1<<v}left[i]++;left[j]++}
go(0);return {n,total,zero,zeroH,maxH,maxHcount,maxHzeros,minAbs,ex,maxEx}
}
console.log(regularRootCensus(9));
```
The code returns total46144, zero0, maxH3357, maxHcount576, maxHzeros0, minAbs342. The positive regular lower bound is exact finite, not a universal n9 inequality established here.

Historical roots KP S27 imaginary point, S321 central factorial master, S320 tangent valuation, S322 left-trace parity. Peer [marked completion spectra](https://github.com/eliottcassidy2000/each-problem/commit/b64f1286d13d6044065ac7d90965f371fad3216e) likewise distinguishes exact spectral rigidity from H; here imaginary evaluation separates weighted packing strands but does not characterize the ordinary maximum. Unrestricted odd-order zeros and H coverage remain open.
