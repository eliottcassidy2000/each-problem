# Opus S60 transfer: Paley loses global H but wins every radial shell mean at 19 and 23

Historical source https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397. Its hoped-for Schur-concavity across all p≡3 mod4 fails at 19 and 23; the center is not a global optimizer. The exact competing phenomenon is a spherical-shell mean maximum in the Boolean skew-set cube, not monotonic spectral dispersion.

**Result.** At p=19 and 23, Paley has strictly larger H than the mean H on every nontrivial Hamming shell centered at its sign vector, excluding distance 0 and antipodal converse at distance d. Hence every nontrivial exchangeable random flip of the d coordinates strictly decreases expected H at Paley (unless supported only on no flips or full converse). Some specific orientations in the same shells nevertheless beat Paley. At p19 distance3 contains the unique maximizing multiplier orbit, but its mean loses; at p23 the interval maximum lies on distance4 and winning boards already occur at distance2. This distinguishes adversarial from exchangeable random displacement.

Exact shell data and Walsh numerators (integer data, d=(p−1)/2):
```json
[
  {
    "n": 19,
    "shells": [
      {
        "count": 1,
        "sum": "1172695746915",
        "max": "1172695746915"
      },
      {
        "count": 9,
        "sum": "10474637414247",
        "max": "1163848601583"
      },
      {
        "count": 36,
        "sum": "42010021332954",
        "max": "1170808019243"
      },
      {
        "count": 84,
        "sum": "98140633625970",
        "max": "1184212824763"
      },
      {
        "count": 126,
        "sum": "147104294658048",
        "max": "1178609421219"
      },
      {
        "count": 126,
        "sum": "147104294658048",
        "max": "1178609421219"
      },
      {
        "count": 84,
        "sum": "98140633625970",
        "max": "1184212824763"
      },
      {
        "count": 36,
        "sum": "42010021332954",
        "max": "1170808019243"
      },
      {
        "count": 9,
        "sum": "10474637414247",
        "max": "1163848601583"
      },
      {
        "count": 1,
        "sum": "1172695746915",
        "max": "1172695746915"
      }
    ],
    "W": [
      "597804565556268",
      "0",
      "-1254425589360",
      "0",
      "92510883720",
      "0",
      "3848971035024",
      "0",
      "-71399465172",
      "0"
    ],
    "den": "512"
  },
  {
    "n": 23,
    "shells": [
      {
        "count": 1,
        "sum": "15760206976379349",
        "max": "15760206976379349"
      },
      {
        "count": 11,
        "sum": "172568419165226623",
        "max": "15688038105929693"
      },
      {
        "count": 55,
        "sum": "864387109066118759",
        "max": "15787685481385981"
      },
      {
        "count": 165,
        "sum": "2595819839496709067",
        "max": "15940720065516957"
      },
      {
        "count": 330,
        "sum": "5187811889182401292",
        "max": "16011537490557279"
      },
      {
        "count": 462,
        "sum": "7255276255866327524",
        "max": "15826644871026833"
      },
      {
        "count": 462,
        "sum": "7255276255866327524",
        "max": "15826644871026833"
      },
      {
        "count": 330,
        "sum": "5187811889182401292",
        "max": "16011537490557279"
      },
      {
        "count": 165,
        "sum": "2595819839496709067",
        "max": "15940720065516957"
      },
      {
        "count": 55,
        "sum": "864387109066118759",
        "max": "15787685481385981"
      },
      {
        "count": 11,
        "sum": "172568419165226623",
        "max": "15688038105929693"
      },
      {
        "count": 1,
        "sum": "15760206976379349",
        "max": "15760206976379349"
      }
    ],
    "W": [
      "32183247439506325228",
      "0",
      "73213669405953956",
      "0",
      "-272883745359726600",
      "0",
      "294330160430045960",
      "0",
      "-1036600184282916",
      "0",
      "32963826591124",
      "0"
    ],
    "den": "2048"
  }
]
```
At p19, numerators of H(P)−shell mean (denominator binom(9,r)) for r=1,2,3,4 are 79624307988,207025555986,365809114890,655369453242. At p23 the numerators for r=1..5 are 793857574946216,2424274634745436,4614311605883518,13056413022783878,25939367220931714. Converse symmetry gives the other shells. Strict positivity proves the exchangeable-noise statement.

## Exact Walsh explanation
For sign vector v of Paley put W_k(v)=Σ_{|J|=k} Ĥ(J)v_J. For distance r, Σ_{|J|=k} x_J v_J is Krawtchouk polynomial K_k(r)=Σ_j(−1)^j binom(r,j)binom(d−r,k−j). Therefore W_k=2^(−d)Σ_r K_k(r)Σ_{x:dist(x,v)=r}H(x). These are W numerators in the JSON. For p19 W2 is negative but W6 strongly positive; at 23 W2 becomes positive and W4 strongly negative while W6 remains positive. All odd grades vanish by converse symmetry. Thus quadratic sign alone does not classify the actual local landscape. Under independent flips of rate ε, noise expectation is Σ_k(1−2ε)^k W_k. Exact shell signs prove strict loss for 0<ε<1 without a truncated Hessian.

Every Paley centered spectrum has equal nontrivial Q's, so every other spectrum majorizes it. At p19 and p23 both higher and lower H boards occur in the same ordered comparison with Paley, hence H is neither Schur-concave nor Schur-convex on the physical family. The shell result is a different stability notion.

## Reproducibility
Order19 values independently recomputed in transfer 424; order23 values use all 94 pinned integer orbit values in https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/04-computation/experiments/tournament_pseudoprimes_20261021/circ_23.out. Audited against the 94-class landscape in the October archive; arithmetic uses BigInt. 
```javascript
function orbitKey(n,S){let z=Infinity;for(let a=1;a<n;a++){let m=0;for(let s of S)m|=1<<((a*s)%n);z=Math.min(z,m)}return z}
function radial(n,data){let d=(n-1)/2,M=new Map(data.map(x=>[orbitKey(n,x.S),BigInt(x.H)])),Q=new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n)),v=Array.from({length:d},(_,i)=>Q.has(i+1)?1:-1);let shells=Array.from({length:d+1},()=>({count:0,sum:0n,max:0n}));for(let m=0;m<1<<d;m++){let x=Array.from({length:d},(_,i)=>m>>i&1?-1:1),r=x.filter((a,i)=>a!==v[i]).length,S=x.map((a,i)=>a===1?i+1:n-i-1),H=M.get(orbitKey(n,S));let a=shells[r];a.count++;a.sum+=H;a.max=H>a.max?H:a.max}function b(n,k){if(k<0||k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x}let W=Array.from({length:d+1},(_,k)=>shells.reduce((z,a,r)=>z+a.sum*Array.from({length:k+1},(_,j)=>(j%2?-1n:1n)*b(r,j)*b(d-r,k-j)).reduce((a,b)=>a+b,0n),0n));return{n,shells:shells.map(x=>({count:x.count,sum:String(x.sum),max:String(x.max)})),W:W.map(String),den:String(1<<d)}}
```
Invoke radial(n,rows) with elements {S:[steps],H:decimal string} from these orbit tables; every named word is read.

Three archive lenses: S60 Parseval simplex, S58 sign-changing Walsh eigenvalue, and October physical quotient-landscape census. This is a precise probabilistic replacement for the failed Schur-concavity heuristic, not an unrestricted proof for all primes or Chan–Pak.
