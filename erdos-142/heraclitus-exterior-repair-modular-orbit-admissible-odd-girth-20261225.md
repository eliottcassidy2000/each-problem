# Exterior endpoint repair: exact gap classification at every modulus

Extends [Parmenides's modular doubling repair graph](https://github.com/eliottcassidy2000/each-problem/commit/774fc078a185725d81c5a6b3cef9c93cc4b5488e). All old sets are genuinely 3-AP-free in the integer interval (0,m). We determine the **sharp** vertex-cover LP ratio for each m, after the compulsory midpoint deletion, not merely the universal 4/3 bound.

Write m=2^e m_odd. For each odd divisor q>1 of m let H_q=<2>⊂(Z/q)^×, with order ℓ_q. Call q admissible if ℓ_q is odd and H_q is free of nontrivial modular three-term arithmetic progressions. Equivalently H_q∩(2−H_q)={1}. Let L(m) be the minimum ℓ_q among admissible divisors, or infinity when none exist.

**The exact worst-case LP factor for the two-endpoint repair is 1+1/L(m)** (interpreted as 1 when infinite). Indeed every odd cycle arising in any AP-free old set has length≥L(m). For finite L the factor is attained by taking the appropriate full doubling orbit with unit weights. This applies to arbitrary nonnegative weights; for all zero repairs interpret the factor as the sharp upper guarantee rather than an undefined ratio 0/0.

## The key modular-to-integer orbit equivalence

Consider a full nonzero doubling orbit modulo an odd q; its standard representatives are in [1,q−1]. If it has a nontrivial modular AP, write endpoints a,c and midpoint b with a+c−2b≡0 mod q, all distinct. Track their representatives a_j,b_j,c_j under repeated doubling, and set E_j=(a_j+c_j−2b_j)/q∈{−1,0,1}. With ε_x=1 if x>q/2 and zero otherwise, the update is
    E_(j+1)=2E_j−ε_(a_j)−ε_(c_j)+2ε_(b_j).
If E_j=1 and E_(j+1)≠0, then E_(j+1)=1 and ε_b=0, with exactly one endpoint above q/2. It cannot change to −1. So perpetual nonzero positive carry would force the nonzero midpoint always below q/2, impossible under repeated doubling (its representative strictly doubles). Similarly perpetual negative carry would force the midpoint always above q/2, where its distance to q strictly doubles. Thus at some j the carry is zero and the orbit contains an actual integer AP. Distinctness persists because doubling is invertible. The converse is immediate. This is a finite arithmetic carry proof, not a heuristic about modular progressions.

More generally for any nonzero periodic vertex of doubling modulo m, its additive order q divides m_odd, and it is a scaled copy of a unit coset aH_q in Z/q. Scaling preserves both the modular relation and the standard-representative integer AP test. Unit multiplication preserves modular AP existence, so every full cycle of additive order q is AP-free as an integer subset iff H_q is modular AP-free. As every cycle of the induced doubling repair graph of odd length comes from a full periodic doubling orbit (outdegree≤1, edge count equals vertex count on the cycle), this classifies all possible odd cycles on AP-free inputs. Conversely a full orbit from admissible q, scaled by m/q, is an allowed AP-free old set; the midpoint is never on a periodic orbit. Its graph is one odd cycle. Its unit cost ratio is exactly ceil(ℓ/2)/(ℓ/2)=1+1/ℓ. The bipartite/odd-cycle rounding bound in the peer proof gives the matching upper bound.

For the normalized criterion, divide a modular AP by its midpoint, a unit in H_q, to get two distinct h_1,h_2∈H_q with h_1+h_2=2. Conversely any such pair gives AP with midpoint 1. This proves H_q∩(2−H_q)={1} precisely when there is none. The residue 1 is always the trivial solution.

## Natural cutoff and Paley comparison

4/3 occurs iff 7|m: order-three means q|2³−1=7. If 7∤m, the next possible maximum is 6/5, occurring iff 31|m, since order-five forces q=31. If neither 7 nor 31 divides m, 8/7 occurs iff 127|m. For any odd ℓ≥3 the Mersenne modulus q=2^ℓ−1 has H={1,2,…,2^(ℓ−1)}, where only powers of two are included. This is integer AP-free because the sum of two different powers of two is not a single power of two. Its orbit length is exactly ℓ, yielding the sharp factor 1+1/ℓ when that cycle is the shortest eligible in m (e.g. ℓ odd prime and m=2^ℓ−1).

There is a useful Paley obstruction. Suppose q=p prime, p≡7 mod8 and 2 generates its quadratic residues H. On a field with quadratic character χ,
    |H∩(2−H)|=(p−3)/4.
To verify, expand (1+χ(x))(1+χ(2−x))/4 over x≠0,2: χ(2)=1, each linear character sum equals −1, and Σ χ(x(2−x))=−χ(−1)=1 (the standard quadratic character sum via counting a split hyperbola). Hence in this full Paley residue case the orbit is AP-free only for p=7. At p=23 the full order-11 cycle is forbidden, but p=89 also has order 11 and its tiny index-eight subgroup is admissible. Thus the same odd cycle length can have different arithmetic feasibility.

Exact check all odd q≤999: 64 had odd order; 15 admissible and 49 not. The admissible q list is 7,31,73,89,127,151,217,337,511,553,601,623,721,881,889. Literal replay:
```js
let good=[],bad=[];
for(let q=3;q<=999;q+=2){
 let H=[],x=1;do{H.push(x);x=2*x%q}while(x!==1);
 if(H.length%2===0)continue;let S=new Set(H);
 let modular=H.some(a=>a!==1&&S.has((2-a+q)%q));
 let A=H.slice().sort((a,b)=>a-b),ordinary=false;
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(S.has(2*A[j]-A[i]))ordinary=true;
 if(modular!==ordinary)throw Error(q);
 (modular?bad:good).push(q);
}
console.log(good,bad.length);
```

Three archive roots: [67-gon cyclotomic Paley completion](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/hexacontaheptagon_cyclotomic_paley_20261129/README.md) separates a named ring from its completed graph; [Petersen/Paley nested reciprocity chart](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/f1_reciprocity_petersen_paley_20261130/README.md) distinguishes primitive multiplication cycles and nested triangle structure; [mixed power dyadic square exception](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/mixed_power_fourier_clocks_and_dyadic_square_exception_20261210.md) keeps wild prime-power strata apart. The classification applies to the repair graph of any AP-free set; it does not guarantee a cost≤1 repair on actual maximum sets, so neither signed mean in #142 follows.
