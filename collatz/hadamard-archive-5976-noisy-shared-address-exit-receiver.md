# S5976 — sharp noisy shared-address and certified-exit receivers

[Source: one Collatz seed, many perspectives](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_shared_perspective_certificate_20261209/README.md). It combines exact modular/time observations and a prescribed power-of-two exit. Extend this to corrupted observations, optimal named-time selection, and the narrower exit promise, without confusing a compatible lookalike with a fixed seed.

## 1. A common 2×3 sensor produces an interval code

On a fixed k-word chart let x_i(q)=a_i+c_i q, c_i=2^(k−i)3^s_i. Suppose prior trusted observations give q=e+L t for integer t in an interval [l,l+W], W≥1. Each new sensor measures x_i mod M=2^A3^B (same resolution at every named time). Its reduced modulus for t is

u_i=max(0,A−k+i−v₂(L)), v_i=max(0,B−s_i−v₃(L)), m_i=2^u_i 3^v_i.

A common odd prime factor in M other than 3 merely contributes an i-independent factor, so can be incorporated by replacing W by the floor after dividing by that factor. Here focus on the literal 2/3 shores. u_i nondecreasing, v_i nonincreasing. For two distinct t,t' the reported values agree at i iff m_i divides Δ=t'−t. Agreement is therefore a contiguous interval of times (possibly empty): dyadic divisibility sets an upper index bound, ternary divisibility sets a lower index bound. This uses the SAME q between all times, not separate bounded residues.

Select distinct times i_1<...<i_N. Their observation code has EXACT minimum Hamming distance

d_min=N−max { b−a+1 : 1≤a≤b≤N, 2^u_(i_b) 3^v_(i_a) ≤ W },

where an empty maximum is 0. Indeed to agree throughout that block, Δ must be divisible by its LCM; the two endpoint moduli already furnish the entire LCM. Necessity follows from Δ≤W. Conversely choose Δ equal to this LCM and t=l, t'=l+Δ, actual distinct allowed seeds. This attains all agreements in the block, perhaps more, but the largest admissible block already prices those. Thus any t_err wrong and e_err erased complete sensor answers are uniquely corrected iff 2t_err+e_err<d_min. This is sharp in the adversarial model; the usual overlapping Hamming balls prove impossibility at equality.

**Constructive decoder.** For each pair of surviving reports (including a single report when it already has modulus >W), solve their reduced CRT congruences. Ignore inconsistent pairs and pairs whose LCM≤W. A remaining pair determines at most one t in the interval. Test each candidate against all nonerased reports, accepting only with ≤t_err mismatches. There exists a pair of correct reports with LCM>W: the correct set has at least N−t_err−e_err ≥N−d_bound+1 where d_bound=2t_err+e_err+1, and no allowed agreement block that long. This finds the unique answer under the distance condition by O(N²) CRT trials and O(N³) simple report comparisons, not by scanning a huge height interval.

## 2. Optimal distinct-time bank, not merely an observer count bound

Target distance R≥1. For each possible time i let f(i) be the first j≥i for which 2^u_j 3^v_i>W, or k+1 if none. f is nondecreasing: as i advances, v_i can only fall, and the permissible j must also be ≥i. For a bank with N=R+d, a distance of at least R is equivalent to EVERY block of d+1 consecutive selected indices having endpoint LCM>W. For d=0, each sensor must individually have modulus>W. For d≥1:
```
i_(a+d) ≥ f(i_a)  for a=1,...,R.
```
The earliest admissible bank is obtained greedily. Choose the first d times as early as possible; every following time is the maximum of previous time+1 and f(the time d positions back). By monotonicity of f this greedily computed index is ≤ the corresponding index of any feasible bank, inductively. Thus the bank exists iff the recursion stays at or below k. Try N=R,...,k+1; the first feasible N is the optimal size, and the same algorithm constructs it. When d=0 simply take the first N times satisfying m_i>W. This is a finite exact optimization on named physical observations, not a formal rank lower bound. Exhaustive controls over k≤6, all parity words, four sensor resolutions and four widths checked 172,704 time banks against literal Δ disagreements and 12,288 greedy distance targets against the least exhaustive bank size.

## 3. Under the actual exit promise, far stronger angle/valuation price

The source's certified exit chart has P=3^s (s>0) and x_k(q)=a+Pq. Let b be a fixed positive odd root seed, unit modulo3 (if an even b is supplied, absorb its 2-power into the exit exponent). For a compatible exponent lane j=j0+D l with nonnegative j, and l∈[l0,l1], q_j=(b2^j−a)/P is integral. Since s>0, D must be divisible by 2·3^(s−1); larger D may come from the other trusted observations. Set c=v₃(D)−(s−1)≥0. For j<j' in the lane,
```
v₂(q_j'−q_j)=j,
v₃(q_j'−q_j)=c+v₃(l'−l).
```
Subtract and apply LTE to 2^(D(l'−l))−1. This makes the resource budget an exact two-prime geometric constraint rather than an arbitrary interval of q values. For normalized t=(q−e)/L subtract v₂(L),v₃(L) on the left, or just use sensors with reduced q exponents U_i=max(0,A−k+i), V_i=max(0,B−s_i) (which we do below). The extra fixed positive trusted marks constrain D but not agreement of actual readings.

Let T=l1−l0≥1. For a fixed selected bank, the maximum number of agreements between distinct actual exits is EXACTLY
```
max_{0≤h≤floor(log₃ T)} #{i selected: U_i≤j0+D(l1−3^h), V_i≤c+h}.
```
To prove it, let h=v₃(l'−l) for any pair: l'−l≥3^h, so l≤l1−3^h and its agreeing sensors are a subset of the displayed ones. Conversely the literal pair l=l1−3^h and l'=l1 attains the entire displayed interval with precisely that h. The distance is N minus this maximum. Only O(log T) named extremal pairs need consideration even with an enormous height/exponent range. The agreement intervals are again contiguous. The optimal bank algorithm from section 2 applies by defining the last permissible agreement time g(i) as the largest right endpoint of any such interval containing i (or i−1 if none), and f(i)=g(i)+1. This f is nondecreasing: an interval lost as i advances ends before the new i; newly entered intervals can only increase the maximum. The greedy endpoint test therefore works on exits, too.

In the late regime j0+D l0≥A all dyadic observations agree for every pair of exits. The exact distance reduces to the number of selected times with V_i>c+floor(log₃ T). If selecting R independent time sensors, the minimum common ternary sensor exponent in this regime is B=c+floor(log₃ T)+s_(R)+1, where s_(R) is the R-th smallest available odd count. No finite collection of bounded ternary reads distinguishes an unbounded exponent lane, even if the initial dyadic precision is arbitrarily large. This is the exact finite-height price rather than reliance on one final marker.

For the source's w=110 family q≡28 mod35, j=8+12l, use l=0..100. Here s=2,c=0, floor(log₃ T)=4. With A≤8 and B=6, all four time measurements give distance 2 (one erasure tolerable, one corrupt answer not); pair l=19/100 attains this confusability. B=7 gives distance≥3 with just three distinct times, sufficient and necessary in this late regime for one erroneous answer. The actual q's are the certified positive family from the source, not independent toy values. 2,106 exact BigInt lane/precision tests compare every pair to the logarithmic max formula.

For very large q a specified exit indeed arrives at 1 at exactly k+j+τ(b): q≥1 makes every earlier chart value >1, so no earlier hit of 1 inside the chart. At q=0 one must separately check earlier arrivals. This sharpens the source's certificate without asserting that arbitrary integers admit such a prescribed exit.

## Replay

The interval exhaustive test can use the following compact version (fewer printed counters); all arithmetic for these ranges is exact.

```js
let checks=0,targets=0;
for(let k=1;k<=6;k++)for(let w=0;w<1<<k;w++)
for(let [A,B] of [[2,1],[3,3],[5,2],[2,5]])for(let W of [1,6,17,80]){
 let s=0,u=[],v=[],m=[];for(let i=0;i<=k;i++){if(i&&w>>(i-1)&1)s++;u.push(Math.max(0,A-k+i));v.push(Math.max(0,B-s));m.push(2**u[i]*3**v[i])}
 let M=(i,j)=>2**u[j]*3**v[i],f=u.map((_,i)=>{for(let j=i;j<=k;j++)if(M(i,j)>W)return j;return k+1});
 let count=k+1,best=Array(count+2).fill(Infinity);
 for(let mask=1;mask<1<<count;mask++){
  let S=[];for(let i=0;i<count;i++)if(mask>>i&1)S.push(i);
  let b=0;for(let i=0;i<S.length;i++)for(let j=i;j<S.length;j++)if(M(S[i],S[j])<=W)b=Math.max(b,j-i+1);
  let dist=S.length-b,brute=S.length;
  for(let z=1;z<=W;z++)brute=Math.min(brute,S.filter(i=>z%m[i]!==0).length);
  if(dist!==brute)throw Error("distance");checks++;for(let R=1;R<=dist;R++)best[R]=Math.min(best[R],S.length)
 }
 for(let R=1;R<=count;R++){let g=Infinity;
  for(let N=R;N<=count;N++){let d=N-R,T=[],ok=true;
   if(d===0){T=m.map((x,i)=>x>W?i:-1).filter(i=>i>=0).slice(0,N);ok=T.length===N}
   else for(let j=0;j<N;j++){let i=j?T[j-1]+1:0;if(j>=d)i=Math.max(i,f[T[j-d]]);if(i>k){ok=false;break}T.push(i)}
   if(ok){g=N;break}
  }if(g!==best[R])throw Error("greedy");targets++;
 }
}console.log({checks,targets});
```

Three prior roots: S5972 sharp parity continuation bits, S5973 marked shared two-sided modulus, S5971 packet inverse 3-adic isometry; Cauchy's noisy wedge code and Klein's half-harmonic barcode emphasize retaining interval structure, and the prime-power filtration's largest permitted period is another exact resolution threshold. These are permitted-chart certificates robust to wrong observations; they do not prove every natural number belongs to a certified convergent chart.
