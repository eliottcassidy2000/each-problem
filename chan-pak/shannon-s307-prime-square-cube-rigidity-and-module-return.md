# Prime-square and prime-cube rigidity via a marked module return (S307 transfer)

**Theorem.** For every prime p >= 5, a tournament with exactly p^2 or p^3 directed Hamilton paths has trivial automorphism group. This restricts realizations, rather than proving that those counts occur. (p=3 is genuinely different: ordered sums of two or three directed triangles have counts 9 and 27 and nontrivial automorphisms.)

## 1. Keep the marked module, not just the orbit size

The source [S307 symmetry budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session307_symmetry_and_collatz_20261113/SYMMETRY_BUDGET.md) prices prime-power actions. The subsequent [equivariant merge proof](https://github.com/eliottcassidy2000/math/commit/afc91822150b18fb940720f059a6ec8dcd445387) strengthens the budget: H(T) >= product H(T[V_i]) for every vertex partition. Merge two paths by emitting the head which beats the other; the emitted vertex beats either new head, so the merge preserves both orders. Iterate and recover choices by restriction. We use that theorem, not claim it anew.

A nontrivial automorphism group of a tournament counted by p^a, a=2 or 3, has an element of order p, since the group acts freely on ordered spanning paths and its order divides p^a. Its moved orbits are p-circulants. If there is exactly one moved orbit M, each fixed vertex has uniform adjacency to M, by cyclic symmetry: M is a module.

**Return lemma.** Let M be any module of size q in a tournament. Let Q be its singleton contraction. If M lies on no directed triangle in Q, it lies on no directed cycle there: a shortest cycle through the marked vertex either is a triangle, or has a chord incident to the marked vertex giving a shorter cycle. Thus a spanning path cannot leave and revisit M, and H(T)=H(M) H(Q). Conversely if M lies on a triangle M->x->y->M, restrict to M+x+y. There are exactly three possible paths with M contiguous, per internal Hamilton path, and one with M in two nonempty blocks for every *ordered two-path cover* of M. No third visit is possible since x,y must both be consumed in the one return. Consequently
```
H(T) >= 3 H(M) + F_2(M) >= (q+2) H(M),
```
where F_2 denotes ordered covers by two nonempty directed paths. The final inequality cuts an internal Hamilton path at any of its q-1 seams; the pair remembers the path and cut. Extension via the merge injection preserves all these distinctions. This is a lower bound on the full T, and an exact formula on M+x+y.

For the regular five-tournament H=15, F_2=90 (sum over nonempty proper subsets S of H(S)H(M-S), directly checked below). Hence the return price is exactly 135 on that seven-vertex core. The bound 135 persists under arbitrary additional vertices. If the unique 5-orbit never returns, H is divisible by 15 instead. Two moved 5-orbits cost at least 15^2=225. This excludes both 25 and 125 without any bound on total tournament size.

At p=7, H(M) belongs to {175,189} (the signed step sets census from the merge proof, independently replayed). Two orbits cost >=175^2; one with return costs >=9*175; without return H is divisible by 175 or 189. Neither divides a power of seven. This excludes 49 and 343.

## 2. Input from larger regular orbit sizes

For p>=11 it suffices to show H(M)>p^3 for every p-circulant. The original census already handles p=11,13: minima 92411 and 3669497. For p=17,19,23 it is much cheaper to retain a small *named* induced witness rather than count the entire orbit. The finite code below checks every signed connection set for 17 and 19 and every multiplier orbit for 23. Every witness is a directed subtournament, so its paths extend by the same merge proof. The witnessed minimum counts are respectively 14965, 12431, 131533, all >p^3. At 23, 94 representatives cover all 2048 connection sets by numerical unit multiplication.

For every regular tournament on p=2d+1 vertices, count directed paths on d distinct vertices. Start at any vertex and choose a new out-neighbor at each step. The successive lower bounds are d,d-1,...,2, hence at least p*d! such paths. A full spanning path restricts to at most one path for each d-subset, and *every* directed d-path extends by vertex insertion. Therefore
```
H(T) >= R_d = (2d+1)d! / binom(2d+1,d).
```
R_14 > 32596 > 29^3. The ratio R_(d+1)/R_d=(d+1)(d+2)/(2(2d+1)) grows for d>=14 and is larger than ((2d+3)/(2d+1))^3 there. Thus R_d>(2d+1)^3 at all d>=14. This proves the theorem for the entire remaining infinite prime range without enumerating it.

## 3. Exact replay (JavaScript)

The deterministic witness selection uses an LCG merely to select vertex names, not as probabilistic evidence. All counts are exact (at most 13! < 2^53); the witness checks use 11 or 12 vertices.

```js
function H(a, arc) {
 const k=a.length,M=1<<k,D=new Float64Array(M*k);
 for(let j=0;j<k;j++)D[(1<<j)*k+j]=1;
 for(let s=1;s<M;s++)for(let j=0;j<k;j++)if(D[s*k+j])
  for(let i=0;i<k;i++)if(!(s>>i&1)&&arc(a[j],a[i]))
   D[(s|1<<i)*k+i]+=D[s*k+j];
 return D.slice((M-1)*k).reduce((x,y)=>x+y,0);
}
const expect={5:15,7:175,11:92411,13:3669497,17:14965,19:12431,23:131533};
for(const p of [5,7,11,13,17,19,23]){
 let min=Infinity,reps=0,d=(p-1)/2;
 for(let mask=0;mask<1<<d;mask++){
  let inc=new Set(Array.from({length:d},(_,i)=>mask>>i&1?i+1:p-i-1));
  if(p===23){
   let canon=true;
   for(let u=2;u<p&&canon;u++){
    let m=0;for(let v of inc){let w=u*v%p;if(w<=d)m|=1<<(w-1)}
    if(m<mask)canon=false;
   }
   if(!canon)continue;
  }
  reps++;let a=Array.from({length:p},(_,i)=>i);
  if(p>=17){
   let seed=(p*65537+mask*131)>>>0;
   for(let j=p-1;j>0;j--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    let z=seed%(j+1);[a[j],a[z]]=[a[z],a[j]];
   }
   a=a.slice(0,p===23?12:11);
  }
  const h=H(a,(i,j)=>inc.has((j-i+p)%p));
  if(p===7&&h!==175&&h!==189)throw Error("p7");
  if(p>=11&&h<=p**3)throw Error("witness");
  min=Math.min(min,h);
 }
 if(min!==expect[p]||(p===23&&reps!==94))throw Error("receipt");
 console.log(p,reps,min);
}
let f=0,a=[0,1,2,3,4],arc=(i,j)=>[1,2].includes((j-i+5)%5);
for(let s=1;s<31;s++)f+=H(a.filter(i=>s>>i&1),arc)*H(a.filter(i=>!(s>>i&1)),arc);
if(f!==90)throw Error("F2");
```

Independent supplemental check: all 1,099 quotient boards with a fixed five-orbit and zero through four singleton spectators, including 846 with a return triangle (minimum H=135) and 253 without (multiples of 15), passed the dichotomy. This check is not needed for its proof.

## 4. Archive connections and scope

* [S26 forbidden-face rank rather than raw dimension](https://github.com/eliottcassidy2000/math/commit/acb60e8053d084b31fb16af3238f8c7045dbab52): the archived seesaw attempt identified a separate rank condition from the raw dimension. Here orbit count alone leaves the same kind of deficit; the actual ordered covers across the named return supply the missing price. No homology claim is used.
* [June S85 assembly](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50707-L50722): the small-cluster floor and analytic large floor were deliberately different leaves of the proof assembly. Here the finite circulant witnesses and the regular d-path bound glue at the explicit prime cutoff 29.
* [S112 counting interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/README.md): quotient bank rank retains actual stabilizers and inner twists. The 23-site census likewise quotients only by multipliers that genuinely relabel the tournament; it retains a named induced witness rather than inferring one from a count.

Peer connection: the recent [whole missing-difference histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) distinguishes an abstract moment match from the physical cyclic orbit. Here p-divisibility alone is insufficient; the return constraint forces a separate count budget.

Next test: p^4, or mixed targets p^a r where one orbit remains but a directed return can fit the budget. No assertion that all prime powers have realizations or that their realizations are generally rigid.
