# First exponent-three exit: a bounded negative-debt bank retains the 1% gap

Read [Lagrange's actual logarithmic climb theorem and rational replay](https://github.com/eliottcassidy2000/each-problem/commit/4e43b078237a0e81d61ed8c5feb72b47e703e66a), and [Heraclitus's exponent-two transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798768050484929). We extend through a first e=3 exit provided the common climb has at least one exponent-one step. This is a deduction using Lagrange's stated verified bank and physical transfer estimates, with independent exact replay of the new signed-debt bank; NOT a rerun of the entire original tail certificate.

Retain r=23,L=35,G=3^r/2^L, lambda=.99, the two rows with c=488690627959,500767495543 and y=(3^r x+c)/2^L. Let 1<=H<=log2(X)/40. Prescribe H ones, then exponent THREE, i.e. y_H≡13 mod16, target z=(3y_H+1)/8. This imposes exactly three extra dyadic bits beyond the H-ones condition. The designated gain is G(3/2)^H*3/8.

Any rival's first inverse exponent a is odd. If a>=3 its predecessor is 4^d(y_H+1)-(2*4^d+1)/3 with d=(a-3)/2>=0. This is exactly the original padded branch state of Lagrange, then peel H inverses with the same recurrence. If a=1, predecessor=(y_H-1)/4, corresponding to b=-2, m=1/2. Since H>=1, at least one further inverse step must occur to peel the suffix. For negative-reference m=1/2 its exponent is even (minimum two); afterwards m is a positive odd integer and b>=-1. In every later state m/2^b<=2: immediately after the first even step this follows directly, and the recurrence m'/2^b'=(2/3)m/2^b+1/(3*2^b') preserves it because b'>=-1. Moves have nonnegative cost a-1, with only self-loop at m=1 and other a=1 moves strictly decreasing integer m. Thus this negative-debt bank is finite for each upper b and uniformly covers every H>=1.

Rivals using at most H odd steps have relative gain <=8/(3G)<.99. At H+1 odd steps in the negative lane the necessary second inverse exponent is >=2, so relative gain <=2/G<.99; the positive lane is no stronger. (H=0 is intentionally excluded: a direct one-step unit rival can beat the designated gain.)

## Exact independent branch and prefix enumeration

Use m4=4m; after peeling suffix state (b,m4), pass to y-prefix state k=0,h=b,A=m4-2^(b+2). The literal endpoint is (2^h y-A/4)/3^k. Recurrence A→2^a A+4*3^k. For k<r compute its mod3 using numerator 2^(h+2)c-2^L A divided by 3^k and multiplied by the inverse of 2^(L+2) mod3, namely 2. Any threatening prefix obeys h+(r-k)<=L as in the source. To list all full shifts d=h-L<=12, it suffices to start from b<=L+12-r. At k=r offset4=(2^(d+2)c-A)/3^r, physical start=2^d x+offset4/4.

Independent BigInt enumeration gives original sizes matching source exactly, 8,435 distinct padding states, and new 12,624 negative padding states (initial state excluded from prefix tests). No short rival exceeds the threshold; no d<0 or additional d=0 terminal appears. Additional new shifts d=0..12:
```
row1 0 0 0 0 0 0 1 2 5 10 15 33 81
row2 0 0 0 1 1 1 3 5 10 22 49 81 146
```
All added offsets are odd integers. After excluding nonunit starts on x≡1 mod3:
```
row1 0 0 0 0 0 0 1 1 4 6 11 21 59
row2 0 0 0 1 0 1 2 2 10 13 30 51 99
```
The first new physical shift in row2 is 8x+35 (d=3); row1 starts at 64x+303 (d=6). Replay (JS BigInt, no floating comparisons):
```js
const r=23,L=35,D=12,P=k=>3n**BigInt(k),Q=k=>1n<<BigInt(k);
function calc(c,b0,m0,skip){
 const B=new Map(),seen=new Set();
 function rec(k,h,A){
   let N=Q(h+2)*c-Q(L)*A;if(N%P(k))throw Error("fraction");
   let s=Number((N/P(k)%3n+3n)%3n)*2%3;
   if(k===r){let d=h-L,t=Q(d+2)*c-A;
     if(t%P(r))throw Error("offset");
     t/=P(r);B.set(d+":"+t,{d,t});return}
   if(s&&100n*P(k)*Q(L+2)>99n*Q(h+2)*P(r))throw Error("short");
   if(!s)return;
   for(let a=s===2?1:2;h+a<=L+D-(r-k-1);a+=2)rec(k+1,h+a,Q(a)*A+4n*P(k));
 }
 function branch(b,m){
   let key=b+":"+m;if(seen.has(key))return;seen.add(key);
   if(!(skip&&b===b0&&m===m0))rec(0,b,m-Q(b+2));
   let s=Number(m%3n);if(!s)return;
   for(let a=s===1?1:2;b+a-1<=L+D-r;a+=2){
     if(a===1&&m===4n)continue;branch(b+a-1,(Q(a)*m+4n)/3n);
   }
 }
 branch(b0,m0);return B;
}
for(let c of [488690627959n,500767495543n]){
 let a=calc(c,0,4n,false),b=calc(c,-2,2n,true);
 let counts=Array(13).fill(0),units=Array(13).fill(0);
 for(let [key,{d,t}] of b)if(!a.has(key)){
   if(d<=0||t%4n||t/4n%2n===0n)throw Error("new low or parity");
   counts[d]++;
   if((Q(d)+t/4n)%3n!==0n)units[d]++;
 }
 let N=10n*4096n;for(let d=1;d<=D;d++)N+=2n*BigInt(units[d])*4n**BigInt(D-d);
 N*=10000n;let den=4n**12n*9801n;
 let old=c===488690627959n?11645n:13833n, lower=c===488690627959n?11312n:10020n;
 if((old-lower)*den<=100000n*N)throw Error("lower bound");
 console.log(counts,units,String(N),String(den))
}
```

## Added all-length mass and physical transfer

For d>12 the source's terminal formula applies with m/2^b<=2 rather than 1. The other r summands each <=G (short checks and d>=0), so the offset interval length <=2^d(2/G+r/3). Since offsets have one parity, at most 5*2^d new shifts for d>12. Each unit shift costs at most 2*4^-d/lambda² by the source's tilted first-crossing word mass, valid even at unbounded length. With the exact unit counts above, added exclusion mass is bounded by 546540000/164433494016 and 6268460000/164433494016 respectively. Subtract from the original certified Haar fractions .11645 and .13833. The strict new rational lower bounds are >.11312 and >.10020.

For physical x in [X,2X), e=3 requires y_H≡13 mod16 rather than merely odd. The new progression is a subprogression with 3 extra binary bits, hence the same ternary Haar pullbacks by CRT and count asymptotic up to fixed factor 1/8. The source's band restart proof applies to target z and threshold T=lambda G(3/2)^H*3/8: v/T is still comparable to X, v=O((3/2)^H X) and T>1/2. The designated paths now have r+H+1 steps rather than r+H, so its k cutoff decreases by one, and the displayed two o(1) rounding/band error estimates change only by constant factors. The shortest undesignated-threat removal of any proper designated suffix still concatenates to one of the same two roots. Thus the physical fractions exceed .1131 and .1001 for all sufficiently large X, uniformly 1<=H<=log2 X/40. The original preexit gap follows by appending the prescribed exit, preserving relative gains. Consequently Omega(X^(39/40)) physical pairs in each family survive their growing one-climb AND first exponent-three exit against all-length unit arrivals with 1% gap. No assertion about later exits, one infinite escaping orbit, or unrestricted convergence.

Three archive lenses: [virtual first-hit costs](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/euler-collatz-exponential-fixed-first-hit-fibers.md), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60).
