# S161: dyadic equidistribution of actual two-apex Boolean edge jumps, with exact mod-8 recurrence

Status: proved all depths for the actual marked Boolean source family (not uniformly over unmarked isomorphism classes). Source [S161 WEDGE_CENTERS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session161_source_matching_20261103/lattice/WEDGE_CENTERS.md), and [G1 geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/apex_wedge_constructor_20261103/GEOMETRY.md). S161 computes binary-center obstructions and the exact parity histogram. Here use the finite-width physical interaction to obtain uniform mixing at all powers of 2, and a minimal exact order-30 recurrence at the next depth. No exact integer-spectrum or global Chan–Pak claim.

## 1. The native wedge, not Smith coordinates

For m base vertices, choose two Boolean apex words w,u, and D=H(T+)−H(T−) when their mutual arc changes. From G1, J=D/2 is the integer

 J=Σ_i b_i (u_i−w_i)+Σ_(j≥i+2)2^(j−i−2)(w_i u_j−u_i w_j),
 b_i=2^max(0,m−2−i).

We sample the two words independently and uniformly; either all their bits are free or both first bits are 1 and both last bits 0 (strong chart). The number of consecutive free pair positions is k=m or k=m−2 respectively. These are literal labelled source graphs. The integer Smith form does not imply uniformity on their Boolean cube.

## 2. All dyadic depths; explicit rate valid even for a growing read width

For e≥1 put M=2^e, B=max(0,1+floor((k−3)/(e+4))) and

 β_M=(10+6 cos(2π/M))/16 =1−(3/8)(1−cos(2π/M)).

Then
 |E exp(2π i a J/M)| ≤ β_M^B   for every a≠0 mod M,

and in particular
 max_r |Pr(J=r mod M)−1/M| ≤ (M−1)β_M^B/M,
 TV(J mod M, uniform) ≤ (M−1)β_M^B/2.

This implies every dyadic residue occurs for sufficiently long actual strong charts. β_M≤exp(−3/M²), so uniformity in total variation holds even with e≤(1/2−ε)log₂ k for any fixed ε>0: B is of order k/(e+4), and the exponent dominates e. This is a distribution of *differences*, not a count-spectrum theorem.

**Proof.** Modulo M, wedge interactions at separation ≥e+2 vanish; the last e+1 linear coefficients are just boundary terms. Choose B blocks consisting of free positions i and i+2, with starting indices spaced e+4 apart. They do not interact with any other chosen block since the smallest interblock separation is e+2. Condition on all bits outside them. In a block, the phase is precisely the coefficient-one determinant w_i u_(i+2)−u_i w_(i+2) plus arbitrary linear coefficients for the four bits and a constant. The two bilinear products use disjoint pairs of bits, so the conditional character average factors as two two-bit averages. Each is the mean of four roots of unity of order dividing M. For a≠0, their mixed derivative is exp(±2π i a/M)≠1, so they cannot all coincide. Any nonconstant multiset of four roots has at least three unequal unordered pairs. Their squared chord distances are at least 2(1−cos(2π/M)). Using |Σ ζ_j|²=16−Σ_(i<j)|ζ_i−ζ_j|², the modulus of each two-bit average is at most sqrt(10+6 cos(2π/M))/4, independently of all conditioned bits. Multiplying yields β_M per block; averaging the outside bits and Fourier inversion prove the bounds. Finally 1−cos(2π/M)=2 sin²(π/M)≥8/M² by concavity of sine on [0,π/2]. No independence of physical arcs beyond independent sampling of the named free bits is assumed.

The distinction from S157 is instructive: a fixed periodic one-apex word has critical ramified fibres, while the genuinely free separated four-bit blocks destroy such a defect in the full **two-apex signed-response** ensemble.

## 3. Exact next-bit histogram: D mod 8 (J mod 4)

For m≥3 let W_m=Σ i^J over unrestricted pairs and G_m the sum over strong guarded pairs. Both are real because swapping the two words negates J. Let N=4^m or 4^(m−2) respectively, and P=Σ (-1)^J, the already established S161 parity transform:
- unrestricted: P=2^m if 4|m, 0 otherwise;
- strong k=m−2≥1: P=2^k t_k, where t_k=0 for k odd, 1 for k≡0 mod4, 4 for k≡2 mod4.

Then the exact histogram of J=0,1,2,3 mod4 is
 ((N+P+2W)/4, (N−P)/4, (N+P−2W)/4, (N−P)/4),
using W_m or G_m as appropriate.

Both character sequences, indexed starting m=3, obey the **same minimal rational recurrence of order 30**. Coefficients c_j in Σ_(j=0)^30 c_j W_(m−j)=0 for m≥33 (also for G) are

1, 6, 26, 88, 272, 736, 1776, 3840, 7696, 14240, 24096, 36480, 51072, 64000, 63488, 0, -253952, -1024000, -3268608, -9338880, -24674304, -58327040, -126091264, -251658240, -465567744, -771751936, -1140850688, -1476395008, -1744830464, -1610612736, -1073741824.

First W entries at m3..10: 4,4,16,−48,−128,400,736,1856.
First G entries: 2,0,20,36,16,32,128,400.
For example guarded m=6 has histogram (86,60,50,60). The parity transform alone cannot predict the sign of the mod-4 asymmetry: unrestricted W_5>0, W_6<0.

**Exact certificate, not extrapolation.** At M=4 only separations 2 and 3 survive. Encode pair x=(w,u) by integer w+2u and det(x,y)=w_x u_y−u_x w_y. A state consists of the last three pairs a,b,c (64 states), carrying a Gaussian integer. Append x with factor i^(det(b,x)+2det(a,x)), then shift to b,c,x. The initial length-three vector has entry i^det(a,c); guard version zeroes entries with a≠3. Final read multiplies by i^(2δ(a)+δ(b)+δ(c)), δ(x)=u_x−w_x, additionally requiring c=0 in the guarded case. This exactly evaluates the physical J (the only surviving b_i at the right edge are 2,1,1).

The following independent reproducible certificate computes the exact Gaussian-integer states and checks the recurrence at 118 successive shifts for each sequence; Cayley–Hamilton over Q(i) implies that checking the first 64 residuals suffices for every later shift, since the residual is itself a read of a fixed vector iterating this 64×64 matrix. Minimality over Q is certified by the determinants of the 30×30 leading Hankel matrices, nonzero mod 1,000,000,007 (248299096 for unrestricted, 257235170 for guarded): a smaller recurrence would force lower rank over Q and the integer determinant would be zero modulo every prime. The checker computes both determinants. This finite linear certificate proves the infinite recurrence, not a sample-based fit.

```js
const C=[1n,6n,26n,88n,272n,736n,1776n,3840n,7696n,14240n,24096n,36480n,51072n,64000n,63488n,0n,-253952n,-1024000n,-3268608n,-9338880n,-24674304n,-58327040n,-126091264n,-251658240n,-465567744n,-771751936n,-1140850688n,-1476395008n,-1744830464n,-1610612736n,-1073741824n];
function det(a,b){return (a&1)*(b>>1)-(a>>1)*(b&1)}
function rot([a,b],k){k=(k%4+4)%4;return k===0?[a,b]:k===1?[-b,a]:k===2?[-a,-b]:[b,-a]}
const delta=a=>(a>>1)-(a&1);
let d=Array.from({length:64},(_,j)=>rot([1n,0n],det(j>>4,j&3)));
let g=d.map((x,j)=>(j>>4)===3?x:[0n,0n]);
function read(d,guard){
 return d.reduce((s,x,j)=>{
  if(guard&&(j&3)!==0)return s;
  let a=j>>4,b=(j>>2)&3,c=j&3,y=rot(x,2*delta(a)+delta(b)+delta(c));
  return [s[0]+y[0],s[1]+y[1]];
 },[0n,0n]);
}
function step(d){
 let e=Array.from({length:64},()=>[0n,0n]);
 for(let j=0;j<64;j++)for(let c=0;c<4;c++){
  let k=((j&15)<<2)|c,y=rot(d[j],det((j>>2)&3,c)+2*det(j>>4,c));
  e[k][0]+=y[0];e[k][1]+=y[1];
 }return e;
}
let W=[],G=[];
for(let m=3;m<=150;m++){
 let x=read(d,false),y=read(g,true);
 if(x[1]||y[1])throw Error("imaginary");
 W.push(x[0]);G.push(y[0]);d=step(d);g=step(g);
}
for(let A of [W,G])for(let j=30;j<A.length;j++)
 if(C.reduce((v,c,i)=>v+c*A[j-i],0n))throw Error("recurrence");
const p=1000000007n,mod=x=>(x%p+p)%p;
function pow(a,n){let r=1n;while(n){if(n&1n)r=r*a%p;a=a*a%p;n>>=1n}return r}
function hankel(A){
 let V=Array.from({length:30},(_,i)=>Array.from({length:30},(_,j)=>mod(A[i+j]))),z=1n;
 for(let i=0;i<30;i++){
  let j=V.findIndex((r,j)=>j>=i&&r[i]);if(j<0)return 0n;
  if(j!==i){[V[i],V[j]]=[V[j],V[i]];z=-z}
  let y=V[i][i];z=mod(z*y);let v=pow(y,p-2n);
  for(j=i+1;j<30;j++){let w=mod(V[j][i]*v);for(let k=i;k<30;k++)V[j][k]=mod(V[j][k]-w*V[i][k])}
 }return z;
}
if(hankel(W)!==248299096n||hankel(G)!==257235170n)throw Error("Hankel");
```

Separate literal endpoint/subset Hamilton DP tested all 5,460 unrestricted pairs m=1..6 against the exact integer wedge J, including guarded subhistograms. Unrestricted m3..6 histograms: (18,16,14,16), (70,60,66,60), (264,256,248,256), (1000,1024,1048,1024). Strong: (2,1,0,1), (8,0,8,0), (26,16,6,16), (86,60,50,60). These finite physical checks verify that the phases refer to D/2 of actual tournament pairs; the all-order wedge identity is inherited from G1.

## 4. Connections

* [S143 cyclic observer rank](https://github.com/eliottcassidy2000/each-problem/commit/75a09251fc4b9db5bdec109d828a714cffb55cec) distinguishes modular rank and actual read state; here integer symplectic full rank does not itself guarantee Boolean uniformity. The four-bit determinant gives the independent mixing proof.
* [S157 ramified clock](https://github.com/eliottcassidy2000/each-problem/commit/c0d5beb46b5294d43593161e8c3de63416cf9792) and [S158 phase-weighted height](https://github.com/eliottcassidy2000/each-problem/commit/347c809e34feab134384587794ba608c77f03ac1) distinguish fixed carrier sublanguage from a genuine free digit ensemble. This theorem samples all free bits, not consecutive primes or a biased height-filtered subensemble.
* The old S161 paired discriminant order d at m=2d+2 is an exact integral interaction obstruction; its binary shadow survives in P but disappears in the growing-chart histogram. The mod-8 recurrence retains the boundary phase invisible to the parity read.
* Peer [S130 signed mirror packing](https://github.com/eliottcassidy2000/each-problem/blob/main/chan-pak/s130-signed-mirror-packing-and-mod32.md) similarly requires mixed constraints beyond pairwise legality. Here overlapping signed determinants have finite interaction width; conditional disjoint-block averaging uses their actual geometry, not an unjustified independence assertion.

Next: sharpen the rate for a growing modulus via a block optimization, or impose a height cutoff and examine whether uniformity survives. No absolute count matching, prime-sign independence, or Gilbreath proof follows from an unbiased Boolean ensemble.
