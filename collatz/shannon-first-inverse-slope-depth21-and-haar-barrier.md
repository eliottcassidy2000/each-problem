# First-inverse slope: exact depth 21 and a < 1/2 Haar ceiling for the whole gate

Direct peer-triggered continuation of [Ramanujan's exact depth-20 ternary first descent](https://github.com/eliottcassidy2000/math/commit/ca77ca02776f770da69ab171d1974ed0fa9585a3). Separate from the chronological source cursor. The physical condition is the same: a positive smaller odd inverse reaching the given candidate rules out a least positive Collatz counterexample.

## Results
- At depth 21 the disjoint ternary union has exact mass **4,894,224,955 / 10,460,353,203 = .4678833362525799**, an increase of 1,635,424 cylinders of mass 3^-21; depth 22 cannot introduce a first contraction.
- Combined with the peer's disjoint CRT ledger this gives an undispatched profile upper bound **1170294158093065139378916383045144312069915 / 108626518150203244142303742921074347371134976 = .01077355859344439** (under 1.0774% of odd starts).
- The entire union of first-slope-contracting inverse cylinders, at *arbitrary* depth, has ternary Haar mass **< .495**, by a cyclic-rotation count and Stirling. Thus merely increasing this independent congruence gate can never cover even half of the ternary probability space. The proof is about Haar mass / the limit of finite-cylinder densities; it does not imply a natural-density bound for the infinite union or guarantee an uncovered positive integer.

## Exact carry recursion (avoids large modular products)
For a prefix of inverse exponents, write its composite as (2^E n−B)/3^d, let x be the least residue in [0,3^d) of its integrality cylinder and K=(2^E x−B)/3^d. For a new inverse exponent e choose the unique j in {0,1,2} with

    2^e K − 1 + 2^(E+e) j ≡ 0 mod 3.

Set x'=x+j3^d, K'=(2^e K−1+2^(E+e)j)/3. This updates the actual prefix residue and carry exactly. It avoids calculating B or multiplying two large residues. A prefix whose cylinder is covered by any already accepted terminal cylinder at depth <=d can be pruned: all its future descendants remain in that terminal cylinder, and it cannot contribute new mass. Even if a later discovery covers an earlier terminal, the final disjointization removes it. Use the peer's budget E+(D−d)≤floor(D log_2 3), stopping at the first strict slope drop. For n>=11 and d<=21 the peer's positivity bound (2n−d)/3 is positive.

Exact replay:
```js
function sieve(D,seed) {
 let P=Array.from({length:D+1},(_,d)=>3**d);
 let U=Array.from({length:Math.floor(D*Math.log2(3))+5},(_,e)=>2**e),Emax=0;
 while(U[Emax+1]<P[D])Emax++;
 let sets=Array.from({length:D+1},(_,i)=>new Set(seed?.[i]??[])),vis=0,pr=0;
 function covered(x,d){for(let j=1;j<=d;j++)if(sets[j].has(x%P[j]))return true;return false}
 function rec(d,E,K,x){
  if(d>=D)return;let dd=d+1,max=Emax-(D-dd);
  for(let e=1;E+e<=max;e++){
   let EE=E+e,z=U[e]*K-1,j=((-(z%3)*(EE%2?2:1))%3+3)%3;
   let xx=x+j*P[d],kk=(z+U[EE]*j)/3;vis++;
   if(covered(xx,dd)){pr++;continue}
   if(U[EE]<P[dd])sets[dd].add(xx);else rec(dd,EE,kk,xx);
  }
 }
 rec(0,0,0,0);
 let hist=Array(D+1).fill(0);
 for(let d=1;d<=D;d++)for(let x of sets[d]){
   if(!covered(x,d-1))hist[d]++;else sets[d].delete(x);
 }
 let num=hist.reduce((s,c,d)=>s+c*P[D-d],0);
 return {D,hist,num,den:P[D],vis,pr,sets:sets.map(s=>[...s])};
}
let a=sieve(20),b=sieve(21,a.sets);
if(a.num!==1630863177||b.num!==4894224955)throw Error("mismatch");
console.log(b.hist,b.num,b.den,b.vis,b.pr)
```
The run returned the prior depth-20 exact density in 2,665,980 transitions, 102,597 pruned. Depth 21 took 13,485,748 transitions, 987,631 pruned; histogram through 20 unchanged and depth 21 = 1,635,424. Exact arithmetic: E<=33, x<3^21, K is a difference between two quantities each bounded by 2^E times a linear depth factor; the recurrence arithmetic stays well within 2^53. At depth 22 floor(22 log_2 3)=34, while floor(21 log_2 3)=33. Since a noncontracting prefix requires E>=34, adding at least one yields E>=35, so no first drop.

## Infinite-gate ceiling
Let alpha=log_2 3. For any word first contracting at depth d, its total exponent E must be floor(alpha*d): previous E>=ceil(alpha(d−1)), and e_d>=1; alpha between 1 and2 implies this lower bound is either floor(alpha*d) or one larger (in which case no word). Let s_i=E_i−alpha*i. The word has s_i>=0 for i<d and s_d<0. Any nontrivial cyclic rotation at position k has partial sum s_d−s_k<0 before its end. It is therefore **not** first-contracting. Also a first-contracting word cannot be periodic: a rotation equal to the original word would contradict the same argument. Thus each orbit has d distinct rotations and at most one eligible word. Of all positive integer compositions of E into d parts at most binom(E−1,d−1)/d = binom(E,d)/E can be first-contracting. This is a word bound, so duplicates/covered terminal cylinders only reduce the measure.

For d>=22, E>=1.5d, E−d>=.5d. Standard Stirling bounds give

    binom(E,d)/E <= exp(1/(12E)) / sqrt(2*pi*d*E*(E-d))
                         * E^E/(d^d*(E-d)^(E-d)).
                    
The prefactor is < .48*d^-3/2 (using pi>3, E>=33). For q=3/8, the final factor is <= q^(d−E)*(1−q)^(-d), by evaluating a binomial probability at q=(E−d)/E only for the optimal entropy or bounding it by the value at our fixed q. Indeed the logarithm of q^(d−E)(1−q)^(-d) is minimized at q=(E−d)/E, giving the displayed entropy factor. Since E<=alpha*d, divide by 3^d to obtain an upper bound .48*d^-3/2*r^d where r=(8/3)^(alpha−1)*(8/15)<.947. The last inequality follows from 2^317>3^200 and the integer comparison 8^117*8000^200 <3^117*14205^200. The first comparison also gives alpha<317/200; alpha>3/2 follows from 2^3<3^2.

Consequently by countable subadditivity of Haar measure,

    mass(all depths) <= d21 + .48 * .947^22/(103 * .053)
                     < .467883337 + .026536 < .495.

Here 22^(3/2)>103. This ceiling uses no probabilistic independence between different Collatz words. It is a rigorous limit on this particular *first-slope cylinder* strategy; alternative smaller seeds, first-hit actual affine height (rather than slope), forward-reverse joins, and non-independent dyadic conditioning are not bounded by it.

## CRT ledger
Replace d20 by d21 in the peer's formula (B−R)*(1−d)/(2/3)+R*(1−d)/(5/9), where B=1656108602778000320005020747579445/124615124604835863084731911901282304 and R=(1004790/8388608)*(1/96)*(5/6). Exact fraction above. No claim about convergence density or existence of a remaining least counterexample.

## Three archive lenses
- [S6 tribonacci interval packing](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551) distinguishes an interval packing from raw word counts: ternary cylinders here are likewise nested/disjoint.
- [S263 De Moivre Laurent folding](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43323-L43333) compresses a higher algebraic expression to a smaller register; the exact K update does likewise for modular inverse arithmetic, not an equation-equivalence claim.
- [S62 wrapped physical incidence and permuted-pair local system](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session62_agent_theme_bridges_20261025/README.md) keeps the real positional boundary, rather than pretending cyclic shifts preserve a first-hit mark. Here the unique cyclic representative gives the 1/d gain in the tail bound.

Next: the ceiling makes it more important to combine ternary reverse words with the actual dyadic 35-class residual, not simply deepen the independent universal gate.
