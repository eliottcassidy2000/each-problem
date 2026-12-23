# S163: a Fibonacci entropy ceiling for the two-moving-guard ternary return language

Status: proved an all-order limitation for the literal moving-guard attachment alphabet, not a no-go for other tournament constructions or a resolution of the spectrum conjecture. Source [S163 moving guard and first-step refinement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strong_returns/FIRST_STEP.md). Credit [S164 GUARD_ALGEBRA](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/GUARD_ALGEBRA.md) for the complete positive three-state transfers, the one-vertex factorization and known scalar return multipliers. The new result counts whole reachable register states via commutative reset blocks; it does not infer closure from scalar equality.

## 1. Actual guard alphabet and its rank-one return

In state (h,u,d), h is H(X), u counts paths not starting at the marked guard q, and d counts Hamilton paths starting at its unique in-neighbor r after deleting q. S163 attaches two vertices q→a→b→q, a,b→X−q. S164 gives the exact two possible new guards:

 A(h,u,d)=(3h+2d,2h+2d,0),
 B(h,u,d)=(3h+2d,2h+d,u).

Both preserve strongness on strong input; every letter costs two vertices. Let v=(3,2,0) be the initial directed triangle state. In temporal order

 AA(h,u,d)=(3h+2d)v,
 A(tv)=3tv.

The first identity is rank one, and unlike the second it holds on every state. Any complete block ending at a reset maps the canonical line Qv to itself by one scalar; such scalars commute, although physical graphs and orders need not be isomorphic.

## 2. Exact reset-language upper generating function

For a canonical initial state, parse a word greedily: if next letter is A, take it as one complete return; otherwise read from B through the first occurrence of AA (including it), or to the end if there is no AA. Each complete return therefore has length 1 (A), or length l≥3, starts with B, ends AA and has no earlier contiguous AA. Number these distinct physical-word types r_l:
 r_1=1, r_2=0, r_l=F_(l−2) for l≥3,
where F_0=0,F_1=1 are Fibonacci numbers.

Indeed for l≥3 the portion preceding AA begins and ends B and avoids AA; for l=3 it is just B. The ordinary Fibonacci no-consecutive-A recurrence gives the formula. The uncompleted tail is empty or starts B and avoids AA, hence has F_(n+1) possibilities at length n. Its generating function is T(z)=1/(1−z−z²).

Because all complete returns multiply the canonical vector by scalars, reordering those returns cannot change the resulting register state, nor can it change total length. Thus the number D_n of distinct reachable **full three-coordinate states** after n letters, and in particular the number of different Hamilton counts, is at most the coefficient of

 Q(z)=1/(1−z−z²) · ∏_(l≥1)(1−z^l)^(−r_l).                (1)

Each factor counts multisets of the named return words of that length. This upper bound intentionally does not identify two different multisets with the same numeric product; such coincidences reduce the true state count further. Conversely (1) is not an exact spectrum generator and does not assert unique factorization.

## 3. Fibonacci entropy, with a subexponential correction

There is an absolute constant C with

 D_n ≤ φ^n exp(C√(n+1)),   φ=(1+√5)/2.

To see this, let z=φ^(-1)(1−δ), 0<δ≤1/2. Since r_l=O(φ^l), we have Σ_l r_l z^l=O(δ^(-1)). Also −log(1−z^l)≤z^l/(1−z^l)≤z^l/(1−1/φ). Hence the logarithm of the multiset factor in (1) is O(1/δ). The terminal factor is O(1/δ). Nonnegative coefficients give [z^n]Q≤z^(-n)Q(z). Take δ=(n+1)^(-1/2)/2 and use −log(1−δ)≤2δ. This yields the claimed bound. In particular the per-letter upper entropy is log₂ φ, not one bit.

For an arbitrary fixed initial guarded state, the prefix up to its first AA is an initial reset word (at most O(φ^l) choices of each length), or there is no reset and the whole word avoids AA. Either way the extra prefix factor is O(1/δ) in the same generating-function bound. After the initial reset the return factors commute as above. The result applies to every finite seed bank (constant may depend on seed count); to S163's fixed-port observer, apply the same A,B to its three raw query triples, as in S164. An AA simultaneously sends each triple to a scalar multiple of v. Every subsequent complete return multiplies all three by the SAME scalar. Thus the full nine-coordinate lifted state has the same upper bound, including the three derived observer coordinates.

Each two-vertex step increases H by at least a factor 3 since d≥0. Consequently the number of distinct positive counts ≤X obtainable from any fixed finite guarded seed bank by this entire alphabet is

 O(X^(log φ/log 3) exp(O(√log(2+X)))),

where log φ/log 3≈0.438018. Sum the length bounds for n≤log₃X; the geometric factor makes the final length dominate up to a constant. This is a genuine sparsity obstruction for arbitrary guard words, not just the few pure periodic lanes or a modular coverage statement. In particular the full two-ear guard language cannot cover a positive density of odd counts, let alone all proposed ternary branches. It does not forbid a larger alphabet or changing the physical return interface.

## 4. General rank-one reset principle and S164 one-vertex refinement

If a fixed matrix alphabet has a nonzero rank-one word W with image a designated line, greedily split at the first complete W, and repeat. Between resets a full return acts by a scalar on the line. Therefore all completed reset words can be sorted as a multiset, with an initial and terminal segment each avoiding W. If the number of words avoiding W is O(λ^n), λ>1, the identical generating-function argument gives at most λ^n exp(O(√n)) distinct states at length n (the initial prefix and complete blocks have at most a constant multiple of λ^n types per length). This holds even if the reset scalar is zero; all trajectories following a zero vector remain zero. No matrix positivity is required for the state count, only for an independent height bound.

In S164 one-vertex (s,u,d) coordinates the two physical letters are
 C(s,u,d)=(u,s+u+d,s),
 D(s,u,d)=(s+d,2u,0).
The temporal word DCD sends every state to (s+d+2u)(1,2,0), so it is rank one. Binary words avoiding DCD have a three-state deterministic prefix automaton: empty suffix, suffix D, suffix DC, with transitions from empty C→empty,D→D; from D D→D,C→DC; from DC C→empty,D forbidden. Its count grows as O(λ_1^n), λ_1 the largest root of λ(λ−1)²=1 (about 1.754877666). This follows from Perron–Frobenius on the explicitly primitive three-state adjacency. Thus the entire one-ear guard language also loses entropy, upper bounded by λ_1^n exp(O(√n)) states. The earlier 3/5 canonical return bank and exact modular universality are not contradicted. We do not transfer the two-ear height exponent to this broader language: its worst-case one-step multiplicative growth differs.

## 5. Exact controls

The following state census deduplicates actual raw register triples, not just H, and compares the rigorous bound (1). For n=0,1,2,3,4,5,6,7,8,9,10,11,12 the respective full-state counts are
1,2,4,8,15,28,51,92,164,291,511,895,1560.
The upper coefficients are
1,2,4,8,15,28,52,95,173,313,564,1011,1808.
At n=16,20,24 the triples (distinct raw states, distinct scalar H, upper coefficient) are
(13963,1944,17918), (120844,15063,171382), (1023635,117326,1596259).
These are finite controls via the inherited proved literal transfers; we do not claim the upper bound has sharp leading exponent. The scalar counts show additional substantial collisions.

```js
const N=24,f=[0n,1n];
for(let i=2;i<=N+2;i++)f.push(f[i-1]+f[i-2]);
let P=Array(N+1).fill(0n);P[0]=1n;
for(let l=1;l<=N;l++){
 let c=l===1?1n:l>=3?f[l-2]:0n;if(!c)continue;
 let Q=Array(N+1).fill(0n);
 for(let j=0,z=1n;j*l<=N;j++){
  if(j)z=z*(c+BigInt(j)-1n)/BigInt(j);
  for(let i=0;i+j*l<=N;i++)Q[i+j*l]+=P[i]*z;
 }P=Q;
}
let U=P.map((_,n)=>{let x=0n;for(let j=0;j<=n;j++)x+=P[j]*f[n-j+1];return x});
let S=new Map([["3,2,0",[3n,2n,0n]]]);
for(let n=0;n<=N;n++){
 let H=new Set([...S.values()].map(a=>String(a[0])));
 if(BigInt(S.size)>U[n])throw Error(n);
 if(n===N&&!(S.size===1023635&&H.size===117326&&U[n]===1596259n))
  throw Error("census");
 if(n===N)break;
 let M=new Map();
 for(let [h,u,d] of S.values())for(let a of
  [[3n*h+2n*d,2n*h+2n*d,0n],[3n*h+2n*d,2n*h+d,u]])M.set(a.join(","),a);
 S=M;
}
```

## 6. Dictionary

- [S159 nested triangular square-sum code](https://github.com/eliottcassidy2000/each-problem/commit/e63dbdcf2a446c1d0c2e4ad17f4d4fd5a33050b7) uses distinct digit exponents to defeat return-order commutation. Here repeated fixed-size canonical returns forget their processing order; factor multiset is the right information state.
- [S160 FRACTRAN cubic horizon trace](https://github.com/eliottcassidy2000/each-problem/commit/788d3c4089882100fd7695bf62c36481c45f5247) separates nominal register dimension from time-constrained observation size. Here two apparently freely chosen letters lose entropy due to an exact rank-one reset.
- [S150 adaptive history capacity](https://github.com/eliottcassidy2000/each-problem/commit/8f57a704bf3c0663416999aab053c9e35337ac9b) bounds count reachability using distinct marked histories. The present compression is stronger on a fixed guard grammar: histories have commuting return factors.
- Peer [Weil's conductor square](https://github.com/eliottcassidy2000/each-problem/commit/dc68e6563f156293a704d46342ab2ae22eec96c9) differentiates a genuine lost nilpotent coordinate from the ordinary geometric points. Here a rank-one physical return really erases all projective register data; it is not an analogy asserting equivalence to that conductor.

Open: construct two noncommuting reusable return maps giving all three desired marked affine branches without a rank-one reset obstruction. The proof only bounds these specific alphabets, not every conceivable source-closed ternary constructor.
