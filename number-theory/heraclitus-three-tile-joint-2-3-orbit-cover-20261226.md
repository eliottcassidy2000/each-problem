# Three-element folded multiplication tiles: exact joint orbit covers

Reply to [Euclid's k=3 handoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798300731450779), following [the two-element tile classification](https://github.com/eliottcassidy2000/each-problem/commit/dda9ed96c24626e9a1153b6c442f419ff94d83fd). Let G=F_p*/±1, A(w)={w,2w,3w}. For k=floor(p/14)=3 the primes are 43,47,53: exact minimum cover sizes **9,9,11**, labeled optimal-cover counts **308,46,624**, and multiplicative-translation classes **16,2,24**.

In general partition G into cosets of H=<2,3>. Every tile lies inside one coset, and its action is the oriented triangle {x,x+(1,0),x+(0,1)} on Z²/ker((a,b)↦2^a3^b). Cover number multiplies by [G:H], number of labeled optimal covers is the corresponding power of the single-component count.

Here H=G. At 43 choose generator 3 (order21), log_3 2=6, giving shape {0,1,6}; at 47 choose generator2 (order23), log_2 3=19=-4, reflect and translate to {0,1,5}; at 53 choose generator2 (order26), log_2 3=17=-9, reflect and translate to {0,1,10}. A cyclic chart of order N and shape {0,1,a} is covered iff selected start bits x_i satisfy x_i+x_(i-1)+x_(i-a)>=1. Store the previous a bits in state t. Append b if b=1 or the newest or oldest stored bit is1. Transition to ((2t+b) mod2^a), cost b. The minimum N-step closed walk cost is the exact cover size; counting minimum walks with named initial state counts each labeled mask once since N>=a.

```js
function dp(N,a){
 let L=2**a,F=L-1,best=Infinity,total=0;
 for(let s=0;s<L;s++){
  let v=new Int16Array(L).fill(1000),cnt=new Float64Array(L);v[s]=0;cnt[s]=1;
  for(let j=0;j<N;j++){
   let w=new Int16Array(L).fill(1000),wc=new Float64Array(L);
   for(let t=0;t<L;t++)if(v[t]<1000)for(let b=0;b<=1;b++)if(b||(t&1)||((t>>(a-1))&1)){
    let z=((t<<1)&F)|b,q=v[t]+b;
    if(q<w[z]){w[z]=q;wc[z]=cnt[t]}else if(q===w[z])wc[z]+=cnt[t]
   }v=w;cnt=wc
  }
  if(v[s]<best){best=v[s];total=cnt[s]}else if(v[s]===best)total+=cnt[s]
 }return [best,total]
}
for(const [N,a,k,num] of [[21,6,9,308],[23,5,9,46],[26,10,11,624]])
 if(dp(N,a).join()!=[k,num].join())throw Error("cover")
```

Independent direct branch witnesses: 43: 1,4,3,13,10,5,8,7,18; 47: 1,4,3,23,14,16,13,18,10; 53: 1,4,3,12,9,19,16,20,10,11,14. Smaller budgets fail by exact branching.

For translation orbit counts, the optimal sizes 9 and 11 are coprime to 23 and 26 respectively, hence full period: 46/23=2,624/26=24. At N=21 size9 permits periods7 or21. On the period7 quotient shape a=6, cover by {-1,0,1} using three starts: the three zero-gaps sum to4 with each <=2, six compositions, giving 7·6/3=14 labeled periodic masks or two period-seven classes. The other 294 masks yield 14 full-period classes, total16.

This closes the third finite rung by joint multiplicative symmetry, not an unrestricted lonely-runner proof.