# Ordered CRT clock strata and the coupled even-modulus doubling transfer (opus S701)

[Actual reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-clock-leaks-are-prime-torsion-s701.md). This sharpens the source's clock-torsion observation by giving exact finite grid classifications, not a proof of continuous LRC.

## 1. Exact torsion visibility
For N and a residue v, the full list of reduced-denominator clocks D|N, D>1 at which v is invisible is exactly the divisor downset of gcd(v,N). The complete bank fails at a grid tick t/N with reduced denominator D=N/gcd(t,N) at threshold 1/N iff some v is divisible by D. If none is, every nonzero centered phase has clearance ≥1/D≥1/N. Consequently the exact count of safe full-grid ticks is
`Σ_{D|N,D>1} φ(D) 1[no v divisible by D]`.
A prime-power p^a factor has socle n/p, divisible by p for a≥2; its controlling prime-power clock is p^a, not p. Being zero at a prime clock and being supported on a prime-torsion subgroup are different statements. The set of residues invisible at all prime clocks is multiples of rad N; for squarefree N it consists only of zero. But **different** runners may defeat different prime-power clocks, even while the full grid succeeds: for N=14 a bank containing 2 and 7 but no multiple of 14 blocks the two prime clocks without blocking t=1/14. Thus the union of individual leaks is not the same as a common missing witness.

The exact threshold 2/N blocker formula of [S700](https://github.com/eliottcassidy2000/proven-conjectures/commit/2526c2c6800b4b61e68dac80c9fe28bcdd1de6f3) extends to even N≥4: unit speeds kill exactly ±inverse unit ticks, nonunit products cannot hit ±1, and all proper-denominator strata are covered iff every prime p|N has a chosen speed with gcd(N,v)=N/p. This includes the p=2 critical singleton residue N/2. At threshold 3/N the even modulus introduces a genuinely coupled two-sheet register.

## 2. Coupled doubling cycles for N=2M, M odd≥3
For speed subsets of {1,…,N−1}, threshold 3/N means bad residues 0,±1,±2. Set H=φ(M)/2, L=least l≥1 with 2^l≡±1 mod M, and x=2z+z² (one or both physical residues in a folded slot). Let T be the three-state matrix
```
   O E B (destination)
O  x x x²
E  0 x x²
B  x x x²
```
with B meaning both types. Define
`A(z)=(tr T^L)^(H/L)+z(2x+x²)^H`.
For composite M the exact full-grid blocker polynomial is
`A(z) ∏_{p|M}[(1+z)^(p−1)−1] · (1+z)^(N−2−4H−Σ_{p|M}(p−1))`.
For prime M the formula instead is
`A(z)−(1+z)x^H`.

**Proof.** Unit ticks modulo N identify bijectively with unit residues modulo M, preserving antipodal pairs. For each folded class a there are two types of speed slots, each with two physical residues. Type O consists of odd unit speeds with inverse a modulo M. Type E consists of even speeds v=2b with b unit modulo M and inverse a. A unit folded tick a is killed exactly by O(a) or E(a): odd products cannot be ±2, even products cannot be ±1, and all other speeds cannot produce either. Thus every top slot needs O or E selected.

Ticks t=2u with u unit modulo M constitute the gcd-two stratum. Such a tick is forbidden by O(u), E(2u), or the speed M (which kills this whole stratum by zero product). Without M, these bottom constraints mean along the doubling cycle that an E-only slot cannot be followed by an O-only slot. States O,E,B carry weights x,x,x²; trace T^L counts their cyclic assignments with the exact forbidden transition. Every doubling orbit has length L. With M selected (weight z) the bottom constraints vanish, leaving independent nonempty top slots of weight 2x+x². This gives A(z).

For ticks with gcd(t,N)≥3, only zero product is possible because all nonzero products are multiples of at least three. Since M is odd, each such gcd has an odd prime factor. Taking t=p for each p|M forces a speed of gcd N/p, and these suffice for all remaining strata. If M composite the critical gcd N/p buckets have p−1 residues each and are disjoint from O,E,M; all other residues are optional. This gives the product and leftover exponent above. If M prime, the only critical gcd category is gcd2, precisely the E pool itself. We must retain at least one E. Remove the all-O assignment x^H from both branches of A, yielding the prime case. This distinguishes a true shared category from an independent CRT condition.

The minimum number of speeds blocking the entire grid is H+ω(M) for composite M and H for prime M. At minimum the speed M is absent and each top slot has exactly one physical residue; the bottom transition rule forces all O or all E on each cycle. Hence minimum-size multiplicity is 2^(H/L)·2^H·∏_{p|M}(p−1) for composite M and (2^(H/L)−1)·2^H for prime M. For N=14, H=L=3, the all-E choice supplies the minimum of three speed residues, with eight minimizing subsets; the unit and gcd-two sheets really couple across order 7. These are discrete blockages at the higher threshold 3/14, not failures of the ordinary 1/14 conjecture.

## 3. Exact validation
Exhaust all 139,808 subsets for N=6,10,14,18. Every coefficient of the transfer polynomial agrees with direct physical grid tests. Values (N,H,L,min size, coefficient at z^(M−1)) are
(6,1,1,1,7), (10,2,2,2,109), (14,3,3,3,1379), (18,3,3,4,13450).

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const add=(a,b)=>{let c=new Array(Math.max(a.length,b.length)).fill(0n);a.forEach((v,i)=>c[i]+=v);b.forEach((v,i)=>c[i]+=v);return c};
const mul=(a,b)=>{if(!a.length||!b.length)return [];let c=new Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
const pow=(a,n)=>{let c=[1n];for(let i=0;i<n;i++)c=mul(c,a);return c};
const matmul=(A,B)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>[0,1,2].reduce((s,k)=>add(s,mul(A[i][k],B[k][j])),[])));
for(let M of [3,5,7,9]){
 let N=2*M,phi=0;for(let t=1;t<M;t++)if(gcd(t,M)===1)phi++;
 let H=phi/2,L=1,u=2%M;while(u!==1&&u!==M-1){u=u*2%M;L++}
 let x=[0n,2n,1n],y=mul(x,x),T=[[x,x,y],[[],x,y],[x,x,y]];
 let P=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>i===j?[1n]:[]));
 for(let i=0;i<L;i++)P=matmul(P,T);
 let trace=add(add(P[0][0],P[1][1]),P[2][2]);
 let A=add(pow(trace,H/L),mul([0n,1n],pow(add(add(x,x),y),H)));
 let ps=[];for(let p=2,t=M;p<=t;p++)if(t%p===0){ps.push(p);while(t%p===0)t/=p}
 if(ps[0]===M)A=add(A,mul([-1n,-1n],pow(x,H)));
 else {let left=N-2-4*H;for(let p of ps){let b=pow([1n,1n],p-1);b[0]=0n;A=mul(A,b);left-=p-1}A=mul(A,pow([1n,1n],left))}
 let h=new Array(N).fill(0n),bad=[];
 for(let v=1;v<N;v++){let F=0;for(let t=0;t<N;t++){let r=v*t%N;if(Math.min(r,N-r)<3)F|=1<<t}bad.push(F)}
 for(let mask=0;mask<1<<(N-1);mask++){let c=0,F=0;for(let v=0;v<N-1;v++)if(mask>>v&1){F|=bad[v];c++}if(F===(1<<N)-1)h[c]++}
 if(h.some((v,i)=>v!==(A[i]||0n)))throw Error(M);
}
```

Three archive lenses: [corrected skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [Toda's two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). The [two-outlier exact CRT joint read](https://github.com/eliottcassidy2000/each-problem/commit/a7fdcf2a61b1a8bf666a443848eee54a1d937041) likewise distinguishes common slots from an independent product. The odd prime-power part can be analyzed without claiming a global CRT reduction of continuous LRC.
