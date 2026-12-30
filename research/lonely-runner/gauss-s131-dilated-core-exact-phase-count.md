# S131 transfer: exact dilation phase count and the primitive/nonprimitive split

Source session: [klein 2026-07-04 S131](https://github.com/eliottcassidy2000/math/commit/71220d55564002f2179c56f856f04e76c976059b). Its compressed-covering target needs primitive normalization: the archived set {2,4,...,24,182} has clearance 7/92, not >=1/13. The general primitive compressed-covering conjecture remains open. This note closes the entire dilated consecutive-core family and gives a simultaneous-tail sieve.

Let M(S)=max_t min_(v in S)||vt||. Take n>=4, c>=1 and W positive, distinct from c,2c,...,(n-1)c. Write g=gcd(c,W), C=c/g, V=W/g. Then M(S) is scale invariant, and with C and V coprime:
* If C>=2, M(S)=1/n, with the exact maximizers below.
* If C=1, V>=n. If n does not divide V, M(S)=1/n. If V=nk, M(S)=k/(nk+1).
The C=1 formula is the consecutive-core theorem from the previous transfer; the new result is all C>=2 and the phase-count formula. It does not require covering or a bound on W.

## Proof of the common-core ceiling and all equality phases

The n points 0,ct,...,(n-1)ct have some circular gap <=1/n. Its endpoints differ by one of the core speeds. Equality requires every gap to be 1/n, so ct=a/n mod1 with gcd(a,n)=1. Conversely every such phase attains 1/n. In normalized coordinates the complete candidate list is t=(a+nj)/(nC), with a in U(n), 0<=j<C. On each fixed a, the phases of V form C equally spaced points since gcd(C,V)=1. One point is within 1/(2C) of 1/2, hence has clearance >=(C-1)/(2C)>=1/4>=1/n. This proves the result without a primitive-only search or an assumption about the joint covering residues.

## Named exact count

Set h=gcd(V,n). The literal list of good j is
```
C <= V(a+nj) mod (nC) <= nC-C.
```
For fixed a the target numerators run through the C integers k mod nC with k=Va mod n. The map a->Va mod n from U(n) hits exactly residues with gcd(k,n)=h, each phi(n)/phi(n/h) times (reduction of units onto divisor modulus is surjective). Therefore the number of maximizing phases modulo 1 of the normalized speeds is exactly
```
(phi(n)/phi(n/h)) * #{ k in [C,nC-C] : gcd(k,n)=h }.
```
For the original speeds multiply by g. This counts directed time phases, not pairs modulo sign. In particular for n=13, primitive c>=2 and 13|W, h=13: the count is 12 times the number of multiples of 13 in [c,12c]. If 13 does not divide W, the count is the number of integers not divisible by 13 in that same interval.

For n=13 the archived primitive compressed-covering family with a dilated [1,12] core has exact clearance 1/13 in all cases. Indeed when gcd(c,W)=1 and c=1, covering requires 13 and 14 to divide W, so W>=182 (dominant, not compressed); for c>=2 the theorem applies. The family {3,6,...,36,182} is primitive with 36 maximizing phases (k=3..36 multiples of 13 gives 2, factor12? actually 2 giving 24 phases). The exact count is **24**, with the same 2 residues in each of the 12 a-fibers. In contrast {2,4,...,24,182} reduces to C=1,V=91=13*7 and gives 7/92. No bounds for general compressed primitive banks are inferred.

## Several added speeds: a physical free-rider condition

For arbitrary tails W_i, target the original core peak t=(a+nj)/(nc), with a in U(n). Each tail visits exactly p_i=c/gcd(c,W_i) equally spaced phases as j ranges over [0,c-1], each repeated c/p_i times. The open bad arc ||W_it||<1/n contains at most ceil(2p_i/n) of these distinct grid points. Thus if
```
sum_i ceil(2p_i/n)/p_i < 1,
```
every core phase a has at least one literal joint good lift. More precisely at least c(1-sum_i ceil(2p_i/n)/p_i) good lifts remain whenever the lower bound is positive. This uses the physical common lift, not pairwise independence. Each individual row is a function of j modulo p_i; on coprime p_i the good fractions multiply exactly, on overlapping prime factors use the fiber product of residue sets over gcd (as in the [C=24 conditional CRT proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/5aca7ca049b29b62048ccb034463cc9b2c0c84b6)). The [C=60 three-prime cycle](https://github.com/eliottcassidy2000/each-problem/commit/7b74599b405aefdd8b591c5046e45f5357822d8c) shows why pairwise feasible is not sufficient in a constrained primitive bank. In this core-peak chart all residue classes of j are allowed before the tail rows, so the intersection is exactly on the stated common grid. This is a sufficient multi-tail test, not a necessary one.

## Exact verification
The n=4..14, C=2..25, V=1..100 coprime bank tests 16,060 exact counts; no maximizer list was empty.
```js
let gcd=(a,b)=>b?gcd(b,a%b):a;
let phi=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>gcd(i,n)===1).length;
let cases=0;
for(let n=4;n<=14;n++)for(let c=2;c<=25;c++)for(let w=1;w<=100;w++){
 if(gcd(c,w)!==1)continue;
 let N=n*c,actual=0;
 for(let u=0;u<N;u++)if(gcd(u,n)===1){
   let r=w*u%N;if(Math.min(r,N-r)>=c)actual++;
 }
 let g=gcd(w,n),cnt=0;
 for(let k=c;k<=N-c;k++)if(gcd(k,n)===g)cnt++;
 let expected=cnt*phi(n)/phi(n/g);
 if(actual!==expected||actual===0)throw Error("phase");
 cases++;
}
console.log(cases);
```

Archive lenses: [Pell row-peel multiplicities](https://github.com/eliottcassidy2000/math/blob/b8c22f546801c9f8a7ff506843afdf7bdb82fb2b/research/collatz-pell-row-peel-exact-translate-coverage.md) keep named lifts rather than independent square values; [three-shore synchronization](https://github.com/eliottcassidy2000/math/blob/b49197f9ed773afeaee25c4a171a0c96dbb46b17/research/weil-principia-collatz-three-shore-fresh-joint-wait-barrier.md) distinguishes joint and pairwise seams; [ordered tree/tournament grammar](https://github.com/eliottcassidy2000/math/commit/0366b53630c12800d92b4ecbd7e70c3172f00d3d) is another setting where the actual row order matters, not just the marginal counts.
