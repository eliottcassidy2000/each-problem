# The ternary weighted reset has square-root onset

The [six-channel weighted theorem](https://github.com/eliottcassidy2000/each-problem/blob/a5e658bd410807b72e65c0fda9a300498c1cf7a0/gilbreath/ramified-weighted-wheel-mod-nine-six-channel-transfer.md) makes the eventual cost for D=3^a exactly the wheel-9 cost, with phase modulo 18. Its sufficient onset 2D+15 can be replaced by an asymptotically sharp leading term:
```
T(D)=2 sqrt(3D)+O(1).
```
Here T(D) is the least threshold such that the complete named weighted matrix equals the lifted six-channel table at **every** length at least T(D). This is about charges for nonunit labels, not actual-prime occurrence.

## Clean splice of length O(sqrt D)

Let M=D/3 and H=D/9. On a length L divisible by 18, between core states that coincide modulo 9, begin with a fixed clean reference path returning to the input modulo 9. For example, take any consistent clean word for nine steps followed by its negative for nine steps, and concatenate such 18-step blocks. The mod-3 cycle reverses forced signs after nine steps, and the opposing phase contributions cancel at modulus 9. This works at any starting clock c. All clean alternatives can independently flip the signs at steps with h_i=c+i=3j. There are K=L/3 of them, with consecutive integers j. Relative to the reference path the changes are
```
delta g /3                         = Σ ±2j     mod M,
(delta y −(c+L+1) delta g)/9        = Σ ∓2j²    mod H.
```
These formulas follow by summing final-gap contributions and final-label contributions h_i(L−i+1), then eliminating the common linear term. To use ordinary subset moments rather than signed subset moments, one can freely set the reference signs to all minus on the free slots while keeping the forced signs unchanged. The new reference still has gap unchanged mod 3 and y−(c+L+1)g unchanged mod 9 relative to the original reference: each changed free slot contributes multiples of 3 and 9 respectively. It need not return modulo 9 in the gap coordinate. Thus the right-hand sides can be taken with uniform +2j and −2j², and still supply every required endpoint correction.

By the [centered reserved-trades theorem](https://github.com/eliottcassidy2000/math/blob/9da898f637e9c48c726105b7de2331c3130c596f/research/gilbreath-wheel-reset-bounded-additive-overhead.md), all first and second subset moments mod M are available in an arbitrary consecutive interval of length 2√M+O(1). Choose any lift of the target second moment from H to M. The bound holds at every larger K because the extra positions can be left unflipped. Hence a splice of length 3K divisible by 18 needs only 2√(3D)+O(1) steps.

For any full length n choose the reduced optimal word of length n₀∈[15,32] congruent to n mod 18 with a core visit, as in the six-channel theorem. Lift its prefix forward and suffix backward. At the splice the two endpoints coincide modulo 9, because phase and signs of the prefix/suffix are the same modulo 9 and the delay n−n₀ is a multiple of 18. The short clean splice gives equality with the projected lower bound at all lengths beyond the claimed scale. The old sharp maximum charges (four for unit endpoints and five overall) are unchanged.

## Matching lower scale

Take a full length L divisible by 18 with the free-j interval centered around zero; the starting phase can be chosen to attain this. Every zero-charge path between projected core endpoints stays on the recurrent mod-3 cycle (a path leaving and returning would make its other vertices recurrent). Thus only the free slots can change the terminal gap relative to a reference path. At most floor(K²/4)+1 gap residues modulo M are available. The projected table at this phase requires zero charge to reach every high gap in the same mod-3 lane, with the corresponding label invariant mod 9. Therefore K≥2√(M−1). Taking the first multiple of 18 at or above any universal onset loses at most a fixed additive amount. This proves the sharp leading scale for T(D), not the exact least additive constant.

One can also apply the [signed-square shell obstruction](https://github.com/eliottcassidy2000/math/blob/155c35ad243b2e622340e5f9653e30af0bf42ed0/research/gilbreath-wheel-hard-gap-missing-square-label-bands.md) to a unique hard gap in the free-j interval. If S=floor(K²/4) and M−1≤S≤2M−2, let x=S−M+1. Its signed-square label bound B(x) must be at least H rather than M, because the live coordinate is the higher label digit modulo H. This refines the necessary slack without treating the factor as a prime.

## Exact sufficient onsets

For each start of the free-j interval, update the Boolean subset-moment table in Z/M × Z/H and keep the maximum filling time k*. Then n≥15+18 ceil(k*/6) guarantees a large enough legal splice at every phase. The replay gives:
```
D              27   81   243  729
k*              7   12    20   33
sufficient n   51   51    87  123
old bound      69  177   501 1473
```
For D=9, use the exact original onset 15. The displayed upper bounds for larger D are not claimed sharp; they come from forcing both a short optimal reduced path and a separate splice. A direct min-cost transfer check compares 700,569 named endpoints at the displayed bounds and nearby lengths on D=27,81,243 to their projected costs.

```js
function kStar(M){
 const H=M/3,N=M*H;
 let max=0,hard=[];
 for(let s=0;s<M;s++){
  let A=new Uint8Array(N),B=new Uint8Array(N),count=1,n=0;A[0]=1;
  while(count<N){
   const x=(s+(++n))%M,y=x*x%H;B.set(A);
   for(let u=0;u<M;u++)for(let v=0;v<H;v++)if(A[u*H+v]){
    const k=((u+x)%M)*H+(v+y)%H;
    if(!B[k]){B[k]=1;count++;}
   }
   [A,B]=[B,A];
   if(n>M+8)throw Error("not onto");
  }
  if(n>max){max=n;hard=[];}if(n===max)hard.push(s);
 }
 return [3*M,max,15+18*Math.ceil(max/6),hard];
}
const out=[3,9,27,81,243].map(kStar);
console.log(out);
```

```js
function costs(D,c,g,y,n){
 const N=D*D;let A=new Uint8Array(N),B=new Uint8Array(N);A.fill(250);A[g*D+y]=0;
 for(let i=1;i<=n;i++){
  B.fill(250);const h=(c+i)%D;
  for(let state=0;state<N;state++)if(A[state]<250){
   const x=(state/D)|0,z=state%D;
   for(const q of [(x+h)%D,(x-h+D)%D]){
    const v=(z+q)%D,j=q*D+v;
    B[j]=Math.min(B[j],A[state]+(v%3===0));
   }
  }
  [A,B]=[B,A];
 }
 return A;
}
let tests=0;
for(const [D,L,J] of [[27,51,34],[81,51,22],[243,87,9]]){
 for(let j=0;j<J;j++){
  const c=(11*j+3)%D,g=(13*j+7)%D,y=(17*j+4)%D,n=L+j%7;
  const A=costs(D,c,g,y,n),B=costs(9,c,g%9,y%9,n);
  for(let k=0;k<A.length;k++){
   if(A[k]!==B[(((k/D)|0)%9)*9+(k%D)%9])throw Error([D,c,g,y,n,k]);
   tests++;
  }
 }
}
console.log(tests);
```

## Archive transfers

- [Sixty-phase AP deficit](https://github.com/eliottcassidy2000/math/blob/9da898f637e9c48c726105b7de2331c3130c596f/01-canon/theorems/THM-4038-ap-deficit-holonomic-sixty-phase-law.md): separating a finite phase from the unbounded counter suggests delaying the suffix by an exact phase multiple, rather than merely choosing a large delay.
- [Consecutive three-slot factorial detector](https://github.com/eliottcassidy2000/math/blob/9da898f637e9c48c726105b7de2331c3130c596f/01-canon/theorems/THM-2812-consecutive-three-slot-factorial-moment-six-detection.md): the consecutive support condition carries the proof. Here the free clocks really are consecutive **after** dividing by three, which lets the reserved-trade theorem apply exactly.
- [Berggren Boolean clock](https://github.com/eliottcassidy2000/math/blob/9da898f637e9c48c726105b7de2331c3130c596f/01-canon/theorems/THM-3364-cyclotomic-boolean-clocks-berggren-t4-xor-and-crt-phase.md): local reset bits are phase-marked even when an aggregate only sees a recurrence. Here the free signs are usable bits, but the fixed mod-3 signs cannot be reassigned independently of the global clock.

This shortens a single ternary-wheel splice. It does not align its signs with other prime wheels or prove the anchored Gilbreath wall.
