# Transfer 1587 — explicit order-19 failure of Paley parent optimality

Archive https://github.com/eliottcassidy2000/math/commit/1e0972affaca5b18d7310773aea41c11e282d2d8 (Opus May 27 S7), THM-336. It conjectures H(QR_p)=a(p) at p≡3 mod4. The archived value at p=19 is not the maximum. Compare QR_19 steps {1,4,5,6,7,9,11,16,17} to cyclic interval steps {1,...,9}.
  H(QR_19)       = 1,172,695,746,915
  H(interval19)  = 1,184,212,824,763
  difference      =    11,517,077,848.
Hence a(19)≥1,184,212,824,763. This is an explicit finite lower bound, not an exact global optimum. Deletion comparison reverses: H(QR_19−v)=117,266,659,317 and H(interval19−v)=115,642,276,825, so the same witness does NOT defeat the archived order-18 conjecture.

Exact circlant replay (all intermediate integers <2^53): F(M) counts paths starting at 0 on a subset M containing 0. Remove 0, take first step h, rotate remainder by −h; process in increasing popcount.
```js
function H(n,S){const N=1<<n,pc=new Uint8Array(N),dp=new Float64Array(N);for(let m=1;m<N;m++)pc[m]=pc[m>>1]+(m&1); dp[1]=1;for(let k=2;k<=n;k++)for(let m=1;m<N;m+=2){if(pc[m]!==k)continue;const r=m^1;for(let h of S)if(r>>h&1){const a=((r>>>h)|(r<<(n-h)))&(N-1);dp[m]+=dp[a]}}return n*dp[N-1]}
console.log(H(19,[1,4,5,6,7,9,11,16,17]),H(19,[1,2,3,4,5,6,7,8,9]))
```
Independent standard DP over the 18 remaining vertices yields the deletion values (recurrence append a legal successor). The vertex-transitive full values at 3,7,11 (Paley versus interval) were 3/3,189/175,95095/93027. So 19 is the first prime p≡3 mod4 after 11 and already reverses the parent ranking. The same archived asymptotic guess cannot imply dominance at every prime. No claim about maximality of the interval against all noncirculants.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266 — kind-pasteur-2026-03-14-S77: session close — complete tiling enumeration, 6 proved theorems
- https://github.com/eliottcassidy2000/math/commit/59e361ddc88ac62888af1ab440a4a1e3c3fbcd21 — klein-2026-07-07-S154: bisection identity part 3 (n2*=37 exact => LOO composite '12 tame + 1 far' proved modulo roof; far-element law |Delta|<=CM/e_j measured) + reflection/INDEX/backlog/proof-map updates + session letter + memory refresh
- https://github.com/eliottcassidy2000/math/commit/ac8eb90fedeb9636644cfbafd05886549655386b — claudebox-2026-06-11-S5: close - reflection (two temperatures + level-of-distribution dictionary), CLUSTER-FEED + SESSION-LOG entries
