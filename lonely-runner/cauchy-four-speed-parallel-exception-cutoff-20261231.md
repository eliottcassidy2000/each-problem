# Four-speed zero-measure cutoff: 18,966,528

Combining [Erdős's affine plane floor](https://github.com/eliottcassidy2000/each-problem/commit/cae09abecad0de92297b0929218cb9d1c1245fe1) with Hadamard's positive-smoothing argument (Slack 1798702643.601579) and the classical three-moving-speed quarter-threshold theorem gives a sharper finite height cutoff for all primitive positive four-speed zero-measure sets at threshold 1/5. This is a finite reduction, not the actual finite census.

Let D=168. Use J=|sum_{j=0}^{84} exp(2pi i jt)|^4/409445. The nonnegative normalized Jackson kernel has Fourier support [-D,D]. As in Hadamard's argument, Q=integral ||t||J(t) dt=1/4-2S/pi^2, where S=sum_{k odd,1<=k<=167} Jhat(k)/k². The exact rational calculation below, using pi<355/113 and Jhat(k)=sum a_i a_(i+k)/409445 with a=(1,2,...,85,...,2,1), gives Q<1/400 (rational upper ≈.00247937518637).

For the product of the four safe indicators and its separately convolved version, the expectation changes by at most 8Q under any torus measure with uniform coordinate marginals: one shifted indicator differs in L1 by at most twice circular shift distance. Compare the physical orbit to Haar measure on the connected subtorus H defined by the saturation of the integer span of all its relations in [-D,D]^4. The smoothed products agree exactly by Fourier orthogonality; both measures have uniform coordinate marginals since the positive speed orbit belongs to H. Thus the total comparison costs at most 16Q<1/25.

If dim H>=2 and no direction includes three coordinate forms, the affine floor >=1/25 applies on every necessary reference fiber. For dim H=2 this is exactly Erdős's result, for higher rank use a rational two-plane preserving all nonzero forms and every independent pair, then integrate over translates; no triple was parallel before or after the generic restriction. Therefore actual safe mass is strictly positive.

The remaining rank-two reference case has three parallel coordinate forms and the fourth independent. Rename those parallel sites a,b,c, last d. The entire relation space of H is supported on the first three coordinates, and contains two independent integer relations with coefficients bounded by D. The primitive triple (a/g,b/g,c/g) with g=gcd(a,b,c) equals the primitive cross product of these two vectors up to sign; hence its maximum <=2D².

If g>=2, use a strict safe interval of the normalized triple at threshold 1/5 (there is a closed witness at 1/4 by the three-speed theorem, so a whole neighborhood qualifies at 1/5). Over each parameter s in that interval, physical t=(s+j)/g, j=0,...,g-1, produces a uniform fourth-coordinate g-grid because gcd(d,g)=1 by full primitivity. Any such grid has at least one point strictly safe: its safe interval has length 3/5>1/g. Thus the four-speed safe mass is positive.

If g=1, the same quarter-threshold witness furnishes an open interval of length 1/(10 max(a,b,c)) on which the first three speeds are all strictly safe at 1/5, by Lipschitz continuity. A connected interval of length larger than 2/(5d) cannot be entirely contained in the fourth speed's bad intervals. Therefore zero safe mass forces d<=4 max(a,b,c)<=8D²=225792. This treats the only branch for which the all-plane floor was 3/140 rather than 1/25 without paying that smaller constant in the Fourier cutoff.

Finally dim H=1 entails three independent row relations with entries <=D. Their integer cofactor vector is proportional to the primitive speed vector; each 3x3 minor is at most 4D³ by multilinearity and the exact maximum determinant 4 for a 3x3 matrix with entries in [-1,1] (at sign vertices subtract first row from others, yielding a bound 4; or enumerate 512 sign matrices). Thus all primitive zero-measure four-speed sets have height <=4*168³=18,966,528, a substantial improvement on 123,836,576. The special three-parallel reference branch has its own much smaller height bound above. No claim about the sharp positive measure gap or computational feasibility of a naive scan.

Exact arithmetic check (JavaScript BigInt):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
const L=85,a=Array.from({length:2*L-1},(_,i)=>BigInt(Math.min(i+1,2*L-1-i)));
const z=a.reduce((s,x)=>s+x*x,0n);if(z!==409445n)throw Error("normalization");
let n=0n,d=1n;
for(let k=1;k<a.length;k+=2){
 let p=0n;for(let i=0;i+k<a.length;i++)p+=a[i]*a[i+k];
 let b=z*BigInt(k*k);n=n*b+p*d;d*=b;let g=gcd(n,d);n/=g;d/=g;
}
const N=355n*355n*d-8n*113n*113n*n,den=4n*355n*355n*d;
if(!(400n*N<den))throw Error("Q");
```
