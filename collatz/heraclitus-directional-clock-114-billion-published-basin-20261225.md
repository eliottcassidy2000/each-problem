# Conditional 114,208,327,604-shortcut directional clock exclusion using the published basin

The preceding independent [22,743-shortcut certificate](https://github.com/eliottcassidy2000/each-problem/commit/364b3f5a52518a72dc4da22dbcb5258424f71551) used our own 91-million-start verification, following Hadamard and Lagrange. If instead we use the published computation of David Barina, [Improved verification limit for the convergence of the Collatz conjecture](https://link.springer.com/article/10.1007/s11227-025-07337-0), J. Supercomput. 81 (2025), article 810, the same physical argument leaps five millionfold in clock horizon. The paper's Section 6 reports verification through 2^71. Its actual method, read in Sections 3 and 4, uses trailing-zero and trailing-one runs, affine dyadic-cylinder descent via the split between low and high bits, smaller-predecessor reduction modulo powers of three, and independent distributed work units with integer-overflow handling and recorded checksums. This is the external published finite basin result, **not a computation independently rerun here**. Conservatively take B=2^71−1. All subsequent arithmetic is independently checked below. The original smaller locally replayed bound stays distinct.

**Conditional theorem on that basin computation.** Any adjacent positive starting pair x,x+1 with adjacent endpoints after two expanding shortcut words of lengths at most H=114,208,327,604, whenever the lower-slope leg is not convergent to 1, must have equal affine slopes, hence equal odd counts and lengths. In particular any such pair of potentially nonconvergent legs has equal clocks. No claim about arbitrary long contacts or actual occurrence of a counterexample.

## 1. Directional physical constraint

In shifted coordinate u+1, odd steps contribute exactly 3/2 and even steps 1/2 multiplied by 1+1/(u+1). If the slopes differ, write their separation in natural log as |Λ|=|a ln2−b ln3| for positive a,b, except for axis/opposite-sign differences, all of which have log separation ≥ln2 and are trivially excluded. Both words expand and have positive length and at least one odd step, so a,b<H. The lower leg's log correction must pay the separation up to at most 2/(B+1), by adjacency at input and output. Every even departure on the lower nonconvergent leg has u≥2(B+1). The actual count of even departures is ≤E(h_L)=h_L−floor(h_L ln2/ln3)−1.

If Λ<0 then 3^b>2^a and the higher-slope leg occupies the larger h, so h_L≤H−a; if Λ>0 simply h_L≤H. Put r=H−a when Λ<0 and r=H otherwise. Necessary:
    |Λ| ≤ 2/(B+1)+E(r)/(2B+3).
This is the same directional inequality as before, now using exact natural logs rather than relative power-distance δ. A zero-length expanding leg is impossible, which gives the strict a,b<H filter.

## 2. Avoid enumerating 114 billion clocks

Take q=10,439,860,591 and p=6,586,818,670 (a convergent for ln2/ln3; only coprimality and the evaluated gap are used). Write λ0=q ln2−p ln3>0 and D=q b−p a∈Z. Then the exact determinant identity says
    qΛ=aλ0−D ln3.
For a,b≤H0=200,000,000,000 every affordable pair obeys
    |D|≤[H0 λ0 + q (2/(B+1)+E(H0)/(2B+3))]/ln3 <2.
Thus only D=−1,0,1. For each D, the congruence a≡−D p^(-1) mod q enumerates all possible pairs, b=(pa+D)/q. There are only 58 positive pairs in these three rails under H0. Of these, only four pass the generous absolute log-gap test at H0:
|a|b|cost shift (subtract from H)|
|--:|--:|--:|
|10439860591|6586818670|0|
|93328606422|58883794651|93328606422|
|103768467013|65470613321|103768467013|
|114208327604|72057431991|0|

The exact directional inequalities fail for all viable candidates at H=114208327604, while H+1 permits the last listed pair in this necessary test (E=42,150,895,613). This only marks the first failure of this relaxation, **not a surviving physical pair**. It differs from the simple minimum log-gap minimizer because the favorable sign imposes the extra a-step budget loss.

## 3. Full exact rational replay

Enclose ln2 and ln3 by the 150-term positive atanh sums at denominators 3 and 2, respectively: for d≥2, ln((d+1)/(d−1))=2Σ_{j≥0}d^(−2j−1)/(2j+1). The omitted tail ≤2/[301 d^299(d²−1)]. With S=10^75 use integer floors and charge at most 150 scaled units for all rounding. Every floor for E and every sign and binding inequality is independently interval-certified. No enormous powers or floating logarithms needed.

```js
const S=10n**75n;
function ln(d){
 let lo=0n;
 for(let j=0n;j<150n;j++)lo+=2n*S/((2n*j+1n)*d**(2n*j+1n));
 let den=301n*d**299n*(d*d-1n);
 return [lo,lo+150n+(2n*S+den-1n)/den]
}
const [al,au]=ln(3n),[bl,bu]=ln(2n),B=(1n<<71n)-1n;
const H0=200000000000n,q=10439860591n,p=6586818670n;
function E(h){if(h<=0n)return 0n;let lo=h*al/bu,hi=h*au/bl;if(lo!==hi)throw Error("floor");return h-lo-1n}
let l0=q*al-p*bu,l1=q*au-p*bl;if(l0<=0n)throw Error("sign");
let num0=2n*(2n*B+3n)+E(H0)*(B+1n),den=(B+1n)*(2n*B+3n);
if(num0*S>=al*den)throw Error("axis");
let Dcap=(H0*l1*den+q*num0*S)/(bl*den);
if(Dcap!==1n)throw Error("rail cap");
function eg(a,b){if(!b)return[a,1n,0n];let[g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
let[g,inv]=eg(p,q);if(g!==1n)throw Error("not coprime");
let mod=x=>(x%q+q)%q,cand=[],raw=0;
for(let D=-Dcap;D<=Dcap;D++){
 for(let a=mod(-D*inv);a<=H0;a+=q){
  let b=(p*a+D)/q;if(a<=0n||b<=0n||b>H0)continue;raw++;
  let lo=a*al-b*bu,hi=a*au-b*bl;
  if(lo<=0n&&hi>=0n)throw Error("sign");
  let L=lo>0n?lo:-hi,U=lo>0n?hi:-lo;
  if(L*den>num0*S)continue;
  cand.push({a,b,shift:lo<0n?a:0n,L,U})
 }
}
function fails(H){
 let out=[];
 for(let c of cand)if(c.a<H&&c.b<H){
  let num=2n*(2n*B+3n)+E(H-c.shift)*(B+1n);
  if(c.L*den<=num*S){
   if(c.U*den>num*S)throw Error("uncertain");
   out.push([String(c.a),String(c.b)])
  }
 }
 return out
}
let lo=0n,hi=H0;
while(lo+1n<hi){let H=(hi+lo)/2n;if(fails(H).length)hi=H;else lo=H}
console.log(raw,cand.map(c=>[String(c.a),String(c.b),String(c.shift)]),String(lo),String(hi),fails(hi))
```

Exact output raw=58, four candidates as above, lo=114208327604, hi=114208327605, first relaxed survivor [114208327604,72057431991].

Archive roots read: [all-gap Farey binomial sieve](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/binomial_ratio_three_farey_sieve_all_gaps_20261210.md) uses a nonzero integer cross determinant to narrow a shrinking slope window; [unbounded Haar-forest real bursts](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/haar_forest_unbounded_real_doubling_bursts_20261210.md) warns that fixed finite conductors do not control real growth; [Farey–Mandelbrot Collatz angle dictionary](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/farey_mandelbrot_20261019_collatz_angles_and_cross_conjecture_dictionary.md) distinguishes balanced symbolic cycles from actual positive arithmetic orbits. This proof uses physical basin, directional sign, and an exact integer determinant, not a new unbounded convergence proof. A next structural goal is to exclude the one remaining low-duration-difference rail by actual reciprocal heights rather than just their common minimum.
