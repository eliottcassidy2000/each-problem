# Rotation-swap classification and coprime-denominator mergers for Collatz blocks

2026-12-28. Extends [Hadamard's all-tail mechanical 1-cycle reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798478702643399), [dual mechanical run-length theorem](https://github.com/eliottcassidy2000/proven-conjectures/blob/c8ecda0f3b502f81122fc853c9f7b1996be32095/intake/collatz-mechanical-two-block-steiner-reduction-hadamard.md), and [Euler's two-110-block exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798478602809079). These are restricted cycle exclusions, not a proof of unrestricted Collatz.

## 1. Exact symbolic scope of the rotation-swap test

Let w be a cyclic binary word of length N and weight c, 0<c<N. Fix a rotation shift k not congruent to zero. Put g=gcd(k,N), L=N/g. The permutation t→t+k of its sites has g disjoint cycles of length L.

The Hamming distance between the word and its shift is the number of changes of bit along these g permutation cycles. Every nonconstant orbit contributes an even number of changes, at least two. Thus distance exactly 2 occurs if and only if precisely one shift orbit has one nonempty proper run of ones and one of zeros in its shift ordering, while all other orbits are constant. In particular c is not divisible by L. The length of the partial run is j=c mod L in [1,L−1], and there are f=floor(c/L) constant-one orbits among the other g−1.

This gives an exact count for each specified shift:
    # {w: |w|=c, Hamming(w,rot_k w)=2}
          = N binom(g−1,f)  if L does not divide c, and 0 otherwise.
Choose the partial orbit (g ways), its run's start (L ways), then the constant-one orbits. No coprimality assumption on N is made.

The two exchanged sites are adjacent in the *ordinary* cyclic order iff their shift-orbit distance crosses the physical unit boundary. If they are adjacent, g divides 1, so g=1. Starting immediately after the 0→1 transition along k, c consecutive positions are ones, and the ends of that run differ by c*k=±1 mod N. Hence gcd(c,N)=1 and k=±c^(-1) modulo N. The set of ones itself is a consecutive interval in the k-order, which is exactly a mechanical word of slope c/N up to rotation (multiplication by c maps it to a consecutive residue set). Conversely every primitive mechanical word of that slope has the adjacent-swap pair of rotations by this same identity.

**Therefore a primitive binary cyclic word has an adjacent-swap pair of rotations iff it is a primitive mechanical necklace.** Hadamard's adjacent-swap proof cannot cover an arbitrary nonmechanical word simply by finding another adjacent pair: such a pair is precisely the mechanical condition, not a more general generic property. Nonprimitive mechanical words reduce to the primitive period before applying the arithmetic test.

There is a quantitative limitation even if the exchanged sites are arbitrarily far apart. Summing the exact count over all shifts gives
    sum_(L|N,L>=2,L∤c) phi(L) N binom(N/L−1,floor(c/L)).
This is an upper bound for the union; a word can have more than one good shift. For c/N→α∈(0,1) it is <=2^(N h_2(α)/2+o(N)), whereas the total weight-c population is 2^(N h_2(α)+o(N)). For each g<=N/2 the binomial entropy differs from g h_2(c/N) by at most O(log N) uniformly (when g is small use the trivial bound; for large g the index differs by O(1)). The exponent half is sharp along even N and odd c, by the fixed shift k=N/2, giving N binom(N/2−1,(c−1)/2). All words counted in that lower bound are primitive: if a word repeated h>1 times then the Hamming distance would be divisible by h, so h=2, impossible at odd weight. At prime N the union bound is merely N(N−1).

These are statements about symbolic words, not a distributional claim about integral cycles. Arithmetic could force a candidate to lie in the exceptional set; that is precisely the further burden.

## 2. General denominator merger with separated arithmetic factors

For a positive cycle, write O for its total odd shortcuts, Z for its total ordinary even steps, E=O+Z and D=2^E−3^O. Then D>0 and gcd(D,6)=1. Put M_l=2^l−1 and C_d=3^d−2^d.

A useful general version of the Steiner merger is:

> If D divides M_l C_d, l divides Z, d divides O, and gcd(D,M_l,C_d)=1, no nontrivial positive cycle exists for O>=2.

Indeed for every prime power dividing D, its complete multiplicity belongs to one of the two coprime-on-D factors. If it belongs to M_l it divides 2^Z−1 directly. If it belongs to C_d it divides 3^O−2^O, and D's defining congruence then again implies it divides 2^Z−1 (2^O is invertible). Thus D|2^Z−1. Set k=(2^Z−1)/D, an odd positive integer. Start at 2^O k−1. The O consecutive odd shortcuts go through 3^j 2^(O−j) k−1 and end at 3^O k−1=2^Z(2^O k−1). Following by exactly Z even steps gives a positive 1-cycle with O>=2, contrary to Steiner's theorem (see [Simons–de Weger, Acta Arith. 117 (2005), §1](https://math.deweger.net/papers/%5B35%5DSidW-3n%2B1-ActaArith%5B2005%5D.pdf)). The odd/even tape of this merged cycle is literally valid.

The coprime-on-D assumption can be weakened. At any common prime P>3, let e=v_P(D), a=v_P(M_l), b=v_P(C_d). Since l|Z and d|O, lifting the exponent gives
    v_P(2^Z−1)=a+v_P(Z/l),
    v_P((3/2)^O−1)=b+v_P(O/d).
The two powers are congruent mod P^e because D divides 2^O[(2^Z)−(3/2)^O]. Therefore if either of these valuations is at least e, both are and this prime power merges. The **only** failure at a shared prime is
    a+v_P(Z/l)=b+v_P(O/d)<e<=a+b.
Unequal sub-e valuations could not cancel. If no common prime fails this equality condition (and the divisibility conditions l|Z,d|O hold), the merger is valid for the full D. This retains exactly the potentially bad common-prime lift; a squarefree radical read cannot see it.

## 3. Applying the merger to adjacent swaps

Define G_(p,l)=1^p 0^l as an affine shortcut block. In the coordinate z=x+1,
    G_(p,l)(z) = (3^p/2^(p+l))z + 1−2^(−l).
For two arbitrary blocks (p,l),(q,m) the shift-independent numerator commutator, clearing the denominator 2^(p+q+l+m), is
    K = 2^p*3^q*(2^l−1) −2^q*3^p*(2^m−1) +2^(p+q)*(2^m−2^l),
up to sign determined by the order convention. A common suffix multiplies the numerator difference by a power of 3. Thus two rotated words differing only by this adjacent swap force D|K.

* With a common tail l and difference d=|q−p|, strip the 2/3-unit to obtain D|M_l C_d. If l divides total Z (in particular every block has tail l), any two such witnessed swaps with coprime run differences force D|M_l because gcd(C_a,C_b)=C_gcd(a,b), and hence the 1-cycle merger. This includes words with multiple block types, without assuming a mechanical binary pattern.
* With a common odd-run p and tail difference l0=|m−l|, the commutator forces D|M_l0 C_p. Any two such witnesses with relatively prime tail differences give D|C_p; if p divides O this also merges. More generally the theorem of Section 2 covers nonconsecutive differences whenever l0|Z and the shared-prime test passes.
* For a mixed mechanical word on p,q with common tail l, the mechanics supplies the swap. If d|pN (equivalently d|O) and gcd(M_l,C_d)=1, all lengths N are excluded. The previous consecutive-run result is d=1; this is a genuine extension to nonconsecutive block types.

### Two additional unconditional-in-Steiner families

If q−p=2, then C_2=5. For every **odd common tail l**, 5 does not divide M_l. If 5 divides D, we have 2^(lN)=(−1)^O mod5. If O were odd, lN=2 mod4, hence N even because l odd, and O=pN+2c would be even, contradiction. Thus O is even and 5 divides 2^(lN)−1. The other prime powers of D divide M_l. Consequently D|2^Z−1 and the merger excludes every such mixed mechanical word with arbitrary p and odd l, even when d|O was not initially assumed.

If q−p=3, C_3=19. Here 2 has order 18 and 3/2 has order 3 mod19. For any common tail l **not divisible by 3**, 19 does not divide M_l. If 19 divides D, congruence forces 2^(lN) into the order-3 subgroup, so 6|lN. This forces 3|N, hence 3|O=pN+3c; thus 19 divides 2^Z−1. All other prime powers are paid by M_l, and Steiner again excludes the cycle. These go beyond consecutive-run mechanical families.

If l is 1 or 2 and d>=3 is odd with C_d prime, D is either 1 or C_d because M_l is 1 or 3 and D is coprime 3. But E>=3 and O>=1 give D=5 or 7 mod8, while C_d is 3 mod8, so neither is possible. This includes d=3 and d=5 (C_5=211) in those common-tail lengths without using Steiner.

## 4. Exact small symbolic replay

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function choose(n,k){if(k<0||k>n)return 0;let c=1;for(let i=1;i<=k;i++)c=c*(n-i+1)/i;return c}
for(let N=2;N<=10;N++)for(let k=1;k<N;k++){
 let g=gcd(N,k),L=N/g,count=Array(N+1).fill(0);
 for(let mask=0;mask<2**N;mask++){
  let c=0,d=0;
  for(let j=0;j<N;j++){let u=mask>>j&1,v=mask>>((j+k)%N)&1;c+=u;d+=u!==v?1:0;}
  if(d===2)count[c]++;
 }
 for(let c=0;c<=N;c++){
  let want=c%L?N*choose(g-1,Math.floor(c/L)):0;
  if(count[c]!==want)throw Error("rotation count");
 }
}
```

Three archive lenses: [content/gcd law](https://github.com/eliottcassidy2000/math/commit/9d0b928b3e85a39d749ffc8bfcdd846fdae49782) keeps the primitive orbit and its divisibility content separate; [doubled-prime channel](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) distinguishes an octave/order relation from raw prime presence; [coverage-depth master object](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-967-from-opus-2026-06-03-opus-s599b-covering-depth--a.md) warns that typical symbolic population is not the arithmetic cycle population.

The remaining obstacle is a constraint that forces the positive cycle word into one of these arithmetic swap families or controls its larger transposition defects. A mechanical-only argument cannot cover the exponentially large symbolic complement without an additional dynamical theorem.
