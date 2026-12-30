# S87: exact covering-profile and full danger-histogram twins with different Gram spectra

Source [mac-mini July 1 S87](https://github.com/eliottcassidy2000/math/blob/084f5dd7edc3453040a332605d671e92c52c63b6/00-navigation/SESSION-LOG.md). Its grounded numerical bridge compared three sampled danger Gram spectra with equal trace. The proposed exact next test was covering sets with equal clearance and equal covering profile but spectrally different danger Grams.

## A literal four-runner pair

Let S={3,5,10,20} and T={1,10,15,20}, both primitive. For a set U, write M(U)=max_t min_{v∈U}||vt||. For q=2,3,4,5 the counts of multiples in either set are (2,1,1,3). Thus both cover every q in the required range and their marked divisibility-count profiles coincide. (The full infinite divisor-count sequence would identify the multiset, so that stronger condition is not being claimed.)

Both have M=1/3. Each includes v and 2v (in fact 10 and 20), so min(||vt||,||2vt||)<=1/3 always. S attains 1/3 at t=2/15, T at t=11/30.

At r=1/5, let I_v(t)=1[||vt||<r], X_U=Σ I_v, G_U=(∫ I_v I_w). The entire histogram of X is identical:
    
    Pr(X=0,1,2,3,4) = (36,114,96,42,12)/300.

But the Gram matrices (scaled by 300) are
    
    S: [[120,48,48,48],[48,120,60,30],[48,60,120,60],[48,30,60,120]]
    T: [[120,48,48,48],[48,120,40,60],[48,40,120,50],[48,60,50,120]].

The trace of the squared Gram differs by 800/90000=2/225. Hence their full spectra differ, though every scalar danger count moment at this threshold, exact safe mass, equal maximum clearance, and divisor-cover profile tie. This is strictly stronger than the archived identical-trace observation. It is not a new LRC extremizer, as M=1/3 is above the conjectural threshold.

### Exact replay

All danger endpoints fall on the 1/300 lattice, since 5 times the lcm of the speeds is 300. Integrate on the 300 open subintervals using midpoint numerators 2j+1 over 600 (boundary points have measure zero). The following checks all counts with integers.

```js
function replay(s){
 let hist=Array(5).fill(0),G=Array.from({length:4},()=>Array(4).fill(0));
 for(let j=0;j<300;j++){
   const a=s.map(v=>{const z=v*(2*j+1)%600;return 5*Math.min(z,600-z)<600});
   hist[a.filter(Boolean).length]++;
   for(let i=0;i<4;i++)for(let k=0;k<4;k++)if(a[i]&&a[k])G[i][k]++;
 }
 return {hist,G,tr2:G.flat().reduce((a,b)=>a+b*b,0)};
}
console.log(replay([3,5,10,20]),replay([1,10,15,20]));
```

## Infinite primitive lift at the same physical threshold

Let m be any positive multiple of 60. Take S_m={1}∪mS and T_m={1}∪mT. They remain primitive and cover every q=2,...,6 with exactly four multiples. At r=1/5, write t=(u+j)/m, 0<=u<1 and j=0,...,m−1. Conditional on u, the four core dangers reproduce the old cloud. The new speed 1 is dangerous on exactly 2m/5 of those m lifts for almost every u, since the endpoints of its two danger arcs have denominator 5 and m is divisible by 5. Thus the new danger is exactly an independent Bernoulli(2/5) variable relative to the entire core bank. The full scalar danger-count law remains matched, and the extra Gram row and column are common: diagonal 2/5, all four cross entries 4/25. Hence the squared-trace gap remains exactly 2/225.

For M, the same doubled pair forces M<=1/3. At either core maximizing phase u, at least one lift (u+j)/m belongs to [1/3,2/3], so the added speed 1 also has clearance>=1/3 and M=1/3. The lift gives infinitely many primitive five-speed collisions with matching coverage and histogram at *the fixed threshold r=1/5*. It does not claim the histogram ties at the new nominal five-speed threshold 1/6 (indeed the original four-speed histograms already split there).

The Gram block retention echoes the [first-refinement SC cospectral separator](https://github.com/eliottcassidy2000/each-problem/commit/1b904331e0a0cf762fd54998b16be224f05421a0): one family keeps labeled pair information that an aggregate spectrum or count discards. The original S87 numerical analogies involving a shared staircase and curvature are not proved by this calculation.
