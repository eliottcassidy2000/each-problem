# Transfer 769: the 42 boundary is unique only through four self-product legs
Source [S116m15](https://github.com/eliottcassidy2000/math/commit/cd687f9da24ef3a239aa35ad8594ab25e593c943) interprets 42→43 via the Hurwitz triangle and Sylvester unit fraction. Make the precise reciprocal constraint finite and extend it beyond triangles.

For sorted integers 2≤a≤b≤c with reciprocal sum<1 let f=1/(1−1/a−1/b−1/c); the maximum f is 42, attained only at (2,3,7). An exact classification of integer f is {2,3,4,5,6,7,8,9,10,12,15,18,20,24,42}; respectively 10,8,6,2,4,1,2,1,2,3,1,1,1,1,1 sorted triples (44 total). This makes explicit that 43 is outside this reciprocal measurement's image, not the first integer inaccessible to multiplication. Proof of max: a≥4 gives f≤4; a=3,b≥4 gives ≤6; a=b=3 needs c≥4 gives ≤12; a=2,b≥5 gives ≤10; a=2,b=4 needs c≥5 gives ≤20; a=2,b=3 needs c≥7 gives ≤42. For integer f=m, the equation is a reciprocal sum (m−1)/m. Thus a≤3m/(m−1); putting R=a(m−1)−m>0 gives b≤2ma/R and c=mab/(bR−ma), requiring positive denominator, integrality and c≥b. Exhaustive finite replay:
```js
for(let m=2;m<=42;m++){let v=[];for(let a=2;a*(m-1)<=3*m;a++){let R=a*(m-1)-m;if(R<=0)continue;for(let b=a;b*R<=2*m*a;b++){let z=b*R-m*a,w=m*a*b;if(z>0&&w%z===0&&w/z>=b)v.push([a,b,w/z])}}if(v.length)console.log(m,v.length)}
```

Now generalize the self-product equation to n legs:
sum 1/a_i + 1/prod a_i = 1, a_i≥2.
Every pair of a_i is coprime: multiply by total product, reduce mod a common prime of any two denominators, and every term except the constant 1 vanishes. Thus they are distinct and can be sorted. The Sylvester chain is unique for n=2,3,4, but **not** at n=5. There are exactly three sorted solutions at n=5:
(2,3,7,43,1807),
(2,3,7,47,395),
(2,3,11,23,31).
At n=6 there are exactly eight:
(2,3,7,43,1807,3263443),
(2,3,7,43,1823,193667),
(2,3,7,47,395,779731),
(2,3,7,47,403,19403),
(2,3,7,47,415,8111),
(2,3,7,47,583,1223),
(2,3,7,55,179,24323),
(2,3,11,23,31,47059).
This is a pairwise-coprime denominator condition, not the distinct-prime-only primary pseudoperfect number problem. The proof is an exact bounded tree: after prefix product M let residual reciprocal deficit be K/M>0. With r terms remaining, next a satisfies K a>M and K a≤rM+1 because all remaining denominators≥a and the final reciprocal product is at most 1/(M a^r). Update (M,K)→(Ma,Ka−M). At last term a=(M+1)/K exactly. Prune only by increasing order and gcd(a,M)=1. This is both necessary and sufficient, including all composite denominators. 
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function sol(n){let out=[],nodes=0;function rec(arr,M,K){nodes++;let r=n-arr.length;if(r===1){if((M+1n)%K===0n){let a=(M+1n)/K;if(a>BigInt(arr.at(-1)||1)&&gcd(M,a)===1n)out.push([...arr,String(a)])}return}
let lo=M/K+1n,prev=BigInt(arr.at(-1)||1)+1n;if(lo<prev)lo=prev;let hi=(BigInt(r)*M+1n)/K;for(let a=lo;a<=hi;a++)if(gcd(a,M)===1n)rec([...arr,String(a)],M*a,K*a-M)}
rec([],1n,1n);return {n,nodes,out}}console.log([2,3,4,5,6].map(sol))
```
The nodes visited are exactly 3,6,15,44,1283. Thus the 42→43 extension really is unique at four legs, but the next rung has alternative coprime repair schedules. Every solution extends to one more leg by appending product+1, so these branches persist forever, unlike the prime-only chain. This is a literal alternative repair family rather than a numerological assertion that the fifth Fermat prime is last. A further question is the growth of the count of non-Sylvester coprime repair schedules.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2d4143c85723c9923d1cb33a09433c677f6456a6 — opus-2026-07-14-S292: THM-755 COMPLETED IN LEAN sorry-free kernel-pure -- Fourier envelopes instantiated: fourierCoeff (interval-family coefficient, genuine interval integrals), fourierCoeff_norm_le_measure (origin cap via norm-of-integral), fourierCoeff_norm_le_env (spoke envelope via integral_exp_mul_complex closed form, n/(pi m)), spectral_thm755 (composition with capped_envelope_kernel: Sum ||c(lv)||^2 <= m G^2 + (n/(pi v))^2/m); all audited [propext, Classical.choice, Quot.sound]; remaining bridge = Poisson (klein THM-731 chain, named). Canon Lean section + HYP-6725 + build field notes
- https://github.com/eliottcassidy2000/math/commit/f46895106a3eeda32479847e3fff909d48a53872 — mac-mini-2026-07-20-S151: THM-1745 -- multi-straddle moment counts combine by MAX (HYP-8560 answered; lcm/sum refuted on 5 patterns), completing the law M* = max-over-straddles(r*(p+|n|)/gcd(p,|n|)); revealed as a coprime-pair first-return-time computation = the LRC family (M(S)=max_t min||v_i t||, Farey/AP return levels) in a Gaussian-moment theatre; structural analogy not a reduction
- https://github.com/eliottcassidy2000/math/commit/75d9e2967eaf1f310ddc2473719195357bb6c3fb — codex-2026-06-01-S540: characterize sector-vector realizability
