# Algebraic inverse phases have an exact height tariff

Following [Hadamard's exact-repeat exclusion](https://github.com/eliottcassidy2000/each-problem/commit/372fbcbfef587d4ed5af34fbb086fa2713ca854c) and [physical repeat tariff](https://github.com/eliottcassidy2000/each-problem/commit/808a55be6f49fa23dbd83a89c372b012780a30ad), an algebraic phase cannot keep its arithmetic description bounded, even when its selected real embedding stays bounded and no exact repeat occurs.

Suppose a hypothetical infinite physical itinerary in a finite bank of strictly expanding affine Collatz charts F_i(x)=(3^{k_i}x+B_i)/2^{h_i}, with integral positive x_j and bounded real inverse phases c_j solving

    x_j+c_j = R_j(x_0+c_0),   R_j=3^{K_j}/2^{L_j},

where K_j,L_j are accumulated odd and shortcut counts. Strict expansion in a finite bank ensures R_j→infinity and L_j→infinity. Suppose c_0 is algebraic of degree d over Q. All c_j belong to the same field E=Q(c_0) and have exact degree d because the transformations are nonsingular rational affine maps.

**Theorem.** With absolute logarithmic Weil height h and primitive integer minimal polynomial f_j of c_j (positive leading coefficient a_j), as j→infinity,

    h(c_j)=L_j log 2 + (d-1)/d log R_j + O(1)
          =(L_j log 2 + (d-1)K_j log 3)/d + O(1),

    log Mahler(f_j)=L_j log 2 + (d-1)K_j log 3 + O(1).

For all sufficiently large j, the dyadic leading coefficient exponent is exactly

    v_2(a_j)=d L_j - v_2(Norm_E/Q(x_0+c_0)).

The constants depend on c_0,x_0 and the phase bound, not on the word length.

Proof: write η=x_0+c_0. It is nonzero by positivity of x_0 and the phase. Normalize each finite place valuation by v_p(p)=1 and use the local degree weights [E_v:Q_p]/d. At every place above 2,
v(c_j)=v(R_j η−x_j)=v(η)−L_j eventually, since x_j is integral and the first term has negative valuation. The contribution to the absolute height from 2 is therefore L_j log 2 − (log 2)/d times v_2(Norm η). For every odd prime p, v(R_j)≥0, so v(c_j)≥min(v(η),0); the remaining finite contribution is nonnegative and uniformly bounded, with only the finitely many denominator primes of η involved.

At archimedean embeddings σ, the literal equality

    σ(c_j)−c_j = R_j(σ(c_0)−c_0)

holds. The designated real embedding of c_j stays bounded. For each other embedding, σ(c_0)−c_0≠0 by separability and choice of primitive generator, and therefore log^+|σ(c_j)| = log R_j+log|σ(c_0)−c_0|+o(1). Counting complex conjugate embeddings separately gives (d−1)/d log R_j+O(1). Add the local contributions to obtain the height formula. The Mahler identity log M(f_j)=d h(c_j) then gives the second formula. Finally the p-adic Gauss norm of the primitive polynomial is one, so the factorization over an algebraic closure gives v_p(a_j)=−sum over p-adic conjugates of min(v_p(root),0). At 2 all roots have negative valuation eventually, so the sum is dL_j−v_2(Norm η), as asserted. This is a local multiplicative identity, not an appeal to a conjectural absolute shtuka.

**Consequences.** A degree-d algebraic phase must carry a coefficient of bit length at least dL_j−O(1) from the leading coefficient alone; a finite polynomial/height-bounded register is impossible. If d>1, keeping only the chosen bounded real embedding forgets d−1 exponentially diverging conjugates. In particular, an all-embedding bounded algebraic phase must be rational, in which case Hadamard's denominator escape applies; the above covers algebraic inputs with an even initial denominator as well. The proof does not force c_0 to be algebraic or a repeated phase, and gives no obstruction to arbitrary transcendental phases.

## Finite exact quadratic check

To test the leading-coefficient identity without assuming an infinite physical orbit, take c_0=sqrt(2) and finite words in the genuine expanding shortcut blocks 110,101,011. Their shifts are 5,7,10 and slope 9/8. Lift each word to its least nonnegative 2-adic input residue, choosing the positive representative if zero. The algebraic dummy phases need not be actual bounded future phases; here only the exact local denominator identity is tested (which does not require bounded real phases). For every prefix the primitive quadratic coefficients are obtained by dividing [D²,−2aD,a²−2b²] by their gcd, where c=(a+b sqrt(2))/D. On 1,092 words of macro length 1–6, all 6,015 prefix checks give v2(leading)=6j−v2(x_0²−2). One-letter leading coefficients are 64,64,32, respectively; the even entrance supplies the norm correction.

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function v2(a){if(a===0n)throw Error('zero');let r=0;while(!(a&1n)){a/=2n;r++}return r}
const bank=["110","101","011"];let cases=0,checks=0;
for(let r=1;r<=6;r++)for(let z=0;z<3**r;z++){
 let w=[],m=z;for(let i=0;i<r;i++){w.push(bank[m%3]);m=Math.floor(m/3)}
 let x0=0n,y=0n,N=1n,A=1n;
 for(const e of w.join("")){
  if(Number(y&1n)!==Number(e)){x0+=N;y+=A;}
  if(e==="1"){y=(3n*y+1n)/2n;A*=3n}else y/=2n;
  N*=2n;
 }
 if(x0===0n)x0=N;let x=x0;
 let a=0n,b=1n,den=1n;const v=v2(x0*x0-2n);
 for(let j=0;j<w.length;j++){
  const shift=w[j]==="110"?5n:w[j]==="101"?7n:10n;
  if((9n*x+shift)%8n)throw Error("bad cylinder");x=(9n*x+shift)/8n;
  a=9n*a-shift*den;b*=9n;den*=8n;
  let f=[den*den,-2n*a*den,a*a-2n*b*b],g=f.reduce(gcd);
  if(v2(f[0]/g)!==6*(j+1)-v)throw Error("leading coefficient");checks++;
 }
 cases++;
}
console.log(cases,checks)
```

Three archive lenses actually read: [MRB actual conjugate height](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/mrb_conjugate_local_limit_and_height_20261210.md) uses all physical conjugates instead of the designated real sum; [five-core marked reassociation interface](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/session252_fivefold_bridges_20261111/golden/PROOF.md) distinguishes composition from marked boundary history; [GSMA rank-two Thue norm slice](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/session127_gsma_norm_collapse_20261031/volume/THEORY.md) distinguishes full algebraic rank from a single bounded coordinate. Here the missing information is precisely the independent dyadic denominator and conjugate height; bounded real phase alone is not arithmetic compactness. Neither Collatz nor the infinite-positive membership of the adaptive bank is resolved.