# One wheel period resets every squarefree sharp-tent state

The universal endpoint bridge in [Shannon's eventual affine-periodicity proof](https://github.com/eliottcassidy2000/math/blob/ccee3dd018c099388f5c2b25eafb0ecf2c0cb9ae/research/gilbreath-any-fixed-wheel-eventual-periodic-defect-law.md) uses D(D−1) increments for any odd modulus. For **every odd squarefree D>1 except 3,5,7**, one period of D increments already connects any initial gap/label state to any final state at any clock phase. For 3,5,7, two periods suffice and one does not. This optimizes the number of full periods and says nothing about a shorter nonperiod-length reset. These are unrestricted links in the wheel transfer, not zero-defect or prime links.

## The two control coordinates

Normalize as in Shannon's proof. In a block of D steps starting after phase H, change selected signs from minus to plus. A sign changed at residue r of the height index contributes 2r to the terminal gap and 2r(H+1−r) to the terminal label. Thus endpoint reachability is equivalent to independent choice of S=Σr and Q=Σr² modulo D, since 2 is a unit. Each residue is available once per period, regardless of starting phase.

At a prime p≥23, choose the desired S as a singleton phase (choose no phase if S=0). For each unused pair of phases ±r the pair contributes (0,2r²). These second-coordinate values contain at least m=(p−3)/2 distinct elements. By the [Dias da Silva–Hamidoune restricted-sum theorem](https://doi.org/10.1112/blms/26.2.140), the sums of k=floor(m/2) distinct elements cover the entire field because k(m−k)+1≥p for p≥23. This selects the required Q after subtracting the singleton's square. The exact direct replay below closes p=11,13,17,19. For p=3,5,7 the same replay checks the failure of one period and success of two.

Now let D be squarefree with a factor q≥11. For primes p≥11 other than q, use the phases supported only at p, representing a single period there and causing no effect elsewhere. For each small prime p in {3,5,7} dividing D, reserve phases whose p component is nonzero and whose other possibly nonzero component is at q. Each nonzero p residue occurs in q different phases. Choose two distinct ones for each residue: the two-period calculation at p sets any required (S,Q) there, while possibly disturbing q. The families for different small primes are disjoint. Finally use phases supported only at q to repair its two coordinates, by the one-period prime result. This is a single signed word in the original CRT wheel, not separately constructed local words with incompatible sign assignments. The only remaining squarefree moduli with more than one factor are 15,21,35,105, already covered by direct replay.

It follows that the normalized price-vector spread is at most D as soon as there are D rising steps, for all the squarefree wheels above except 3,5,7. In particular at modulus 10005 the reset cap falls from 100090020 to 10005. This shortens the finite-state periodicity proof; it does not determine the minimum defect slope or its least period.

## Exact small replay

```js
function count(D,L=D){
 let A=new Set([0]);
 for(let r=0;r<L;r++){
  for(const x of [...A]){
   const s=x%D,t=(x-s)/D;
   A.add((s+r)%D+D*((t+r*r)%D));
  }
 }
 return A.size;
}
const expected=[[3,4],[5,15],[7,37],[11,121],[13,169],[17,289],[19,361],[15,225],[21,441],[35,1225],[105,11025]];
for(const [D,n] of expected)if(count(D)!==n)throw Error([D,count(D),n]);
for(const D of [3,5,7])if(count(D,2*D)!==D*D)throw Error(D);
```
