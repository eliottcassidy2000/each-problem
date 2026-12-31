# Arbitrary Goldbach wheel probe schedules: sharp four-prime register

## Statement and scope

Write r_p=(p-1)/(p-2), R_P(n)=prod_{p in P}(p-2+1_{p|n}), with P a finite bank of distinct odd primes. Work modulo W=prod P. A fixed schedule is an indexed list of L arbitrary integer shifts (repetitions allowed), not an adaptive protocol. [The original reconstruction theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2a7338bddcff6e84be3dfc957d358f198969b651) gives the lower bound max(P)-1 and the consecutive upper bound sum(p-1). [The subsequent one-shot counterexample](https://github.com/eliottcassidy2000/each-problem/commit/d1972f30772f1158ba221a5130c3ad5796b77a62) gives nonoptimality of consecutive scheduling. The following proves exact optimum for two isolated four-prime banks and a stronger fixed-schedule lower bound for the full wheel.

## Common-block criterion

Let the valuation columns v_p=(v_l(r_p))_l, over rational primes l. Suppose their rational kernel is exactly one line with generator epsilon in {+1,-1}^P. Then a schedule reconstructs every n mod W iff:

1. For every p, at least p-1 residues mod p appear among its probes.
2. There are at most one common occurrence mask among the sets M_p = { {i:h_i = a mod p}: a mod p }, i.e. |intersection_p M_p| <= 1. Include the empty mask if a residue is unobserved.

Proof: condition 1 is necessary by two unobserved residue choices and CRT. With condition 1, every residue corresponds injectively to its entire occurrence mask. For two targets n,n', the signed difference f_p(i)=1_{p|n+h_i}-1_{p|n'+h_i} is zero or a difference of disjoint masks. Equal outputs give V f(i)=0 at each i, hence f_p(i)=epsilon_p t_i, t_i in {-1,0,1}. If any difference is nonzero, the two disjoint sign sets of t (one may be empty) must be two distinct masks belonging to every M_p. Conversely any two distinct common masks are disjoint (they belong to a partition in each p, apart from the empty set). Assign their residues by CRT according to epsilon and swap to produce equality. This is an exact decoder criterion, not just a rank bound.

## Lower bound for any full bank containing a relation

Let C=A union B, with A,B disjoint nonempty and prod_A r_p=prod_B r_p, k=|C|. A necessary condition for reconstruction is s_p>=p-1 distinct residues. At most 2(L-s_p) indices are in classes of size >=2 (a class of size b>=2 uses b-1 repetitions and b<=2(b-1)). Therefore the number of common singleton masks is >=2 sum_{p in C}(p-1) - (2k-1)L. At two or more, choose and swap those two masks using CRT for the relation; all other primes stay fixed. In particular no schedule of length
floor((2 sum_{p in C}(p-1)-2)/(2k-1))
can reconstruct, whenever this is positive. This proof does not require a one-dimensional kernel on the whole bank.

## Exact attainment by disjoint matching partitions

Assume the one-line condition above, k>=2, and an even L>=max(P)-1 with
sum_p (L-(p-1))=L/2.
For each p put d_p=L-p+1>=0. Partition [L] into disjoint groups of size 2d_p. On group p put d_p disjoint unordered pairs. For each prime p its residue partition consists of precisely these d_p pairs and all other indices as singletons, giving L-d_p=p-1 nonempty classes. Assign them distinct residues 0,...,p-2, and leave residue p-1 absent. Independently for each probe index, assemble its residues across primes by CRT to get an actual integer shift. All indices are paired at exactly one prime and are singleton at every other prime. Therefore no common singleton, no common larger nonempty block, and the only common mask is empty. By the criterion this schedule reconstructs. At L-1 the lower bound leaves 2k-1 singleton masks; thus L is the exact optimum.

Example 1: P={1249,1297,1481,1549}, r1249*r1549=r1297*r1481=3456/3451. The rows l=13,5,29 respectively enforce f1249=f1549, f1297=f1481, f1249=-f1481; rank is exactly 3. Sum(p-1)=5572. L=1592, matching sizes 344,296,112,44 (sum 796), hence optimum 1592 on the four-prime wheel. The FULL primorial through 1549 also has lower bound 1592, but this does not prove it attains that bound.

Example 2: P={7193,7481,7757,8093}, r7193*r8093=r7481*r7757=3808/3807. All four are primes. Rows l=29,5,47 imply f7193=f8093, f7481=f7757, f7193=-f7757. Sum(p-1)=30520, L=8720, matching sizes 1528,1240,964,628 (sum 4360). Thus the isolated wheel optimum is 8720; every fixed schedule for the full wheel through 8093 also needs >=8720 reads, versus the former lower bound 8092. This gives a 628-read increase.

## Replay

The following exact integer pair-product scan compares all 753378 pairs of odd primes <=10000. All products are below 10^8, exact under JS Number; gcd and reduced ratios are exact. It returns eight pair-pair relations whose occupancy bound exceeds or equals the largest-prime lower bound; the strongest ratio in this finite bank is the 8093 instance above. This is not a minimality claim over general subset relations.

```js

function primes(N){let a=[];for(let n=2;n<=N;n++)if(a.every(p=>p*p>n||n%p))a.push(n);return a}
function val(n,p){let k=0;while(n%p===0){n/=p;k++}return k}
function peel(N,L=N-1){let P=primes(N).filter(p=>p>2), Q=primes(N),hist=[];while(P.length){let best=null;for(let q of Q){let S=P.filter(p=>val(p-1,q)!==val(p-2,q));if(!S.length)continue;let cost=S.reduce((a,p)=>a+p-1,0);if(!best||cost<best.cost)best={q,S,cost};}if(!best||best.cost>L)return {left:P,hist,needed:best?.cost};hist.push(best);P=P.filter(p=>!best.S.includes(p));}return {left:P,hist}}

function gcd(a,b){while(b){let c=a%b;a=b;b=c}return a}
function scan(N){let P=primes(N).slice(1),map=new Map(),hits=[],maxRatio=0,best=null;for(let j=1;j<P.length;j++){let b=P[j];for(let i=0;i<j;i++){let a=P[i],num=(a-1)*(b-1),den=(a-2)*(b-2),g=gcd(num,den),key=num/g+"/"+den/g;let ar=map.get(key)||[];for(let [c,d] of ar){if(new Set([a,b,c,d]).size<4)continue;let L=Math.floor((2*(a+b+c+d-4)-2)/7);if(L>=b-1){let rec={a,b,c,d,key,L,min:L+1,ratio:(L+1)/b};hits.push(rec);if(rec.ratio>maxRatio){maxRatio=rec.ratio;best=rec}}}ar.push([a,b]);map.set(key,ar)}}
return {N,pairs:P.length*(P.length-1)/2,hits:hits.length,first:hits.slice(0,10),best}}

console.log(scan(10000));
```

For direct certificate checks, verify the reduced products and valuation rows by repeated integer division. To construct each probe partition one can simply place the groups consecutively, pair consecutive sites in each group, and enumerate the nonempty blocks in order of least index. The CRT need not enumerate W. The proof only concerns exact local unit-residue products, not actual Goldbach representations, primality of summands, adaptive query complexity, or optimal full-wheel upper bounds.

Archive analogies (not input theorems): [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [one-pass log-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The first is exact extraction with a finite rank register; the second linearizes an aggregate but can forget named marks; the third requires coherent shared endpoints. Here the names are the blocks of the actual residue partitions.
