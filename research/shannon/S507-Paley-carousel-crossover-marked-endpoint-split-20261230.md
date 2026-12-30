# Transfer 507 — marked endpoint analysis of the Paley/carousel crossover

Read [opus 2026-03-12 S58](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4). The archived exact H counts at p=19 are independently confirmed. The composition model requires p distinct partial sums including zero, *not* final sum zero; final sum zero would repeat the starting vertex. Abstract spectral local maximization does not imply actual Hamilton optimization (see the archived cospectral nine-site theta witness, [exact founder pair](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613)).

For a circulant T on Z/n with signed connection set S let P_j count Hamilton paths from 0 to j. Then H=nΣP_j. Closing the path by j→0 gives a directed Hamilton cycle, counted exactly once when fixed start vertex is 0; so c_n=Σ_{j∉S,j≠0}P_j. The unclosable count is nΣ_{j∈S}P_j. This gives a physical difference ledger, not tr(A^n)/n with repeat contamination.

Independent fixed-start subset DP:
```json
[
  {
    "p": 7,
    "Paley": [
      3,
      24
    ],
    "interval": [
      8,
      17
    ],
    "endpointPaley": [
      1,
      1,
      8,
      1,
      8,
      8
    ],
    "endpointInterval": [
      3,
      3,
      2,
      5,
      7,
      5
    ]
  },
  {
    "p": 11,
    "Paley": [
      3140,
      5505
    ],
    "interval": [
      3348,
      5109
    ],
    "endpointPaley": [
      628,
      1101,
      628,
      628,
      628,
      1101,
      1101,
      1101,
      628,
      1101
    ],
    "endpointInterval": [
      731,
      707,
      683,
      647,
      580,
      943,
      1019,
      1079,
      1055,
      1013
    ]
  },
  {
    "p": 19,
    "Paley": [
      27362064852,
      34358763933
    ],
    "interval": [
      27485634292,
      34841356485
    ],
    "endpointPaley": [
      3040229428,
      3817640437,
      3817640437,
      3040229428,
      3040229428,
      3040229428,
      3040229428,
      3817640437,
      3040229428,
      3817640437,
      3040229428,
      3817640437,
      3817640437,
      3817640437,
      3817640437,
      3040229428,
      3040229428,
      3817640437
    ],
    "endpointInterval": [
      3217341083,
      3170882603,
      3130258227,
      3093643003,
      3058732419,
      3022800715,
      2982664563,
      2934646591,
      2874665088,
      3679916235,
      3758826739,
      3831636831,
      3891497239,
      3931947887,
      3949639175,
      3947421119,
      3933124167,
      3917347093
    ]
  }
]
```
For p=7 interval beats Paley in unclosable paths by 35 but loses 49 closable, net −14. At p=11 it gains 2,288 unclosable and loses 4,356 closable, net −2,068. At p=19 it gains 2,347,819,360 unclosable and 9,169,258,488 closable, net 11,517,077,848. Thus *the named return sector accounts for most of the sign reversal*, while the unclosable sector favors interval already at seven and eleven. This cannot be read from one aggregate spectral spread; each exact endpoint is named.

## Exact endpoint reflection parity

For every odd n, the involution on paths 0→j sending a word to its reverse followed by x↦j−x preserves the directed path and endpoints. Its fixed paths have midpoint j/2 and one vertex per pair reflected around that midpoint before the midpoint. Their translated half-word begins with −j/2 relative to midpoint zero, and ends at zero. Therefore P_j modulo 2 is precisely the fixed-start signed half-word count modulo 2. Only half as many pair variables as the full path need be used for parity. Moreover the full centered half-word count F from Transfer 505 is the sum of these fixed-start counts over all j≠0 (each start determines its original endpoint by translation). For Paley, the endpoint values are constant on QR and NQR by residue multiplication; their parities differ because (p−1)/2 is odd and H/p is odd by Rédei. This does not specify which parity for all primes.

Replay code for the table (all partial DP counts within exact integer double range in these cases):
```js
function ep(n,S){let F=(1<<(n-1))-1,N=n-1,dp=new Float64Array((F+1)*N),arc=(a,b)=>S.has((b-a+n)%n);for(let i=1;i<n;i++)if(arc(0,i))dp[(1<<(i-1))*N+i-1]=1;for(let a=1;a<=F;a++)for(let x=a;x;x&=x-1){let i=31-Math.clz32(x&-x),b=a^(1<<i);if(!b)continue;let total=0;for(let y=b;y;y&=y-1){let j=31-Math.clz32(y&-y);if(arc(j+1,i+1))total+=dp[b*N+j]}dp[a*N+i]=total}return Array.from(dp.slice(F*N,F*N+N))}
```
This advances the marked crossover diagnosis and integrates the [half-path polynomial transfer](https://github.com/eliottcassidy2000/each-problem/commit/1239f77f3b9862b928998a84b0c27a8209a397e8). No general threshold in p, no full Hamilton maximum theorem, and no unrestricted Chan–Pak result.
