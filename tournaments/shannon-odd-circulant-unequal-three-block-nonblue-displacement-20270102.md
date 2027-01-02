# Every unequal three-block splice on an odd circulant is non-blue: a named displacement obstruction

This is an independent constructive refinement of the [already completed all-order pure-blue classification](https://github.com/eliottcassidy2000/each-problem/commit/f8f26f314f2f145ffdfb9a2290ad43c3bce5545e) and its [odd two-swap proof](https://github.com/eliottcassidy2000/each-problem/commit/86dc49675d8919d978fc77fb308376df6c9821c2), not a priority claim. Weil and Hadamard now give separate quantitative four-prefix and cycle-cut approaches. Our result is a family of explicit *open Hamilton-path* rejection witnesses from the named step set, including composite odd orders; it does not assert a uniform fraction of all paths or a Chan–Pak realization.

## The displacement test

Let T be any circulant tournament on Z/n with skew step set S. Every reflection r_t(x)=t−x is an anti-automorphism. Suppose τ is an involutory anti-automorphism (in particular the reversal of a blue path). Then the displacement map x↦τ(x)−x must be injective mod n. Otherwise τ(x)=x+d and τ(y)=y+d for distinct x,y, and the automorphism τ∘r_(x+y+d) exchanges x and y. Impossible: it would reverse their tournament arc. This test does not assume prime order, an affine automorphism group, or any spectral classification.

## The unequal-block theorem

Work in a chart with forward unit step 1. Partition Z/n in its ordinary cyclic order into consecutive intervals A,B,C of lengths a,b,c, where n=a+b+c is odd, a≥1, 1≤b<c. Take the path in order B,A,C with each interval traversed increasingly. It is directed iff b+1,c+1 belong to S, since its two seam steps are c+1 and b+1. It is always non-blue under these hypotheses.

Proof. Writing positions i from 0 to n−1, the path P has P(i)=i+a for i<b; P(i)=i−b for b≤i<n−c; P(i)=i for i≥n−c. Its reversal displacement in this position register is D_i=P(n−1−i)−P(i)=n−1−2i+k_i. Put h=min(c,n−c), j=max(c,n−c); the five nonempty intervals have breakpoints 0,b,h,j,n−b,n and respective k_i=−a,b,0,−b,a. This holds for either order of c and n−c.

Because n is odd, D is injective iff θ_i=i−k_i/2 is injective (all divisions by 2 are modular). Each interval is translated to a cyclic interval. If the images partition the ring exactly once, the multiset of their starts must equal the multiset of their exclusive ends: at every cyclic boundary the incoming and outgoing coverage counts agree. The five image starts are

    a/2, b/2, h, j+b/2, −b−a/2.

Their five exclusive ends are precisely the negatives of these starts, in a different order (since h+j=n). Therefore the start multiset must be invariant under negation. In odd modulus such an invariant multiset of odd cardinality contains 0 with odd multiplicity. But none of the displayed starts is zero: a,b are strictly between 0 and n; h is positive and below n; n<2j+b<2n; 0<2b+a=n+b−c<n. Contradiction. D has a repeated value, and the displacement test rejects the path. This is a five-boundary proof of an obstruction invisible to arbitrary local arc-count comparison.

## Existence and count

For any odd circulant n≥7, there is a unit s∈S whose normalized set S/s contains two distinct d,e≥2 with d+e≤n+1. If some unit s has 2s∈S, take d=2 and any other normalized step apart from 1 and 2: it is ≤n−2. Otherwise -2s∈S for every unit s∈S. Applying the same premise to -2s gives 4s∈S. For n≥9 the normalized set contains 1,4,n−2 and at least one other step ≤n−3, so 4 plus the latter works. At n=7 the no-pair alternative contradicts 2³=1 mod7, because doubling then negates the skew unit-step set on each iteration. Thus the construction gives at least one non-blue path in every odd circulant of order ≥7, no finite check required.

More precisely write U(n) for unit residues and S_s=S/s. Define

    R_s = #{2≤d<e≤n−2 : d,e∈S_s, d+e≤n+1}.

There are at least n Σ_(s∈S∩U(n)) R_s distinct physical non-blue paths. For each pair use b=d−1, c=e−1, a=n−b−c, then translate its vertices by all n residues. These paths are distinct: s is the unique majority step (n−3 occurrences), the two seams are the other two steps, and translation is recovered from the first vertex. This is a concrete lower count restricted to a constructible three-block family, not a claim that all non-blue paths arise this way. For n=7,9,11,13,15,17,19 the minimum of ΣR_s across all skew step masks containing 1 is respectively 2,3,13,28,21,66,98 (finite census only).

For comparison, the strong one-chart founder lemma also has a very short independent argument: Camion's Hamilton cycle theorem and transitivity on paths make all its cuts equivalent, hence cycle rotation by one is an automorphism. n must be odd. For n≥5 there is a unit d≠±1; one of ±d belongs to the skew set and its Hamilton cycle supplies a path not a rotation of the original. A one-chart automorphism group could still contain multipliers, so this last observation alone does NOT exclude it. The proved [even-order positionwise bijection argument](https://github.com/eliottcassidy2000/each-problem/commit/c224bb1825d8ca152e8780499d9e984e069b8b80) or the already proved pure-blue classification supplies the missing exclusion. We use neither as a new result.

## Finite replay

41,648 abstract (n,a,b,c) patterns through 101 all have repeated reversal displacement; 508 actual skew circulants through 19 and 52,325 named normalized chord recipes checked by literal arcs and reversal anti-automorphism test. The proof is all-order independent of these finite checks.

```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function mod(x,n){return (x%n+n)%n}
function path(n,b,c){let a=n-b-c;return Array.from({length:b},(_,i)=>a+i).concat(Array.from({length:a},(_,i)=>i),Array.from({length:c},(_,i)=>a+b+i))}
let tests=0;for(let n=7;n<=101;n+=2)for(let b=1;b<n-2;b++)for(let c=b+1;b+c<n;c++){let P=path(n,b,c),D=P.map((x,i)=>mod(P[n-1-i]-x,n));if(new Set(D).size===n)throw Error("displacement");tests++}
let boards=0,recipes=0,smallest={};
for(let n=7;n<=19;n+=2){let m=(n-1)/2,min=Infinity;for(let mask=0;mask<1<<(m-1);mask++){let S=new Set([1]);for(let i=2;i<=m;i++)S.add(mask>>(i-2)&1?n-i:i);let count=0;for(let s of S){if(gcd(s,n)!==1)continue;let R=[];for(let d=2;d<n-1;d++)if(S.has(s*d%n))R.push(d);for(let d of R)for(let e of R)if(d<e&&d+e<=n+1){let P=path(n,d-1,e-1).map(x=>s*x%n);if(P.some((x,i)=>i&&!S.has(mod(x-P[i-1],n))))throw Error("edge");let step=P.slice(1).map((x,i)=>mod(x-P[i],n));if(step.filter(x=>x===s).length!==n-3)throw Error("majority");let tau=Array(n);P.forEach((x,i)=>tau[x]=P[n-1-i]);let blue=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(S.has(mod(j-i,n))===S.has(mod(tau[j]-tau[i],n)))blue=false;if(blue)throw Error("blue");count++;recipes++}}
if(!count)throw Error("no recipe");min=Math.min(min,count);boards++}smallest[n]=min}
console.log(JSON.stringify({tests,boards,recipes,smallest}))
```

Archive connections: [hidden projection dependence](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e), [named endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [degree-sensitive detection depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) suggest the distinction between seam data, multiplicity and global bijectivity. In this case the literal five signed boundaries completely certify a failure of the global displacement register.
