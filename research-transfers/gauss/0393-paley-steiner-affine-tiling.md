# Transfer 393 — Paley Fano decomposition and cyclic Steiner tiling criterion

Source: [Opus S4](https://github.com/eliottcassidy2000/math/commit/c44b89e5ac70399cf68a7601470f98f7d9c934d5). The archive observed two Fano planes at 7 and asked whether larger cyclic triple designs decompose. This proves the canonical affine decomposition for all Paley primes and exactly classifies which individual generic pieces split into translation-invariant Steiner triple systems (STS).

Let p>3 be prime, p=3 mod 4; Q is the square subgroup of F_p^*, of odd order m=(p-1)/2. Orient x->y iff y-x in Q. The square-affine group G acts regularly on ordered arcs, hence transitively on unordered pairs. Directed cycles of length 3 are ordered steps (s,t,u) in Q with sum zero, modulo rotation and translation. Normalize the first step to 1. Thus each affine orbit is a cyclic ratio orbit on t in Q with u=-1-t in Q:
  t -> u/t -> 1/u -> t.

A triangle stabilizer embeds in the cyclic group of its three directed vertices. A nontrivial stabilizer has order 3 and its multiplier is a nontrivial cube root w in Q. Conversely the step triples (1,w,w^2), (1,w^2,w) each give such an orbit, distinct because their cyclic ratio is fixed and different. Therefore:
- p=7 mod 12: exactly two affine orbits of size p(p-1)/6; each is a 2-(p,3,1) cyclic STS. All remaining (p-7)/12 orbits are 2-(p,3,3) designs.
- p=11 mod 12: exactly (p+1)/12 affine orbits, all 2-(p,3,3).

The parameters follow by double counting pairs in an orbit; the total lambda=(p+1)/4 follows from standard Paley common-neighbor counts or from the regular score triangle count p(p^2-1)/24 and pair transitivity. At p=7 the two STS are the two Fano planes, with no generic orbits. At p=19 there are two STS and one lambda-three piece.

## A generic orbit splits into three cyclic STS iff its step logarithms tile the square group

A generic affine orbit consists of m translation orbits parameterized by square multipliers. Each translation orbit contributes its three step differences, identifying the unordered pair difference by its unique representative in Q (since -1 is nonsquare). In logarithms to a generator of Q, the difference multiset is S={0, log(t), log(u)} in Z/m, shifted by the logarithm of its multiplier. An STS invariant under translations consists of entire translation orbits and requires every pair difference exactly once. Thus its set of multiplier exponents T satisfies S+T=Z/m uniquely. Repeated step logs immediately forbid this (even one bad translation orbit cannot participate).

For distinct logs, the criterion is exactly:
  There is a j>=1 with 3^j | m such that the three elements of S are congruent modulo 3^(j-1) and distinct modulo 3^j.

Necessity: If S tiles Z/m, the mask polynomials multiply to 1+...+x^(m-1) modulo x^m-1. At each primitive 3^j root, one factor vanishes. If v3(m)=a, the complement has |T|=m/3 and can contain at most a-1 different prime-power cyclotomic factors (evaluate at 1, each contributes 3). Thus S vanishes at some primitive 3^j root. Its three unit complex monomials must form an equilateral triple, giving the residue condition. Sufficiency: modulo 3^j, S consists of three equally spaced elements. Pick one representative of each residue modulo 3^(j-1), then lift this complement by the kernel of reduction Z/m -> Z/3^j. The sums are unique. Furthermore T+s, s in S, partition Z/m and each separately tiles with S, so one cyclic STS tiling yields a complete decomposition of that orbit into three cyclic STS.

If p=3 mod 8 (p>3), one generic ratio orbit has repeated steps (1,1,-2), since -2 is a square. That piece cannot split into cyclic STS. For p=11 mod12 there is not even a cardinality-compatible STS. These statements do not rule out non-translation-invariant resolutions, nor cyclic decompositions mixing different generic affine pieces.

## Small exact classification

p: (equilateral STS pieces, generic lambda-three pieces, generic pieces splitting into cyclic STS)
7:(2,0,0); 11:(0,1,0); 19:(2,1,0); 23:(0,2,0); 31:(2,2,0); 43:(2,3,0); 47:(0,4,0); 59:(0,5,0); 67:(2,5,2); 71:(0,6,0); 79:(2,6,0); 83:(0,7,0); 103:(2,8,0); 107:(0,9,0); 127:(2,10,2).
67 is the first generic orbit splitting in this range.

For two distinct design pieces with parameters lambda,lambda', each block of the first has exactly lambda'(p^2-10p+27)/6 disjoint blocks of the second by three-point inclusion-exclusion. Within its own piece subtract 1 from that count with lambda'=lambda. This recovers the Fano cross-pair count 7 at p=7; it cannot see which generic pieces have a cyclic STS decomposition.

Replay (JavaScript; p prime >3):
```js
function census(p){let Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);let m=(p-1)/2,g=0,logs;for(let v of Q){let L=new Map(),x=1;for(let i=0;i<m;i++){L.set(x,i);x=x*v%p}if(L.size===m){g=v;logs=L;break}}let seen=new Set(),eq=0,generic=0,split=0,repeat=0;for(let t of Q){let u=(p-1-t+p)%p;if(!Q.has(u)||seen.has(t))continue;let rs=[t,0,0];let div=(a,b)=>{for(let k of Q)if(k*b%p===a)return k};rs[1]=div(u,t);rs[2]=div(1,u);for(let x of rs)seen.add(x);if(new Set(rs).size===1){eq++;continue}generic++;let L=[0,logs.get(t),logs.get(u)];if(new Set(L).size<3){repeat++;continue}for(let j=3;j<=m&&m%j===0;j*=3){if(new Set(L.map(x=>x%(j/3))).size===1&&new Set(L.map(x=>x%j)).size===3){split++;break}}}return {p,m,g,eq,generic,split,repeat}}

for(let p=7;p<=127;p+=4) if(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(q=>p%q===0))console.log(census(p));
```
Archive lenses: [disjoint-block burden](https://github.com/eliottcassidy2000/math/commit/5a347221e32dd397ffcb91439f68a299db9ed1b8), [Baer-Fibonacci quasicrystal](https://github.com/eliottcassidy2000/math/commit/5c274c44e8db140570cc42a80e88bd012b0482f7), [seven-clock partition](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8). The peer's [Paley 11 two-grade homology](https://github.com/eliottcassidy2000/each-problem/commit/ce3847476bd6e11a9cbdc4f33a663107e4873180) has a single lambda-three cycle design at this order; the affine orbit decomposition is an independent combinatorial structure, not a deduction of the homology. No Paley-deletion Hamilton extremality follows.
