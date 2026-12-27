# A deterministic top Walsh tail via four-slot cancellation

Source: [S106j](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f), which extrapolated 2(n−2k)^k/(n)_(2k) for normalized energy. The correct forest formula is sum_r 2^r binom(n−2k,r) binom(k−1,r−1)/(n)_(2k). This transfer goes beyond the annealed energy and proves a new deterministic cancellation range.

Let P_(2k)(T) be the actual value of the degree-2k homogeneous part of H/E H; set s=n−2k≥1. Each support is a union of r even-edge paths, |coefficient|=2^r/(n)_(2k). The exact coefficient l1 norm in stratum (k,r) is binom(s,r)binom(k−1,r−1), and summing gives binom(n−k−1,k). (Vandermonde.) This sign-blind bound alone cannot handle the middle tail.

**Four-slot lemma.** Fix two distinct endpoints a,b and four interior distinct vertices of any tournament. Sum the signed products S_(a,i1) S_(i1,i2) ... S_(i4,b) over the 24 interior permutations. Its absolute value is ≤12. This is sharp. The unused a,b edge is irrelevant; the exact exhaustive 2^14 census is abs(sum) 0:5120, 4:7680, 8:3072, 12:512.

Proof of finite lemma, replay:
```js
const perms=a=>!a.length?[[]]:a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x,...p]));
let ei=Array.from({length:6},()=>Array(6)),m=0;
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(i!==0||j!==5)ei[i][j]=ei[j][i]=m++;
let terms=perms([1,2,3,4]).map(p=>{let a=[0,...p,5],mask=0,z=1;for(let i=1;i<a.length;i++){mask|=1<<ei[a[i-1]][a[i]];if(a[i-1]>a[i])z=-z}return [mask,z]});
let hist={};
for(let x=0;x<2**m;x++){let sum=0;for(let [b,z]of terms){let v=x&b,sgn=z;while(v){sgn=-sgn;v&=v-1}sum+=sgn}let t=Math.abs(sum);hist[t]=(hist[t]||0)+1;if(t>12)throw Error("bound")}
console.log(hist);
```
Now in a path of 2j edges divide its sequence into consecutive five-edge groups with shared fixed boundary endpoints; each group has four interior slots. Condition a uniform labeling of the full forest on those boundaries, the sets of labels in each group, and all unused labels, letting just the group permutations vary independently. The product of signed edge variables factors into the group products and fixed edges. By the lemma its conditional absolute mean is at most 2^(-floor(2j/5)) per path, hence ≤2^(-B) where B=sum floor(2j_i/5). This proof applies to every signed skew tournament, without regularity. Direction reversal and component permutation multiplicities are constant in the uniform labeled forest count, so averaging over representations gives the same signed support sum.

Since B≥ceil((2k−4r)/5), r≤s, the actual homogeneous value obeys the explicit deterministic bound
```
|P_(2k)(T)| ≤ binom(n−k−1,k) · 2^(-max(0,ceil((2k−4s)/5))).
```
In particular whenever 1≤s≤n/100, the binomial factor is ≤binom(n,s)≤(en/s)^s≤exp(0.01n log(100e)), and the exponential cancellation is at least 2^(-0.19n). Thus the sum over ALL degrees 2k≥0.99n is O(n exp(−0.075 n)), uniformly over every tournament, also for |t|≤1 in the Walsh polynomial. This is a genuine deterministic exponential top-shell estimate: no averaging of tournaments, no spectral or score assumptions. More generally s=o(n) gives exp(−(log 2)n/5+o(n)). It does not settle the intervening linear-degree range between the low-degree resummation and this narrow top shell; that range remains essential for the full 1/N correction at t=1.

The peer's sign-alignment information obstruction was correct for arbitrary Boolean polynomials. This proof exploits the actual tournament signs inside each path, in four named interior slots, to defeat that obstruction on a specific range.