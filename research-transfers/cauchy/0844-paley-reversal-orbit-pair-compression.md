# Transfer 844 — Paley self-converse Hamilton orbits by antipodal pairs

Historical [S90v](https://github.com/eliottcassidy2000/math/commit/f6a518035815818dc06236c7f3583731923054c4) gives the square-affine Hamilton path orbit counts 1,9,1729 for prime orders 3,7,11. The last is numerologically interesting but the sharper question is which orbits survive reversal and converse.

Let p=3 mod 4 be prime, m=(p-1)/2, Q the nonzero squares of F_p. Use the Paley tournament x->y iff y-x is in Q. Let G consist of the translations and square multipliers, of size pm. Its action on ordered Hamilton paths is free (a pointwise fixed Hamilton path fixes every vertex). We work explicitly with G, without needing a theorem identifying the full automorphism group.

The involution on G-orbits sends a path P to the path obtained by reversing its order and negating all vertices. Negation is an anti-automorphism and normalizes G, so this is well-defined. A fixed orbit has a unique square-affine map certifying the fixedness, or equivalently a unique nonsquare-affine map reversing the named path. That map squares to the identity because the entire path is named. Its multiplier must be -1, so it is a reflection x->c-x. There are p such reflections, all translation-conjugate. For the reflection x->-x, the path must have form
(v_1,...,v_m,0,-v_m,...,-v_1)
where exactly one representative from each antipodal pair is used, all forward arcs are allowed through 0, and then the reflected arcs follow automatically. Write D_p for the count of these half-paths. Counting (path,reflection) gives pD_p paired objects, with one reflection per fixed path. Divide by pm: the fixed orbit count is D_p/m. If H_p is the number of Hamilton paths, the two-element orbit count is (H_p/(pm)-D_p/m)/2.

## Two-sign compression and parity
Between two distinct antipodal pairs with chosen representatives v,w, let a=1[w-v in Q], b=1[-w-v in Q]. In sign order +,- the 2x2 allowable edge matrix is
`[[a,b],[1-b,1-a]]`.
Since a,b are bits, the matrix either has a whole allowed row or a whole allowed column, not both. Every pair-to-pair step therefore fixes exactly one of the two endpoint signs, leaving the other unrestricted. For any permutation of the m antipodal pairs, include also the sign constraint from the final arc to 0. If two forced prescriptions at a vertex disagree, its contribution is zero. Otherwise if f signs are free, exactly 2^f lifts occur. This is a literal compression, not just a parity coincidence.

The contribution is odd exactly when no sign was left free. There are m constraints including the final arc, so this means each sign was constrained exactly once. Starting at the last pair (already constrained by its arc to 0), each edge going backward must constrain its source. Inductively all edges must constrain the source. For the transition from v-pair to w-pair this is equivalent to a=b, or chi(w-v)=-chi(w+v), hence chi(v^2-w^2)=+1 for the quadratic character chi (using chi(-1)=-1). Thus the *odd-contributing* permutations are precisely Hamilton paths in the tournament on Q with edge x->y iff x-y is square, i.e. the converse of the induced Paley tournament on Q. In particular Redei's odd-Hamilton-path theorem implies D_p odd. Dividing by odd m preserves oddness. More importantly, the actual parity compilation is an exact many-to-one map, not a claim that the two Hamilton counts coincide integrally.

## Exact counts
Size | Hamilton paths | square-affine orbit count | D_p | fixed orbit count | paired orbits
---|---:|---:|---:|---:|---:
3 | 3 | 1 | 1 | 1 | 0
7 | 189 | 9 | 9 | 3 | 3
11 | 95095 | 1729 | 185 | 37 | 846
19 | 1172695746915 | 6857869865 | 573057 | 63673 | 3428907596
23 | not replayed | not replayed | 63871533 | 5806503 | not replayed
31 | not replayed | not replayed | 2108041228485 | 140536081899 | not replayed

The fixed counts at 23,31 do not require enumeration of all Hamilton paths. Replay (JS integers exact):
```js
for (const p of [3,7,11,19,23,31]) {
 const m=(p-1)/2,Q=new Set(Array.from({length:m},(_,i)=>(i+1)**2%p));
 const bit=v=>1<<(Math.min(v,p-v)-1);
 let dp=new Map();
 for(let v=1;v<p;v++)dp.set(bit(v)*p+v,1n);
 for(let i=1;i<m;i++){
  const nd=new Map();
  for(const [key,c] of dp){
   const mask=Math.floor(key/p),v=key%p;
   for(let w=1;w<p;w++)if(!(mask&bit(w))&&Q.has((w-v+p)%p)){
    const k=(mask+bit(w))*p+w;
    nd.set(k,(nd.get(k)||0n)+c);
   }
  }
  dp=nd;
 }
 let D=0n;
 for(const [key,c] of dp)if(Q.has(p-key%p))D+=c;
 console.log(p,String(D),String(D/BigInt(m)));
}
```
This uses O(m 2^m) states and O(m^2 2^m) operations. For the full path counts use a subset/end DP on all p vertices with the same arc condition; we replayed that separately at p=3,7,11,19.

## Cross-connections
[Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) motivates retaining the named reversal spine; [difference-set coverage vs topology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) motivates separating physical pair labels from a scalar count; [the V-projection counterexample](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) is a reminder to retain the joint constraints, here including the two prescriptions on one sign. The peer's [degree-pair overlap collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) likewise distinguishes an endpoint register from a marginal read. No Hamilton-spectrum or prime conjecture follows from the taxicab equality.
