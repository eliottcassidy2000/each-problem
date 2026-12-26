# Plasma L28: all trailing-one levels have unbounded first-return expansion, with exact moment threshold

2026-12-26. **Proved for explicit positive integer cylinders**, with 1,188 exact checks. No divergence or convergence claim. Source: actual [wiki lemma rows 40–44 (L25–L29)](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/lemmas.md#L40-L44) and complete [L28 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/spine_potential/L28_excursion_obstruction_105/_proof.md). L28 shows one fixed first-return growing excursion at trailing-one level 1. We prove unbounded first-return growth at *each* level, and its actual-integer moment law for a named subfamily. Windows crossing a return remain outside the obstruction.

## Exact one-recharge cylinders
Use native Syracuse map S(x)=(3x+1)/2^v, v=v₂(3x+1); t(x)=v₂(x+1). Fix t≥1 and write n=2^t m−1 with m positive odd. For any u≥1 and T≥t, impose
    3^t m ≡ 1+2^u(2^T−1) mod 2^(u+T+1).       (1)
This singles out exactly one odd residue class of m; equivalently one class of n modulo 2^(t+u+T+1).

The first t−1 odd steps each have valuation 1 and decrease the trailing-one count by 1, reaching x=2·3^(t−1)m−1 of trailing-one count1. Its next step has v=u+1 exactly and lands at y=(3^t m−1)/2^u with t(y)=T. The following T−t steps each have valuation1. The t-word is
    t,t−1,...,1,T,T−1,...,t
(with the appropriate empty parts), and the first return to initial t really occurs at block T, never earlier. Valuation word (1 repeated t−1, u+1, 1 repeated T−t), total T+u. The exact endpoint is
    S^T(n) = [3^T(n+1)+2^t·3^(T−t)(2^u−1)]/2^(T+u) −1.    (2)
It has the pure slope A_(u,T)=3^T/2^(T+u) and positive affine carry (all actual odd steps add a positive term). In particular with u=1 and arbitrary T≥max(t,2), S^T(n)/n > (3/2)^T/2, unbounded. Every potential n^α g(t(n)), α>0 and arbitrary positive gauge g, has the same unbounded first-return ratio to the power α, since the gauge cancels. Source L28 is t=u=1,T=4 and (2) gives (81n+103)/32. The exact dyadic depth t+u+T+1 is minimal for the specified itinerary and first-return level: omit the last bit and the sibling m shifted by 2^(u+T) keeps u but makes t(y)>T, hence returns later. This is the first-hit distinction, not a conclusion from a later meeting.

## Exact natural-density moment law for the marked subfamily
Use the actual positive integers n≤X with t(n)=t, each equally weighted. The denominator N_t(X)=X/2^(t+1)+O(1). On the union of the above cylinders write R(n)=S^T(n)/n, and define the marked variable to be zero elsewhere. (We are not assuming every orbit returns.) The relative density of each cylinder (u,T) is 2^(−u−T) by (1), since m is restricted to odd integers. This is a deterministic finite congruence count, no orbit independence. Put
    p_c = log 2 / log(3/2).
For every p>0:
- If p<p_c, the mean of R(n)^p on this conditional sampling space tends exactly to
    [((3/2)^p/2)^t / (1−(3/2)^p/2)] · [1/(2^(p+1)−1)].
  In particular the marked mass at p→0 tends to 2^(1−t).
- At p=p_c the same mean equals
    log₂ X / (2^(p_c+1)−1) + O_t(1).
- If p>p_c it is Θ_{t,p}(X^(p log₂(3/2)−1)).
These are certified first-return contributions to the moment, not an upper bound for any other excursions.

Proof: every existing marked pair satisfies 2^(u+T) ≤ 3^t m−1+2^u ≤ C_t X, so u+T≤L=⌊log₂ X⌋+O_t(1). The count per cylinder is N_t(X)2^(−u−T)+O(1), uniformly. Equation (2) implies
    A_(u,T) ≤ R(n) ≤ A_(u,T)(1+C_t 2^u/n) ≤ C'_t A_(u,T)
because 2^u≤3^t m−1≤C_t n. Let A=(3/2)^p. Replacing each cylinder count by its main term incurs error
    O(1/N_t) Σ_{u+T≤L} A^T 2^(−pu) = O_{t,p}(X^(p log₂(3/2)−1)).
For p<p_c the error vanishes and the series of main terms is summable. For each fixed cylinder the ratio tends to its slope; upper domination and the same tail error give the exact limit by two successive geometric sums. At p=p_c, the leading sum over u+T≤L is Σ_{u≥1}2^(−(p+1)u)(L−u−t+1)_+=L/(2^(p+1)−1)+O_t(1). The pointwise difference R^p−A_(u,T)^p is at most C_{t,p}·2^T2^(−pu)2^u/n, by the bounded relative range and mean-value bound. Since 2^(T+u)≤C_t n, this is bounded by a constant, so its conditional average adds O_t(1). Finally, for p>p_c, the count upper and geometric sum give the stated upper order. Choose u=1 and T=⌊log₂ X⌋−c_t with fixed c_t big enough that one full m-modulus fits below (X+1)/2^t. Then at least one marked source exists, with R^p≥constant·X^(p log₂(3/2)), giving the lower order after dividing by N_t(X).

## Replay
```js
function v2(n){let t=0;while(n%2n===0n){t++;n/=2n}return t}
function invOdd(a,k){let x=1n;for(let i=1;i<k;i++){let p=1n<<BigInt(i);if((a*x-1n)&p)x+=p}return x}
let tests=0;
for(let t=1;t<=6;t++)for(let u=1;u<=6;u++)for(let T=t;T<=t+10;T++){
 let mod=1n<<BigInt(u+T+1),p=3n**BigInt(t),target=1n+(1n<<BigInt(u))*((1n<<BigInt(T))-1n),m=(target*invOdd(p,u+T+1))%mod;
 for(let r=0;r<=2;r++){let M=m+BigInt(r)*mod,n=(M<<BigInt(t))-1n,x=n,vals=[],ts=[v2(n+1n)];for(let j=0;j<T;j++){let v=v2(3n*x+1n);vals.push(v);x=(3n*x+1n)>>BigInt(v);ts.push(v2(x+1n));}
 if(vals.join()!==[...Array(t-1).fill(1),u+1,...Array(T-t).fill(1)].join()||ts.at(-1)!==t||ts.slice(1,-1).includes(t)||x!==((3n**BigInt(T)*(n+1n)+(1n<<BigInt(t))*3n**BigInt(T-t)*((1n<<BigInt(u))-1n))/(1n<<BigInt(T+u))-1n))throw Error("window");
 let sibling=M+(mod>>1n),y=(p*sibling-1n)>>BigInt(u);if(v2(y+1n)<=T)throw Error("precision");tests++;
 }
}
console.log(tests);
```

Archive lenses: [seven-return least-source decoder](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/seven_return_native_recursions_20261029/COLLATZ.md) separates complete-return growth from original-source descent; [atomic tail reset](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/atomic_tail_reset_20261029/ATOMIC.md) retains original-source weights rather than reweighting endpoints; [Nemenyi's zero-run multiplier quotient](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/nemenyi-zero-run-multiplier-finite-binary-quotient.md) uses a literal finite boundary return in place of a mantissa approximation. Peer connection: the recent exact minimax precision split (Hadamard and Ramanujan) keeps the charter and shortcut conventions separate. Our proof directly uses accelerated positive odd steps and exact last-bit control. It does not resolve descent at arbitrary stopping rules.
