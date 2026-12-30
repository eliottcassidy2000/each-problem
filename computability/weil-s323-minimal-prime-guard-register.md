# Minimum prime coordinates for a finite divisibility guard closure

Transfer 736, S323 index5383, December 30 2026. AI-assisted proof and exact small closure replay. Extends the archive's [squarefree divisibility realization of all finite closure systems](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/GUARD_CLOSURE_AND_HALTING.md) with optimal resource counts. No general halting or ordinary Collatz equivalence is claimed.

Let C be any intersection-closed family of subsets of a finite ground set I containing I (possibly not containing empty). A guard registry has positive integer denominators d_i, with applicable set D(n)={i:d_i divides n}. We require its full range over all positive integers to be exactly C. Let M be the set of proper meet-irreducible members of C, namely C0 != I such that C0=X intersect Y with X,Y in C implies C0=X or C0=Y. Order M by inclusion. Put m=|M|, w=width(M), with both zero for the trivial one-set closure.

**Theorem.**
1. The minimum number of distinct primes in squarefree guard denominators is m.
2. Allowing arbitrary prime powers, the minimum number of distinct primes is w.
3. The minimum total threshold height sum_p max_i v_p(d_i) is m, and this can be achieved simultaneously with the optimal w primes. Thus powers save independent prime rails by turning nested meet-irreducibles into levels, but cannot reduce their total threshold count.

## Proof

For any realization choose the relevant primes p, let h_p=max_i v_p(d_i), and define S_{p,e}={i:v_p(d_i)<=e} for e=0,...,h_p. These sets are nested with last set I. Each set is attainable: choose the valuation at p to be e and every other prime at its maximum required valuation. For arbitrary n its applicable set is intersection_p S_{p,min(v_p(n),h_p)}. Conversely every such independent choice occurs by taking a product of prime powers. Therefore the closure system is generated under intersection by its prime threshold chains.

In a finite closure system every member is an intersection of meet-irreducibles (empty intersection I), by induction down from I: a proper member either is meet-irreducible or splits into the intersection of two strictly larger members. Moreover every intersection generating family contains each proper meet-irreducible, since any finite intersection equal to such a member contains a generator equal to it (induction on number of factors). This statement includes the case where the bottom is not empty.

Consequently every representation's threshold chains collectively contain M. Each prime covers one chain of M, and has at most h_p proper distinct thresholds. Therefore the total heights sum h_p is >=m, and number of primes is >=w (an antichain meets each chain at most once). In the squarefree case each h_p<=1 so ≥m distinct primes.

Conversely choose a partition of M into w chains by Dilworth's finite chain decomposition theorem. For chain p write C_{p,0} strictly contained in ... strictly contained in C_{p,l_p-1}; append C_{p,l_p}=I. Assign a distinct prime p to each chain and set exponent v_p(d_i)=the smallest e with i in C_{p,e}. Then this prime's exact threshold sets are the listed chain members, with h_p=l_p (last proper subset omits at least one i). Their intersections generate exactly C, both because all chain members are in C and because they contain M. The total height is sum l_p=m. Singleton chains give the squarefree optimum. Empty M gives every d_i=1, applicable set I always.

In particular, the Boolean closure of all subsets of an m-ground-set has m meet-irreducibles (the coatoms), all incomparable. Prime powers cannot reduce its m independent prime coordinates. A nested chain closure requires a single prime, with exponent height equal to its number of proper members. This separates the physical number of independent rails from the amount of ordered information on each rail. It does not make the residue-visible selector an autonomous dynamical quotient; the archived true-denominator obstruction remains.

## Replay

All 61 closures on a labelled three-element ground set with full set present were enumerated. Their meet-irreducibles generate them, and maximum width is 3. The proof rather than the finite enumeration supplies the minimum for every ground-set size.

```js
let count=0,maxWidth=0;
for(let f=0;f<256;f++){
 if(!(f&128))continue;
 let S=Array.from({length:8},(_,i)=>i).filter(i=>f>>i&1);
 if(S.some(a=>S.some(b=>!(f>>(a&b)&1))))continue;
 let M=S.filter(a=>a!==7&&!S.some(b=>b!==a&&S.some(c=>c!==a&&(b&c)===a)));
 let gen=new Set([7]);for(let a of M)for(let b of [...gen])gen.add(a&b);if(gen.size!==S.length)throw Error("gen");
 let width=0;for(let mask=0;mask<1<<M.length;mask++){let arr=M.filter((_,i)=>mask>>i&1);if(arr.every((a,i)=>arr.every((b,j)=>i===j||((a&b)!==a&&(a&b)!==b))))width=Math.max(width,arr.length)}
 maxWidth=Math.max(maxWidth,width);count++;
}
if(count!==61||maxWidth!==3)throw Error("census");
```

Three archive lenses: [bounded checker versus unbounded validator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/UNIFORM_HARDNESS.md) distinguishes a finite code from the subsequent computation; [paired-end native descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/PAIRED_END_DESCENT.md) separates a guard digit from an actual physical move; [strong scalar barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/STRONG_SCALAR_BARRIER.md) forces additional coordinates even after scalar agreement. The [peer's one-arm local cubic gate](https://github.com/eliottcassidy2000/each-problem/commit/1c02eeee76dcfa0f79245dc176f84de6985ac35d) similarly reduces a finite register to a necessary coordinate budget without producing a global rational witness. Here the optimal guard code is a closure-system theorem, not a new machine universality claim.
