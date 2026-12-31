# Seven-offset desert theorem: no search, sharp drift and uniform physical bound

Transfer 3398, opus:2026-07-05:S87 (archive [HYP-4156](https://github.com/eliottcassidy2000/math/commit/f3fc1a73c5e176a81eeba19155fb8ea88b68be8e)). Extends [S86](https://github.com/eliottcassidy2000/each-problem/commit/ab7b4a9588cd883545711c33e3e4208b7fc1b675). Status: proved for exactly seven distinct offsets, not unrestricted runner rigidity.

## 1. Every frozen component has a sharp total-drift budget

Let 0=d_0<...<d_6=D be integers, b=2/13, and N_b be the times when the largest circular gap of {d_i t mod 1} is at most b. More generally 1/7 <= b<1/6. No two points can coincide in N_b: six gaps cannot sum to one. Thus throughout each connected component the circular label order is constant, and the seven gaps g_i are affine, with slopes delta_i=d_next-d_current, including the cyclic closing gap. The sum of the slopes is zero. Write P=sum_{delta_i>0}delta_i; P>=D since following the cycle from the least to greatest label incurs at least D positive displacement.

The seven nonnegative gap deficits b-g_i sum to kappa=7b-1. For a component [l,r], the deficits at l on positive-slope edges must pay P(r-l), so

    r-l <= (7b-1)/P <= (7b-1)/D.

This argument handles every named offset pattern, every resonance, and even irrational component interiors. At b=2/13 this is 1/(13D), sharp over all patterns: d_i=i has a component of length 1/78 at 1/7 (left endpoint 11/78, right endpoint 2/13). For any integer step s, d_i=si attains 1/(78s). No regime chaining is needed with exactly seven offsets; the collision-free inequality is why the analogous arguments for eight or more offsets need extra charts. 

## 2. Complete first-regime resonance theorem, including ties

At t=p/7 reduced, a frozen net exists iff the seven residues d_i mod 7 are distinct. Let c be the inverse of p modulo 7 in {1,...,6}. In cyclic residue order every delta_i is congruent to c mod 7, never zero. At least one is positive and one negative; hence Pmax=max(delta_i)>=c, Qmax=max(-delta_i)>=7-c. Initially every gap is 1/7. Since net components cannot contain collisions, the exact component is

    [p/7 - (1/91)/Qmax, p/7 + (1/91)/Pmax].

All gaps remain <=2/13 up to these ends; their sum is one so each is >=1/13. Its length is at most (1/91)(1/c+1/(7-c)). That gives the archive's three numbers 1/78, 1/156, 1/130 for p=1,2,3, with **no offset-height cutoff**.

Equality is *not* unique to consecutive offsets. It is equivalent to every cyclic difference being c or c-7; exactly c are of the latter kind by zero sum. Conversely any word with these counts gives an equality configuration by cumulative sums, translating its least label to zero; the partial sums have distinct residues modulo 7. Cyclic word rotations give precisely translated copies of the same offset set, and there are binom(7,c)/7 distinct normalized sets (each necklace has length 7). Hence the respective counts for p=1,2,3 are 1,5,3. For p=2 (c=4), e.g. {0,3,4,6,8,9,12} is a maximizer; for p=3 (c=5), {0,2,4,5,6,8,10} is one. The consecutive pattern attains all three maxima but is uniquely maximal only at p=±1. Reflection of difference words maps c to 7-c, preserving normalized offset-set collection.

At any reduced p/q in a net, all circular positive gaps between distinct residues are multiples of 1/q; each must be <=floor(2q/13)/q. For q=7s<91 that floor is s. Seven gaps summing to one then must all be s/q: the residues are a coset mod s. Because d_0=0, and p is coprime to q, this forces s|d_i for every i. In particular the pending denominators 14 and 21 (and 28,...,84) contribute no such frozen resonances to a primitive difference pattern. For nonprimitive patterns reduce by their gcd; a q=7s resonance need not represent a distinct mechanism. This is a precise rational-resonance criterion, not localization of all components to this list.

## 3. Uniform physical interval bound

Let positive speeds W+d_i, V=W+D/2 and e_i=d_i-D/2. A physical desert J is any interval on which min_i ||(W+d_i)t||<=1/13 everywhere. Suppose V>39D. Trim 1/(2V) from each end of J. At every remaining t_0 the frozen largest gap of {e_i t_0} is at most

    b'=2/13 + D/(2V) < 1/6.

Indeed, if a gap exceeds b', let theta be its center. For all |t-t_0|<=1/(2V) each point moves at most D/(4V), so theta stays at distance strictly greater than 1/13 from every offset. The reference -Vt sweeps the circle during that same interval, hits theta, and gives a strict physical safe time, contradiction. No persistence of a named moving gap is assumed.

The trimmed J is wholly in a connected component of N_b' (common translation of offsets does not change gaps). By section 1 its length <=(7b'-1)/D, and if J is too short to trim, its length <=1/V trivially. Thus every physical desert satisfies

    |J| <= 1/(13D) + 9/(2V).

This is offset-dependent, deterministic, valid at every height satisfying the stated ratio, and asymptotically sharp for the consecutive fixed pattern. It does not give uniform bounded-denominator localization as D varies; S86 disproved that stronger assertion. In particular an arbitrary base safe interval of length exceeding this bound cannot be swallowed by the cluster. Compare the independent translated-comb window work of [Euclid](https://github.com/eliottcassidy2000/each-problem/commit/34b3aa5f2bdf65ec108e01013def7961b5aab2a0) and [Erdos's balanced two-block case](https://github.com/eliottcassidy2000/each-problem/commit/a351986114ecb7a7987f66f2140f315e8c723c48): here the drift-budget charge uses the common ordered gap deficit, not independent carrier mass.

## Exact replay of equality necklaces (executed in JS)

```js
for(let c=1;c<=6;c++){
 let sets=new Set();
 for(let mask=0;mask<128;mask++){
  let x=0,a=[0];
  for(let i=0;i<7;i++){x+=c-((mask>>i&1)?7:0);if(i<6)a.push(x)}
  if(x)continue;
  let m=Math.min(...a);
  sets.add(a.map(x=>x-m).sort((a,b)=>a-b).join(','));
 }
 if(sets.size!==[0,1,3,5,5,3,1][c])throw Error(c);
}
```

Three archive links: [order-sensitive capacity](https://github.com/eliottcassidy2000/math/commit/d6df1502ecc2536daf37a83456277beb0a74d2bb) (sum of signed slope budgets before discarding the names), [static gap-two parallel partition](https://github.com/eliottcassidy2000/math/commit/a1d8ed6354ac59c8a39708a8b53bd02a60cae94e) (residue equality depends on actual partition), [opposite endpoint pulses](https://github.com/eliottcassidy2000/math/commit/740466f59438c622c7cacd138e6bb05c0f067dcb) (one-sided endpoint taxes differ). 
