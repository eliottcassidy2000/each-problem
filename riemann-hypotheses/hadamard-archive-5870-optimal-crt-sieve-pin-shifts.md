# All sieve pins at once: optimal CRT shift bank and its exact rigidity

Archive rotation 5870. Source [pinned shared prime average](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_pinned_dyadic_prime_average_20261208/README.md). Adjacent [overlapping Haar](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_overlapping_tournament_haar_20261208) and [rooted-tree deficit](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_rooted_tree_deficit_20261208). Structural inputs: [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice), [regular unweighted tournament compression](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/regular-unweighted-tournament-operator-norm.md), [balanced CRT clock](../collatz/hadamard-archive-5865-exact-balanced-word-crt-clock.md), and [sharp Haar receiver](hadamard-archive-5869-sharp-haar-reading-budget-borsuk.md). The old 1/8 wedge's unit/nonunit distinctions and divisor-board rank are relevant: we now optimize a single joint zero-pin set, not independently marked prime shelves. Fermat's shared-owner gluing and Shannon's legal-port Smith form suggest carrying the exact boundary degree instead of just the total energy.

## Exact weighted optimum

Let M be a squarefree product of odd primes, U=(Z/M)^*, n=|U|=phi(M). A complex score f on Z/M is zero on every nonunit. For nonnegative shift weights w_s with total W>0, allowing all additive shifts and repeated shifts, set
 E_w(f)=sum_s w_s sum_x |f(x+s)-f(x)|².
We want the best constant C(w) in |sum_x f(x)|²<=C(w) E_w(f). Put
 alpha=1-product_(p|M)(p-2)/(p-1).

**Theorem.** Among all such weighted shift banks of total weight W, the exact optimum is
 C_min = n/(2W alpha).
Equality holds iff the symmetric weights (w_s+w_(-s))/2 are uniformly supported on ALL unit shifts. Thus exact optimality for an unweighted bank requires at least phi(M)/2 distinct undirected shift pairs, and the bank taking precisely one representative per pair attains it.

Proof: for a fixed shift s, let P_s be the primes where the coordinate of s is nonzero. Of unit vertices x, by CRT a proportion product_(p in P_s)(p-2)/(p-1) also have x+s unit. For f=1_U, E_w(f)=2n sum_s w_s alpha_s, where alpha_s=1-product_(p in P_s)(p-2)/(p-1). Since alpha_s<=alpha, the constant-function test gives C(w)>=n²/(2nW alpha). Strict inequality holds if any positive weight is on a nonunit shift because each odd-prime factor is strictly between zero and one.

Conversely let all weights be uniformly allocated across units. At every x in U, the Dirichlet boundary degree d(x)=sum_s w_s(2-1_U(x+s)-1_U(x-s)) is exactly 2W alpha. Boundary edges alone give E_w(f)>=sum_(x in U)d(x)|f(x)|², and Cauchy gives C(w)<=n/(2W alpha). Constant f on U attains equality because internal edges have difference zero. No invertible-Laplacian assumption is needed for this argument.

To prove rigidity for equality, use the constant-function test: equality forces all shifts units. In the finite Dirichlet quadratic form, a maximizing ratio at the constant vector requires that vector to be an eigenvector of the Dirichlet operator, hence d(x) constant for every x in U. This follows also by perturbing 1_U by an arbitrary mean-zero direction and differentiating in the perturbation parameter; if any d varies, choose the sign that reduces energy while preserving total sum. Let v_s=(w_s+w_(-s))/2. The constant-degree condition is equivalent to the matrix of survivors B_(x,s)=1_U(x+s) on U×U carrying v to a constant vector. CRT gives B=tensor_(p|M)(J_(p-1)-P_-), where P_- permutes nonzero residues by negation. The local matrix has eigenvalue p-2 on constants and equals -P_- on sum-zero vectors, so is invertible for every odd p. Thus B invertible and the unique solution of the constant-output equation is uniform v. Each pair must get equal aggregate weight, proving the exact support size. This is also an integral comparison of product divisor blocks: all prime-level survivor maps have distinguishable coordinates, and their joint tensor has no hidden linear direction over Q.

## Sparse nearly-optimal banks

The exact bank can be huge. For any 0<epsilon<1 and delta>0, sample L0 unit shifts independently and uniformly (unit weight each). With probability at least 1-delta,
 C(w)<= n/[2L0 alpha(1-epsilon)]
if L0 >= 2 log(n/delta)/(alpha epsilon²).
Indeed at fixed unit x the boundary contribution per shift is 2Z where Z=(1[x+s nonunit]+1[x-s nonunit])/2 lies in [0,1] with mean alpha. Multiplicative Chernoff gives probability at most exp(-L0 alpha epsilon²/2) that d(x)<2L0 alpha(1-epsilon); the union bound over U proves the assertion. Boundary-only Cauchy then gives the constant. For alpha bounded below, logarithmic many shifts suffice, even though exact equality requires half the unit group. A deterministic certificate is available by choosing shifts to make the exponential potential (the Chernoff union-bound sum) nonincreasing by conditional expectation; the resulting finite bank can be checked directly by all marked degrees. This is an existence/finite computation statement, not a polynomial-in-log-M algorithm.

At a single large prime alpha=1/(p-1), this boundary-only sparse construction is expensive; the original dyadic graph used internal connectivity to reach the same asymptotic C with O(log p) shifts. With many sieve pins alpha can be substantial, giving a distinct mechanism: the pin density supplies the short-range control. It is not necessary to replace the full joint CRT bank by a product of independent single-prime optimizers.

## Exact controls and arithmetic scope

For M=35, n=24, alpha=3/8, twelve pairs have boundary degree 9 at every unit, exact C=8/3. At 105 the 48-unit bank with 24 pairs has boundary degree 33 and C=16/11. At 1155 there are 480 units, 240 pairs, degree 345, C=32/23. These are exact normalized comparisons, not path counts. The following replay confirms every marked boundary degree in eight models (812 checks):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0;
for(let ps of [[3],[5],[7],[3,5],[5,7],[3,5,7],[5,7,11],[3,5,7,11]]){
 let m=ps.reduce((a,b)=>a*b,1),U=Array.from({length:m},(_,i)=>i).filter(x=>gcd(x,m)===1),
 n=U.length,shifts=U.filter(x=>x<m-x),surv=ps.reduce((a,p)=>a*(p-2),1),d=n-surv;
 for(let x of U){
   let actual=shifts.reduce((s,v)=>s+(gcd((x+v)%m,m)>1)+(gcd((x-v+m)%m,m)>1),0);
   if(actual!==d)throw Error("boundary");checks++;
 }
 console.log(m,n,shifts.length,d);
}
console.log(checks);
```

The pin set is exact for first primes larger than every prime of M, including signed or frequency-marked weights, after actual parity addresses have been aligned (as the source requires). The sharp constant improves the graph-geometric problem, NOT the arithmetic energy problem: proving an appropriately small signed E across heights remains necessary. On an unconditional nonnegative score the constant-input extremizer explains why no bound based solely on support and signs of the graph can imply GRH. The rooted tree source's cofactor has an analogous distinction between absolute mass and nonprincipal pair energy; this bank keeps the absolute mark but does not prove its cancellation.
