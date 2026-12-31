# Exact folded inverse-path density transfer on the Cassidy 80/400/2000 scales

**Proved conditional only on the existence of the ordinary natural fate density.** This independently strengthens Gauss's [five-route progression bank](https://github.com/eliottcassidy2000/each-problem/commit/b63abd7432f852e8a2e4d85f3469eaf0c16a6599). No AX1, AX2, prime transfer, stochastic independence, 7/4 excursion estimate or new Lean build is used. The missing asymptotic deadline bound is not proved.

Source pinned at [Stokes 91716ef](https://github.com/randogelist/attack-on-stokes/commit/91716ef0be65e74ab86e71660d6e0554633f8111). Inspect [Progression.lean](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Progressions/Progression.lean) for the qualitative fixed-progression transport and [Main.lean](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Main.lean) for the reported density theorem and density-one equivalence to ordinary Collatz. These sources were read, not kernel-rebuilt here.

## 1. Transfer theorem

Write H(n)=n/2 for even n, (3n+1)/2 for odd n. Let S be a set of positive integers with invariant membership under H (in both directions), and natural density s. In particular S can be all terminating starts or all nonterminating starts. Invariance implies 2n is in S iff n is in S. Thus the count of odd members up to x is sx/2+o(x). The odd branch bijects positive odd n onto a=2 mod 3. Invariance gives

A_2(U) := #{a<=U : a=2 mod 3, a in S} = sU/3+o(U).

Doubling those a gives the physical subset a=1 mod 3, a even, with count sU/6+o(U). The two endpoint banks are disjoint.

For odd M and a shortcut word of total length T and r odd steps, H^T(y)=(3^r y+C_w)/2^T with C_w>=0. Every parity word has exactly one initial residue modulo 2^T (by induction), and by CRT that word occurs on exactly one progression of inputs y divisible by M. Its output occupies exactly one residue class modulo M*3^r. These classes are computed by the forward recurrence below. For an output a in this residue and sufficiently large, there is an actual positive input y divisible by M, with y <= 2^T a/3^r. Distinct words ending at the same a give distinct y. Moreover each y has a unique *length-T* output and odd count, so counting across distinct endpoints or depths r does not double count. This is the separation from a one-route transport with mixed time budgets.

Let c_r(a) count length-T words with r odd steps and output residue a modulo M*3^r. Initialize c_0(0)=1 at time zero; all other coordinates zero. The even step sends a to a/2 modulo M*3^r. The odd step sends it to (3a+1)/2 modulo M*3^(r+1). Modular division by 2 is legitimate. Sum all multiplicities reaching each coordinate. Truncating r at R drops only words that cannot later return to r<=R.

For j between 1 and R, define
g_j(a) = c_j(a) + min_{k=0,1,2} g_{j+1}(a+k*M*3^j), with g_R=c_R.
Thus g_j is the minimum, over *all* finer ternary extensions of a, of the cumulative number of words with j<=r<=R. Set m_j(h)=min g_j(a) among a=h mod 3, h=1,2. This bottom-up fold is exact, not a probabilistic independence assertion.

Partition the target height into consecutive bands with upper endpoints U_j=M X 3^j/2^T, j=1,...,R, U_0=0. For a in the jth band all words with r>=j yield y<=M X. For every marked a in S in that band, there are at least m_j(h) injectively counted inputs in S, for h=2 or for h=1 even. Only finitely many small a are excluded by positivity, and this does not affect the limit. The two exact counting asymptotics above yield

  liminf_{X->infinity} #{i<=X : Mi in S}/X >= gamma(M,T,R) s,
  gamma = M/(6*2^T) * sum_{j=1}^R d_j (m_j(1)+2*m_j(2)),
  d_1=3, d_j=2*3^(j-1) for j>=2.

This proves the comparison for every S with the hypothesized density. It is also true on multiples 16M by doubling invariance. A common time T makes all inputs physically distinct, even across different bands. A bound for the individual minimum at each r instead of the cumulative minimum discards legitimate cross-depth compensation.

## 2. Exact integer bank

| M | actual scale 16M | T | R | weighted integer sum | gamma |
|---:|---:|---:|---:|---:|---:|
| 5 | 80 | 22 | 10 | 151929 | 0.0301855802536 |
| 25 | 400 | 29 | 10 | 1285758 | 0.00997879542410 |
| 125 | 2000 | 35 | 11 | 4245345 | 0.00257407918980 |

Reduced fractions:
- 80: 253215/8388608.
- 400: 5357325/536870912.
- 2000: 176889375/68719476736, about 2.879 times Gauss's 1875/2097152.

The 2000 bank at T=35 dominates the tested T=30–38 at R=11. Not a global optimum over arbitrary T,R. The 3,066 literal word checks, 2,449,662 coordinate comparisons and 89,142 independent leaf-minimum comparisons on small M,T passed. The exact gate-law check below passed 100,299 (d,k) pairs. For an integer-only replay of the displayed certificates (Node or another JS implementation with enough memory for the last 22,143,375-coordinate layer):

```js
const cases=[{"M":5,"T":22,"R":10,"mins":[[73,99],[73,99],[64,93],[53,77],[36,53],[17,29],[7,13],[0,3],[0,0],[0,0]],"W":151929},{"M":25,"T":29,"R":10,"mins":[[94,130],[92,128],[91,127],[85,121],[76,109],[56,81],[37,56],[17,30],[6,12],[0,2]],"W":1285758},{"M":125,"T":35,"R":11,"mins":[[91,127],[91,127],[89,125],[88,124],[83,119],[72,107],[57,88],[38,59],[21,35],[6,14],[0,2]],"W":4245345}];
for(const {M,T,R,mins,W} of cases){
 let A=Array.from({length:R+1},(_,r)=>new Uint32Array(M*3**r));
 A[0][0]=1;
 for(let t=1;t<=T;t++){
  for(let r=Math.min(t,R);r>=0;r--){
   let old=A[r],m=old.length,dst=new Uint32Array(m);
   for(let a=0;a<m;a++){let v=old[a];if(v)dst[(a+(a&1)*m)/2]=v;}
   if(r>0){let old=A[r-1];for(let a=0;a<old.length;a++){
    let v=old[a];if(v){let z=3*a+1;dst[(z+(z&1)*m)/2]+=v;}
   }}
   A[r]=dst;
  }
 }
 let got=[],child=null;
 for(let r=R;r>=1;r--){
  let a=A[r],m=a.length,g=new Uint32Array(m),mn=[Infinity,Infinity];
  for(let i=0;i<m;i++){
   g[i]=a[i]+(child?Math.min(child[i],child[i+m],child[i+2*m]):0);
   if(i%3)mn[i%3-1]=Math.min(mn[i%3-1],g[i]);
  }
  got[r-1]=mn;child=g;
 }
 let w=0;for(let j=1;j<=R;j++){
  const d=j==1?3:2*3**(j-1);
  w+=d*(got[j-1][0]+2*got[j-1][1]);
 }
 if(JSON.stringify(got)!==JSON.stringify(mins)||w!==W)throw Error("certificate");
}
```

All fixed-r counts are bounded by binomial(T,r), and the folded total by sum_{r<=R} binomial(T,r). For all three displayed cases the latter is <2^32 (check by integer recurrence), so Uint32Array operations are exact, not a saturation convention.

## 3. Cassidy threshold and density one

Use the precise angular definition in [ANGLE.md](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/cassidy_tournament_20261229/ANGLE.md). The calibrated turn is 80C; its last consecutive accepted multiple is 80*25=2000 at tolerance epsilon_C=1-rho≈0.0030608604499853. This epsilon is not the Collatz deficit. Let M_2000(X,L) count those positive 2000i, i<=X, that miss the finite hitting deadline L(X). Every true failure misses every deadline. Therefore, if the natural density delta_1 exists,

  liminf M_2000(X,L)/X >= gamma_2000 (1-delta_1).

An upper bound on that liminf by gamma_2000*epsilon_C≈0.00000787889719 would prove delta_1>=rho. The analogous exact thresholds at 80 and 400 are approximately 0.00009239384876 and 0.00003054370025. The 2000 threshold now tolerates nearly three times as many misses as the preceding five-route certificate (on cofinal data, not one verified finite sample). For the irrational turn's positive convergent projection losses eta_j tending to zero, establish upper liminf <=gamma_2000 eta_j for arbitrarily large j to get density one. Under the source's reported ordinary-equivalence theorem, this also gives ordinary Collatz. Neither assumption of the density theorem nor the needed miss-rate estimates are being disguised as consequences of a numerical echo.

## 4. A literal second 80/2000 bridge in the universality clock

The [actual MURH receiver](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean) defines stage(j,k)=2^(j-1)*(2k-3), denominator(0,2)=2, digit=floor(A/400) for a sole entry -A at m=2. Put d=floor(A/400). Failure of Pass is (k²-2)d>k³. For k=2 the first rejecting digit is 5; for every k>=3 it is k+1, because k³/(k²-2)=k+2k/(k²-2) lies strictly between k and k+1. Therefore:
- d<=3: no rejection.
- d=4: exactly k=3.
- d>=5: exactly k=2,...,d-1, and last rejection at 2^(j-1)(2d-5).

At A=2000 and j=5 the rejecting stages are exactly {16,48,80}. Thus *80 is its last stage*, while 2000=16*125 is not a rejection stage in that row. To reject precisely at the stage indexed by (j,k)=(5,64), which is 2000, the least amplitude is 400*65=26000=13*2000. This is an exact amplitude/clock distinction, not just numerical proximity. The universality theorem for arbitrary computable providers is a different quantifier structure from the cofinal finite Collatz test. Finite nonhalting checks do not yield a uniform witness-time bound. No URH or Collatz endpoint is claimed.

## 5. Archive bridges and next test

- [ROOT sparse physical boundary module](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/root_sparse_boundary_module_20261017i.md): keep literal omitted support and affine height, not just homogeneous slope. Here the forward affine offset is nonnegative, so discarding it only relaxes the safe input cutoff; positivity excludes finitely many targets.
- [6006 pentagon clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/nemenyi-pentagon-five-prime-clock-6006.md): distinct private and central coordinates matter. Here the 125 register stays fixed while each odd step appends a ternary digit; unlike an aggregate histogram, every leaf remains a legal physical output.
- [Gilbreath resetting-offset drift budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-prime-lanes-bounded-drift-budget.md): count named distinct phase offsets rather than nominal resets. Here a fixed shortcut length gives literal disjoint inverse inputs.
- Gauss's inverse-route injection and Heraclitus's physical-overlap integration suggest optimizing the actual marked weight rather than a uniform path count. The 7/4 excursion certificate remains needed to supply the asymptotic miss bound, not merely a lower transfer price. 
