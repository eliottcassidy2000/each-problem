# S56 transfer: Paley Hamilton maximization fails at prime 19

Historical source: https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc (S56). The archive conjectured Paley maximization at primes ≡3 mod4 based on 3,7,11. It also proposed cyclic-interval maximization at primes ≡5 mod8. We independently reproduced the n=13 CT obstruction in https://github.com/eliottcassidy2000/each-problem/commit/540571b61c2bc42ec8b699da2deeb3b6ff8b2eb1 and now extend the orbit census to primes 17 and 19.

**Explicit disproof of the Paley-Hamilton maximizer conjecture**: let I19 have connection set {1,2,3,4,5,6,7,8,9}; let P19 have connection set of nonzero quadratic residues modulo 19. Then
    H(I19)=1,184,212,824,763
    H(P19)=1,172,695,746,915
    H(I19)−H(P19)=11,517,077,848 >0.
Two independent exact computations agree: endpoint subset DP and center-root meet-in-the-middle. Thus even among circulants, the largest-path Paley claim fails at p=19. No claim is made that I19 is globally maximum among noncirculant tournaments.

Full multiplicative orbit census:
- n=17: 256 named sets, 16 orbits. Unique maximizing orbit is interval, H=13,689,269,499 (16 scalings).
- n=19: 512 named sets, 30 orbits. Unique maximizing orbit is interval, H as above (18 scalings). 
The prime p orbit count is exactly
    (1/(p−1)) Σ_{d|p−1, d odd} φ(d) 2^((p−1)/(2d)).
Indeed an even-order multiplier generates -1 and cannot fix a skew set. An odd-order multiplier has nonzero orbits of size d, paired by sign, giving 2^((p−1)/(2d)) invariant choices. Burnside gives 16,30 and predicts 586 orbits at 29. This is the same orbit-first principle as A000568's odd-cycle stabilizer correction, although here labels are additive field sites.

## Independent algorithms
The first counts paths starting at 0 by subset DP and multiplies by n, since translation acts simply transitively on chosen first site. DP checks exact safe-integer arithmetic at every positive addition and final total. The second fixes the middle site to 0, computes the two half-path counts in the original and converse orientations, combines complementary supports of size (n−1)/2, and multiplies by n. The middle-root contributions are all nonnegative and their totals fit 2^53, so IEEE-754 integer arithmetic is exact throughout. The two algorithms use different joins. 
```javascript
function Hroot(n,S){let N=1<<(n-1),mask=Array.from({length:n},(_,v)=>S.reduce((z,s)=>{let j=(v+s)%n;return j?z|(1<<(j-1)):z},0)),f=new Float64Array(N*n);f[0]=1;for(let m=0;m<N;m++)for(let i=0;i<n;i++)if(f[m*n+i]){let b=mask[i]&~m;while(b){let bit=b&-b,j=32-Math.clz32(bit),idx=(m|bit)*n+j;f[idx]+=f[m*n+i];if(!Number.isSafeInteger(f[idx]))throw Error("overflow");b-=bit}}let r=Array.from(f.slice(-n)).reduce((a,b)=>a+b,0)*n;if(!Number.isSafeInteger(r))throw Error("sum overflow");return r}
function census(n){let M=new Map;for(let m=0;m<1<<((n-1)/2);m++){let S=Array.from({length:(n-1)/2},(_,i)=>m>>i&1?n-i-1:i+1);let key=Infinity;for(let u=1;u<n;u++){let z=0;for(let s of S)z|=1<<((s*u)%n);key=Math.min(key,z)}if(!M.has(key))M.set(key,{S,count:0});M.get(key).count++}let a=[];for(let x of M.values()){let H=Hroot(n,x.S);a.push({...x,H});}let h=Math.max(...a.map(x=>x.H)),int=Hroot(n,Array.from({length:(n-1)/2},(_,i)=>i+1)),pal=n%4===3?Hroot(n,[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))]):null;return {n,orbits:M.size,Hmax:h,interval:int,paley:pal,top:a.filter(x=>x.H===h),all:a}}
function midH(n,S){let N=1<<(n-1),d=(n-1)/2;function half(S){let mask=Array.from({length:n},(_,v)=>S.reduce((z,s)=>{let j=(v+s)%n;return j?z|(1<<(j-1)):z},0)),res=new Float64Array(N),f=new Float64Array(N*n),pop=new Uint8Array(N);f[0]=1;for(let m=1;m<N;m++)pop[m]=pop[m>>1]+(m&1);for(let m=0;m<N;m++){if(pop[m]>d)continue;for(let i=0;i<n;i++)if(f[m*n+i]){if(pop[m]===d){res[m]+=f[m*n+i];continue}let b=mask[i]&~m;while(b){let bit=b&-b,j=32-Math.clz32(bit);f[(m|bit)*n+j]+=f[m*n+i];b-=bit}}}return res}let a=half(S),b=half(S.map(x=>n-x)),z=0;for(let m=0;m<N;m++)z+=a[m]*b[(N-1)^m];return z*n}
console.log(census(17),census(19));
let n=19, I=Array.from({length:9},(_,i)=>i+1),P=[...new Set(Array.from({length:18},(_,i)=>(i+1)**2%n))];
console.log(midH(n,I),midH(n,P));
```

Orbit representatives with weights and all exact H values:
```json
[
  {
    "n": 17,
    "orbits": 16,
    "Hmax": 13689269499,
    "interval": 13689269499,
    "paley": null,
    "top": [
      {
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13689269499
      }
    ],
    "all": [
      {
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13689269499
      },
      {
        "S": [
          16,
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13496380733
      },
      {
        "S": [
          1,
          15,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13486964977
      },
      {
        "S": [
          16,
          15,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13491417243
      },
      {
        "S": [
          1,
          2,
          14,
          4,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13551423911
      },
      {
        "S": [
          16,
          2,
          14,
          4,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13526567225
      },
      {
        "S": [
          1,
          15,
          14,
          4,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13478929757
      },
      {
        "S": [
          16,
          15,
          14,
          4,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13627838945
      },
      {
        "S": [
          16,
          2,
          3,
          13,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13560055389
      },
      {
        "S": [
          16,
          15,
          3,
          13,
          5,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13519308361
      },
      {
        "S": [
          1,
          2,
          3,
          4,
          12,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13506158929
      },
      {
        "S": [
          16,
          2,
          3,
          4,
          12,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13544403013
      },
      {
        "S": [
          16,
          15,
          3,
          4,
          12,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13551813041
      },
      {
        "S": [
          16,
          2,
          3,
          13,
          12,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13492503135
      },
      {
        "S": [
          16,
          15,
          3,
          13,
          12,
          6,
          7,
          8
        ],
        "count": 16,
        "H": 13540194969
      },
      {
        "S": [
          16,
          2,
          3,
          13,
          5,
          11,
          7,
          8
        ],
        "count": 16,
        "H": 13507244311
      }
    ]
  },
  {
    "n": 19,
    "orbits": 30,
    "Hmax": 1184212824763,
    "interval": 1184212824763,
    "paley": 1172695746915,
    "top": [
      {
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1184212824763
      }
    ],
    "all": [
      {
        "S": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1184212824763
      },
      {
        "S": [
          18,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1168209512629
      },
      {
        "S": [
          1,
          17,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1164636013301
      },
      {
        "S": [
          18,
          17,
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1162651682029
      },
      {
        "S": [
          1,
          2,
          16,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1164476313893
      },
      {
        "S": [
          18,
          2,
          16,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1164389556473
      },
      {
        "S": [
          1,
          17,
          16,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1163848601583
      },
      {
        "S": [
          18,
          17,
          16,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1170808019243
      },
      {
        "S": [
          1,
          2,
          3,
          15,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1165755868589
      },
      {
        "S": [
          1,
          17,
          3,
          15,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1169262412601
      },
      {
        "S": [
          18,
          17,
          3,
          15,
          5,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1166923533919
      },
      {
        "S": [
          1,
          2,
          3,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1163523338645
      },
      {
        "S": [
          18,
          2,
          3,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1168804549841
      },
      {
        "S": [
          1,
          17,
          3,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1167612276395
      },
      {
        "S": [
          18,
          17,
          3,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1167008560401
      },
      {
        "S": [
          1,
          2,
          16,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1168324974527
      },
      {
        "S": [
          18,
          2,
          16,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1167273189589
      },
      {
        "S": [
          1,
          17,
          16,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1167859801669
      },
      {
        "S": [
          18,
          17,
          16,
          4,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1169003452785
      },
      {
        "S": [
          1,
          17,
          3,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1164510185725
      },
      {
        "S": [
          18,
          17,
          3,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1166747731935
      },
      {
        "S": [
          1,
          2,
          16,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1167404174753
      },
      {
        "S": [
          18,
          2,
          16,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1165882939791
      },
      {
        "S": [
          1,
          17,
          16,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1163095255307
      },
      {
        "S": [
          18,
          17,
          16,
          15,
          14,
          6,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1178609421219
      },
      {
        "S": [
          1,
          2,
          16,
          4,
          5,
          13,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1166763885355
      },
      {
        "S": [
          1,
          2,
          16,
          4,
          14,
          13,
          7,
          8,
          9
        ],
        "count": 18,
        "H": 1166614794027
      },
      {
        "S": [
          18,
          17,
          16,
          4,
          5,
          6,
          12,
          8,
          9
        ],
        "count": 6,
        "H": 1167595581285
      },
      {
        "S": [
          1,
          2,
          16,
          15,
          14,
          6,
          12,
          8,
          9
        ],
        "count": 18,
        "H": 1167653827609
      },
      {
        "S": [
          1,
          17,
          16,
          4,
          5,
          6,
          7,
          11,
          9
        ],
        "count": 2,
        "H": 1172695746915
      }
    ]
  }
]
```

Three conceptual archive connections: (i) S55's NDR spectral extremal distinction; (ii) S56's multiplier symmetry (the odd-order subgroup is the actual stabilizer); (iii) S51's hard-core odd-cycle packing partition function. The named connected-overlap expansion https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117 explains why arithmetic spectral flatness and Hamilton extremality are genuinely different. Paley p=19's H is consistent with earlier H/|Aut|=6,857,869,865 (multiply by 171). This refutes the unrestricted Paley maximizer conjecture, not the unrelated Chan–Pak spectrum conjecture.

## Prior archive provenance (located after independent replay)
The p=19 crossover was already documented later in the historical math corpus: https://github.com/eliottcassidy2000/math/blob/e0e9ee043de4ecb56ed4ad842ade9f18d82bdffd/05-knowledge/results/verify_p19.out and the full orbit census https://github.com/eliottcassidy2000/math/blob/e0e9ee043de4ecb56ed4ad842ade9f18d82bdffd/05-knowledge/results/circulant_H_census_kpo2.out. This transfer is an independent exact replay and adds a center-root complement check and explicit Burnside count; it is not a claim of a new discovery of the crossover. The archive's S56 statement is superseded by its own later calculations.
