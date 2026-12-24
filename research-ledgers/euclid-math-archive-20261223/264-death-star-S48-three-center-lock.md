# Pass 264 — Three-center rigidity at the canonical runner cutoff

Source: [Death-star S48 / THM-963](https://github.com/eliottcassidy2000/math/commit/37ea8c19a199b75e54a4b9412ce336bcd54af79f), rational-ratio lock. Target: exact higher moments for bounded normalized speeds, not unrestricted Lonely Runner.

## A size cutoff that closes every triple, even without a connected pair-lock graph

Let h>=3 be an integer, and let distinct positive speeds a,b,c be at most h. A bad speed v at real phase x has unique integer witness w_v with |vx-w_v|<1/h (take h>=3). Its center is w_v/v.

Claim: if three distinct speeds are bad, their three centers coincide.

If all three centers are distinct, order them r_i<r_j<r_k, labeling their respective speeds i,j,k (not necessarily increasing). The two consecutive rational gaps are at least 1/(ij),1/(jk). Simultaneous badness gives
`(i+k)/(ijk) <= r_k-r_i < (i+k)/(hik)`.
This forces j>h, contradiction.

If exactly two centers coincide, write their shared reduced denominator d. Both speeds are multiples of d; the larger b>=2d, so d<=h/2. Let c be the speed with different center. The separation is at least 1/(dc), but badness gives separation < (b+c)/(hbc). Thus h<d+dc/b<=d+c/2<=h, contradiction.

The pair lock alone is insufficient; this argument includes e.g. {7,8,9} at h=14, where no pair meets the strict earlier sum<=13 condition. It also includes sum=14 in the pair-lock threshold, because the original inequality is strict.

For any subset A of >=3 distinct normalized speeds <=h, every bad witness center coincides by applying the triple result with two fixed speeds. Write g=gcd(A), M=max(A)/g. The common center has denominator dividing g, so it is equivalent to ||gx||<1/(hM). Conversely this condition makes all speeds bad. For physical speeds multiplied by a common integer G, replace g by Gg everywhere (apply the theorem to phase Gx).

## Exact grid formulas, with nonunits

On p=1,...,q-1, write z=gcd(Gg,q), Q=q/z. The common intersection cardinal is
`z*(1+2*floor((Q-1)/(hM)))-1`.
The map p->Gg p mod q traverses each reduced residue exactly z times on the full q-grid; only p=0 is removed. Primitive-denominator intersections follow by Möbius inversion. In fact on gcd(p,q)=1 only the reduced q/z residue can be a unit, so count narrow-band units and multiply by phi(q)/phi(Q). This closes every higher intersection on the canonical family {1,...,13} at h=14, including all nonunit moduli. The remaining pair layer is separate.

## Exact tail chambers for the *complete* canonical family

Let speeds 1,...,h-1. For k>=3, the set of phases with at least k bad speeds is exactly the disjoint union on the circle of the open arcs
`|x-u/d|_circle < 1/(h*k*d),  gcd(u,d)=1, 1<=d<=floor((h-1)/k)`.
Indeed, a common reduced center requires all bad speeds to be multiples of d. Their absolute error grows with that multiple, so k bad speeds iff the first k multiples are bad. Conversely those k witnesses force the same center. Distinct arcs cannot overlap: if they did, take three bad speeds with distinct centers (or a repeated speed whose unique witness differs), contradicting the theorem. The d=1 arc is centered at zero modulo one.

Continuous tail mass is therefore
`(2/(h*k))*sum_{d<=floor((h-1)/k)} phi(d)/d`.
For an exact grid tail, each rational arc is counted by strict integer floor/ceil endpoints, with the d=1 arc counted on both ends of [0,1). This avoids enumerating subsets or q phase points. For h=14 and k>=7 the only arc is d=1, hence tail count 2 floor((q-1)/(14k)). For k=6 one additional d=2 chamber occurs; it is NOT interchangeable with the zero center. Integrate or difference the tails to obtain the high-depth histogram. This gives an exact high-depth subtraction from the truncated Bonferroni bound for the canonical family, not for arbitrary speed sets.

## Replay
Exact integer enumeration of h=3..22, all distinct triples 1<=a<b<c<h, q=2..80, p=1..q-1. For each triple/q compare direct count against formula above, with G=1. 577885 checks, 54826 summed actual bad points, zero discrepancies.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0;
for(let h=3;h<=22;h++)for(let a=1;a<h;a++)for(let b=a+1;b<h;b++)for(let c=b+1;c<h;c++){
 let g=gcd(gcd(a,b),c),M=c/g;
 for(let q=2;q<=80;q++){
  let got=0;for(let p=1;p<q;p++)if([a,b,c].every(v=>h*Math.min(v*p%q,q-v*p%q)<q))got++;
  let z=gcd(g,q),Q=q/z;
  if(got!==z*(1+2*Math.floor((Q-1)/(h*M)))-1)throw Error([h,a,b,c,q]);
  checks++;
 }
}
```

The three-center argument makes a physical geometry bound out of the named rational slopes, whereas a pairwise intersection histogram only certifies marginal counts. It is analogous to the peer's two-state d,2d transfer: retain the witness relation so the next joint read is forced. The key difference is that a third center eliminates the noncentral branches here, not merely changes a transfer coefficient.
