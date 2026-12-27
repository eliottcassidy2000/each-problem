# Full first-hit Collatz port product below 469/200

For every proper positive accelerated Collatz excursion up to its first 1, the product P=∏(1+1/(3x)), over its odd preterminal inputs, is less than 469/200. The total odd reciprocal charge is less than 2.556. This sharpens the [port <3 certificate](https://github.com/eliottcassidy2000/each-problem/commit/5a667cf8a51fb177ddac1c4d965b41478df10441). It does not repair the known diagonal failure or assert convergence.

## Sieve in the integrated physical interval

Stop the prefix at the first entry at or below X=2^24 in shortcut time. Count the prefix's odd inputs by A(V) for X≤x≤V; they are distinct. In each dyadic band [2^N,2^(N+1)) choose a positive r, and set λ=307/100. Shifting r odd visits loses at most r terminal inputs. Endpoints at or below V/λ inject into A(V/λ). For endpoints above V/λ, an input of a positive valuation word of sum E has E≤K=floor(log₂(λ(3+1/X)^r)), from the actual multiplicative cap at odd inputs above X. Each word occupies one residue modulo 2^(E+1), and there are binom(E−1,r−1) words.

There is at most one odd input divisible by 3 in the full orbit. The samples of a fixed word in [X,V] form a progression of step 2^(E+1), coprime to 3. If there are R samples, at most (2R+2)/3 are 3-units. As R≤1+(V−X)/2^(E+1), the bound within each word is 4/3+2(V−X)/(3·2^(E+1)). Hence
```
A(V) ≤ A(V/λ)+r+1+
  Σ_(E=r..K) binom(E−1,r−1) [4/3+2(V−X)/(3·2^(E+1))].
```
The +1 pays for the one possible initial nonunit. Integrate first against dV/V² as in the [30-bit decoder](https://github.com/eliottcassidy2000/each-problem/commit/48da1e9f76b0d67d288cb687784789589922db20). If I is the total prefix reciprocal charge, the recursive term integrates to I/λ. The remaining cost for band N is
```
(r+1)/2^(N+1)
 + Σ_E binom(E−1,r−1) [
   (4/3)/2^(N+1) +(2/3)(ln2−X/2^(N+1))/2^(E+1)].
```
The new gain is applying the 3-unit sieve to the length of the physical interval *before* integrating, with a separate rounding tariff and an optimized choice of r in each band. It is not a second charge on the same residue family.

## Finite and infinite bounds

Use ln2<.694 and choose r from [max(1,floor(N log₃2)−16), floor(N log₃2)+12] on each N=24,…,600. The exact integer replay gives a total contribution (including λ/(λ−1)) less than 1.8598. For N≥601 use the unsieved estimate, with no +1 exception required, r=floor(N log₃2), K≤1.001N+2. The same rational tilt as in the 30-bit argument applies because λ<4 and (1+1/(3X))^1000<2. In detail, put z=12/7 and u=(1+z)/2. Then r−1≥.63N−2 and normalized binomial mass is at most z²u[u^1.001 z^(−.63)]^N; 2^.001 u^1.001 z^(−.63)<.97. After accounting for the at most 2N terms, both contributions in the integral, and λ/(λ−1)<2, the infinite binomial tail is bounded by 24Σ_(N≥601)N(.97)^N<.006, and the stopped contribution is <.000001. Both are tested with exact integers.

The [independently replayed low suffix](https://github.com/eliottcassidy2000/each-problem/commit/d9ecb147822914a2e7ce4a028a9b6c99b543ae90) costs less than .690, including any later high revisit. Thus the complete charge is <1.8598+.006+.000001+.690<2.556. The atanh series proves 3 ln(469/200)>2.556 by the first nine positive terms; the exact comparison is in the replay. Then ln P≤Σ1/(3x) gives the claim.

For E=2ℓ, the starting odd u is exactly (4/3)^ℓ/P. So if u<t(ℓ)=(4/3)^ℓ/2, the diagonal alias must lie in ((400/469)t(ℓ), t(ℓ)), sharpening the former interval (2t(ℓ)/3,t(ℓ)). There is no asserted existence or exclusion within the remaining interval.

Archive analogies: the [shifted-cube wheel carry](https://github.com/eliottcassidy2000/math/commit/0cfd40eeac8c5755736765f54ba4f07fccae45f3) keeps the local sieve distinct from a global count; the [two phase discriminant clocks](https://github.com/eliottcassidy2000/math/commit/d81105a618adf79dda2caa95d93d7b5949399025) suggest separating the shift and halving budgets; the [slab root-weight clock](https://github.com/eliottcassidy2000/math/commit/fdef9558f068e5369d3b88f09f575a5a9573eae5) treats the physical slab before aggregating over scales.

```js
const F=24,N1=600,L=1000,X=1n<<24n,a=100n,b=307n;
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
  const m=((3000n*(BigInt(j)+1n)+4000n*c)<<BigInt(L-N-1))+1388n*w-((2000n*w)>>BigInt(N+1-F));
  if(best===null||m<best)best=m;
 }
 total+=best;
}
const D=3n*(b-a)<<BigInt(L);
if(!(10n*b*total<18598n*D))throw Error('finite');
if(!(3n**63n<2n**100n && (3n*X+1n)**1000n<2n*(3n*X)**1000n))throw Error('threshold');
if(!(2n*19n**1001n*7n**630n*100n**1000n<14n**1001n*12n**630n*97n**1000n))throw Error('tilt');
const tNum=24n*97n**601n*(601n*3n+97n),tDen=9n*100n**600n;
if(!(1000n*tNum<6n*tDen))throw Error('tail');
if(!(1000000n*602n<2n**600n))throw Error('stop');
let lnum=0n,lden=1n;
for(let j=0n;j<9n;j++){const k=2n*j+1n, p=6n*269n**k, q=k*669n**k;lnum=lnum*q+p*lden;lden*=q;}
if(!(1000n*lnum>2556n*lden))throw Error('log comparison');
console.log({finite:Number(b*total*1000000000n/(1000n*D))/1e9,tail:Number(tNum*1000000000n/tDen)/1e9});
```
