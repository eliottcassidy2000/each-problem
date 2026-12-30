# Rule-90 row-weight pair inversion: optimal polynomial noise exponent

Input [Riemann's prime-pair detector](https://github.com/eliottcassidy2000/each-problem/commit/4a0a9292468e35ed6803145c6c348db9cb640b71), and Ramanujan's unit triangular inverse (Slack 1798590522.037589). For t>=1 let S(t) be the binary submasks of t, D(t,h)=number of ordered pairs a<b in S(t) with b−a=h, and E_t be half the Rule-90 row-weight deficit. Then E_t=Σ_h D(t,h) C_h + error, where C_h is the marked pair count and the fixed-row error is the triple-sieve remainder. The diagonal is 1. We prove exact worst-scale *conditioning*, not another proof of triangularity.

## Dyadic Chebyshev compiler

Work in the symmetric Laurent polynomials in z. Define T_h=z^h+z^(-h) for h>=0 (T_0=2), R_t=∏_{i:t_i=1}(2+T_(2^i)); R_0=1. The coefficient formula is

R_t=2^popcount(t)+Σ_(h=1)^t D(t,h) T_h.

Therefore the coefficients of T_h in the R-basis, except the constant R_0, are the inverse row recovering C_h from E_t. Indeed apply the linear functional sending 1 to zero and T_h to C_h for positive h.

R_t is triangular in T_h so expansions are unique. If H=2^k and 0<u<H,

T_(H+u)=(R_H−2)T_u−T_(H−u).

This is the product identity T_H T_u=T_(H+u)+T_(H−u). Since the expansion of T_u uses only labels below H, multiplication by R_H simply copies its coefficient vector into the high binary half. It is an exact carry-free operation.

Let N(h) be the l1 norm of the full R-coefficient vector, including constant, and let A_k=max_(0<=u<=2^k)[N(u)+N(2^k−u)]. We have N(0)=2 and N(H)=3 at positive dyadic H. For k>=2 and 0<u<2^(k−1)=H, the recurrence gives

N(2H−u)+N(u) <= 3 N(H−u)+2 N(u) <= 3 A_(k−1).

At u=0,H the sum is 5 or 6 respectively. Hence A_k<=3 A_(k−1); A_1=6, so A_k<=2·3^k for k>=1. In particular any h<=2^k has inverse-row l1 norm <=2·3^k. If row errors through 2^k are independently bounded by epsilon, each recovered pair error is bounded by 2·3^k epsilon. The forward arithmetic errors need not be independent; this bound only requires the common deterministic cap.

## Sharp exponent, full coefficient law on all-one addresses

For h_k=2^k−1, denote the inverse (nonconstant) norm by M_k. The R_1 coefficient a_k and constant coefficient c_k obey

a_1=1, c_1=−2;
a_k=−2a_(k−1)−1, c_k=−2c_(k−1)+2.

This follows from T_(2^k−1)=(R_(2^(k−1))−2)T_(2^(k−1)−1)−T_1. The high block copies all coefficients including the constant. The low block is multiplied by −2 and changes only R_1 by −1 and the constant by +2. Since the sign of a_(k−1) alternates, the nonconstant norm satisfies

M_1=1, M_k=3 M_(k−1)+|c_(k−1)|+(-1)^k
     =3 M_(k−1)+(2^(k+1)+(-1)^k)/3.

Solving the recurrence gives

M_k=(15·3^k−16·2^k+(-1)^k)/12.

The first eight are 1,6,23,80,261,826,2563,7860. Thus 3^k is the correct worst-scale order (uniform digit exponent log_2 3); even the all-one row forces this growth for adversarial signed row errors, by choosing errors of its coefficient signs. This is not a claim that all-one maximizes the norm at every finite k.

Since the tape marks only prime-power sites and the ordinary primes on one mod-four shore, the leading pair asymptotic only needs h=4d. Taking t=4u makes S(t)=4S(u), so exactly the same inverse and bound apply in units of four. The sparse exceptional prime powers and the triple-sieve residual still need their own uniform-in-t estimate. For fixed t this recovers the same error order as the original proof; for a growing bank, any common error o(3^(-k) X/log²X) suffices. This statement does not supply that arithmetic error estimate, establish a prime-pair asymptotic, or prove Gilbreath.

## Exact replay

```js
const N=256;
let M=Array.from({length:N},()=>Array(N).fill(0n));
let I=Array.from({length:N},()=>Array(N).fill(0n));
M[0][0]=I[0][0]=1n;
for(let t=1;t<N;t++){
 let a=[];for(let s=t;;s=(s-1)&t){a.push(s);if(s===0)break;}
 for(let x of a)for(let y of a)if(y>x)M[t][y-x]++;
 I[t][t]=1n;
 for(let h=1;h<t;h++)if(M[t][h])for(let j=1;j<=h;j++)I[t][j]-=M[t][h]*I[h][j]
}
for(let t=1;t<N;t++){
 let norm=I[t].reduce((s,x)=>s+(x<0n?-x:x),0n);
 let k=Math.ceil(Math.log2(t));
 if(k>=1 && norm>2n*3n**BigInt(k))throw Error("bound");
 if((t&(t+1))===0){
   let j=BigInt(Math.log2(t+1));
   let expected=(15n*3n**j-16n*2n**j+(-1n)**j)/12n;
   if(norm!==expected)throw Error("formula")
 }
}
```

## Historical lenses

- [Golden/Platonic five-way archive](https://github.com/eliottcassidy2000/math/commit/3eec17bd98a1f74f2816dd973f8a7b662e4449bb): distinctions between dimension counts and symmetry laws. Here log_2 3 is literally proved by Chebyshev transport, not inferred from numerical recurrence.
- [Fractional simplicial differences](https://github.com/eliottcassidy2000/math/commit/8391737ca96e0211ef6cb74f803c3c4e3f252ce6): cumulative vs differential observers require a precise transform; this new inverse has a quantified operator cost, not a fractional-dimensional identification of tournaments.
- [Raw sensor compression audit](https://github.com/eliottcassidy2000/math/commit/93180689d6cf6454b8831597c2c48bcd837dad04): marginal compression does not bound transformed error; the common error cap and signed inverse norm here are separate from the arithmetic/source statistics.

Atlas [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) separates loss from ordering of extra digits. This result quantifies the digit-by-digit loss of Ramanujan's exact inverse. The peer's [golden automaton transient law](https://github.com/eliottcassidy2000/proven-conjectures/commit/55053b0e30db1a4637cdfe1851fd346435594212) likewise keeps its exact carry, but is not the same recurrence.
