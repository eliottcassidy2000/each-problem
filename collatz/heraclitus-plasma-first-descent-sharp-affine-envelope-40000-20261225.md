# Sharp affine first-failure envelope and all-positive first-descent comparison through 40,000

Source: Plasma [stopping_times_sharp.tex L1–440](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_sharp.tex#L1-L440), blob 4b90b8979d3c427982b33cafb8aaa64c8982fc91. The source proves the translated-block relative estimate using the continuation theorem and separation of powers; its size/parity comparison is asymptotic and effective via logarithms. Here there is an elementary integer certificate for every positive start at every deadline through 40,000, and an exact optimal affine envelope at any first symbolic failure depth. This does NOT assert that a symbolic failure eventually occurs for every positive integer.

Use the shortcut map T and let J_i be the number of odd departures before time i. A word first fails the symbolic growth test at j if 3^(J_i)>2^i for 1<=i<j and 3^(J_j)<2^j. Write k=J_j. Positivity of the additive carry means the first physical strict descent cannot come before this symbolic failure.

Suppose k>=1. Failure ends in a zero, and the last pre-failure coefficient exceeds one. Hence j=1+floor(log_2 3^k), i.e. the bit length of 3^k. Let i_t be the zero-based position of odd departure number t+1, t=0,..,k-1. The strict symbolic prior inequalities give i_0=0, i_t<=floor(log_2 3^t) for t>0. The affine numerator at this time is

    2^j T^j(x)=3^k x + B(w),
    B(w)=sum_{t=0}^{k-1} 3^(k-1-t) 2^(i_t).

All weights are positive, so B(w)<=E_k, where

    E_0=0,
    E_(t+1)=3 E_t + 2^floor(log_2 3^t).

This is the exact maximum over first-failure words, not just a product inequality. Place each odd departure at its latest permitted position i_t=floor(log_2 3^t), and zeros elsewhere up to j. At every intervening prefix of positive length with odd count t the prefix length is <=floor(log_2 3^t), so its symbolic multiplier exceeds one. At j the symbolic multiplier drops below one. Conversely equality in E_k requires every i_t to be at its maximum, giving a unique maximizing word. The case k=0, j=1 is a single even step and never exceptional.

If the actual state has not fallen below x at first symbolic failure, then

    x <= floor(E_k / (2^j-3^k)).

For strict survival T^j(x)>x, the bound is floor((E_k-1)/(2^j-3^k)). This exact envelope ignores the residue of x realizing each word (so does not assert an actual start attains it). It is sharper than replacing each normalized odd carry by 1/3, and is computed solely by shifts and integer powers. Every possible disagreement between capped physical and symbolic times through N must have x at most the maximum of these bounds over j<=N.

## Exact finite all-positive result

The largest envelope at N=10000 is 2,403,660 (j=9971). At N=40000 it is 206,178,386 (j=24727, k=15601), and at N=100000 it is 1,044,289,613 (j=75235; not yet scanned to that bound). At N=40000, all even starts already descend at time one. Every x=1 mod 4 above one descends at time two, matching the symbolic clock, since T^2(x)=(3x+1)/4. The sole remaining residue is 3 mod 4. The complete integer sweep of 51,544,596 such positive starts <=206,178,386 gives:
- 513,921,565 shortcut iterations through first symbolic failure;
- largest first symbolic failure depth 376;
- zero starts with T^j(x)>=x at that first symbolic failure;
- no unfinished starts and no overflow fallback.

Consequently for EVERY positive integer x>1 and every deadline n<=40000 the non-strict physical survival test (no true strict descent) equals the strict physical survival test (all T^i(x)>x), and both equal the symbolic ballot test. Outside the checked interval this follows from the exact envelope, not any assumption about a finite initial sample. For x=1 the first symbolic drop is j=2 and T^2(1)=1; strict survival still matches but non-strict survival does not. This exception is explicit. We also independently performed a BigInt sweep of all odd starts <=2,403,660 at N=10000 (7,174,519 steps, max first failure 224), with only x=1 surviving the first symbolic failure.

## Replay
```js
function bounds(N){
 let pow2=1n,pow3=1n,k=0,offset=0n,rows=[],max=0n;
 // for t odd previous count, largest permitted departure i=floor(log2 3^t), and corresponding 2^i; B_j= sum 3^(k-1-t)2^i
 while(true){
  const i=pow3.toString(2).length-1, next3=pow3*3n; k++;
  offset=3n*offset+(1n<<BigInt(i)); const j=next3.toString(2).length;
  if(j>N)break;
  // j first 2^j>3^k
  const gap=(1n<<BigInt(j))-next3;
  const upper=offset/gap;
  if(upper>max){max=upper;rows.push({j,k,upper:String(upper)});}
  pow3=next3;
 }
 return {N,max:String(max),rows};
}
const N=40000,M=Number(bounds(N).max);
const need=new Int32Array(N+1);let p2=1n,p3=1n,k=0;
for(let j=1;j<=N;j++){p2*=2n;while(p3<p2){p3*=3n;k++;}need[j]=k;}
let hits=[],allSteps=0,highest=0,unfinished=0,fallback=0;
function scan(x,j,y,k){
 let b=BigInt(y),a=BigInt(x);fallback++;
 for(j++;j<=N;j++){if(b&1n){b=(3n*b+1n)/2n;k++;}else b/=2n;
  allSteps++;if(k<need[j]){highest=Math.max(highest,j);if(b>=a)hits.push([x,j,String(b)]);return;}
 }unfinished++;
}
for(let x=3;x<=M;x+=4){
 let y=x,k=0,j;
 for(j=1;j<=N;j++){
   if(y%2===1){if(y>3002399751580330){scan(x,j-1,y,k);break;} y=(3*y+1)/2;k++;}else y/=2;
   allSteps++;if(k<need[j]){highest=Math.max(highest,j);if(y>=x)hits.push([x,j,y]);break;}
 }
 if(j>N)unfinished++;
}
console.log(bounds(N),{hits,allSteps,highest,unfinished,fallback});
```
The numerical loop uses exact safe integers; the guard ensures 3*y+1 is within the safe range, and the BigInt fallback preserves exactness. Symbolic count ceilings computed by integer comparison without logarithms.

Three distinct archive passages read: [marked 0110 actual/symbolic polynomial exception transfer](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/hardy-collatz-0110-actual-symbolic-first-hit-polynomial-exceptions.md) uses a different fixed entrance family and a two-logarithm theorem; [Pell square-block stopping-time marks](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/collatz_stopping_square_block_pell_cylinders_20261209.md) distinguish the size first-hit clock from the norm and parity register; [exceptional ternary endpoint repair dictionary](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/nemenyi-collatz-exceptional-endpoint-first-hit-repair-bank.md) shows why deriving a finite exceptional budget before checking actual addresses matters. Compare [Hadamard's physical counting bound](https://github.com/eliottcassidy2000/each-problem/commit/73f86dfbbb78a0cebefffcbce5d3e0e99d8eafab), which bounds the number of physical survivors in a specific adjacent macro bank, rather than eliminating ordinary first-failure discrepancies. The present proof establishes a bounded-time global comparison only. The unbounded exceptional problem and universal descent remain open.