# Rotation 281 — S21: cyclic DRT correction and quantitative near-design defect atlas

Historical [S21](https://github.com/eliottcassidy2000/math/commit/b7ab7c5eef1489a18638765444be0a6a03b00a96) claims two cyclic DRTs on 11 vertices. The proposed non-Paley set {1,2,3,5,8} includes both 3 and −3=8 and omits both 4 and −4=7; it is not even a tournament. The cyclic skew-Hadamard classification is known (e.g. [Ó Catháin's thesis, Theorem 6.3](https://maths.nuigalway.ie/~padraig/Docs/PadraigOCathainPhdThesis.pdf#page=92)), independently rederived below, and we extend the original session to a quantitative near-design search. Ordinary non-skew difference sets cannot answer the DRT question. The known H=7,21 exceptions are also not new discoveries; see [Chan–Pak](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17).

## All cyclic orders, exact skew classification

In Z_n a cyclic tournament uses a set D of one choice from each nonzero opposite pair. DRT needs n≡3 mod4, and its nontrivial Fourier sums F(a)=Σ_{x∈D} exp(2πiax/n) equal (−1 ± √(−n))/2: their real part is −1/2 by skewness, and squared magnitude (n+1)/4 by difference balance. For each prime p|n, an order-p character then implies Q(√(−n))⊆Q(ζ_p). The latter has unique quadratic subfield Q(√((-1)^((p−1)/2)p)). Distinct prime divisors cannot give the same quadratic field. Hence n=p^e with p≡3 mod4 and e odd.

Put f(x)=1_D(x)−1_{−D}(x), f(0)=0. Its nontrivial Fourier sums are ±√(−n). For any conductor p^k, values on units a depend only on a mod p, transforming by the quadratic character, since Galois automorphism acts on √(−p). For a unit x, Fourier inversion contributions from conductor p^k with k≥2 vanish: sum over the lifts of a mod p is a nontrivial complete geometric sum. Only the conductor p remains. Gauss sum magnitude √p gives |f(x)|=√(np)/n=p^((1−e)/2). But |f(x)|=1. Thus e=1, and the same inversion shows f is exactly ± the quadratic character. The Paley and converse residue sets are the only two cyclic labeled DRT choices at prime order. This does NOT classify non-circulant DRTs or elementary abelian translations; no contradiction with other field/geometric constructions.

## Near-design square defect

For each nonzero difference a let δ(a)=λ(a)−(n+1)/4 be deviation of cyclic triple count on a pair separated by a. It is even under sign (δ(a)=δ(−a)), and Σ_a δ(a)=0. The defect V in rotation278 is n Q, Q=Σ_{a=1}^{(n−1)/2} δ(a)². Since δ are integers and their half-sum vanishes, Q is a nonnegative EVEN integer. Consequently every non-DRT cyclic board at n≡3 mod4 loses C5 by at least 2n from the formal uniform reference, while its disjoint-pair count gains at least n. The exact cancellation at OCF mass persists.

A further arithmetic lower bound holds if n=3q≡3 mod4: project f onto residues modulo 3. Its fiber sums are (0,c,−c) with c odd, |c|≤q by skewness. Thus the order-three Fourier squared magnitude is 3c². On the other hand the autocorrelation of f is −1−4δ(a) at nonzero shift, n−1 at shift zero. Let d1=Σ_{a≡1 mod3}δ(a)=Σ_{a≡2 mod3}δ(a); the zero-class sum is −2d1. At order-three character this yields 3c²=n+12d1, so d1=(c²−q)/4. In the half-orbit chart the sum of δ for nonmultiples of 3 equals d1, while multiples sum −d1. Therefore

  Q≥2|d1| = |c²−q|/2 ≥ (1/2) min_{odd |z|≤q}|z²−q|.

This bound turns the cyclic near-design defect into a square-gap obstruction at a quotient, rather than merely counting a failed difference set. If q is an odd square it can vanish; the Fourier-conductor argument above still excludes composite exact DRTs.

Exhaust all opposite-pair selections (2^m):

| n | choices | exact DRT choices | smallest positive Q (non-DRT) | attaining masks |
|---:|---:|---:|---:|---:|
|7|8|2|2|6|
|11|32|2|2|10|
|15|128|0|4|32|
|19|512|2|6|42|
|23|2048|2|6|22|
|27|8192|0|8|36|
|31|32768|2|12|70|

Every one of 43,688 cyclic charts is tested by integer rotated-intersection counts; exact mask witnesses retained in the replay. This is a near-design census, not an estimate of general H extremality. At n27 the cyclic defect is at least 216 while the noncyclic additive group of F27 supports a Paley DRT, a concrete manifestation of the user's planar 27/degree-two vs recursive symmetry distinction: cyclic addition and field addition have different information content.

Historical roots: S21's difference-set confusion, T102 Fano triple incidence, T105 common-successor spectrum. Peer bridge: the Mac Lane approximate coherence defect ledger preserves actual square residuals; our quotient filters quantify the squared defect even after exact cyclic symmetry is imposed. The proof identifies the obstruction, not a Chan–Pak interval theorem.

## Replay
```js
function census(n){let m=(n-1)/2,full=(2**n-1)>>>0,lambda0=(n+1)/4;function pop(x){let k=0;while(x){x&=x-1;k++}return k}let hist={},best=Infinity,examples=[];for(let bits=0;bits<2**m;bits++){let D=0;for(let a=1;a<=m;a++)D|=1<<(bits>>(a-1)&1?a:n-a);let v=0,delta=[];for(let a=1;a<=m;a++){let rot=((D<<a)&full)|(D>>>(n-a));let d=m-pop(D&rot)-lambda0;v+=d*d;delta.push(d)}hist[v]=(hist[v]??0)+1;if(v>0&&v<best){best=v;examples=[]}if(v===best&&examples.length<3)examples.push({D:[...Array(n).keys()].filter(i=>D>>i&1),delta})}return {n,total:2**m,drt:hist[0]??0,minNonzero:best,number:hist[best],examples,distinct:Object.keys(hist).length}}
for(let n of [7,11,15,19,23,27,31])console.log(census(n));
```
