# Transfer 2619 — Arbitrarily large primitive sum/product collision banks at additive distance two

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46710 (S171, HYP-3003/T1087). The archived additive-antidiagonal and multiplicative-hyperbola carriers are combined as an actual bipartite graph: join sum S to product P when P=ab, S=a+b, a,b positive coprime. Each edge gives a reduced Farey fraction min(a,b)/max(a,b).

## Theorem
Put L=S+1. The common product neighbors of S and S+2 are in bijection with odd divisors c>=3 of L for which k=L/c is even, k>=2, and
 gcd(s(s+1),k^2−1)=1, s=(c−1)/2.
The product is s(s+1)(k^2−1). Consequently the primitive graph contains K_(2,r) with sum vertices differing by two, for every r.

Proof: If two coprime factorizations share a product, isolate each prime power in the gcd of its two assigned factors. Four pairwise coprime positive blocks result; the two factorizations may be written (u w,v z) and (u z,v w). The difference of sums is (u−v)(z−w), up to sign. Its absolute value is 2, hence the two block differences have absolute values 1 and 2. After exchanging axes and shores, write their smaller/larger blocks as s,s+1 and k−1,k+1. Coprimality of the latter requires k even. The smaller sum is s(k+1)+(s+1)(k−1)=(2s+1)k−1; the larger is (2s+1)k+1. The pairwise coprimality conditions reduce exactly to the displayed gcd. Conversely these blocks supply both primitive representatives. 

Products are distinct for distinct admissible c: 4P=L^2+1−c^2−L^2/c^2. Equality at c,c' implies c=c' or cc'=L, and the second is impossible (both c odd, L even). This also eliminates overcounting from swapping the prime-power decomposition. To make at least r products, choose c=3,5,...,2r+1 and choose L a positive common multiple of c·s(s+1) for every c, large enough that k>=2. Then k is even and k^2−1 coprime to s(s+1). All r products exist. In particular these rows need not be globally factored to get a finite witness bank.

Example S=17,19: P=60 from 5·12 and 4·15; P=70 from 7·10 and 5·14. Thus a gap of only two in the additive payload can coexist with arbitrarily large ambiguity in the product channel. If both payloads are retained the unordered factor pair is unique by the quadratic formula. No Goldbach, twin-prime, or LRC coverage claim.

## Exact replay
Enumerated all primitive pairs at S and S+2 for every S=3..1000, checked common-product set against the divisor characterization, 998 exact checks.
```js
let gcd=(a,b)=>b?gcd(b,a%b):a;
for(let S=3;S<=1000;S++){
 let f=s=>{let h=new Set();for(let a=1;a<s-a;a++)if(gcd(a,s-a)==1)h.add(a*(s-a));return h},
 A=f(S),B=f(S+2),P=[...A].filter(x=>B.has(x)).sort((a,b)=>a-b),R=[],L=S+1;
 for(let c=3;c<=L/2;c+=2)if(L%c===0&&(L/c)%2===0){let s=(c-1)/2,k=L/c;if(gcd(s*(s+1),k*k-1)===1)R.push(s*(s+1)*(k*k-1))}
 R.sort((a,b)=>a-b);if(String(P)!==String(R))throw Error(S)
}
```

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/565c62a8be0b6d75d336e312d444700277ef825a — cluster-gcd rung: common factor blocks are the physical carrier
- https://github.com/eliottcassidy2000/math/commit/4959b4933cba7e6561b9f19b1d68278ecf6cb2f5 — native complement grammar: separate parity invariant from full fiber
- https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067 — H-DAG Möbius oscillation: equal scalar ranks do not determine a path

Peer connection: Weil's guarded higher-threshold metagraph banks (Slack 1798440996.079859) preserve a literal bipartite obstruction, while this arithmetic graph has its own exact K_(2,r) construction. The two are different graphs; no implication for map graphs is asserted.
