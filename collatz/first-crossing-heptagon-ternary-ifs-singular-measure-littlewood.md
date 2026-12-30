# Exact first-crossing contracting IFS and a singular seven-debt phase measure

Continuation of the [algebraic first-crossing tariff](https://github.com/eliottcassidy2000/proven-conjectures/commit/41e623ef20ff36844c4168425df0d312bc7dfae0) and [actual sparse cursor-birth owner](https://github.com/eliottcassidy2000/proven-conjectures/commit/11afbf8c2d0eb00afcecd931152cfe162b526f4c). This gives a genuine ternary symbolic geometry in place of an analogy with a hyperbolic heptagon. It is a measure-theoretic result about the first-crossing ensemble, not a claim that actual divergent natural orbits follow a random law.

Let W be all finite reverse words of positive integer exponents whose debt D_j=7j−4K_j≤0 for all proper prefixes and whose final debt D=7m−4K lies in {1,2,3}. Prefix-free property is literal. Give w probability p_w=2^{-K(w)}/q, where q=sum 2^{-K}=0.8091410707267... as proved. For unit targets and unit sources, the weighted inverse operator L has exact normalized unit-Haar identity
[
\int Lf\,dμ=q\int f\,dμ\quad(f≥0).
]
For a fixed word the legal target cylinder has Haar mass 3^{-m} in Z3; inverse affine map sends it bijectively onto Z3, with normalization of both unit measures by3/2 and source-unit restriction. Multiplying by gain3^m/2^K makes its integrated contribution 2^{-K}∫f dμ. Tonelli yields the identity. In particular ∫L^j1=q^j; no positive-Haar-measure nonzero invariant supercritical subsolution Lf≥(1+δ)f of finite integral exists. This is stronger than a scalar averaged row bound but still permits exceptional zero-measure sets such as possible real no-return roots.

The normalized dual process is an explicit contracting iterated function system. For each w, reverse the exponent list to get the forward affine map
[
\phi_w(u)= (3^m u+B_w)/2^K .
]
Here B_w is the positive odd-word carry (sum of powers of3 and2 from iteration), a unit mod3, so φ_w maps all 3-adic units to units and contracts distances by3^{-m}. The law of first-crossing words p_w is exactly the dual choice law, since ∫g Lf =Σ_w 2^{-K}∫f(u)g(φ_w(u))dμ(u). Independent choices of these contractions converge (compose from outside inward) to a probability measure ν on the 3-adic units, regardless of starting unit. This ν is stationary for the normalized dual operator.

## Exponential length tail and entropy

Let r=25/26 and t=1017/1000. Exact integer comparison t <2r³−r⁷ holds:
1017·26⁷ <1000(2·25³·26⁴−25⁷).
The process t^j r^{-D_j} is a nonnegative supermartingale because E[r^{-X}]=1/(2r³−r⁷) for increments X=7−4K_i, Pr(K_i=k)=2^{-k}. At first crossing D≥1, so optional stopping at τ∧N and Fatou give E[t^τ;τ<∞]≤r. This proves finite expected word length and entropy, also a depth-marked version of the exact operator L1 identity. At M=1200, the omitted unnormalized tail of q is at most r t^{−(M+1)}, that of A=Σ m 2^{-K} at most r(M+1)t^{−(M+1)} (m t^{−m} decreases for m≥1201), and that of B=Σ D 2^{-K} at most 3r t^{−(M+1)}.

The exact prefix DP below gives rigorous brackets .809<q<.810, 2.865<A<2.866, 2.053<B<2.054. The word entropy H=-Σ p_w log p_w equals log q+((7A−B)/(4q))log2; expected contracted ternary depth is A/q. A standard elementary covering by typical independent word sequences gives
[
\dim_H(ν)\le\frac{q\log q+(7A−B)\log2/4}{A\log3}<0.945.
]
For the cover, by the strong law a typical list of N chosen words has total depth at least N(E[m]−δ) and probability at least exp(−N(H+δ)); there are at most exp(N(H+δ)) such lists. Their image cylinders have diameters at most3^{-N(E[m]−δ)}. For any exponent above the displayed entropy ratio choose δ small and cover a full-measure set by the union for large N; the sum of the corresponding Hausdorff contents tends to zero. Overlaps can only improve the upper bound. The numerical strict inequality is already implied by log q≤q−1, q≤.810, log2<.694 and log3>1.098 (e.g. elementary atanh series): the numerator is at most −.1539+.694(7·2.866−2.053)/4, denominator at least2.865·1.098, ratio<.945 by exact rational comparison. Thus ν is singular with respect to ternary Haar measure. This is Hausdorff dimension of the probability measure, not of its entire topological support, and not a statement that the natural-integer no-return set is empty.

Exact prefix DP, finite and independent of any floating approximation:
```js
const M=1200,Kmax=Math.floor((7*M-1)/4),den=1n<<BigInt(Kmax);
let prev=Array(Kmax+1).fill(0n);prev[0]=1n;
let q=0n,A=0n,B=0n;
for(let m=1;m<=M;m++){
 let next=Array(Kmax+1).fill(0n),sum=0n;
 for(let k=1;k<=Kmax;k++){
  sum+=prev[k-1];let d=7*m-4*k;
  if(d>0){if(d<=3){let w=sum<<BigInt(Kmax-k);
     q+=w;A+=w*BigInt(m);B+=w*BigInt(d);
   }else if(sum!==0n)throw Error('overshoot');}
  else next[k]=sum;
 }
 prev=next;
}
const scale=10n**9n, tnum=1017n,tden=1000n,rnum=25n,rden=26n;
if(tnum*rden**7n>=tden*(2n*rnum**3n*rden**4n-rnum**7n))throw Error('tilt');
if(q*scale/den!==809141070n||A*scale/den!==2865572195n||B*scale/den!==2053991207n)throw Error('DP');
const tailNum=rnum*tden**BigInt(M+1)*scale,tailDen=rden*tnum**BigInt(M+1);
if(tailNum>=2n*tailDen||BigInt(M+1)*tailNum>=1863n*tailDen||3n*tailNum>=6n*tailDen)throw Error('tail');
```
No truncation removes a word that could hit by M because cumulative K is increasing and a hit has K≤floor((7M−1)/4). The DP stores exact numbers of noncrossing prefixes; at each step sum over all smaller previous total exponents, then send only the first crossing to the weighted ledger. This is separate from the [first-crossing unit average](https://github.com/eliottcassidy2000/proven-conjectures/commit/41e623ef20ff36844c4168425df0d312bc7dfae0), the real height [barcode](https://github.com/eliottcassidy2000/proven-conjectures/commit/6252f5eafa71879e010bffcead6bb2298d7e3fe4), and the exact [fresh-join family](https://github.com/eliottcassidy2000/proven-conjectures/commit/06257346f8a027bef342b625df7154a6eff49e35). The geometry now has a singular stationary phase law but still needs a real physical-root theorem.