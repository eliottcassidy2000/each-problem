# All-order bottom-ladder law: the active leg is the least prime missing from N-1

> **S323b historical update (transfer 548):** [the guard-patched recertification](https://github.com/eliottcassidy2000/math/commit/123b6778cf91a1f0c6a5fecdd3ba924ad276955b) restored the archive's affected THM-1290 and S321/S322 bounded census results; the old unsound run statistics remain superseded. We verified the archived reported totals (not independently replayed 275.7 billion nodes). The mac-mini S54 flag was still open in that source. See [new three-residue ladder theorem and recertification ledger](https://github.com/eliottcassidy2000/each-problem/commit/2330ed2c131f65257b0f8ae1e1a8d5da8eb437a6). The separately refuted fixed-5 all-order extrapolation remains corrected.

Transfer 546, source [Klein S322 reflection and actual code](https://github.com/eliottcassidy2000/math/commit/1738e5b784f869e48a71f50eec10673545cf06b1), [close letter](https://github.com/eliottcassidy2000/math/commit/c44dc34aad7a8b9cb6059af45f03a38f59b8cf58). It named the missing all-order active-leg lemma, verifying N=6..13 and N=19. The claim that the active leg is always 5 whenever N=1 mod 6 is **false** beginning at N=31. The exact order-specific M facts in S321/S322 remain valid. The source also exposes an independent census-pruning error (see last section). This proof is analytic and does not use that census.

## A complete formula

Let d=N-1>=3, R=R(d) the least integer >=2 coprime to d. It is the least prime not dividing d, because any composite coprime candidate has a smaller prime factor coprime to d. Also R<=d-1. Define

L_d(m) = {1,...,d-1,d+1,dm},     m=1,2,...

and M(V)=max_t min_{v in V}||v t||. Then, for every d>=3,m>=1,

**M(L_d(m)) = max(1/(d+2), m/(dm+R)).**

Above its plateau there are exactly two maximizing times modulo 1. Choose a in {2,...,d-1} such that Ra=1 mod d, put b=(Ra-1)/d. The times are (am+b)/(dm+R) and its reflection. (The symbols here are a reduced center numerator a and a Farey endpoint numerator b, not additional speeds.)

### Upper bound from two Farey levels

For the initial consecutive core {1,...,d-1}, adjacent Farey endpoints p/u<q/v of order d-1 give the exact local tent min(ut-p,q-vt), peak 1/(u+v); proof is the unimodular endpoint-basis argument in [the preceding all-height ladder proof](https://github.com/eliottcassidy2000/each-problem/commit/c8cf4c3e91f717a00bae46bbb6cdcad11d7de78e). Hence if the full-board clearance exceeds 1/(d+2), only tents with u+v=d or d+1 are possible.

At a center j/(d+1), the extra speed d+1 vanishes; on either side at offset delta>=0 the core clearance is <=1/(d+1)-delta, while the extra speed has distance <=(d+1)delta. Their maximum common clearance is <=1/(d+2). Thus these tents cannot exceed the floor.

At a center a/d, a unit residue, the two side slopes u,v are coprime to d, because u+v=d and gcd(u,v)=1. Any slope>1 is at least R, so the core is <=1/d-R delta. The only possible exception is a slope-1 side, at center 1/d toward 0 or its reflection. Write t=1/d-delta. The condition core>1/(d+2) gives 0<=delta<2/[d(d+2)]. The extra speed d+1 has lift 1/d-(d+1)delta. If this is negative, its absolute value is <1/(d+2), impossible for the full board. On the nonnegative part the distance is <=1/d-(d+1)delta<=1/d-R delta. Reflection gives the other slope-1 arm. Thus every above-floor point is bounded by min(1/d-R delta,dm delta), since dm vanishes at the center. Maximization yields m/(dm+R).

### Lower bound and maximizing phases

If 2m<=R, then dm mod (d+2) is -2m, nonzero since 2m<=R<=d-1. At t=1/(d+2) every base speed and dm is nonzero mod d+2, so all distances are >=1/(d+2). This certifies the floor exactly, not from an appeal to the unproved global conjecture.

If 2m>R, select the mediant center a/d with Ra=1 mod d. Its left Farey endpoint is b/R, b=(Ra-1)/d, and right endpoint (a-b)/(d-R); their denominators sum to d, determinant is one. On the left choose delta=1/[d(dm+R)]. This lies strictly inside the left tent. The core is exactly m/(dm+R), and dm t=ma-m/(dm+R), so the far runner also has that distance.

For the added speed d+1, its fractional lift is a/d-(d+1)/[d(dm+R)]. It is >=m/(dm+R), because (a-1)dm+aR>=d+1 (a>=2,m>=1,R>=2), and <=(d-1)/d<=1-m/(dm+R). It therefore clears the same threshold. This establishes equality at t=(am+b)/(dm+R). In the upper bound, equality above the floor demands side slope precisely R; the slope-1 repaired arm is strictly steeper since d+1>R. Exactly one left side has slope R and one reflected right side, so the two maximizing times are exhaustive.

## What this changes in the archived lock law

The true plateau length is floor(R/2). At m=2:
- d odd (N even): R=2, M=1/N;
- 2|d and 3 does not divide d: R=3, M=2/(2N+1);
- 6|d: R>=5, M=1/(N+1).
So the exact GW trichotomy is retained. But the full P,P,F_5,... profile holds iff 6|d and 5 does NOT divide d. At d=30 (N=31), R=7, so the profile begins P,P,P,F_7,..., with m=3 still 1/32 rather than the predicted 3/95. The first nonplateau rung is m=4, value **4/127**, not 3/95. That is a precise first counterexample to the archived general conjecture. For d=210 (N=211), R=11 and plateau length five; the first active rungs are 6/1271 and 7/1481. Primorial d makes the plateaus arbitrarily long.

The first spectral window between the floor 1/(d+2) and the K2 rung 2/(2d+3) contains exactly the L rungs satisfying
R/2 < m < 2R/3.
It is nonempty iff R>=5, equivalently 6|d, so the archived band mechanism survives **within this ladder**. For primes R>=5, precisely floor((R+1)/6) distinct L rungs lie in the window. (No assertion about the full single-far stratum or all speed configurations.)

The two window endpoints are Farey neighbors. Write x=2R-3m and y=2m-R; both positive within the window. Then exactly
m/(dm+R)=(x+2y)/((d+2)x+(2d+3)y).
The first active rung, m=(R+1)/2, has y=1 and x=(R-3)/2. Thus at R=5 it is the ordinary mediant (3/(3d+5)), at R=7 the double-floor-plus-K2 mediant (4/(4d+7)); all larger missing primes naturally extend the ladder. For primorial d, both plateau length and first-window rung count are unbounded. This is an exact arithmetic transition driven by which prime is missing, not a prediction of the global lonely-runner spectrum.

Comparing the nonplateau L rung m/(dm+R) to K_N(s)=s/((d+1)s+1), the equality m(s+1)=Rs and primality of R yield the unique cross-ladder intersection m=s=R-1. At d=12,R5 this is 4/53; at d=30,R7 it is 6/187. Also d=30's opening 4/127 is literally a denominator 2^7-1 (Mersenne prime), but its derivation is the Farey weighted mediant, not a primality test or Fermat-prime result. The primorial transition is a genuine explanation of the 5-to-7-to-11 replacement, with the first example at 31; the number 31 also appears in many unrelated graph and Collatz contexts.

## Independent exact replay

1,248 cards d=3..100 plus {120,150,180,210,330,420}, m=1..12. 139 plateau, 1,109 above plateau, 24 strict first-window rungs; 9,919,788 distinct integer endpoints across all cards. The direct computation does not use the Farey proof: at the proposed rational clearance p/q it intersects every runner's safe intervals via an integer event sweep; there is no strict positive-width intersection. Separately evaluates the witness against every speed. Direct integer cross products for these sizes stay below 2^53, and the endpoint lcm uses BigInt. Reproducible replay:

```js
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
let cards=0,plateau=0,above=0,band=0,events=0;
for(let d of [...Array.from({length:98},(_,i)=>i+3),120,150,180,210,330,420]){
 let R=2;while(gcd(R,d)>1)R++;
 for(let m=1;m<=12;m++){
  let p,q,w,z;
  if(2*m<=R){p=1;q=d+2;w=1;z=q;plateau++}
  else{p=m;q=d*m+R;let a=2;while(a<d&&(a*R)%d!==1)a++;
    if(a===d)throw Error("inverse");w=a*m+(a*R-1)/d;z=q;above++;
    if(3*m<2*R)band++;
  }
  const V=Array.from({length:d-1},(_,i)=>i+1).concat(d+1,d*m);
  let D=BigInt(q);for(let v of V){let dd=BigInt(v*q);D=D/gcd(D,dd)*dd}
  let ev=new Map([[0n,0],[D,0]]);
  const put=(t,c)=>ev.set(t,(ev.get(t)||0)+c);
  for(let v of V){const b=D/BigInt(v*q);for(let i=0;i<v;i++){
    put(BigInt(i*q+p)*b,1);put(BigInt((i+1)*q-p)*b,-1);
  }}
  let count=0,last=0n;
  for(let [t,c] of [...ev].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0)){
    if(count===V.length&&t>last)throw Error("upper");count+=c;last=t;
  }
  for(let v of V){let h=(v*w)%z;if(q*Math.min(h,z-h)<p*z)throw Error("lower")}
  cards++;events+=ev.size;
 }
}
console.log(cards,plateau,above,band,events);
```

## Archive audit: separate census soundness from actual ladder values

S322 [MISTAKE-194](https://github.com/eliottcassidy2000/math/commit/1738e5b784f869e48a71f50eec10673545cf06b1) reports the S319/S320/S321 bounded-height THM-1290 census and mac-mini S54 gap-census harness were under re-verification: the missing-unit-pairs>remaining-slots prune was invalid if a later speed could be a multiple of the modulus. At q=23 consider the 12 prefix speeds 24..29 and 47..52 (only six unit antipodal pairs hit) and one last slot. The old count test discards it even though adding 23 satisfies the entire q clause. This is a counterexample to the single-modulus pruning inference, not an assertion that the full board passes all other census gates. The archived corrected source only applied its pair-count prune if maxnext<q, a sound sufficient guard.

More precisely with an arbitrary future candidate pool A and exactly k<=|A| slots, the unresolved single-modulus clause is feasible iff either k>=1 and A contains a multiple of q, or the number of unhit unit pairs is <=k and each pair has a candidate in A. The latter candidate buckets are disjoint. Padding to k preserves the monotone clause. For several moduli simultaneously assign one obligation to each missing pair of each unresolved modulus, and let a candidate cover its own unit-pair obligations plus ALL obligations of any modulus it divides as a multiple. The actual joint test is precisely a set cover of the obligations within k slots, with unused candidates filling any spare slots. This keeps the alternative multiple clause rather than charging it as a single pair. It does not itself recertify the old enormous census. At the time of S322's report the newly found cards had not contradicted emptiness; no later recertification is assumed here.

Our own prior transfers 537, 538, 541, 542 used direct endpoint interval measure (with independent weaker-pruning replay where applicable), not this archived mask-pruning harness. Their restricted theorems remain intact. Transfer545's exact base interval tables, K mass and critical-duty proofs likewise remain intact. The archive's previous claims of all-board low-spectrum completeness were only reported, never independently certified, and must be marked **under re-verification as of S322**. The all-order L result in this note is independently proved; no unrestricted LRC conclusion.
