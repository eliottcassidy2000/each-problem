# S56: The exact dihedral stabilizer deck for Hamilton cycles of every odd circulant

Chronological transfer 966; source [opus S56, THM-126/127](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712). The source's dihedral action is real, but its uniqueness argument is not: EVERY circulant tournament has the rotation/anti-reflection action, since S and -S partition the nonzero residues. At p=5 the quadratic-residue object is an undirected graph, not a tournament. The full symmetry group need not be dihedral. We count the actual dihedral action, with no assertion about full automorphism groups or Hamilton-maximization.

## Theorem (all odd n)

Let n>=3 odd, S a skew half of Z/n, and C the directed Hamilton cycles modulo cyclic rotation of their vertex lists. Translation acts by translating all vertices; reflection s acts by negating vertices AND reversing the list. Together these are a D_{2n} action on C. For each divisor l of n set g=n/l, let B_l count cycles invariant under the translation subgroup of order l, and R_l count those also fixed by s. The following two finite marked compilers give the *entire* joint stabilizer deck.

For each t in Z/n with gcd(t,n)=g, enumerate blocks x_0=0,x_1,...,x_{g-1} with all residues modulo g distinct, and x_g=t. Require x_{i+1}-x_i in S for every i. The total over t is B_l. For R_l put h=(g-1)/2. Instead enumerate x_0=0,x_1,...,x_h with x_1,...,x_h modulo g choosing exactly one from each nonzero antipodal pair. Require x_{i+1}-x_i in S for i<h and t-2x_h in S. The total over the same t is R_l. This includes g=1, where the single test is t in S, and l=1 where t=0. In particular B_n=R_n=phi(n)/2.

Proof: root each directed cycle at 0. A translation by g fixes it iff it acts as cyclic shift by k=g u with u a unit modulo l (order l). The translation by t=g/u then acts by shift g; conversely the block extended by x_{i+g}=x_i+t produces exactly n distinct vertices, because each residue modulo g is used once in a block and t generates the subgroup. t=x_g (mod n) is unique, using x_n=0 when g=n. For a reflection-fixed rooted word one must have x_{n-i}=-x_i. In the block, this is x_{g-i}=t-x_i for 0<i<g; it fixes x_0=0 and x_g=t at the seam. The first half therefore chooses one member of every pair of nonzero quotient residues, with the second half forced. Arc differences in the second half replicate the first half's, and the only unpaired edge is x_h to t-x_h. These are necessary and sufficient. All steps use exact physical labels.

By descending divisor subtraction define E_l=B_l-sum_{d>l,l|d}E_d and F_l=R_l-sum_{d>l,l|d}F_d. Then E_l is the number of cycles whose translation stabilizer has exact order l, and F_l of these are fixed by s. There are N_l=l E_l/n translation orbits. Among them exactly F_l are preserved by reflection: a reflection-preserved orbit has n/l cycles, each fixed by exactly l reflections (the fixing reflections form one coset of its translation stabilizer). Hence it contributes n pairs (cycle, fixing reflection). All n reflections are conjugate because n is odd, so each such orbit contributes exactly ONE cycle fixed by s. Other orbits contribute none. Consequently the number of full dihedral orbits in stratum l is (N_l+F_l)/2, with F_l symmetric orbits and (N_l-F_l)/2 pairs of chiral translation orbits. This proves the refined integrality and gives exact counts without classifying cycle isomorphisms.

At prime p, only l=1,p occur, B_p=R_p=(p-1)/2; the count of dihedral orbits is [(C+(p-1)(p-1)/2)/p+R_1]/2. This is not division by 2p. For Hamilton **paths**, translations act freely on ordered words, and the fixed reflection paths are precisely a choice of a first-half signed transversal leading into the fixed center, with the second half forced. Thus their dihedral orbit count is (H/n+F_path)/2. On prime p the affine multiplier stabilizer of S has size d; the extended affine subgroup (multipliers preserving or negating S) has order 2pd. On paths all nonidentity orientation-preserving elements fix none; an orientation-reversing element fixing a path must square to identity, hence is a reflection x -> b-x. Therefore its orbit count is (H/p+F_path)/(2d), not the archive's undifferentiated symmetry division. No claim that this is the full automorphism group is needed.

## Exact checks and separation

Literal rooted Hamilton-cycle enumeration agrees with the full and half block compilers on all 30 skew words of orders 3,5,7,9.
- Interval 9: (B_1,B_3,B_9)=(222,6,3), (R_1,R_3,R_9)=(20,4,3). Exact translation orbit strata (24,1,3), reflection-preserved (16,1,3), dihedral (20,1,3).
- Paley 7: C=24,R_1=6, total dihedral orbits 6. Interval 7: C=17,R_1=5, total 5. Both share the same dihedral action.
- Paley 11: C=5505,R_1=85, total dihedral orbits 295. Interval 11: C=5109,R_1=103, total dihedral orbits 286. Thus the reflection read can move opposite to the total directed cycle count, even in the canonical families.

The two-carrier common-gcd issue in [peer transfer 2405](https://github.com/eliottcassidy2000/each-problem/commit/4da3d48725239606d14fcea80007f9a2b0b476bd) is an analogous warning: orbit size alone is not the primitive quotient; the marked residual t is indispensable. Three source lenses: [hidden lift kernel](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [A000568 orbit counting](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67412-L67416). This is a complete stabilizer-deck theorem, not Chan-Pak.

## Reproducible small-order check (JavaScript)
```js
function calc(n,S){
const gcd=(a,b)=>b?gcd(b,a%b):a, mod=a=>(a%n+n)%n,A=new Set(S),ds=Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0),B={},R={},E={},F={},O={};
for(let l of ds){let g=n/l;B[l]=R[l]=0;for(let t=0;t<n;t+=g)if(gcd(t,n)===g){
function walk(x,used,k,half){if(k===(half?(g-1)/2:g-1)){if(A.has(mod(t-(half?2:1)*x))) (half?R:B)[l]++;return}
for(let y=1;y<n;y++){let r=y%g;if(!(used>>r&1)&&A.has(mod(y-x)))walk(y,used|1<<r|(half?1<<(g-r):0),k+1,half)}}
walk(0,1,0,false);walk(0,1,0,true)}}
for(let l of ds.slice().reverse()){E[l]=B[l];F[l]=R[l];for(let d of ds)if(d>l&&d%l===0){E[l]-=E[d];F[l]-=F[d]}let N=E[l]*l/n;if(!Number.isInteger(N)||N<F[l]||(N-F[l])%2)throw Error('orbit');O[l]=[N,F[l],(N+F[l])/2]}return {B,R,E,F,O}}
function literal(n,S){let A=new Set(S),ds=Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0),B=Object.fromEntries(ds.map(d=>[d,0])),R={...B},v=[0],pos=Array(n);
function dfs(x,used){if(v.length===n){if(!A.has((n-x)%n))return;v.forEach((z,i)=>pos[z]=i);let reflex=v.every((z,i)=>(z+v[(n-i)%n])%n===0);for(let l of ds){let r=n/l,k=pos[r%n];if(v.every((z,i)=>(z+r)%n===v[(i+k)%n])){B[l]++;if(reflex)R[l]++}}return}for(let y=1;y<n;y++)if(!(used>>y&1)&&A.has((y-x+n)%n)){v.push(y);dfs(y,used|1<<y);v.pop()}}
dfs(0,1);return {B,R}}
let checks=0;for(let n=3;n<=9;n+=2)for(let m=0;m<1<<((n-1)/2);m++){let S=Array.from({length:(n-1)/2},(_,i)=>m>>i&1?n-i-1:i+1),x=calc(n,S),y=literal(n,S);if(JSON.stringify(x.B)!==JSON.stringify(y.B)||JSON.stringify(x.R)!==JSON.stringify(y.R))throw Error(JSON.stringify({n,S,x,y}));checks++}
return {checks,I9:calc(9,[1,2,3,4]),P7:calc(7,[1,2,4]),I7:calc(7,[1,2,3]),P11:calc(11,[1,3,4,5,9]),I11:calc(11,[1,2,3,4,5])}
```
