# Pass 242 — July17 Codex S62: integer-entry block towers, 2198 → 13230/17

Source: actual dated archive commit [86cf2f260228cda0aabc696e4b2572c5a0909ae1](https://github.com/eliottcassidy2000/math/commit/86cf2f260228cda0aabc696e4b2572c5a0909ae1), THM-955 and corrected THM-959. This is the actual codex S62, distinct from boxeph S62 and from similarly numbered June sessions.

**Theorem.** In a prescribed sorted block partition of any finite integer speed set into blocks of size at most six, all junction ratios m_next/M_previous ≥13230/17 (in particular ≥779) suffice for an interval of simultaneous clearance ≥1/14. No within-block ratio cap is needed. This improves the archived uniform 2198. It is a sufficient condition, not a necessary ratio, a sharp global threshold, or full LRC(14).

**Integer-entry width.** Suppose a block has k≥2 distinct positive speeds, min m, max M. Choose a subwindow of *exact* length L=l/m, integer l≥2, within a previously safe window of at least that length. For a speed w put t=wL; largest T=ML≥l, one t exactly l. Write δ=1/7. Its open danger comb intersects the given window in relative measure at most δ+g(t), where g(t)=[min({t},δ)−δ{t}]/t. This is exact as a one-speed upper bound by periodicity. The minimum speed has g(l)=0. For t≥l, g(t)≤6/[7(7l+1)]: on each rising piece maximum at integer+δ, then decreases; the maxima decrease with the integer. If T≤l+1/7 all nonminimal g(t)≤(6/7)(T−l)/T.

A tooth can split the window only with both endpoints strictly internal, whose centers number at most ceil(t−1/7). Thus component count C≤1+l+(k−1)ceil(T−1/7). Let W be the widest closed simultaneous safe component. Assuming D=(7−k)(7l+1)−6(k−1)>0, all these windows have positive certified safe mass. For T≥l+1/7:
 
 MW≥ T·[1−k/7−6(k−1)/(7(7l+1))]/[1+l+(k−1)ceil(T−1/7)].
 
The scalar ratio T/[1+l+(k−1)ceil(T−1/7)] is minimized at the right limit of the first jump T=l+1/7: on each constant-denominator interval it increases, and the successive left endpoints give increasing ratios (cross multiply). For l≤T≤l+1/7, the bound for T times the safe fraction is (1−k/7)T−(6/7)(k−1)(T−l), decreasing for k≥2. The denominator is then at most 1+kl, which is smaller than k(l+1). Hence in both ranges

 MW ≥ μ_k(l)=D/[49 k(l+1)].

For k=1 a full safe interval of width 6/(7M) exists when l≥2, so μ_1=6/7. Take l=9 for every block. The minimum of μ_k(9) occurs at k=6, μ_6(9)=17/1470. Each safe output of the old block therefore has width ≥17/(1470 M_old); if m_new/M_old≥13230/17, the output is at least 9/m_new and can be trimmed to the exact integer entry. Start with any interval of length 9/m_first and iterate. This avoids the raw monotonicity mistake and retains the minimum-speed tooth register that was lost in the conservative uniform correction. Among common positive integer l with μ_6(l)>0, our *certificate* l/μ_6(l)=294 l(l+1)/(7l−29) is minimized at l=9 (compare consecutive integer values, or differentiate and check 8,9). No optimality claim for actual geometry.

Exact finite interval replay on 3000 seeded banks:
```js
const gcd=(a,b)=>b===0n?a:gcd(b,a%b),lcm=(a,b)=>a/gcd(a,b)*b;
let seed=123456789;const rand=(n)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
let checks=0;
for(let test=0;test<3000;test++){
 let k=1+rand(6),set=new Set();while(set.size<k)set.add(1+rand(45));
 let A=[...set].sort((a,b)=>a-b).map(BigInt),m=A[0],M=A[k-1],l=9n,D=17n;
 for(let w of A)D=lcm(D,14n*w);
 let start=BigInt(rand(17))*D/17n,end=start+l*D/m,intervals=[];
 for(let w of A){let step=D/w,rad=step/14n;
  for(let i=start/step-1n;i*step-rad<end;i++){
   let left=i*step-rad,right=i*step+rad;
   if(right>start&&left<end)intervals.push([left<start?start:left,right>end?end:right]);
  }
 }
 intervals.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 let pos=start,best=0n;
 for(let [x,y] of intervals){if(x-pos>best)best=x-pos;if(y>pos)pos=y;}
 if(end-pos>best)best=end-pos;
 let K=BigInt(k),num=k===1?6n:(7n-K)*(7n*l+1n)-6n*(K-1n),
 den=k===1?7n:49n*K*(l+1n);
 if(best*M*den < D*num)throw Error(test);checks++;
}
console.log(checks);
```

The S62 source also closes the AP-centred common scale-six Hamming-six owner sheet via six affine four-flats, octahedral nerve and no triple intersection. The present result operates on its other corrected block-tower branch and does not assume that affine obstruction extends to scale seven. Ordered width packing from peer 78b3a19d255861aa75604442d2ce559d4f5e2850 is complementary: exact placement or order could further improve this coarse numerator/denominator certificate.
