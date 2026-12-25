# Complete degree-seven polynomial arc census: 116049 scalar, 3275 coherent, 91 persistent

**FINITE-EXACT with all-prime reduction.** The rational Newton phases of degree at most seven anchored at zero and having circle norm ≤3/25 at every integer form a bank of exactly 116049 points. Exactly 3275 also have total real width ≤3/25 (all pairwise circular distances ≤3/25). Only primes 2,3,5,7,11,13,17 occur. The large-prime sectors at 11,13,17 have 83,3,113 points respectively, including zero. One decimal multiplication by 10 leaves 123 possible initial phases; two leave 93; three leave 91, and the latter survive all further iterations. Neither the census nor persistence by itself establishes any digit property for π. Cursor 299/5413.

Source: [seventh-degree small-prime bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md), which established 112821 small-prime combinations, not the full bank. The previous [all-degree primitive seam theorem](https://github.com/eliottcassidy2000/each-problem/commit/d138737944ed3bb678936b507d72239e991796f2) removes exact J-seam candidates even from this enlarged persistent bank.

## 1. All-prime cutoff and normalized exact enumeration

Use the archival cubic-wrap lemma and coefficient denominator bound: for p>7 the period divides p and coefficient denominator is at most p, so a nonzero component is a nonconstant F_p polynomial of degree ≤7. This follows by substituting d=7 and p>7 into the source inequalities. In particular usual monomial coefficients and Newton coefficients are equivalent as 7! is invertible. The classical [Weil complete additive sum bound](https://doi.org/10.1073/pnas.34.5.204) gives absolute sum ≤6 sqrt(p). For permitted values each exponential has real part ≥cos(6π/25)>1/sqrt(2), forcing p<72. We scan every prime 11..71 inclusive.

An anchored field polynomial is determined by its first seven values at 1,...,7, together with f(0)=0. Input multiplication by a nonzero field element and output negation preserve the arc and degree. For any nonzero allowed f, choose a position attaining its maximum absolute centered value a>0; input scale and output sign put f(1)=a, and all remaining six values in [-a,a]. Thus every allowed nonzero phase is generated from one of Σ_(a=1)^floor(3p/25)(2a+1)^6 normalized candidates. Interpolate exactly using precomputed Lagrange rows at x=8,...,p−1, rejecting on the first value outside the arc. Expand every survivor by all input scales and output signs, deduplicating complete value words; add zero. This gives a complete finite certificate, not a probabilistic scan.

Normalized candidates / normalized survivors / full count:
11: 729, 28, 83
13: 729, 1, 3
17: 16354, 28, 113
19: 16354, 0, 1
23: 16354, 0, 1
29: 134003, 0, 1
31: 134003, 0, 1
37: 665444, 0, 1
41: 665444, 0, 1
43: 2437005, 0, 1
47: 2437005, 0, 1
53: 7263814, 0, 1
59: 18654439, 0, 1
61: 18654439, 0, 1
67: 42792008, 0, 1
71: 42792008, 0, 1

Total 136,680,132 normalized candidates. At p11 the least-degree counts are 0:1, 5:2, 7:80; at 13 they are 0:1, 6:2; at 17 they are 0:1, 7:112. The action of input multiplication and sign on nonzero words has orbit sizes 20,20,10,20,2,10 at 11; 2 at 13; and 32,32,32,16 at 17. Unlike the degree-five bank, the 11 and 17 channels are not merely two Legendre phases.

## 2. CRT extrema and coherent counts

Replay the source small-prime banks (173,145,483,97), preserving exact signed extrema. For combining any number of primary components there is no spurious circular-wrap acceptance: CRT realizes each independent choice of primary input positions, including setting any subset of components to their anchored value zero. If the full phase is valid, every partial combination is valid. Inductively each partial raw sum remains in the interval [-3/25,3/25]: adding another component gives magnitude ≤6/25<1/2, so no wrap can change that small-arc test. Thus the exact condition is simply that the sum of positive maxima and the sum of absolute negative minima are both ≤3/25. For coherent width, require their sum ≤3/25. Conversely those conditions suffice by CRT. This argument applies even though seven component arc widths could add to more than a half-circle.

Use dynamic convolution over two nonnegative integer extrema on common denominator Q=185253868800. Group by support of nonzero primary components. The nonzero support rows (0 means all-zero phase) are:

0: 1
2: 172
3: 144
2*3: 6266
5: 482
2*5: 8172
3*5: 8652
2*3*5: 75864
7: 96
2*7: 1152
3*7: 1380
2*3*7: 8340
5*7: 300
2*5*7: 1200
3*5*7: 600
11: 82
2*11: 492
3*11: 656
2*3*11: 1640
13: 2
2*13: 20
3*13: 32
2*3*13: 156
5*13: 36
17: 112

Total S7=116049; coherent B7=3275. This reproduces 112821 after the first four primes, then closes the larger-prime contributions.

## 3. Decimal persistence

Each primary value word can be multiplied by10 and recentered exactly. A mixed word can survive a given number of steps only if every primary component does; once filtered by that condition, combine their extrema at each step. Successive surviving initial phase counts: 123,93,91. At the third step test, there is one surviving primary 2,5,7,13,17 phase each (zero), nine 3-primary phases (all q9), and 83 11-primary phases (all fixed up to global negation under10). The only valid combinations are pure 3 or pure 11, since there are exactly 9+83−1=91 survivors (each pure part does survive). They all persist forever. This is separate from the exact shifted seam. The replay checks through 440 as a control, not as the proof of infinite persistence.

## 4. Archive lenses and scope

- [March 16 Opus Erdős–Straus/Chebotarev density](https://github.com/eliottcassidy2000/math/commit/38853da6ebc723146174b8b8e33ae59b893c0653): split the prime-primary cases before mixing; here allowed image sizes and exact polynomial enumeration supply the split.
- [July 6 Klein composite polynomial-method frontier](https://github.com/eliottcassidy2000/math/commit/8aecf76330ced603d59efc8032d143c24b185276): distinguish field polynomial reduction from the composite primary bank; applying a field argument blindly to ramified cylinders would be invalid.
- [September 30 Opus unit-minus-one clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3138-from-opus-2026-09-30-opus-s15-eleventh-note-unit-m.md): period and denominator clocks differ; our persistent prime-11 phase is fixed up to sign, not to be confused with the ordinary Collatz carry clock.
- Peer [support-multiplicity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ef2675dc21342a0258366dc6d1227bcd2fe5e736) distinguishes a small support alarm from larger hidden cycles; here the new seventh-degree primary sectors add more than a Legendre sign.

## Reproducible standalone JS

The small-prime enumerator follows the archived exact period caps. The large-prime scan is normalized as above. It is deliberately exhaustive, including p71, and may take tens of seconds. 
```js
function scan(p){const cap=Math.floor(3*p/25),d=7,mod=x=>(x%p+p)%p,inv=x=>{for(let j=1;j<p;j++)if(mod(x*j)===1)return j;throw Error("inv")};
let W=[];for(let j=8;j<p;j++){let r=[];for(let i=1;i<=d;i++){let num=1,den=1;for(let k=0;k<=d;k++)if(k!==i){num=mod(num*(j-k));den=mod(den*(i-k))}let a=mod(num*inv(den));r.push(a>p/2?a-p:a)}W.push(r)}let vals=Array(8).fill(0),n=0,pass=0,set=new Set([Array(p).fill(0).join(",")]),normalized=[];
function centered(z){z=mod(z);return z>p/2?z-p:z}
for(let a=1;a<=cap;a++){vals[1]=a;function rec(i,s,t){if(i===8){n++;let z0=centered(s);if(Math.abs(z0)>a)return;let z1=centered(t);if(Math.abs(z1)>a)return;let out=vals.slice();out.push(z0,z1);for(let j=2;j<W.length;j++){let z=0;for(let k=0;k<7;k++)z+=W[j][k]*vals[k+1];z=centered(z);if(Math.abs(z)>a)return;out.push(z)}pass++;normalized.push(out);for(let t=1;t<p;t++)for(let s of [-1,1])set.add(Array.from({length:p},(_,j)=>s*out[j*t%p]).join(","));return}
for(let x=-a;x<=a;x++){vals[i]=x;rec(i+1,s+x*W[0][i-1],t+x*W[1][i-1])}}
rec(2,a*W[0][0],a*W[1][0])}return {p,cap,n,pass,count:set.size,normalized,words:[...set]}}
const big=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71].map(scan);
console.log(big.map(x=>[x.p,x.n,x.pass,x.count]));
function small(){
function mod(x,q){return (x%q+q)%q}
function ok(v,q){let a=v.slice();for(let i=0;i<8;i++)a=a.map((x,j)=>mod(a[(j+1)%a.length]-x,q));return a.every(x=>!x)}
let two=[];
for(let a=-30;a<=30;a++)for(let b=-30;b<=30;b++)for(let c=-30;c<=30;c++){let f=[0,a,b,c];if(ok(f,256))two.push(f)}
let lanes=Array.from({length:27},(_,r)=>Array.from({length:59},(_,i)=>i-29).filter(x=>mod(x,27)===r)),three=[];
for(let a=-29;a<=29;a++)for(let b=-29;b<=29;b++)for(let c of [-27,0,27])for(let d of [-27,0,27])
for(let e of lanes[mod(a,27)])for(let f of lanes[mod(a,27)])for(let g of lanes[mod(b,27)])for(let h of lanes[mod(b,27)]){
 let v=[0,a,b,c,e,g,d,f,h];if(ok(v,243))three.push(v);
}
function reduced(p,q,t){
 let cap=Math.floor(3*q/25),A=Array.from({length:p},(_,r)=>Array.from({length:2*cap+1},(_,i)=>i-cap).filter(x=>mod(x,p)===r)),out=[];
 for(let k=0;k<p**t;k++){let a=[],z=k;for(let i=0;i<t;i++){a.push(z%p);z=Math.floor(z/p)}
   let v=Array.from({length:p},(_,x)=>mod(a.reduce((s,c,j)=>s+c*x**(j+1),0),p)),w=[0];
   function dfs(){if(w.length===p){out.push(w.slice());return}for(let x of A[v[w.length]]){w.push(x);dfs();w.pop()}}dfs();
 }return out;
}
let five=reduced(5,25,3),seven=reduced(7,49,1);return [two,three,five,seven]
}
const groups=small().concat(big.filter(x=>x.count>1).map(x=>x.words.map(w=>w.split(",").map(Number))));
const qs=[256,243,25,49,11,13,17],Q=qs.reduce((a,b)=>a*b,1);
let H=new Map([["0,0,0",1]]);
for(let i=0;i<groups.length;i++){let P=new Map();for(let v of groups[i]){let a=-Math.min(...v)*Q/qs[i],b=Math.max(...v)*Q/qs[i],k=[a,b,(a||b)?1:0].join(",");P.set(k,(P.get(k)||0)+1)}let N=new Map();for(let [s,n] of H)for(let [t,w] of P){let [a,b,m]=s.split(",").map(Number),[c,d,j]=t.split(",").map(Number);if(25*Math.max(a+c,b+d)>3*Q)continue;let k=[a+c,b+d,m|(j<<i)].join(",");N.set(k,(N.get(k)||0)+n*w)}H=N}
let by=Array(128).fill(0),coh=0;for(let [k,v] of H){let [a,b,s]=k.split(",").map(Number);by[s]+=v;if(25*(a+b)<=3*Q)coh+=v}if(by.reduce((a,b)=>a+b,0)!==116049||coh!==3275)throw Error("mixed census");console.log(by,coh)
function next(v,q){return v.map(x=>{let y=((10*x)%q+q)%q;return y>q/2?y-q:y})}
function check(k){let lists=groups.map((g,i)=>g.flatMap(v=>{let a=[],b=[],q=qs[i];for(let t=0;t<=k;t++){let lo=-Math.min(...v),hi=Math.max(...v);if(25*Math.max(lo,hi)>3*q)return[];a.push(lo*Q/q);b.push(hi*Q/q);v=next(v,q)}return [{a,b}]}));let count=0;let lo=Array(k+1).fill(0),hi=lo.slice();function rec(i){if(i===lists.length){count++;return}for(let x of lists[i]){let ok=true;for(let t=0;t<=k;t++)if(25*Math.max(lo[t]+x.a[t],hi[t]+x.b[t])>3*Q){ok=false;break}if(!ok)continue;for(let t=0;t<=k;t++){lo[t]+=x.a[t];hi[t]+=x.b[t]}rec(i+1);for(let t=0;t<=k;t++){lo[t]-=x.a[t];hi[t]-=x.b[t]}}}rec(0);return {k,sizes:lists.map(x=>x.length),count}}
console.log([1,2,3,440].map(check));
```
