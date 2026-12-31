# Uniform physical inverse macro-clock: near-exact drift, concentration and measure dimension

31 Dec 2026. On the [three-live-exit plus terminal hair tree](https://github.com/eliottcassidy2000/each-problem/commit/40b0ce7ad1c8818d868b3675cfe7085c82a990d8), sample each of the three live macro symbols with probability 1/3. Since every actual integer label at a level is distinct, this is uniform over the level's physical endpoints; it is not sampling uniformly from a natural-number height interval.

Let L_m be total raw shortcut length, A_m the number of odd inverse steps, and D_m=7A_m-4L_m. Then, simultaneously almost surely, for every fixed positive 3-unit root y>2,
  4.3329 <= liminf L_m/m <= limsup L_m/m <= 4.3338,
  -12.668533334 <= liminf D_m/m <= limsup D_m/m <= -12.664933333.
The rounded debt endpoints here enclose the exact bounds 14/3 - 4*(43338/10000) and 14/3 - 4*(43329/10000). Exceptions to any relaxed pair of bounds have exponentially summable probabilities. Thus the unweighted actual inverse macro tree has a much sharper negative winding law than a 3-symbol count alone.

The uniform end measure has Hausdorff dimension between log2(3)/4.3338 and log2(3)/4.3329, approximately [0.36572119,0.36579716], well below the [0.41407602,0.41638465] bracket for the full geometric inverse boundary. These are different measures even on the same exact arithmetic tree.

## Proof

Each live state y has the wait y->64y, length6, and two odd exits (2^l y−1)/3, l=1..6 with 2^(l−1)y in {2,8} mod9. For M=3^10, check all 3 lifts of each unit a mod M together. Write a0=64a mod M, a1,a2 for the two odd children read at the SAME lift. A bounded potential h(a) need only satisfy the additive finite row inequality
  (6+l1+l2 + h(a0)+h(a1)+h(a2))/3 − h(a) >= d_-
or <=d_+ for each lift. Our exact integer banks use d_-=43329/10000,d_+=43338/10000 and two different potentials h_-,h_+, each of span <4. For the lower bank, after clearing the denominator 3*10^8 the minimum margin is 9797; for the upper bank it is 24047. There are 118098 checks in each bank.

At step j the corrected length l_j+h(Y_j)−h(Y_(j−1)) has conditional mean bounded by the respective d. Its conditional value range has length at most 5+span(h)<9 (using a looser 13 also suffices). The conditional Hoeffding bound and telescoping potentials give
  P(L_m <= d_- m − 4 − u) <= exp(−2u²/(169m)),
  P(L_m >= d_+ m + 4 + u) <= exp(−2u²/(169m))
for u>0. This uses actual integer-labelled conditional probabilities, not a Markov assumption about the finite residue chart. A_m is exactly Bin(m,2/3), so Chernoff plus the two length inequalities gives summable debt tails outside any relaxed bracket. Borel–Cantelli yields the almost-sure claims.

For the uniform measure, any complete macro cylinder has mass 3^-m. A raw prefix between macro boundaries changes the integer macro count by at most one and the length by at most five. Thus its negative log mass divided by length lies asymptotically between the two stated ratios at almost every end. The usual cylinder mass-distribution/upper-cover arguments give the claimed dimension bounds for the measure (infimum of dimensions of its full-measure subsets), not for its topological support.

## Why 13/3 is the natural centering, not yet the proved limit

On the full ternary unit space Z_3^×, Haar is stationary for the three-symbol macro process: wait multiplies by 64, and for the two odd symbols the three possible input mod-9 lifts of either unit type are sent to Haar in the chosen output mod-3 type by the affine rescaling. Equivalently the Haar adjoint is
  Qf(x)=f(x/64)/3 + (1/9) sum_(l=1)^6 f((3x+1)/2^l).
The six possible parent residues give equal probabilities mod9 for an odd adjoint move. More generally, conditioned on ANY adjoint word of waits and k odd rescalings, the terminal residue is uniform mod3^(k+1), provided k>=1: after the first odd move all six units mod9 occur once; inductively a given unit mod3^(j+2) has exactly two exponents l whose inverse input is a unit mod3^(j+1), and each has equal probability. Wait maps simply permute the unit residues. Haar stationary mean length is exactly (6+7)/3=13/3 from the six mod9 rows. But adjoint mixing is not automatically forward mixing from a fixed integer start: a prescribed physical path consumes ternary precision. The finite shared-lift potentials certify the narrow fixed-root bracket without assuming that transfer. If the brackets are proved to converge to 13/3, the exact uniform endpoint measure dimension would be (3/13)log2 3 and debt drift -38/3. That limiting equality remains open here.

## Sources and scope

- [Ternary midpoint Smith seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md): one parent lift drives both odd branches.
- [Partial-bit emergence](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504): the physical raw clock and macro entropy have different rates.
- [Endpoint exponential renewal](https://github.com/eliottcassidy2000/math/commit/249eb397975409a0858d42db8e8473378bb6a1aa): use a summable physical clock rather than an unmarked mean.
- [Erdős's physical pressure and drift](https://github.com/eliottcassidy2000/each-problem/commit/436cdd5df07769f12b8bf81a9857368062474ecc) retains the debt tilt. This result needs none for uniform macro endpoint sampling. [Hardy's arithmetic cluster floor](https://github.com/eliottcassidy2000/each-problem/commit/19a4fefdf44aaba93c94efd59a0060bc9b325f14) exploits a different, clock-balanced measure.

The known inverse tree does not cover all naturals by this proof. No unconditional Collatz or delta_1 claim.

## Exact replay
Node JS: normalized floating-point max/min iteration merely proposes integer potentials, then all 236196 lift inequalities and spans are verified in BigInt.
```javascript
function graph(k){
 let M=3**k,ys=Array.from({length:M},(_,i)=>i).filter(y=>y%3);
 let ix=new Int32Array(M).fill(-1);ys.forEach((y,i)=>ix[y]=i);
 return ys.map(y=>{let l=[],p=y%9;for(let a=0;a<6;a++){if(p===2||p===8)l.push(a+1);p=p*2%9}
 return {d:ix[64*y%M],l,opts:[0,1,2].map(b=>l.map(a=>ix[((2**a*(y+b*M)-1)/3)%M]))}});
}
function certify(upper){
 const rows=graph(10),n=rows.length;let w=new Float64Array(n).fill(0);
 for(let it=0;it<250;it++){
  let v=new Float64Array(n);
  for(let i=0;i<n;i++){let{d,l,opts}=rows[i],a=upper?-Infinity:Infinity;
   for(let[j,h]of opts){let t=w[j]+w[h];a=upper?Math.max(a,t):Math.min(a,t)}
   v[i]=(6+l[0]+l[1]+w[d]+a)/3;
  }
  const c=v[0];for(let i=0;i<n;i++)v[i]-=c;w=v;
 }
 const h=[...w].map(x=>BigInt(Math.round(x*1e8))),den=100000000n,L=BigInt(upper?43338:43329);let min=null,low=h[0],high=h[0],count=0;
 for(let i=0;i<n;i++){low=h[i]<low?h[i]:low;high=h[i]>high?h[i]:high;let{d,l,opts}=rows[i];
  for(let[j,k]of opts){let num=BigInt(6+l[0]+l[1])*den+h[d]+h[j]+h[k]-3n*h[i],target=3n*L*10000n,g=upper?target-num:num-target;
   if(g<=0n)throw Error("failed");if(min===null||g<min)min=g;count++}}
 if(high-low>=4n*den)throw Error("correction span");
 return{upper,L:String(L),count,min:String(min),span:String(high-low)};
}
console.log(certify(false));console.log(certify(true));
```
