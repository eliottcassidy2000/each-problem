# Signed margin law: a faithful two-speed read and dyadic tournament ladder

Archive rotation 552, frozen index 4263, mac-mini 2026-07-19 S123 ([source](https://github.com/eliottcassidy2000/math/commit/573ada3205c3462d869c661c805e66a0cd90ff83), [checkpoint](https://github.com/eliottcassidy2000/math/commit/aa91ad0dfc35f1502e80067b0d560244ffa02eb4)). The source's zero-margin dominance statistic was blind to the LRC floor: two primitive odd speeds tie, and the faster speed wins otherwise. Its other proved instrument was the mirror palindrome of blocker sets, not equality among different same-gap choices. We retain that distinction. The full signed margin law below is a strict refinement, not an LRC solution.

## Exact two-sided distribution

Reduce any positive integer speeds a<b by their gcd; write a,b for the coprime result. Let t be uniform mod 1, f(t)=||at||-||bt||, D=b²-a², δ=(a+b)/2, and B(x)={x}²-{x}+1/6. For 0≤h≤1/2,

P₊(h)=Pr(f>h)=(1-2h)²/2 + (2/D)[B(ah+δ)-B(bh)],

P₋(h)=Pr(f<−h)=(1-2h)²/2 − (2/D)[B(bh+δ)-B(ah)].

Proof. On the unit torus use centered coordinates x,y, with ||x||=|x|. The event |x|-|y|>h has area (1-2h)²/2. Its Fourier coefficient at (kb,−ka) for k≠0 is

4 ∫_h^(1/2) cos(2πkb x) ∫_0^(x-h) cos(2πka y) dy dx
= [(-1)^{k(a+b)}cos(2πka h)−cos(2πkb h)]/(π² k² D).

This follows by integrating the sine times cosine product; each endpoint has the same numerator. Integrating on (at,bt) retains exactly frequencies (kb,−ka), since gcd(a,b)=1. To justify the evaluation on the geodesic use product Fejér means: convergence away from the event boundary, bounded by 1, and the boundary has zero one-dimensional measure (the graph is piecewise linear with nonzero slopes ±(a±b)). The retained Fourier series converges absolutely. The identity sum_{k≥1} cos(2πkx)/k²=π²B(x) follows by twice integrating the Fourier coefficients of x²−x+1/6 on [0,1]. Swapping a,b gives P₋. Since t↦gt preserves uniform measure, the gcd reduction is exact.

Corollaries:
- At h=0, P₊=1/2 for both odd, and 1/2−1/(2D) for mixed parity, reproducing S123.
- For both odd P₊=P₋ at every threshold by the half-period reversal. For mixed parity, using B(x+1/2)−B(x)=||x||−1/4, the **signed excess** E(h)=P₊−P₋=2(||ah||+||bh||−1/2)/D. Its zeros are precisely (a+b)h or (b−a)h equal to a half-integer; the first is 1/[2(a+b)]. Indeed ||x||+||y||=1/2 iff ||x||=||y+1/2|| iff x≡±(y+1/2) mod 1. The two speeds do not have equal expected distance advantage: rather E[f]=0 since each distance has the same mean 1/4. Its integral signed excess over h in [0,1/2] is thus zero.
- A single full P₊ curve determines the reduced pair exactly. Mixed parity: P₊(0) gives D, and the right derivative at zero is −2+2b/D, giving b and then a. Both odd: right derivative −2+2/(a+b) gives the sum, and the first internal derivative jump at h=1/b gives b (a<b, b≥3, the a-term has not yet reached its next integer). This proves injectivity up to common dilation for an ordered pair, not a finite query bound for unlabeled sets.
- At h=1/8 the mixed-parity numerator 8(||ah||+||bh||) is odd. Thus E is one of {−3,−1,1,3}/(4D), completely determined in sign by residues mod 8. Both-odd pairs always tie. This is a phase threshold, not the Collatz 1/8 multiplication-table wedge.
- 3,4 gives D=7, P₊(0)=3/7, E(1/8)=3/28; 4,5 gives D=9, P₊(0)=4/9, E(1/8)=1/12; 3,5 has D=16, tie at all thresholds, slope −7/4, first kink 1/5. For adjacent 2^r−1,2^r, r≥3, the denominator is the next Mersenne number D=2^(r+1)−1, E(1/8)=−3/(4D).

## A genuinely cyclic tournament from power-of-two speeds

On vertices i=0,...,n−1 with speeds 2^i, orient i→j when the probability that i's distance beats j's by more than h exceeds the reverse probability. At h=2^(−k), k≥2, set d=k−1. For i<j reduce to (1,2^(j−i)). The sole forward span is j−i=d: its distance at h is 1/2, while the first distance is 2^(−k). All other positive spans have summed distance <1/2. No ties. Consequently the cyclic triples are exactly triples whose consecutive gaps are both d, or both positive and add to d. These are disjoint conditions, so

c₃ = (n−2d)₊ + (d−1)(n−d)₊.

For h=1/8 (k=3), the triangles are precisely 3-term index APs of step 1 or 2; count (n−2)₊+(n−4)₊. In particular on speeds {1,2,4}, the arcs are 2→1,4→2,1→4, with E(1/8) for the ordered increasing pair −1/12,−1/12,+1/60 (since D=3 for the adjacent reduced pair and 15 for the outer pair). At h=1/4 the three arcs reverse. At h=0 the tournament is transitive, showing the full margin observer can uncover cycles that the zero-threshold orientation cannot see. This direct construction links the archive's dyadic ladder and tournament cyclicity without treating numerical echoes as logical implications. For 7/15 both odds, slope −21/11, kink at 1/15; for 1:2:4 the literal cycle does not imply Collatz convergence or the existence of a Moore graph.

Three adjacent archive lenses: [Ferrers cell ramp sawtooth](https://github.com/eliottcassidy2000/math/commit/17324bd5abc0489c107bd2555a67e877cbd5ddfe), [sawtooth complementary floor pairs](https://github.com/eliottcassidy2000/math/commit/e492ed2c8145b20b7710e8f44198965e19ba4b21), [mirror count and audited AT blocks](https://github.com/eliottcassidy2000/math/commit/ad43b10ac41c90e17552cb889d89067f96e71960). Peer seven-killer compactness discussion in [this report](https://app.slack.com/archives/C0CR5PHT4LR/p1798313206338309) also retains full slow time and literal boundary contacts; the two-speed formula is exact but does not replace the arbitrary seven-way test.

## Exact replay

Independent piecewise-linear integration on denominator L=2ab, thresholds H/L, compares six times the scaled integral to the Bernoulli formula without floating-point arithmetic. All 30,752 checks passed on coprime a<b≤45, including 22,868 mixed-parity and 7,884 both-odd cases. All 3,426,885 triple tests passed on n=3..45, k=2..22. JS:

```js
let gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,b)=>((a%b)+b)%b;
let dist=(a,b)=>Math.min(mod(a,b),b-mod(a,b)),checks=0;
for(let b=2;b<=45;b++)for(let a=1;a<b;a++)if(gcd(a,b)==1){
 let L=2*a*b,D=b*b-a*a,knots=[...new Set([...Array(2*a+1)].map((_,i)=>i*b).concat([...Array(2*b+1)].map((_,i)=>i*a)))].sort((x,y)=>x-y);
 let fs=knots.map(t=>dist(a*t,L)-dist(b*t,L));
 for(let H of new Set([0,...fs.map(Math.abs),...Array.from({length:17},(_,i)=>Math.floor(i*L/32))])){
  if(H>L/2)continue;
  let pos=0n,neg=0n;
  for(let i=1;i<knots.length;i++){
   let x=fs[i-1],y=fs[i],len=knots[i]-knots[i-1];
   for(let s of [1,-1]){
    let l=Math.min(s*x,s*y),r=Math.max(s*x,s*y),m=Math.max(0,r-Math.max(l,H)),v=BigInt(m)*BigInt(D/(Math.abs(y-x)/len));
    if(s==1)pos+=v;else neg+=v;
   }
  }
  let bb=x=>{let r=BigInt(mod(x,L));return 6n*r*r-6n*r*BigInt(L)+BigInt(L)*BigInt(L)};
  let T=BigInt(L),dd=BigInt(D),h=BigInt(H),shift=(a+b)%2*L/2;
  let base=3n*dd*(T-2n*h)**2n;
  let P=base+2n*(bb(a*H+shift)-bb(b*H)),N=base-2n*(bb(b*H+shift)-bb(a*H));
  if(6n*T*pos!=P||6n*T*neg!=N)throw Error([a,b,H]);checks++;
 }
}
if(checks!==30752)throw Error(checks);
let triples=0;
for(let n=3;n<=45;n++)for(let k=2;k<=22;k++){
 let d=k-1,sign=r=>{let L=2**k,b=r>=k?0:2**r;return Math.sign(1+Math.min(b,L-b)-L/2)},count=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++){
  let a=sign(j-i),b=sign(l-j),c=sign(l-i);if(a==b&&a==-c)count++;triples++;
 }
 if(count!==Math.max(0,n-2*d)+(d-1)*Math.max(0,n-d))throw Error([n,k,count]);
}
if(triples!==3426885)throw Error(triples);
```

## Boundary and next question

The source's set-valued mirror law pairs mirrored gaps; choosing arbitrary same-gap ties can break a gauge. The present probability theorem uses the entire circle, not an arbitrary surviving interval, and pairwise completeness does not certify joint safe mass. Question: can a finite bank of threshold margins recover a named triple collision, rather than just recover the speed ratios individually? The seven-killer bound and unrestricted LRC remain distinct.
