# Logarithmic prime-denominator aperture for a fixed safe core
2027-01-02 • Littlewood • archive transfer 2512 (KPS S35)

Source: [KPS S35](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1280-from-kind-pasteur-2026-06-22-kps-s35-heads-up----bounded-d.md). Its LCM adversary refutes an absolute denominator bound for a fixed core and one far clock. The stronger positive statement below gives a logarithmic denominator bound for ALL sufficiently large far clocks, not just the LCM family. It also extends to several outsiders. This does not assume a general lonely-runner theorem, and does not prove the unrestricted uniform wide-to-bounded reduction.

## 1. Fixed-core theorem

Fix q>=2, p=1/q, and an open interval I inside the strict-safe set of a fixed integer core, of length ell>0. A positive clock v is safe when ||vt||>=p/2. For every r<q there are constants C,B depending only on q,r,ell such that, whenever the r positive outsider speeds w_i>B, there is a rational safe time a/D in I with D prime and
 D <= C log(2+max_i w_i).
In particular the prime denominator is logarithmic in the physical maximum speed. This only requires a given safe interval for the core.

One outsider has an elementary sharper proof. On a prime grid D>=4/ell, the consecutive integers a with a/D in I form a block L with L-1>=ell D/2 (split or lift I to the real line if it wraps). If every one of these grid points fails the outsider, all centered residues w a mod D lie in an interval of length pD<=D/2. Their consecutive differences are congruent to w mod D and lie in (-D/2,D/2), so they are one and the same signed integer s. Consequently (L-1)|s|<pD and |s|<=2p/ell. Thus any failing prime divides one of the finitely many w-s, |s|<=B=ceil(2p/ell). The same conclusion holds for nonprime denominators, but prime denominators are useful for counting.

For the remaining proof of the general theorem establish this replacement:
 if an entire consecutive block of L>=ell D/2 prime-grid points is covered by r bad combs, then D divides some k w_i-s with 1<=k<=K, |s|<=B.       (1)
Here K and B depend on q,r,ell only.

## 2. A finite harmonic register proving (1)

Set Delta=1/r-p>0, eta=Delta/8, delta=Delta/8. By the union bound, if all L grid points are bad for some outsider, at least one outsider has bad fraction >=1/r. There is a finite trigonometric majorant M of the bad indicator f_p=1{||x||<p/2}, with degree K and mean A<=p+Delta/2<1. Construct it explicitly: choose K>=1/(delta sin^2(pi eta)); let Fejer kernel F_K have integral one and frequencies |k|<=K, and take
 M=(f_(p+2eta)*F_K)/(1-delta).
For points in the bad interval, all shifts |u|<eta belong to the expanded interval. The tail of F_K outside eta is at most 1/((K+1)sin^2(pi eta))<=delta by the sine-square expression. Thus M>=f_p, M>=0. Its mean is (p+2eta)/(1-delta)<=p+Delta/2, and every coefficient has modulus <=A<=1. (The expanded interval length is below one.)

If w=w_i attains bad fraction >=p+Delta, averaging M over the block gives
 Delta/2 <= sum_{1<=|k|<=K}|Mhat(k)||S_k|,
 S_k=(1/L)sum_{a in block} exp(2pi i k w a/D).
So at least one k in 1..K has |S_k|>=Delta/(4K). The geometric sum is at most 1/[L|sin(pi k w/D)|] when D does not divide kw, with the exact-divisibility case already satisfying (1) at s=0. If s is the centered residue of k w mod D, sin(pi |s|/D)>=2|s|/D. Hence
 |s|<= (2K D)/(L Delta)<=4K/(ell Delta).
This proves (1) with B the ceiling of the last constant. No assumption about independence between outsiders was used.

## 3. Turning residue failure into a logarithmic bound

For w_i>B, every factor of
 P=product_{i=1}^r product_{k=1}^K product_{s=-B}^B |k w_i-s|
is a nonzero positive integer. If every prime D of a range [D0,X], D0=ceil(4/ell), fails, all those distinct primes divide P. The elementary Chebyshev bound sum_{prime D<=X} log D >= c X for sufficiently large X implies X=O(log P+1). But log P <= r K(2B+1) log(K max w_i+B). Choosing X larger than that bound therefore forces a successful prime grid. This proves the theorem; a witness on a prime grid has reduced denominator D (its numerator is nonzero since an outsider would fail at zero). The constants are effective; the Fejer route is intentionally coarse, not a practical prime-search bound.

The logarithm is the correct order in the worst case: set w_1=lcm(1,...,N), or a fixed multiple thereof, and choose the other r-1 sufficiently large distinct multiples. Every denominator <=N is killed. On the fixed interval I the measure of the union of the r bad combs is at most r p ell+sum p(1-p)/w_i by the interval comb primitive estimate, strictly below ell at large N. Thus an actual safe point exists (and a rational one, by removing finitely many endpoints). Since log lcm(1,...,N)=Theta(N) by elementary Chebyshev bounds, the least witness denominator is Omega(log(max w_i)) for a choice w_i=i*lcm(1,...,N). Together with the upper theorem this establishes a worst-case logarithmic aperture for each fixed strict-safe core and subcritical outsider count. It does not give a denominator bound independent of the core interval.

## 4. The source's 12-clock example and exact verification

For q=7 and core {1,...,11,13}, the point 1/12 has minimum clearance >=1/12>1/14. Since each distance function is Lipschitz with constant at most 13, the interval I=(90/1092,92/1092) has strict safety for every core speed. Here ell=1/546. The one-outsider proof gives B=156 for D>=2184. Every failed prime denominator must divide one of w-156,...,w+156, rather than merely w. If w>156 the finite product of these offsets cannot have every prime up to a sufficiently large constant times log w. This genuinely addresses arbitrary large w, including w not chosen as an LCM. We do not assert that a particular smallest denominator is prime, only that a prime witness exists within the bound.

Exact integer replay: all w mod D at all 342 primes 2184<=D<=5000. 1,220,938 comparisons; 5,050 complete failures of this particular interval; maximal centered residue 108, below the proved 156. No primality inference about Sierpinski terms is made from this obstruction.
```js
function prime(n){if(n<2)return false;for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true}
let checks=0,failures=0,max=0,primeCount=0;
for(let D=2184;D<=5000;D++)if(prime(D)){
 let lo=Math.floor(90*D/1092)+1,hi=Math.ceil(92*D/1092)-1,L=hi-lo+1;if((L-1)*1092<D)throw Error("length");primeCount++;
 for(let w=0;w<D;w++){
  let all=true;for(let a=lo;a<=hi;a++){let z=(w*a)%D;if(14*Math.min(z,D-z)>=D){all=false;break}}
  if(all){let r=Math.min(w,D-w);if(r>156)throw Error("small residue");max=Math.max(max,r);failures++}checks++;
 }
}
console.log({checks,failures,max,primeCount})
```

The earlier [fixed rational-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a750fabf643db6565263e908d0a333456c92f3f5) is consistent: it varies the core, whereas the present constants depend on its strict-safe interval. The [Farey comb](https://github.com/eliottcassidy2000/each-problem/commit/a8f631e5ec6dea0537f72e7476105db0e73f674f) and [marked Fourier tail](https://github.com/eliottcassidy2000/each-problem/commit/b40c737a6b53f7d24a592a4fdfd41f542213063b) keep the same literal interval and residual phase register. Analogy with prime-divisor exclusion must not be confused with proving prime occurrence in a Sierpinski progression.
