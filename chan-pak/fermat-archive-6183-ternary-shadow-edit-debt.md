# S6183 — Exponential edit debt along simultaneous ternary shadows

Source [third ternary chain](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_third_ternary_chain_shadow_20261127/README.md). In the literal strong apex family 110 1^b 0 the Hamiltonian height is H_b=5+7·2^b (b≥1). Fix precision k≥2. For every j≥0 there is exactly one b_j modulo P=2·3^(k−1) satisfying H_bj=7·3^j mod 3^k: the target (7·3^j−5)/7 is a unit, and 2 generates the units. Choose successive positive representatives increasing. The first increment can be exactly 3 (the two-hole source calculation). Subsequent increments experience a growing tariff.

For 1≤j<k, the increment d_j=b_{j+1}−b_j satisfies
2^d_j=(7·3^(j+1)−5)/(7·3^j−5) mod 3^k.
The right-hand side is 1+14·3^j/(7·3^j−5), hence ≡1+2·3^j mod 3^(j+1). Since 4^(3^(j−1)) ≡1+3^j mod 3^(j+1), we obtain the exact signed phase
d_j ≡4·3^(j−1) mod 2·3^j.
In particular d_j≥4·3^(j−1), v3(d_j)=j−1, and it is even. The congruence is sharp at precision j+1; at higher precision the unique lift may cost more. For j≥k the target heights vanish modulo 3^k, and any strict advance must be a positive multiple of P. Thus the first L consecutive transitions, for k≥L, cost at least
3+Σ_{j=1}^{L−1}4·3^(j−1)=2·3^(L−1)+1
additional spine vertices. Here an edit inserts one 1 before the terminal 0, rather than appending after it; the old strong tournament is literally an induced subtournament. No fixed positive insertion length can track even three consecutive chain targets modulo sufficiently high precision. More generally v3(2^d−1) is fixed for a fixed d, incompatible with the distinct neighbor valuation j in successive transitions. For the initial three targets the fixed increment3 already gives 7,21,133 rather than 7,21,63 modulo 3.

The family still shadows every individual level at every precision and never equals a target, since H_b≡5 mod7. This theorem prices simultaneous local shadowing in one explicit family, not all apex words or Chan–Pak attainability. It is an exact finite-resolution obstruction rather than a proof of nonexistence.

Replay in JS (36 neighbor tests at k=2..9, exact modular integer arithmetic):
```js
for(let k=2;k<=9;k++){
 let M=3**k,P=2*3**(k-1),mp=new Map(),z=1;
 for(let b=0;b<P;b++){mp.set((5+7*z)%M,b);z=2*z%M}
 let a=Array.from({length:k+2},(_,j)=>mp.get((7*3**j)%M));
 if((a[1]-a[0]+P)%P!==3)throw Error('first');
 for(let j=1;j<k;j++){
  let d=(a[j+1]-a[j]+P)%P;
  if(d%(2*3**j)!==4*3**(j-1))throw Error('tariff');
 }
}
```

Roots: [one-apex binary computational state](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_computational_interfaces_fractran_20261127), [divisible-chain address and atom inventory](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/residues_monoid_tower_tree_20261116), [self-converse even exponent ray](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_self_converse_core_20261118). Shannon's [binary pair-distance defect](https://github.com/eliottcassidy2000/each-problem/commit/4f18744e25045cc665400d9bd7308d7348e8e8c6) prices a different obstruction that also grows exponentially with a named address separation.
