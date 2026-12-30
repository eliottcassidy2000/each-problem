# Translated subslabs force congruence-preserving clean seams

Let r(n)=r₃(n), 1≤s≤n, and A⊂[0,qn+s) be progression-free with |A|>q r(n). Use the [ordinary contiguous barrier](https://github.com/eliottcassidy2000/each-problem/commit/8bcc22f2ad9474db386b5af139f4dacfaa436909) and label each row by its mark b_i. Call a row clean if it contains no other occupied seam site. Let h count all nonclean rows (including endpoints), so h is at most the number of extra marked sites. Then
```
h ≥ max(0, ceil((8q−s−23)/40)),
q+2 ≤ 12(h+1)+sqrt(12(s−1)(h+1)).
```
In particular at s≤2q the first bound charges 0.15q−O(1) different rows, with no divisor hypothesis on q. If s=o(q²), h→∞.

## Every pair of clean rows carries a congruence

For any 0≤i<j≤q, pack the first i consecutive length-n intervals from the left and the last q−j from the right. The unfilled subslab is [in,jn+s), leaving j−i additional required pieces. Put p=j−i. In each residue lane modulo p, affine rescaling gives a length n interval plus a tail. Pack one length-n progression there. By the [residue-lane dual](https://github.com/eliottcassidy2000/each-problem/commit/8d76a46fc86e23ea5a13f3892cc98e0ca28d02f9) a lane forces an occupied omission precisely if it has a two-row barrier, with rows i,j and equal residue columns. If both rows are clean the only candidates are their marked columns. If b_j is not congruent to b_i modulo p, all lanes admit zero occupied omissions, and would give q disjoint n-progressions covering A, contrary to positive gain. Thus
```
b_j ≡ b_i mod (j−i)
```
for every clean pair, not just pairs starting at row zero or steps dividing q.

## Two prices for clean runs

In a run of L+1 consecutive clean rows, the nondecreasing partial columns are congruence-preserving and avoid equally spaced collinear triples. The exact finite minimum rises for L=0,…,9 are 0,0,2,6,8,20,30,42,56,72. At any next row the possible column lies in one (or no) residue class modulo lcm(1,…,i) by the pair congruences; after the range cut check only APs ending at the new point. This gives the replay below. The minima are superadditive by cutting at a shared row, so blocks of nine plus the residue table give a rise ≥8L−24. A clean run of a rows therefore has rise ≥8a−32. There are q+1−h clean rows in at most h+1 runs; adding nonnegative intervening rises gives s−1≥8q−24−40h.

Separately, if a run has a≥12 rows choose a prime p with (a−1)/2≤p≤a−1 and p≥11 (use p=11 for 11≤a−1≤22 and Bertrand thereafter). Consider its first p+1 rows. For three consecutive indices near the midpoint, all in [p/3,2p/3], the two slopes from index 0 to b and from b to p are nonnegative integers. If the run rise were less than p²/3, these slopes would both be less than p. The average slope from 0 to p is also an integer, so the two slopes differ by a multiple of p, since 0<b<p. They therefore agree, and each midpoint lies on the line through the endpoints. The three consecutive midpoint rows would give an actual AP in A, a contradiction. Hence the rise of the run is at least (a−1)²/12. For all run lengths a, this implies a≤11+sqrt(12 times its rise). Sum over runs and use Cauchy–Schwarz, then add h, to obtain the second displayed bound.

## Exact replay for the nine-step certificate
```js
const expected=[0,0,2,6,8,20,30,42,56,72];
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let q=1;q<=9;q++){
 const a=[0];
 function rec(i,T){
  if(i>q)return true;
  let r=0,mod=1;
  for(let j=0;j<i;j++){
   const p=i-j,d=gcd(mod,p);
   if((a[j]-r)%d!==0)return false;
   while((r-a[j])%p!==0)r+=mod;
   mod=mod/d*p;r%=mod;
  }
  for(let x=r+mod*Math.max(0,Math.ceil((a[i-1]-r)/mod));x<=T;x+=mod){
   a[i]=x;
   let good=true;
   for(let k=1;2*k<=i;k++)if(a[i]+a[i-2*k]===2*a[i-k]){good=false;break;}
   if(good&&rec(i+1,T))return true;
  }
  return false;
 }
 if(rec(1,expected[q]-1)||!rec(1,expected[q]))throw Error(String(q));
}
```

This concerns actual positive gain and improves the [coprime-coarsening mark charge](https://github.com/eliottcassidy2000/each-problem/commit/e99687c2aed7ac7db5e41eea6a7ee6c2752b160a) in a different way: the obstruction comes from packing translated subslabs, not increasing the weight on the original barrier or adding more divisors of q. It is a necessary condition on extremizers, still not a proof of either signed mean or the fixed-length asymptotic.
