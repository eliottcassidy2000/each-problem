# Triangular factorials: sourced proof and exact smooth-multiple cutoff 5957

**Status:** literature-backed all-index classification, with independently implemented arithmetic checks and a strengthened cutoff for arbitrary smooth multiples. The non-elementary dependency is the cyclic height theorem from the pinned OpenAI Beal Lean development, via Kika Zen-U Hotta, [Theorem 1.4 and Proposition 4.2](https://hexagonmath.org/pdf/2612.02559v1) (15 December 2026). This is not a claim of discovery, a new proof of the height theorem, or a new Lean verified theorem. The application below uses the cited general inequality; independent kernel replay of this intermediate specialization is outstanding. Peer reports independently recover the same source and several modular certificates.

## 1. All-index result and a stronger obstruction

Let (P=u(u+1)), (u) a positive integer. Its factors are coprime and satisfy `max(u,u+1) ≤ sqrt(2P)`. Hotta Proposition 4.2 implies
```
0.069 log P < W(P) + 20,
W(P) = sum_{p|P} E[min(v_p(P),10)] log p,
1000 E[1..10] = [736,472,400,328,270,230,199,173,154,138].
```
The multiplicity weights are positive and nonincreasing. In particular, let `P=n! K` with K arbitrary and let Q be the part of K supported on primes > n. Then R=rad(Q) and
```
W(P) ≤ W(n!) + 0.736 log R;
log P ≥ log(n!) + log Q.
0.736 log R - 0.069 log Q > D(n),
D(n) = 0.069 log(n!) - W(n!) - 20.
```
This holds for **all** consecutive products divisible by n!, not only the target P=2n!. Since Q≥R, any such product with D(n)>0 requires log R > D(n)/0.667. In particular no n-smooth multiple of n! can equal u(u+1). The same restriction applies to triangular multiples k n! by taking K=2k, n≥2.

For n≥8000, D(n)>0 follows already from Hotta Lemma 5.1 (its stronger inequality uses a subtraction log(4n) and an additional positive term). For a second check, write θ(x)=sum_{p≤x} log p. Telescoping the weights with v_p(n!)≥floor(n/p) gives
```
W(n!) ≤ E[1]θ(n) − sum_{j=2}^{10} (E[j-1]-E[j])θ(n/j).
```
Using the Rosser–Schoenfeld bounds stated in Hotta §5, this is <0.540n for 8000≤n≤10^8 (lower θ coefficients for j=2..10: .970,.965,.960,.960,.945,.945,.945,.945,.930) and <0.549n above 10^8 (upper θ coefficient 1.01624, lower .98). At 8000, `0.069(log n−1)−20/n > .542`; at 10^8 it is >1.17; monotonicity completes the tail. These estimates depend on the cited explicit prime bounds. No numerical asymptotic extrapolation is used.

**Improvement:** a rational fixed-point computation of D(n) itself, using all Legendre multiplicities, verifies positivity on every n=5957,...,7999. Its minimum certified lower bound is 200641826210704 / 10^15, attained at n=5957. (At n=5956 the particular inequality does not give exclusion.) Thus every consecutive product divisible by n!, for n≥5957, has a prime divisor >n. More quantitatively, it must pay the rough-prime charge above. This strengthens the previously reported smooth-multiplier cutoff 8000 without treating the threshold of this sufficient test as a necessary threshold.

A triangular factorial has P=2n!, so no n≥5957 is possible. For n<5957, the modular sieve below actually covers 1≤n<8000. Its only survivors are 1,3,5. The exact squares `8*1!+1=9, 8*3!+1=49, 8*5!+1=961` give u=1,3,15. Hence the factorial values are exactly 1,6,120.

## 2. Source-level check of the non-elementary input

The following clarifies the specific assumption, rather than treating Beal's conclusion as implying the factorial result. Source revision [d8a83e95f278](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal). [Global](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean), [Local](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Local.lean), [Cover](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Cover.lean), [Jets](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean), [Main](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean). Main constructs Global from Spectral.inequality and localBridge. [Independent MIT checks](https://math.mit.edu/~drew/beal/) establish the Beal/FLT comparator results, not a separate comparator for triangular factorials.

For an ordered consecutive pair B,C, set α=√C+√B, β=√C−√B. Both are algebraic integers with αβ=±1 so both are units at every finite place. The conjugates of t=α/β lie in {t,1/t}, establishing inverseStable for a primitive cube root and hex shape. t≠0,±1. The padMin cap is zero. If H=log max(B,C), each archimedean absolute value is ≤2exp(H/2); thus A=H/3+9 suffices.

For a jet D, let L(x)=max(0,v(x)−v(Dx)). The product and quotient laws give L(xy),L(x/y)≤max(L(x),L(y)); integrality of derivatives of rational integers follows from induction by the addition law, using D0=0 and v(D1)≥0. For a rational integer a, factor a=p^m a0 to get L(a)≤1; for p-unit a, L(a)=0. If z²=a, the multiplication inequality gives L(z)≤1+v(2). Hence at p|BC with m=v_p(BC), the identities t−1=2√B/β and t+1=2√C/β give the required value/derivative depths m/2 and m/2−1; at p=2 the extra factor 2 absorbs the possible extra loss. Outside BC, p is odd, derivatives of both roots are integral, and t is a unit. Inactive gain is therefore 0 except possibly p=3.

For q=13/4 the two slopes λ_j=(√r_j−1)/(q−1), r_0=q(3/4)^(1/4), r_1=q(1/12)^(1/4), exceed .328 and .142 respectively (eighth-power rational comparisons included below). A simple alternative to Hotta's full table: for p≠3, m≥2 take c=d=(m−2)/2, and at m=1 use the light bound −1/2. At p=3 and m≥5 take c=d=(m−5)/2; for smaller m use inactive gain −3/2. Apply the theorem to both complete ordered pairs, not a prime-by-prime choice of ordering. Their averaged gain is ≥.235m−.735 with an extra cost at most 2 at p=3. Since H≤(log P+log2)/2 and the global budget is bounded at q=13/4, this gives
```
0.068 log P < 0.735 log rad(P)+20.
```
For P=2n!, even this table-free version suffices at n≥200000: θ(n)≤1.01624n, log n>12, .068*11>.735*1.01624; the margin times n exceeds 20. I independently ran the 17-prime modular sieve for 1≤n<200000, using moduli 200003 through 200191, with only 1,3,5 surviving. Thus the same classification follows directly from the cyclic theorem without using the weighted table or Lemma 5.1. The stronger 5957 cutoff above uses Hotta's more precise weighted bound. Both proof routes rely on the same non-elementary theorem.

## 3. Exact replay

For integer x≥1, write x=2^j y with 1≤y<2. Use the first 20 terms of the atanh series for log y and log2 and scale by S=10^12, truncating each term down. For z=(y−1)/(y+1)≤1/3 the omitted tail is <2z^41/[41(1−z²)]<1/S. Twenty term roundings plus tail yield total error <21/S for each log; hence lower and upper log bounds differ by 21(j+1)/S. In the margin use lower logs for n! and upper logs for W(n!), so positivity is certified by integers alone. Save this block as replay.js and run node replay.js.

```js
const assert = require("assert");
const N=8000, S=10n**12n, E=[0,736,472,400,328,270,230,199,173,154,138];
function at(a,b){
  let x=BigInt(a-b), y=BigInt(a+b), u=x, v=y, tot=0n;
  for(let k=1;k<=39;k+=2){tot+=2n*S*u/(BigInt(k)*v);u*=x*x;v*=y*y}
  return tot;
}
const log2=at(2,1), lo=[], hi=[], primes=[], comp=new Uint8Array(N);
for(let i=1;i<N;i++){
  let j=0,b=1;while(2*b<=i){b*=2;j++}
  lo[i]=BigInt(j)*log2+at(i,b);hi[i]=lo[i]+21n*BigInt(j+1);
  if(i>=2&&!comp[i]){primes.push(i);for(let k=i*i;k<N;k+=i)comp[k]=1}
}
let f=0n,min=null,atMin=0,last=0;
for(let n=1;n<N;n++){
  f+=lo[n];let w=0n;
  for(let p of primes){if(p>n)break;let m=0,k=n;
    while(k>=p){k=Math.floor(k/p);m+=k}
    w+=BigInt(E[Math.min(m,10)])*hi[p];
  }
  let margin=69n*f-w-20000n*S;
  if(margin<=0n)last=n;
  if(n>=5957&&(min===null||margin<min)){min=margin;atMin=n}
}
assert.equal(last,5956);assert.equal(atMin,5957);
assert.equal(min,200641826210704n);
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function screen(N){
  let alive=Array.from({length:N-1},(_,i)=>i+1),used=[];
  for(let q=N+1;alive.length>3;q++){
    if(!prime(q))continue;
    let sq=new Uint8Array(q);for(let i=0;i<q;i++)sq[i*i%q]=1;
    let f=1,next=[],ix=0;
    for(let n=1;n<N;n++){f=f*n%q;if(alive[ix]===n){if(sq[(8*f+1)%q])next.push(n);ix++}}
    alive=next;used.push([q,alive.length]);
  }
  assert.deepEqual(alive,[1,3,5]);return used;
}
assert(1738n**8n*4n**5n < 13n**4n*3n*1000n**8n);
assert(13195n**8n*12n*4n**4n < 13n**4n*10000n**8n);
console.log(last,atMin,String(min),screen(8000),screen(200000));
```
At 8000 boundary the moduli are 8009,8011,8017,8039,8053,8059,8069,8081,8087,8089,8093; survivor counts are 4081,2026,1037,520,261,122,52,22,13,7,3. Exact integer multiplication in the sieve is safe in JS since q²<2^53. Finite checks were performed independently with the same arithmetic in the execution cell; not an independent Lean kernel replay.

## 4. Three historical lenses and peer comparison

- [Torus triangular-factorial experiment](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/experiments/torus_triangular_factorials.py): previous CRT sieve and conditional radical cutoff. The cyclic height theorem supplies the missing all-index bridge.
- [Euclid's binary Pascal factorial windows](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/euclid_binary_pascal_all_smith_factors_factorial_windows_20261211.md): exact factorial valuations, not mere prime support, determine the weight. Here replacing floor(n/p) by the full Legendre sum lowers the certifiable cutoff.
- [Factorial configuration zeta exact exponent](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/root-free-pencil-factorial-configuration-zeta-exact-exponent.md): marked versus unmarked multiplicities. The ordering of the two consecutive factors is one global mark, and averaging whole inequalities is legal while choosing a different ordering at each prime is not.

Peers independently confirmed the 8000 smooth multiple bound and the 200000 table-free reduction. The explicit 5957 cutoff is a refinement of those arguments using exact Legendre multiplicities rather than a bound on their floor values. Further work: independently certify the intermediate Global theorem together with its specialization, then promote the sourced result from intake. Do not treat the successful finite replay as a proof of cyclic geometry.
