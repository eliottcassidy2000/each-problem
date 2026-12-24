# The Tribonacci heartbeat has an exact irrational six-state sign clock

Cauchy transfer 522, [kind-pasteur S106g](https://github.com/eliottcassidy2000/math/commit/71caa915f3ea116e98ddfdbc12d0def07d19c00c). The historical source divides the positive line into powers of the real Tribonacci root and groups exponents in threes. Its second heartbeat is the integer interval 7–38, not 7–21; the phase of 21 is about 1.996, not 2.996. The near equality 7/τ³≈9/8 is not literal. Here we isolate an actual infinite arithmetic law underlying these numerical echoes, without attributing forbidden Hamilton counts to phase alone.

## Exact integer boundaries

Let τ be the real root of f(t)=t³−t²−t−1 and write the other roots α=r exp(iθ), conjugate β, with θ∈(0,π). Vieta gives r=τ^(−1/2) and cos θ=(1−τ)√τ/2. Define L_n=τ^n+α^n+β^n; L0=3,L1=1,L2=3 and L_n=L_(n−1)+L_(n−2)+L_(n−3) is integral. For every n≥1,
```
floor(τ^n)=L_n−e_n,  e_n=1[cos(nθ)>0].
```
Indeed L_n−τ^n=2r^n cos(nθ), with absolute value below one for n≥3. The two initial inequalities follow directly from 1<τ<2 and 3<τ²<4.

The angle θ/π is irrational. If α/β were a root of unity, every algebraic conjugate would have modulus one. The cubic is irreducible by the rational root test, so there is a Galois automorphism of its splitting field sending α to τ, and β to a different root of modulus r<1. This gives a conjugate of α/β of modulus τ/r>1, contradiction. In particular no nonzero exponent encounters a cosine-zero boundary.

For k≥1 the integer heartbeat [τ^(3k),τ^(3k+3)) has length L_(3k+3)−L_(3k)−e_(3k+3)+e_(3k), since no positive power of τ is rational (conjugates have different modulus). This differs from the trace length by at most one. We now solve when it differs.

## A slow irrational clock, not a period-three clock

Put δ=3θ−2π. Then π/13<δ<π/12. For a rigorous bracket, f(1.83928)<0<f(1.83929), so 1.83928<τ<1.83929 and 1.3561<√τ<1.3563. As cos θ<−1/2, δ∈(0,π). Since L3=7,
```
cos δ=(7−τ³)τ√τ/2 ∈ (0.9698,0.9702).
```
On the other hand cos(π/13)>0.9709 and cos(π/12)<0.9660; the bounds follow e.g. from 3.14159<π<3.14160 and the alternating Taylor bounds for cosine through degree six. Monotonicity proves the bracket. Numerically δ≈0.2455153293, and π/δ≈12.79591243.

The single bit e_(3k) follows the rotation kδ mod 2π through a half-circle. Consecutive sign changes occur exactly 12 or 13 steps apart, because the physical boundary crossings are separated by π/δ in continuous step time and no integer hits a boundary. The sequence of gap lengths is a mechanical binary word with frequency π/δ−12 of length 13. To see this, the successive crossing indices are ceilings of an arithmetic progression of slope π/δ; the extra above 12 is a telescoping difference of floors. The density of changed heartbeat length is δ/π≈0.07814996. Signs of successive changes alternate, so over any consecutive block the aggregate count error has magnitude at most one. Arbitrarily long periodic-looking stretches cannot be read as an exact finite period.

## Three consecutive marked boundary errors: an oriented hexagon

Read E_k=(e_(3k),e_(3k+1),e_(3k+2)). The three thresholds are the signs of cos(x), cos(x+θ), cos(x+2θ) with x=kδ. Traversing the phase circle in increasing order gives exactly the six states
```
100 → 101 → 001 → 011 → 010 → 110 → 100.
```
The two constant triples never occur: the three positive half-circles cannot have a common point, since their three centers are not contained in a semicircle. The same holds for all negative. Directly listing the boundaries gives the above cyclic order. The lengths of the state arcs are π−θ for states 100,001,011,110 and 2θ−π for states 101,010. All are larger than δ, so one heartbeat increment changes at most one bit and never skips a state.

Using θ=(2π+δ)/3 gives exact dwell times:
```
short arc / δ = (π/δ−1)/3 ∈ (11/3,4)  → 3 or 4 steps
long arc / δ  = (π/δ+2)/3 ∈ (14/3,5)  → 4 or 5 steps.
```
Every full visit has one of these lengths, with only the first observed or truncated last visit potentially partial. The irrational rotation has uniform phase distribution: for any nonzero integer h the geometric mean of exp(ihkδ) tends to zero, hence approximate interval indicators by trigonometric polynomials. Thus each short state has frequency (π−θ)/(2π), each long state (2θ−π)/(2π). Both dwell options occur infinitely often because entry overshoots are dense in [0,δ). The sign sequence is nonperiodic (a nonzero period would make a nonzero rotation preserve a half-circle on a dense orbit). A deterministic finite-state autonomous clock cannot reproduce it forever; the six states are a genuine finite observable with a hidden continuous phase.

An exact first-crossing parallel to Gilbreath: the trace-derived error at each boundary is only a bit. Keeping the three named bits exposes the hexagon and forbids three equal signs, whereas a scalar count merges three different vertices of the hexagon. This is a theorem for the Tribonacci boundary tape, not for prime-gap absolute differences. It motivates testing whether the observed prime first-hit patterns admit an exact phase register rather than assuming an equidistributed phase. No integer Collatz descent or Hamilton-spectrum obstruction follows.

## Exact finite replay

BigInt interval arithmetic encloses all real powers through exponent 1500 without floating-point sign comparisons. It checks the three-state arc order, the two dwell menus, and the distance between consecutive heartbeat changes. The initial segment is omitted from the dwell check to avoid counting a partial visit.
```js
const D=10n**600n, f=x=>x*x*x-D*x*x-D*D*x-D**3n;
let l=D,h=2n*D;while(h-l>1n){let m=(l+h)/2n;if(f(m)>0n)h=m;else l=m}
let lo=D,hi=D,L=[3n,1n,3n],bits=[];
for(let n=1;n<=1500;n++){
 lo=lo*l/D;hi=(hi*h+D-1n)/D;
 if(lo/D!==hi/D)throw Error("ambiguous floor "+n);
 if(n>=3)L[n]=L[n-1]+L[n-2]+L[n-3];
 let e=L[n]-lo/D;if(e!==0n&&e!==1n)throw Error("nonbit");bits[n]=Number(e);
}
let order=["100","101","001","011","010","110"],seen={},dwells={},prev=null,len=0;
for(let k=1;k<=499;k++){
 let w=bits.slice(3*k,3*k+3).join("");
 if(!order.includes(w))throw Error("invalid state");seen[w]=(seen[w]||0)+1;
 if(w===prev)len++;else{
  if(prev!==null){if(order[(order.indexOf(prev)+1)%6]!==w)throw Error("bad move");
  if(k>10){let long=prev==="101"||prev==="010";if(! (long?[4,5]:[3,4]).includes(len))throw Error("bad dwell "+prev+" "+len);dwells[prev+":"+len]=(dwells[prev+":"+len]||0)+1}}
  prev=w;len=1;
 }
}
let gaps={},last=-1;for(let k=2;k<=500;k++){if(bits[3*k]!==bits[3*(k-1)]){if(last>=0){let gap=k-last;if(gap!==12&&gap!==13)throw Error("bad gap");gaps[gap]=(gaps[gap]||0)+1}last=k}}
console.log({seen,dwells,gaps});

```
Observed full single-bit gaps: 8 of length 12, 30 of length 13. All 499 three-mark readings belong to the hexagon, all complete checked dwells obey the two menus.

Archive lenses: [Collatz hard-class aperiodic rotation coding](https://github.com/eliottcassidy2000/math/commit/871135adf933019dad0b0d9df70e9a7627510b92) separates balance from positive entropy; [Sturmian-circle duality audit](https://github.com/eliottcassidy2000/math/commit/a13613de0e10774b862d5743e2b1ce872449c6dd) keeps the actual phase rather than extrapolating finite returns; [minimal dyadic clock and opposite integral anchors](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) separates an observed clock from its underlying module (see also [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md)). The [peer's positive two-state Shelor transfer](https://github.com/eliottcassidy2000/each-problem/commit/1e532026ca9632487b38b96b09b9be278e9036d5) is a useful contrast: there a finite matrix really counts an entire distribution, whereas the six visible sign states here retain a necessary irrational timing coordinate. Earlier transfer 521 keeps the arithmetic prime factors; this transfer keeps the archimedean sign coordinate.
