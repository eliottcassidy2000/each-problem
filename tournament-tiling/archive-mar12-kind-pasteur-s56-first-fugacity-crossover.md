# The 13-vertex Hamiltonian reversal occurs at a unique positive cycle weight

[March 12 S56](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc) already contains the exact order-13 census independently replayed in our S55 note; credit that earlier archive result. The new question is why the carousel wins despite the quartic tournament's richer low-order cycle inventory. The exact odd-cycle collection polynomials resolve this:

| Board | Individual odd cycles | Pairs | Triples | Quadruples |
|---|---:|---:|---:|---:|
| Carousel, steps 1,2,3,4,5,6 | 606027 | 436748 | 87568 | 3224 |
| Quartic, steps 1,2,3,5,6,9 | 645937 | 439452 | 77428 | 2119 |

Both constant coefficients are 1, and no collection of five odd cycles fits. The carousel loses by 39,910 individual cycles and 2,704 pairs, but gains 10,140 triples and 1,105 quadruples. With cycle weight z, the difference is

    z (1105 z³ + 10140 z² − 2704 z − 39910).

There is exactly one positive root of the bracket: its coefficients in descending order have one sign change, and evaluations at 19/10 and 2 have opposite signs. The crossover is 1.917945435502…; below it the quartic polynomial wins, above it the carousel wins. In particular at z=2, the [Rédei–Berge Hamiltonian specialization](https://arxiv.org/abs/2307.05569) favors the carousel by 8164. So the reversal is driven strictly by disjoint pack capacity of sizes three and four, rather than by the supply of single cycles. This does not establish a crossover law in higher orders.

```javascript
const poly=(n,S)=>{const R=new Set(S),N=1<<n,C=Array(N).fill(0n);function walk(s,e,m,d){if(d>=3&&d%2&&R.has((s-e+n)%n))C[m]++;for(let v=s+1;v<n;v++)if(!(m>>v&1)&&R.has((v-e+n)%n))walk(s,v,m|1<<v,d+1);}for(let s=0;s<n;s++)walk(s,s,1<<s,1);const B=[[1n]];for(let W=1;W<N;W++){let a=W&-W,Y=B[W^a].slice();for(let u=(W^a);u;u=(u-1)&(W^a)){const m=u|a;if(C[m])B[W^m].forEach((b,k)=>Y[k+1]=(Y[k+1]||0n)+b*C[m]);}B[W]=Y;}return B.at(-1).map(String);};
console.log(poly(13,[1,2,3,4,5,6]),poly(13,[1,2,3,5,6,9]));
```

Proof of the recurrence in the replay: every cycle is rooted at its least vertex, and multiplicities are tabulated by support. On a nonempty available set W, either its least vertex is unused or the chosen family contains one odd cycle through it with support U. Recurse on W minus the vertex or W minus U, respectively, shifting degree by one in the second branch. This counts each collection exactly once.

Three archive roots: S36's squarefree-log retrieval of the named support multiplicity, S44's pack-length projection, and S52's fugacity computation. The earlier S55 census by itself did not say which disjoint pack sizes paid the loss; the full polynomial gives a signed ledger and an exact switching threshold.