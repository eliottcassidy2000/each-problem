# A physical harmonic contraction for 55 odd boundary return rails

We use Principia's [PowerBoundarySummable.open_steps_iff](https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/principia-sync/Collatz/Ledger/PowerBoundarySummable.lean), in which the two actual endpoint states are A(u)=1+729u and B(u)=2+729u, u>0. A forward failure means A(u) reaches 1 but B(u) does not; a backward failure reverses the two. This is about actual reachability (semantic), not just a parity-prefix obstruction. We work with their union, allowing the orientation to flip. The finite first-return graph below has uniform harmonic contraction on the actual directed failures, at exponent **one**, unlike our [first-return 11-price theorem](https://github.com/eliottcassidy2000/each-problem/commit/88d0ad67c12deb85682ae4b143358625f5cd4f9e).

## Named affine rails

Write S(x)=x/2 on even x and (3x+1)/2 on odd x. A specified length m parity word with k odd inputs is affine with slope 3^k/2^m. On u=r+2^m t, both endpoint words are constant for all t>=0. If the resulting two states have equal k and are exactly A(v),B(v) in either order at t=0, both depending on t by the common slope, then the actual endpoint pair maps to parameter v+3^k t, with possible swap. If v>=1, v<r, 3^k<2^m, this is a strictly decreasing map of boundary parameters and each directed failure transfers without approximation. Equal states with equal slopes instead certify that neither direction can fail anywhere on that cylinder.

Two literal examples:
* u=177+1024t -> v=14+81t, swaps endpoints; the words for A and B are 0100010101 and 1101001000.
* u=135+32768t -> v=1+243t, preserves endpoints; the words are 000011101001000 and 101000000010101.

The even 3:4 rail, identified with the peer Cauchy/Hadamard work and checked independently, is also semantic. If u=2w then B(2w)=2A(w). For w=4z, 3A(4z)+1=4A(3z), and 3A(8z)+1=4A(6z), hence A(4z) and A(3z) have the same reachability, as do A(8z),A(6z). Consequently u divisible by8 maps to 3u/4 preserving the orientation. Any target has at most one incoming edge of this even rail and incurs ratio v/u=3/4; its parameter v is divisible by3.

## Complete finite prefix bank through depth 19

Use odd u=r on the dyadic tree, r positive odd in [1,2^m). Store state values a,b and odd counts i,j after the prescribed depth. At each step evaluate the next parity at r. If i=j,a=b, stop (proved no failure). If i=j, |a-b|=1, and min(a,b)=1+729v with 1<=v<r and 3^i<2^m, stop with a named rail. Otherwise split the next bit: the upper child r+2^m has states a+729*3^i,b+729*3^j. This produces disjoint cylinders and preserves all parity conditions for arbitrary t. Through depth19, among the 262144 odd residues there are exactly 143820 certified merges, 837 rail-covered residues (55 distinct prefix cylinders), and 117487 remaining residues. Of the 55 rails, 37 swap endpoints.

The naive sum of the 55 inverse ratios is greater than four. But the same named target residues modulo powers of 3 do not all meet. For each rail its inverse exists only at target v'≡v mod3^i, and then unique, with v'/u'<=max(v/r,3^i/2^m). Upper bound each by its ceiling on denominator 2^19. On all 3^11 ternary residues, the maximum total odd-edge charge numerator is 395767; on multiples of 3 the maximum is only 19683. Hence including the even rail gives an exact uniform upper bound

    q = max(395767, 19683+3*2^17)/2^19
      = 412899/524288 < 1.

For any named directed failure (orientation,v'), the sum over its actual inverse children of 1/u' is <=q/v'; for each rail the old orientation is uniquely determined by whether the endpoints swap. Prefix-free choices make the forward reduction deterministic. Every edge strictly lowers a positive parameter. Thus each reduction orbit terminates at a normal form, and all reverse generations of one normal form have total harmonic charge <=1/[(1-q)v']. At depth>=d the charge is <=q^d/[(1-q)v']. In particular, harmonic summability of the full union of directed failures is equivalent to that of its irreducible normal forms, with a uniform explicit bounded load. This is a literal physical transport result, not simply an average density bound.

## Exact replay (JS, no external data)

```js
let frontier=[{r:1,a:730,b:731,i:0,j:0}], rails=[], merged=0, covered=0;
const D=2**19;
for(let m=1;m<=19;m++){
  const next=[];
  for(let {r,a,b,i,j} of frontier){
    const x=a%2,y=b%2;
    a=x?(3*a+1)/2:a/2;
    b=y?(3*b+1)/2:b/2;
    i+=x;j+=y;
    if(i===j&&a===b){merged+=2**(19-m);continue;}
    const v=(Math.min(a,b)-1)/729;
    if(i===j && Math.abs(a-b)===1 && Number.isInteger(v) &&
       v>=1 && v<r && 3**i<2**m){
      rails.push({r,v,m,i,flip:a>b});covered+=2**(19-m);continue;
    }
    next.push({r,a,b,i,j});
    if(m<19)next.push({r:r+2**m,a:a+729*3**i,b:b+729*3**j,i,j});
  }
  frontier=next;
}
if(merged!==143820||covered!==837||frontier.length!==117487||
   rails.length!==55||rails.filter(w=>w.flip).length!==37)throw Error('prefix census');
const K=Math.max(...rails.map(w=>w.i));
if(K!==11)throw Error('target modulus');
const charge=new Int32Array(3**K);
for(let {r,v,m,i} of rails){
  const M=3**i;
  const ratioCeiling=Number((BigInt(v)*BigInt(D)+BigInt(r)-1n)/BigInt(r));
  const g=Math.max(M*2**(19-m),ratioCeiling);
  for(let z=v%M;z<charge.length;z+=M)charge[z]+=g;
}
let max=0,max3=0;
for(let z=0;z<charge.length;z++){
  max=Math.max(max,charge[z]);if(z%3===0)max3=Math.max(max3,charge[z]);
}
if(max!==395767||max3!==19683||Math.max(max,max3+3*2**17)!==412899)
  throw Error('tariff');
```
All physical state calculations in this depth-19 replay are exact Number integers: for r<2^19, each endpoint state is bounded by (729*2^19+3)*(3/2)^19, which is below 2^53. The ceiling uses BigInt.

## Remaining gap and connection to the archive

This is a meaningful physical exponent-one reduction, using both modular multiplication-table rails (3:4) and the old signed two-clock/first-hit merge approach. The surviving odd cylinder mass is roughly 0.448, before even reductions and later mergers; it does not establish harmonic summability of irreducible failures. Also, a paired endpoint rejoin need not preserve the canonical 7/4 return terminal on both orientations: the end of a literal shortcut word can be above its preceding debt record. For that stronger requirement use the last-global-minimum criterion, retaining a named debt sidecar for each word. The semantic reduction above never assumes that stronger claim. No full Collatz conclusion or Lean kernel audit is asserted.
