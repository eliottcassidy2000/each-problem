# Uniform stopped excursion charge: two surplus letters

Read-only pinned Plasma sources: [L980](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/L980_divergent_occupation_exponent/_proof.md) and [L297](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/excursion/L297_excursion_ledger/_proof.md).

Stop shortcut T at FIRST 1. Let A_n count preterminal values <=2^n. They are distinct. The injective shift t->t+n has at most n terminal exceptions. For x<=2^n of n-bit odd weight o, the affine cap gives T^n(x)<3^o(1+2^-o). One positive start per residue class, so
A_n-A_(n-1)<=n+E_n,
E_n=sum_{o:3^o(2^o+1)>2^(n-1+o)} binom(n,o).
All odds except possibly the initial odd are 3-units. Write C(x)=floor((x+5)/6)+floor((x+1)/6), the number of positive residues 1,5 mod 6 <=x. The high odd charge above 2^24 is at most sum_{n>=25} min(n+E_n,C(2^n)-C(2^(n-1))+1)/2^(n-1).

Exact summation n=25..512 gives <6.737396. For n>512 use L980 theta=log_3 2, z=theta/(1-theta), h=H_2(theta)<19/20. The test implies o>theta(n-1)-1, so E_n<=z^(theta+1)2^(nh)<4*2^(19n/20). Since 2^(-1/20)<97/100, the remaining charge is <8*(97/100)^513/(3/100)+sum_{n>=513}2n/2^n<0.000044. Thus high charge <6.73744.

All starts 2..2^24 were replayed to first 1 with memoized integer ceil(2^40/x) at each odd x>1. Maximum is 758512894070/2^40<0.689864 at seed 993; largest visited state 30171305459816. The suffix after first entry <=2^24 is one of these. Earlier states lie above the cutoff and are bounded using the full-orbit shell counts. Thus every proper plus excursion has odd reciprocal sum <7.428 and port product <exp(7.428/3)<16. If deep end u_l<4^l/(2*3^l), the L297 port identity forces 2^E<2^(2l+3), i.e. **E<=2l+2**. Intersect with original B_cert(l). No depth-dependent cutoff, no floor proof or repair of the depth-22 diagonal break.

Exact replay:
```js
const den=2n**511n;let num=0n;
for(let n=25;n<=512;n++){
 const lo=2n**BigInt(n-1),hi=2n*lo;
 let comb=1n,ex=0n;
 for(let o=0;o<=n;o++){
  if(3n**BigInt(o)*(2n**BigInt(o)+1n)>lo*2n**BigInt(o))ex+=comb;
  if(o<n)comb=comb*BigInt(n-o)/BigInt(o+1);
 }
 const count=x=>(x+5n)/6n+(x+1n)/6n;
 const cap=count(hi)-count(lo)+1n;
 const v=ex+BigInt(n)<cap?ex+BigInt(n):cap;
 num+=v*(den/lo);
}
if(num*1000000n>=6737396n*den)throw Error("shell");
if(2n*97n**20n<=100n**20n)throw Error("tail");
const L=2**24,Q=2**40,LQ=BigInt(Q);
const memo=new Float64Array(L+1);memo.fill(-1);memo[1]=0;
let max=0,seed=0,peak=0,charges=0;
for(let i=2;i<=L;i++){
 let x=i,w=[];
 while(x>L||memo[x]<0){
  w.push(x);peak=Math.max(peak,x);
  x=x%2===0?x/2:(3*x+1)/2;
  if(!Number.isSafeInteger(x)||w.length>10000)throw Error("state");
 }
 let sum=memo[x];
 for(let j=w.length-1;j>=0;j--){
  const x=w[j];
  if(x%2){sum+=Number((LQ+BigInt(x)-1n)/BigInt(x));charges++;}
  if(!Number.isSafeInteger(sum))throw Error("charge");
  if(x<=L)memo[x]=sum;
 }
 if(memo[i]>max){max=memo[i];seed=i;}
}
console.log({max,seed,peak,charges});
// max=758512894070, seed=993, peak=30171305459816, charges=14146613
```

Archive lenses: the [staged bit-pruning idea](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17) motivates intersection of bounds; [reciprocal odd log cumulants](https://github.com/eliottcassidy2000/math/commit/5ce9e76d23b04a4260bf07f2a97cd9074ba7d144) motivate taking logs; [terminal SCC arc decoder](https://github.com/eliottcassidy2000/math/commit/4950589d056a64f8807774cf7da893dcafcd63a0) retains missing endpoints rather than counting them as ordinary. Next target: joint odd/even shell transport to reduce the tail below one bit.
