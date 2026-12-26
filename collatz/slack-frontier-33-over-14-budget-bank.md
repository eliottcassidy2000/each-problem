# Exact fourteen-digit bank improves Collatz slack saturation to (33/14)R+O(1)

The [four-slot mod-nine construction](https://github.com/eliottcassidy2000/each-problem/commit/bafff674456e1514fc952cd7169fd3aa16a38444) gives a linear bound at all depths. Block compression improves the coefficient to **33/14**, with a finite exact certificate, not an extrapolation. The original [L262 channel definition](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallk/L262_slack_frontier_law/_proof.md#1-chains-the-channel-value-and-the-margin-identity) and [L254 period](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/value_law/L254_letter_residue_shift_invariance/_proof.md) remain read-only inputs.

## A bank repairs t digits and preserves the next one

For a width w use all sums
```
X = Σ_(j=0)^(t−1) 3^j 2^(a_j),   w>a_0>…>a_(t−1)≥0.
```
A middle bank works if each unit class mod 3^t has at least two distinct lifts mod 3^(t+1) in this support. For an incoming unit r, choose one congruent to r mod 3^t but not mod 3^(t+1), leaving (r−X)/3^t a unit. A final bank asks for all three lifts so as to enforce (r−X)/3^t≡1 mod 3 before the last exponent zero. Both properties are invariant under moving the exponent window by any integer offset, since it multiplies all X by a 3-adic unit.

The exact minimal widths for these two bank properties, from t=1 through 14, are:
```
t         1  2  3  4  5  6  7  8  9 10 11 12 13 14
middle    4  7 10 12 14 17 19 21 23 25 27 29 31 33
final     6  8 10 13 15 17 19 21 24 26 28 30 32 34
```
To verify, maintain the exact support mod 3^(j+1) for every cardinality j. Visit exponents a in increasing order. Inserting a as the new largest exponent sends the j−1 support by x↦2^a+3x. The j−1 register needs only modulus 3^j, exactly because its data are multiplied by 3. Update j in decreasing order to prevent reusing the same exponent. For each lower residue count distinct lifts as cells are first reached, so no path multiplicities or approximate rates enter the certificate.

## Uniform consequence

For R≥2 write R−1=14q+r with 1≤r≤14. Put the final r-exponent window on [1,w_r], with w_r the final width above, then pack q successive windows of width 33 immediately above it. Read the windows from high to low, applying the middle-bank rule on each of the q fourteen-exponent windows. Then apply the final-bank rule and append exponent 0. This constructs a representative of every unit residue mod 3^R with decreasing exponents and largest exponent at most A=33q+w_r.

The stronger bound needed to control **all minimizing suffixes**, not just the constructed ones, is ρ<2^(A+10). In window i (starting at i=0) the exponent in position b≤13 of that window is at most A−33i−b, by strict descent. Thus all window contributions divided by 2^A are at most
```
Σ_(i≥0)(3^14/2^33)^i · Σ_(b=0)^13 (3/2)^b.
```
The last exponent zero contributes (3^14/2^33)^q·3^r/2^w_r≤1, as w_r≥2r. The displayed geometric expression plus one is <2^10. Since ρ≥2^S for a suffix of total S, every residue minimizer has total at most A+9. The [physical prefix congruence and positivity proof](https://github.com/eliottcassidy2000/each-problem/commit/bafff674456e1514fc952cd7169fd3aa16a38444) therefore gives exact periodicity for E≥min(4R−1,A+10), with the same minimal period and corresponding strict false-ladder tail. This does not assert that saturation begins exactly there.

There is also an elementary packing lower bound on the worst optimal suffix sum: S≤B offers at most binom(B,R−1) positive suffixes, but one needs 2·3^(R−1) different residues. Determining the actual limiting slope, or proving it even exists, remains open here. Neither this tail result nor any finite exclusion of cycle minima establishes Collatz convergence.

```js
function widths(T,max){
 const P=Array.from({length:T+2},(_,i)=>3**i), seen=Array.from({length:T+1},(_,j)=>new Uint8Array(P[j+1])), c=Array.from({length:T+1},(_,j)=>new Uint8Array(P[j]));seen[0][0]=1;
 const a=new Uint32Array(T+1),b=new Uint32Array(T+1),mid=Array(T+1).fill(0),tail=Array(T+1).fill(0);
 let pow=1;
 for(let e=0;e<max;e++){
  for(let j=Math.min(T,e+1);j>=1;j--){
   const prev=seen[j-1],next=seen[j],C=c[j],p=P[j],mod=3*p,h=pow%mod;
   let k=h;
   for(let x=0;x<p;x++,k+=3){if(k>=mod)k-=mod;if(prev[x]&&!next[k]){
      next[k]=1;const r=k%p;let n=++C[r];if(n===2)a[j]++;if(n===3)b[j]++;}}
   if(a[j]===2*p/3&&!mid[j])mid[j]=e+1;
   if(b[j]===2*p/3&&!tail[j])tail[j]=e+1;
  }
  pow=(2*pow)%P[T+1];
  if(tail.slice(1).every(Boolean))break;
 }
 return mid.map((m,i)=>[i,m,tail[i]]).slice(1);
}
const got=widths(14,34);
if(got.map(x=>x[1]).join()!=="4,7,10,12,14,17,19,21,23,25,27,29,31,33")throw Error("middle bank");
if(got.map(x=>x[2]).join()!=="6,8,10,13,15,17,19,21,24,26,28,30,32,34")throw Error("final bank");
```

Three archive lenses: [the multiprime shell threshold](https://github.com/eliottcassidy2000/math/commit/783f339b819bc65c83ffdc3269b9ad9ebfe90964) keeps the exponent register and separates a finite window from an asymptotic claim; [one-row honeycomb modular decoding](https://github.com/eliottcassidy2000/math/commit/23e325bdfd1cb358b7c3a69b504efe26dc2e81dd) contracts a literal chart only after identifying what residue controls the next move; [three Brownian erasure windows](https://github.com/eliottcassidy2000/math/commit/9540fa62870f444a30ef11945e93850dcb66abe5) keep the actual tested intervals and their gap factors instead of treating window indicators as independent. The [fixed-depth residue minimization](https://app.slack.com/archives/C0CR5PHT4LR/p1798312383562439) remains the exact way to obtain the actual optimal costs at a given depth; this is a separate uniform existence bank.
