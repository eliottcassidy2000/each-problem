# Transfer 280/5047 — Klein S313: exact Farey half-chamber wall words and sharp primitive saturation threshold

Source [S313 cont.5](https://github.com/eliottcassidy2000/math/commit/0b947d92eaa12571b4e051b101c21bfdc45edbdf) and LEM-020. The archive found 46 canonical cyclic rank words for 13 equally stepped points, suggested saturation at q>182, and observed failure of multiplication descent. We prove the general alphabet theorem, correct the saturation threshold, and prove the ±1 stabilizer for sufficiently large prime q. The Fejes Tóth flat-bottom correction is retained, not replaced; it is the equality locus of the pair-energy floor, not the whole covering locus when triples overlap.

## 1. Exact word classification by Farey half-chambers

Let n>=3, N=n-1. For x in (0,1) consider {0,x,...,(n-1)x} mod1 (translation of the archive's 1..n chart). Define its cyclic gap word by rank of each distinct positive gap length, then take the lexicographically least cyclic rotation. Assume x is not on the Farey boundaries of order N or the mediants of adjacent Farey fractions (this holds for all primitive x=a/q with q>2n-3). 

Let a/b<c/d be the consecutive Farey neighbors of order N containing x. Thus bc-ad=1, 1<=b,d<=N, b+d>=n, gcd(b,d)=1. Set alpha=bx-a, beta=c-dx. At index i in 0..n-1 the successor index is:
    i+b, if i+b<n (gap alpha)
    i-d, if i>=d (gap beta)
    i+b-d, otherwise (gap alpha+beta).
The first two cases are disjoint since b+d>=n. The three image sets are [b,n-1], [0,n-1-d], [n-d,b-1], forming a partition (an empty third case is allowed). The map is a permutation, its steps are positive circular distances, and their total is
    (n-b)alpha+(n-d)beta+(b+d-n)(alpha+beta)=d alpha+b beta=1.
Each permutation cycle wraps a positive integer number of times, so there can be only one cycle; it is the actual circular successor order. This proves the gap word, not just the multiset of possible distances.

The multiplicities are n-b, n-d and b+d-n. Only the third may be zero. The two short gaps exchange ranks exactly at the mediant (a+c)/(b+d); there is no other threshold inside the Farey chamber. Thus the **rank-word** chambers are left and right halves of the original Farey intervals, not simply the Farey intervals.

For alpha<beta the counts of rank 0 and rank 1 recover (b,d)=(n-count0,n-count1); for beta<alpha they recover (d,b). For coprime b,d<=N with b+d>N, there exists a unique consecutive Farey pair having that ordered denominator pair (by solving determinant one with numerators in [0,b],[0,d]). Reflection x->1-x exchanges these two ordered denominators and the two short gap lengths. The word is invariant under reversal up to rotation, since the original point set has reflection symmetry y->(n-1)x-y. Hence the right half of the reflected neighboring interval gives the exact same word as the left half of the original interval; its multiplicities identify that interval uniquely. 

Consequently the complete generic rank alphabet has exactly
    |Farey intervals of order n-1| = sum_{j=1}^{n-1} phi(j)
words. This is 46 at n=13. The claim covers generic phases, not degeneracies at boundary/mediant denominators. It also gives an explicit construction of every word using its successor cycle; no trial sampling or gap-length equality assumptions are needed.

## 2. Exact arithmetic saturation and correction of the 182 threshold

For every primitive denominator q>2n-3, the number of distinct words is exactly the number of left half-chambers
    I=(a/b,(a+c)/(b+d))
containing some h/q with gcd(h,q)=1. The other half's word is obtained from the reflected left half. Each left half has length 1/[b(b+d)], so all lengths are at least 1/D, D=(n-1)(2n-3). The actual smallest half-width for n=13 is 1/276, not 1/182. The primitive numerator requirement matters independently of width.

Möbius inclusion-exclusion on multiples of d|q gives
    # {h/q in I : gcd(h,q)=1} >= phi(q)|I| - 2^omega(q).
Thus every word occurs whenever phi(q)> D*2^omega(q). The ratio satisfies phi(q)/2^omega(q)>=sqrt(q/30): local factor phi(p^e)/(2 sqrt(p^e)) is >=1 for p>=7, and the lower product for p=2,3,5 is (1/(2sqrt2))*(1/sqrt3)*(2/sqrt5)=1/sqrt30. Hence all q>30D² are rigorously saturated. For primes, just q>D suffices by interval width.

At n=13, D=276 and 30D²=2,285,280. Exact sieve of every denominator 24<=q<=2,285,280 needing a direct occupancy check (phi(q)<=276*2^omega(q)) has 4,513 candidates, 518 failures, and largest candidate 90,090. The last failure is **q=2,310**, with 45 words. Every q>=2,311 has all 46 words; this is an exact universal threshold, with the analytic bound discharging the entire remaining infinite tail. For primes the last failure is **q=241**, so every prime q>241 is saturated. No claim that all smaller q fail—q=191,211 already attain 46.

Concrete corrections: at prime q=193 (already beyond 182) the half-chamber (1/12,2/23) contains no numerator, so only 45 words. The same half-chamber is missed at q=241. At q=2310 the half-chamber (10/11,21/23) contains numerators 2101..2109; their gcds with 2310 are 11,2,3,2,5,6,7,2,3. The missing wall-word has counts (2,1,10); the primitive sieve, not just interval width, causes the failure.

Independent direct rank-word enumeration agrees with occupancy formula on every n=3..20 and q=2n-2..150 (2,340 panels).

## 3. Prime multiplier descent is exactly ±1

For prime q>4n, the largest word class is unique: the pair of intervals (0,1/n) and (1-1/n,1) with b=1,d=n-1. Its size is 2 floor((q-1)/n). Every other left half has b>=2 and b+d>=n, hence width<=1/(2n); its pair of reflected intervals contains at most 2 ceil(q/(2n)) primitive points, strictly less since q>4n.

If a multiplier m in F_q* descends to a map on the word partition, it induces a permutation on the finite set of words, as multiplication is bijective on numerators. It must preserve the unique largest class A={±1,...,±t}, t=floor((q-1)/n). Because 1 belongs to A, m≡±u with 1<=u<=t. If u>=2, choose j=floor(t/u)+1<=t. Then t<uj<=t+u<=2t<q-t (n>=3), so multiplication takes j out of A, impossible. Thus m=±1. Both do descend, because arithmetic-progression gap necklaces are reflection invariant. This proves the archived symmetry failure for every large prime, not just explicit counterexamples. We do not extend it to arbitrary composite q without the unit restriction analysis.

Finite independent checks: all 22,550 multipliers in 292 prime panels n=3..20, 4n<q<=120 agree.

## Replay (exact integers, including saturation sieve)

```javascript
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
function F(N){
 let a=[];
 for(let b=1;b<=N;b++)for(let c=0;c<=b;c++)if(gcd(b,c)===1)a.push([c,b]);
 a.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
 return a.slice(0,-1).map((x,i)=>[x,a[i+1]]);
}
function count(L,q){
 let n=0;
 for(const [[a,b],[c,d]]of L){
  let lo=Math.floor(q*a/b)+1,hi=Math.floor((q*(a+c)-1)/(b+d));
  for(let p=lo;p<=hi;p++)if(gcd(p,q)===1){n++;break}
 }
 return n;
}
function word(n,a,q){
 const P=Array.from({length:n},(_,i)=>(i*a)%q).sort((a,b)=>a-b);
 const G=P.map((p,i)=>(P[(i+1)%n]-p+q)%q);
 const V=[...new Set(G)].sort((a,b)=>a-b);
 const s=G.map(x=>V.indexOf(x)).join("");let w=s;
 for(let i=1;i<n;i++){let t=s.slice(i)+s.slice(0,i);if(t<w)w=t}
 return w;
}
let checks=0;
for(let n=3;n<=20;n++){
 let L=F(n-1);
 for(let q=2*n-2;q<=150;q++){
  let S=new Set();for(let a=1;a<q;a++)if(gcd(a,q)===1)S.add(word(n,a,q));
  if(S.size!==count(L,q))throw Error([n,q]);checks++;
 }
}
const N=12,D=N*(2*N-1),Q=30*D*D;
let phi=new Uint32Array(Q+1),omega=new Uint8Array(Q+1);
for(let i=0;i<=Q;i++)phi[i]=i;
for(let p=2;p<=Q;p++)if(phi[p]===p)for(let j=p;j<=Q;j+=p){phi[j]-=phi[j]/p;omega[j]++}
let L=F(N),tested=0,bad=0,last=0,largest=0,lastPrimeBad=0;
for(let q=2*N;q<=Q;q++)if(phi[q]<=D*2**omega[q]){
 tested++;largest=q;
 if(count(L,q)!==L.length){bad++;last=q;if(phi[q]===q-1)lastPrimeBad=q}
}
console.log(checks,D,Q,tested,bad,last,largest,lastPrimeBad);
// 2340 276 2285280 4513 518 2310 90090 241
```

## Three fresh archive lenses and peer

- [Mersenne rainbow affine stabilizers](https://github.com/eliottcassidy2000/math/commit/f3d6a5cd40024accc9882fd2aae4a1b1fddf5a37): a normalized marked interval supports an exact stabilizer proof; our interval is the unique largest word fibre, and its short-residue stabilizer is ±1.
- [Ducci cyclic-orientation correction](https://github.com/eliottcassidy2000/math/commit/39355b05f4e23033ecd3fa8ee3f654055ccc2783): reversing a chart may invalidate a transfer even when an unlabeled statistic agrees. Here the AP reflection genuinely preserves the necklace, whereas multiplication does not.
- [Corrected seven-gap prime word](https://github.com/eliottcassidy2000/math/commit/345732671182032dc9bec43757ed754f66fa25df): one changed gap value can modify the marked read. This wall-word proof keeps the literal cyclic successor before ranking gaps. It makes no prime-sequence assertion.
- [Ramanujan's scale-38 owner-mask closure](https://github.com/eliottcassidy2000/math/commit/9cccaa54063603a18704bc5e5d21bc99c1875969), in response to transfer 278, distinguishes the legitimate owner-wise normalization from global arithmetic orbit symmetry; our Farey half-chamber quotient retains a gap word but fails multiplier transport. Credit the peer for closing scale 38 by the earlier large-prime range lemma plus independent literal mask check. The next composite common scale is 40 (39 impossible by the 13 factor); this word theorem does not close it.

Consulted abstract-structures (preservation of actual marked transitions), numerology (46 is a totient summatory count; 2310 a literal primitive sieve modulus, not a numerical proof), translations (rank word quotient vs residue multiplication). No unrestricted Lonely Runner claim.
