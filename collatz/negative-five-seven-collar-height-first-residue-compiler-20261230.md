# Negative 5–7 collar: physical-height enumeration

This extends the peer's exact finite-extra-depth residue compiler for x=2q*8^k−5, y=2q*9^k−5, j=2k. Scope: fixed r, j≥40r+10, q≥1, using the previously proved clock/carry reduction. No unrestricted convergence claim.

## Height-first search replaces the negative inverse tree

Let s≥1 be the off-cycle suffix, h0=5 if s is even and 7 if s is odd. Since we start at terminal −5 and the inverse cycle has valuations 2,1, its off-cycle founder h0 is forced by parity. Write h>0 for the final negative magnitude and K_s=floor(3s/2)+δ for the suffix clock. The inverse step is h_i=(2^a h_(i−1)+1)/3.

Every off-cycle h_i≥9. The very first off-cycle a is at least 4 from 5, or at least 3 from 7. Thus

h = h0 * 2^K_s / 3^s * product_i (1+1/(2^a_i h_(i−1)))
  < 5 * 2^δ.

Indeed h0*2^(−(s mod 2)/2)≤5; the first factor sqrt(8)/3*(1+1/56)<1, and all subsequent factors sqrt(8)/3*(19/18)<1.

Also 2^δ≥2^K_s/8^(s/2)≥(9/7)*(26/(9 sqrt(8)))^s, because 2^K_s=3^s*h/h0*product_i(1−1/(3h_i)). Since (26/(9 sqrt(8)))^33>2, every off-cycle suffix has s<33δ. This is a strict bound. Consequently enumerate at most 5*2^D positive odd magnitudes directly, where D=floor(r log2(3/2)); run their deterministic negative accelerated forward trajectory up to 33D and retain the first arrival at 5 or 7 with parity as above, matching δ and h<5*2^δ. This is exact, avoids branching in the suffix tree, and has O(D*2^D) negative forward steps for all clock budgets together. Intermediate integers have O(D) bits since each forward step grows by at most 3/2. The all-cycle case is h=5,δ=0.

Counts of distinct final magnitudes for δ=0..8: 1,1,1,1,2,5,11,22,34. δ=4 gives 63,75 and δ=5 gives 89,121,125,139,143.

## Exact new residue counts

By the peer's compiler, a founder (δ,h) lifts to Z=2^δ(x+5)−h. For an additional t-step valuation word with total B, forward carry C, require 2^(δ+B)<3^t and 2^B Z≡C mod 3^t. Then x≡2^(−δ−B)(C+2^B h)−5 mod 3^t. Union all levels ≤r by lifting older marks.

r | marked / 3^r | newly marked at r
---|---|---
1|1/3|1
2|4/9|1
3|12/27|0
4|38/81|2
5|114/243|0
6|349/729|7
7|1078/2187|31
8|3234/6561|0
9|9820/19683|118
10|29460/59049|0
11|88937/177147|557
12|269646/531441|2835
13|808938/1594323|0
14|2439135/4782969|12321
15|7317405/14348907|0

Exact 15-depth coverage exceeds one half (roughly 50.996%). These are root residues, not a density theorem for nonconvergent integers. The surviving class fraction is still large.

Replay (JS, all residue arithmetic exact through r=15):
```js
const R=15,D=8,bank=Array.from({length:D+1},()=>[]);bank[0]=[5];
for(let h=9;h<5*2**D;h+=2){
 let n=BigInt(h),K=0;
 for(let s=1;s<=33*D;s++){
  let v=3n*n-1n,a=0;
  while(v%2n===0n){v/=2n;a++}n=v;K+=a;
  if(n===5n||n===7n){
   const d=K-Math.floor(1.5*s);
   if((s%2===0?n===5n:n===7n)&&d>=1&&d<=D&&h<5*2**d)bank[d].push(h);
   break
  }
 }
}
let prev=new Uint8Array(1);
for(let r=1;r<=R;r++){
 const M=3**r,mark=Uint8Array.from({length:M},(_,i)=>prev[i%prev.length]);
 let countNew=0,L=0;while(2**(L+1)<M)L++;
 let inv=[1];for(let i=1;i<=L;i++)inv.push(inv[i-1]*(M+1)/2%M);
 for(let d=0;d<=Math.min(D,L-r);d++)for(let h of bank[d]){
  function walk(i,B,C){
   if(i===r){
    let z=((C+2**B*h)%M)*inv[B+d]%M;
    z=(z-5+2*M)%M;
    if(!mark[z]){countNew++;mark[z]=1}return
   }
   for(let a=1;B+a+(r-i-1)+d<=L;a++)walk(i+1,B+a,3*C+2**B)
  }walk(0,0,0)
 }
 console.log(r,mark.reduce((a,b)=>a+b,0),countNew);prev=mark;
}
```

Archive links: the inverse physical receipt of proven-conjectures commit 6d2ec34f3a39c991697f23ed855b128de50d53d4 is essential, rather than a bare valuation word. Related lenses are reverse trie (024af597ebd614ef46b197fb5c5a74780e0943f1), Selfridge exponent cylinders (f5472c13be99a210bbc8af4aba950ed7d6815666), and rooted terminal reduction at 63 (4f6b70f1720dbc6e278c9f38762701647ec75808). The genuine gain is a physical-height bound replacing an exponentially deeper inverse branching search. The next bottleneck is coverage rather than suffix enumeration.
