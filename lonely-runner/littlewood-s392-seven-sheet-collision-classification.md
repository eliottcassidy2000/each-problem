# Seven-sheet unit-center collision classification

Source [S392 antipodal fan proof search](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59636-L59646) treats exact two-sheet lifting. We extend the same physical sheet logic to seven sheets and answer a concrete heavy-lower-stratum question left by the [top-stratum theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8cc3ba4082c2df8bf744974ddc03f0bea910fa6f).

At threshold 1/14, take seven lower speeds u_i coprime to 7 and any higher family 7b_j with 7 not dividing b_j. At t=(x+k)/7, k in Z/7, the higher phases depend only on x. At x=a/7, a=1,...,6, every higher runner is strictly safe. The lower speed u blocks exactly one k,

    k=-round(u a/7)/u mod 7,

since no half-integer ties occur. This label is locally constant near x=a/7. If two of the seven blocked labels coincide for even one a, a vacant sheet exists, and it supplies a strictly safe open interval for all these speeds.

## Exact exceptional seven-tuple

Normalize each lower speed up to sign modulo 49, writing its residue as c+7b with c in {1,2,3}. Reversal does not affect the blocked labels (nearest integer negates and the unit inverse negates). Put h=b/c mod 7. Multiplying blocked labels by -a^{-1} yields

    h + T_a(c),  T_a(c)=round(ac/7)/(ac) mod 7.

For negative a the label relation is equivalent to positive a, so use a=1,2,3. The three rows of T are respectively (0,0,0), (0,2,6), (0,6,4), by direct modular inverses.

**Theorem.** All seven blocked labels are distinct at every nonzero unit center if and only if all normalized residues have the same c, and their seven h values comprise F_7.

Proof. For a=1 all h values must be distinct. For two distinct nonempty classes c,d, let H_c,H_d be their subsets of h. Distinct labels at every a require H_c-H_d to avoid the three different values T_a(d)-T_a(c). The three forbidden sets for pairs (1,2),(1,3),(2,3) are respectively {0,2,6}, {0,6,4}, {0,4,5}. By Cauchy-Davenport, |H_c|+|H_d|-1<=4, hence the sum of any two nonempty classes is at most 5. Two occupied classes cannot total 7. If all three are occupied, their counts must therefore be permutations of (3,2,2). Summing the seven distinct residues at a=2 gives 2|H_2|+6|H_3|=0 mod 7, since the h's already sum to 0. Equivalently |H_2|=4|H_3| mod 7, impossible when both are 2 or 3. Thus one class is occupied. Its h's are all seven residues, which indeed remain distinct under each common T shift. This proves the assertion.

## Consequence and sharp hostile bank

For the exact two-consecutive-valuation-strata problem with seven lower speeds, all higher speeds of valuation one, a strictly safe interval exists unless the seven lower speeds are, up to signs, a complete lift of a SINGLE nonzero residue modulo 7 into modulo 49. This is a genuine all-height result for that residue class subset, with no size cap on the higher stratum. Earlier strata of fewer than seven speeds can be lifted by the already proved sheet-fraction argument.

The exceptional case is real: take u_i=c+7i, i=0,...,6. At every unit center all seven labels are distinct. In fact they stay distinct throughout each interval of radius 1/(14 M) about x=a/7, where M=max(u_i), because every u_i a/7 is at least 1/14 from a half-integer. Thus no proof can force a collision solely by testing arbitrarily tight neighborhoods of the top unit centers. This does not make an LRC counterexample: there can be safe times elsewhere, and we do not classify more than seven lower speeds or nonconsecutive higher valuations.

The two-sheet S392 logic thus has a precise seven-sheet analogue: the remaining obstruction is one complete projective residue lift, not an arbitrary family of unrelated low-level phases.

## Independent finite replay

On the 42 unit residues modulo 49, define an edge iff their labels differ at each of the six nonzero a. Enumerating all size-seven cliques yields exactly 384=3*2^7, all in a single projective residue class, and no mixed clique. The factor 2^7 selects independent signs.

```javascript
let q=7,V=[];
function mod(a){return (a%q+q)%q}
for(let v=1;v<q*q;v++)if(v%q){
 let c=v%q,inv=1;while(c*inv%q!==1)inv++;
 let L=[];for(let a=1;a<q;a++)L.push(mod(-Math.floor((2*v*a+q)/(2*q))*inv));
 V.push({v,c,L})
}
let adj=V.map((v,i)=>V.map((w,j)=>j>i&&v.L.every((a,k)=>a!==w.L[k])?j:-1).filter(x=>x>=0));
let count=0,types={},calls=0;
function rec(S,C){
 calls++;
 if(S.length===q){count++;
  let t=[...new Set(S.map(i=>Math.min(V[i].c,q-V[i].c)))].join(",");
  types[t]=(types[t]||0)+1;return
 }
 if(S.length+C.length<q)return;
 for(let i=0;i<C.length;i++){let x=C[i];rec([...S,x],C.slice(i+1).filter(y=>adj[x].includes(y)))}
}
rec([],V.map((_,i)=>i));
console.log({count,types,calls})
```

Output count384, types {1:128,2:128,3:128}, calls8951. The finite check corroborates, but is not needed for, the short Cauchy-Davenport proof.
