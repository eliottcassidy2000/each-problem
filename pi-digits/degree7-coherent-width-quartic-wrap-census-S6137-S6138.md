# S6137–6138: exact seventh-degree coherent (width) phase bank, without Weil's large-prime step

2026-12-24. The [S6137 degree-five scalar census](https://github.com/eliottcassidy2000/math/blob/main/sessions/2026-12-22_degree5_polynomial_phase_census/README.md) and [Euclid's complete degree-six census](https://github.com/eliottcassidy2000/math/blob/c17d1eff37eea1070156523e9f0b825c4c77e5cf/research/euclid-pi-degree-six-polynomial-phase-exact-arc-and-width-census-20261222.md) give 135 and 3697 scalar phases. Our independent first-value recurrence replay exactly reproduced the latter (including prime support counts and scalar decimal survivals 3697,21,13,11,11). The adjacent [S6138 seventh-degree bank](https://github.com/eliottcassidy2000/math/blob/main/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md) covers the small scalar prime sectors but not all larger primes. We now completely handle the *coherent width* bank B_7 and avoid any Weil estimate for the large-prime exclusion.

Write B_d for anchored rational Newton phases with every pair of values at circular distance <=w=3/25. Since 0 is a value, all centered values are in [-w,w], and because 2w<1/2 the circular-distance condition is exactly real diameter <=w.

**Theorem:** |B_7|=3275. Its only nonzero primary channels are 2,3,5, with respective local counts 87,91,151 including zero. Under successive decimal multiplications the original-phase survivor counts are 3275,15,9,7,7, thereafter fixed; the seven are the same coherent period-three phases as at degree six. No nonzero phase survives the final shift-and-subtract J comparison. This is an infinite-input rational polynomial register, not a proof about the actual digits of pi or the full scalar S_7 bank.

## 1. Quartic width compression

Use the previous rationality and descending-difference/period theorem; CRT isolates each primary component by evaluating the other primary inputs at zero, so local coherence is necessary. For one component of minimal period p^t write W=U^(p^(t−1))−1. The source's binomial valuation argument for W^k gives W^4 f=0 whenever
```
3t >= 4+floor((d−4)/(p−1)).
```
On a width-w progression the real fourth finite difference has absolute value <=8w=24/25<1: the positive and negative stencil weights each sum to 8. Hence a zero residue modulo 1 means the literal real fourth difference is zero, and a bounded periodic real polynomial progression with fourth difference zero is constant. Thus Wf=0 contradicts the minimal period. The exponent for a nonzero coherent phase obeys
```
t <= ceil((4+floor((d−4)/(p−1)))/3)−1.
```
For d=7 this gives t<=2 at p=2, t<=1 at p=3 and all larger primes. The older denominator bound a<=t+floor((d−1)/(p−1)) then gives caps (q,T)=(256,4),(81,3),(25,5),(49,7) for 2,3,5,7. In particular the 24 primitive period-nine scalar phases of S6138 have no coherent-width analogue.

## 2. Elementary large-prime exclusion

For p>=11 the small denominator bound gives q=T=p, so the values are a polynomial f on F_p of degree <=7. Its image sits in at most m=floor(wp)+1 translated grid positions. If nonconstant, the product of (f−v) over its distinct image values is a nonzero polynomial vanishing on all p elements; therefore
```
p <= 7m <= 7(wp+1), so p<=43.75.
```
Testing just this necessary inequality leaves p=11,13,17,19 (all other primes 23..43 fail the exact floor condition). At p=11,13 the image has at most two values. A nonconstant two-valued polynomial normalized to an indicator has nonzero sum modulo p, so its degree is p−1 (since sums of all lower powers vanish). This contradicts degree<=7. At p=17,19 the width cap is two integer units; enumerate the three length-three intervals containing zero, recover the degree-seven sequence from its first seven values and test the complete p-cycle. Both sectors are exactly zero. This exhausts all p>=11 without a character sum bound.

The 7-primary also vanishes: reducing modulo7, the source period-p relation forces a linear word. A nonzero slope visits every residue mod7, but a coherent integer numerator interval modulo49 has width at most5, containing at most six integers. The zero slope leaves only multiples of7 in an interval containing zero of width5, hence all zero. Direct periodic replay agrees.

## 3. Integer census

The local coherent scans enumerate centered cyclic values with width at most floor(wq) and apply Delta eight times. Counts:
```
p     q,T      width candidates    admitted
2     256,4        113521              87
3      81,3           271              91
5      25,5           781             151
7      49,7        201811               1
17     17,17         6561               1 (interval initial vectors)
19     19,19         6561               1 (interval initial vectors)
```
CRT attains all independent extrema and provides a literal monotone total-width condition: merely summing local widths is exact. To see this even if many local primary components were present, each local choice contains zero and all partial sums can be realized. The first partial positive sum above w would be <=2w<1/2 and forbidden. Thus global small-arc compatibility prevents any wrap; once centered, pairwise width equals the sum of individual widths. Independent tuple enumeration gives support masks in order (2,3,5):
```
1,86,90,1248,150,500,600,600; total 3275.
```
The decimal survivors at every step are tested by exact modular multiplication of each local cyclic word. After three steps only f=(0,a,b)/9 with a,b in {0,±1}, excluding opposite-sign pairs, remain. Multiplication by 10 fixes them. A nonzero such word cannot satisfy J f=f (shift and subtract f(1)), since this would force linear phase; on a three-cycle a nonzero linear F_3 phase has values ±1/3, beyond the arc.

## Replay (self-contained)
```js
function periodic(d,q,T){
 let A=Array.from({length:q},(_,i)=>i).filter(i=>25*Math.min(i,q-i)<=3*q),out=[],v=[0];
 function dfs(){
  if(v.length===T){
   let z=v.map(x=>2*x>q?x-q:x);
   if(25*(Math.max(...z)-Math.min(...z))>3*q)return;
   let row=v.slice();for(let k=0;k<=d;k++)row=row.map((x,i)=>(row[(i+1)%T]-x+q)%q);
   if(row.every(x=>x===0))out.push(z);return;
  }
  for(let x of A){v.push(x);dfs();v.pop()}
 }
 dfs();return {q,T,out}
}
function poly(d,p){
 let cap=Math.floor(3*p/25),out=new Map(),b=[1];
 for(let i=1;i<=d+1;i++)b.push(b.at(-1)*(d+2-i)/i);
 let coef=b.slice(0,-1).map((x,i)=>((d-i)%2?-1:1)*x);
 for(let lo=-cap;lo<=0;lo++){
  let A=Array.from({length:cap+1},(_,i)=>(lo+i+p)%p),good=new Set(A),v=[0];
  function dfs(){
   if(v.length===d+1){
    let w=v.slice();
    for(let j=d+1;j<p;j++){
     let x=0;for(let i=0;i<=d;i++)x+=coef[i]*w[j-d-1+i];
     x=(x%p+p)%p;if(!good.has(x))return;w.push(x)
    }
    let z=w.map(x=>2*x>p?x-p:x);out.set(z.join(","),z);return
   }
   for(let x of A){v.push(x);dfs();v.pop()}
  }
  dfs()
 }
 return {q:p,T:p,out:[...out.values()]}
}
let data=[periodic(7,256,4),periodic(7,81,3),periodic(7,25,5),periodic(7,49,7),poly(7,17),poly(7,19)];
if(data.map(x=>x.out.length).join(",")!=="87,91,151,1,1,1")throw Error("primary");
let a=data.slice(0,3),Q=a.reduce((z,x)=>z*x.q,1),f=a.map(t=>t.out.map(v=>({w:(Math.max(...v)-Math.min(...v))*Q/t.q,n:v.some(Boolean)})));
let counts=Array(8).fill(0),phases=[];
function dfs(i,w,idx,mask){
 if(i===a.length){phases.push(idx);counts[mask]++;return}
 for(let j=0;j<f[i].length;j++){
  let z=f[i][j],v=w+z.w;if(25*v>3*Q)continue;
  dfs(i+1,v,[...idx,j],mask|(z.n?1<<i:0))
 }
}
dfs(0,0,[],0);
if(counts.join(",")!=="1,86,90,1248,150,500,600,600")throw Error("mix");
let maps=a.map(t=>{
 let v=new Map(t.out.map((x,i)=>[x.join(","),i]));
 return t.out.map(x=>{
  let y=x.map(j=>((10*j%t.q+t.q)%t.q)).map(j=>2*j>t.q?j-t.q:j);
  return v.get(y.join(","))??-1
 })
});
let bank=new Set(phases.map(v=>v.join(","))),st=phases.slice(),surv=[st.length];
for(let h=1;h<=4;h++){
 st=st.map(z=>z.map((j,i)=>maps[i][j])).filter(z=>z.every(i=>i!==-1)&&bank.has(z.join(",")));
 surv.push(st.length);
}
if(surv.join(",")!=="3275,15,9,7,7")throw Error("lock");
```

## Connections
- [Paley/Legendre Seidel trichotomy](https://github.com/eliottcassidy2000/math/commit/68471eedd689519bc785bf968eb550a899b9ed64): both the 11 and 13 scalar characters disappear under literal width.
- [Ramified golden Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2): third-primary period-nine scalar words versus genuine coherent period-three bank.
- [Intrinsic guard-debt period-four carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2): quartic wrapping spends the whole physical diameter budget, not a single scalar phase.
- [Coupled CRT box filtration](https://github.com/eliottcassidy2000/each-problem/commit/9d30ed4dbb49a5decd23aca9641d97956e64c5df) warns against multiplying local counts before checking width. Here 600 tuples genuinely use all three remaining factors in B_7.
