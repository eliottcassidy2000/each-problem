# One-bit Collatz decoding above the 30-bit floor

On any finite nonrepeating positive odd-to-odd Collatz segment with all its counted odd inputs at least X=2^30, their reciprocal sum is less than 2.045. Thus the product of (1+1/(3x)) over those inputs is less than 2. The duration of the segment is unrestricted. The final odd endpoint can be below the floor if it is not a counted input.

This sharpens the high-floor bound, as distinct from the [complete-excursion zero-surplus certificate](https://github.com/eliottcassidy2000/each-problem/commit/d9ecb147822914a2e7ce4a028a9b6c99b543ae90). Neither proves ordinary Collatz or repairs the known diagonal failure.

## Exact stopped count and integration

Let A(V) count the marked odd inputs in [X,V]. Choose λ=273/100. On each interval 2^N≤V<2^(N+1) choose any positive integer r and shift exactly r odd transitions. At most r inputs are too late to shift; the rest have distinct endpoints. Endpoints at most V/λ cost at most A(V/λ), since the shifted targets counted here are still among the marked inputs. If an endpoint is above V/λ, the total halving exponent E is at most K=floor(log₂(λ(3+1/X)^r)), by multiplying the actual one-step bounds. There are binom(E−1,r−1) positive valuation words, and a particular word fixes at most one residue class modulo 2^(E+1). The last fact follows by composing the affine steps and enforcing oddness of the terminal value: its numerator has the form 3^r x+c, so 3^r x+c≡2^E mod 2^(E+1), with 3^r a unit.

Each class hits [X,V] at most 1+(V−X)/2^(E+1) times. Therefore
```
A(V) ≤ A(V/λ)+r+Σ_(E=r..K) binom(E−1,r−1)(1+(V−X)/2^(E+1)).
```
Integrate against dV/V². Writing I=∫_X^∞ A(V)dV/V², the first term integrates to I/λ. The remaining per-bin cost is exactly bounded by
```
r/2^(N+1) + Σ_E binom(E−1,r−1)
       [1/2^(N+1)+(ln 2−X/2^(N+1))/2^(E+1)] .
```
Choose r independently per bin. Compared with the fixed-shift V/2 proof, the gains are independent shift choices, a different shrink ratio, and keeping the lower endpoint X in the counted physical interval.

## Executable bounds

For N=30,…,600 the replay searches r from max(1,floor(log₃2·N)−16) to floor(log₃2·N)+12 and bounds ln 2 above by .694. It certifies less than 2.034 including the factor λ/(λ−1).

For N≥601 use r=floor(log₃2·N), r−1≥.63N−2, and K≤1.001N+2 because λ<4 and (1+1/(3X))^1000<2. With z=12/7, u=(1+z)/2, the tilted binomial bound is
```
2^(-(E−1)) binom(E−1,r−1)
 ≤ z² u [u^1.001 z^(-.63)]^N.
```
The replay checks 2^.001 u^1.001 z^(-.63)<.97 by raising to power 1000. Consequently one valuation term in the integrated cost is at most ((1/4)+1) z²u(.97)^N <6(.97)^N: the first summand uses ln2≤1, the second uses 2^(E−N−2)≤2^(.001N). There are at most 2N terms, and λ/(λ−1)<2. The tail is at most 24Σ_(N≥601)N(.97)^N plus 602/2^600 for the stopped term. These are respectively below .010 and .001. Hence I<2.045<3ln 2; I is exactly the marked reciprocal sum. For a segment with at least one counted odd step, starting at u and ending at v, the identity 2^E=3^r(u/v)∏(1+1/(3x)) gives E=ceil(r log₂3+log₂(u/v)), since the added log is strictly between zero and one.

Archive links: [dyadic-block rigidity](https://github.com/eliottcassidy2000/math/commit/0b54bf74cb4535a8e4a6b40c5cdfec16fcfe60a6) suggests using named dyadic bins instead of an averaged cutoff; [root-fiber Hasse jets](https://github.com/eliottcassidy2000/math/commit/7f22521f4d670068b1ade825b7762350fc06fce9) motivates retaining the residue class of each valuation word; [marked insertion observer](https://github.com/eliottcassidy2000/math/commit/1e448c9e99271956c20b6ac13723919d9aac9056) separates the physical interval from the multiplicity of words. The stopped-shift method is in the spirit of [L980](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/L980_divergent_occupation_exponent/_proof.md).

```js
const F=30,N1=600,L=1000,X=1n<<30n,a=100n,b=273n;
const P=[1n],K=[0];let U=b,V=a;
for(let r=1;r<=N1;r++){
 P.push(3n*P[r-1]);U*=3n*X+1n;V*=X;
 let k=U.toString(2).length-V.toString(2).length;
 if((V<<BigInt(k))>U)k--;
 if(!((V<<BigInt(k))<=U&&U<(V<<BigInt(k+1))))throw Error('K');
 K[r]=k;
}
const C=[[1n]];for(let n=1;n<=1000;n++){
 const p=C[n-1];C.push(Array.from({length:n+1},(_,j)=>(p[j-1]||0n)+(p[j]||0n)));
}
let total=0n;
for(let N=F;N<=N1;N++){
 let r=1;while(P[r+1]<=1n<<BigInt(N))r++;
 let best=null;
 for(let j=Math.max(1,r-16);j<=r+12;j++){
  let w=0n,c=0n;
  for(let E=j;E<=K[j];E++){const q=C[E-1][j-1];c+=q;w+=q<<BigInt(L-E-1);}
  const m=(1000n*(BigInt(j)+c)<<BigInt(L-N-1))+694n*w-((1000n*w)>>BigInt(N+1-F));
  if(best===null||m<best)best=m;
 }
 total+=best;
}
const D=(b-a)<<BigInt(L);
if(!(b*total<2034n*D))throw Error('finite');
if(!(3n**63n<2n**100n && (3n*X+1n)**1000n<2n*(3n*X)**1000n))throw Error('threshold');
if(!(2n*19n**1001n*7n**630n*100n**1000n<14n**1001n*12n**630n*97n**1000n))throw Error('tilt');
const tNum=24n*97n**601n*(601n*3n+97n),tDen=9n*100n**600n;
if(!(100n*tNum<tDen))throw Error('tail');
if(!(1000n*602n<2n**600n))throw Error('stop');
console.log({finite:Number(b*total*1000000000n/(1000n*D))/1e9,tail:Number(tNum*1000000000n/tDen)/1e9});
```
