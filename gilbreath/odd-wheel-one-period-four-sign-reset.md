# One-period wheel reset with only four flipped signs

For **every odd D≥11**, starting from any half-gap/label state at any clock phase, a D-step rising ramp reaches any prescribed terminal state modulo D by changing **at most four signs** of the all-minus ramp. For D≥13 exactly four distinct phase positions can be used (a zero phase, if selected, may simply be left unchanged). D=9 has the same one-period reachability but needs seven flips in the worst case. This strengthens the [one-period reachability theorem](https://github.com/eliottcassidy2000/math/commit/b73039e63a610d3aba44e8b2d896bbe452683350) by controlling the size of the sign edit. These sparse edits do **not** bound how many labels become composite: a change can propagate through the whole ramp.

## Two moments control the endpoint

Normalize labels by twice the scale and gaps by the scale. The phase h at step i is c+i mod D. Against all-minus, flipping that step changes terminal gap by 2h and terminal label by 2h(D−i+1). As D−i+1=c+1−h modulo D, prescribing the two endpoint differences is equivalent, over the odd wheel, to prescribing S=Σh and Q=Σh² on the flipped phases. All D phases occur exactly once in a full period. Hence it suffices to realize every moment pair by a **four-element subset** of Z/D when D≥13.

## Large prime, prime-power, and CRT constructions

Over F_p, impose the prescribed sum by writing a quadruple as its mean S/4 plus (x+z,−x+z,y−z,−y−z). The second moment left after the shift is the nondegenerate ternary form 2x²+2y²+4z². It has a nonzero isotropic vector: set z=1 and solve the resulting sum of two squares using the intersection of two sets of (p+1)/2 elements. A partner with nonzero pairing can be made isotropic by adding a multiple of the first vector. In these hyperbolic coordinates the equation is u v+c w²=R up to unit scalings. For every w and nonzero u one can set v, so there are at least p(p−1) solutions. In particular there is always a nonconstant-phase solution over every odd p, and it can be lifted to any p-power: two distinct phase values give an invertible 2×2 Jacobian for sum and sum of squares.

For p≥17, each of the six possible phase collisions removes at most 2p solutions. Indeed its restricted quadratic equation on an affine plane is nonzero, since a two-dimensional direction cannot be totally isotropic in a nondegenerate ternary form. Since p(p−1)>12p, a solution with four distinct phases exists over F_p, and its distinctness persists under lifting.

Even for p≥5 smaller than 17, four phases can be made distinct **mod p²**. Start with a nonconstant solution mod p. In one lift step the two constraints determine linear conditions on the sums of the new digits in each group of equal residues, and these conditions can be solved because two groups have distinct residues. Distribute each group sum using distinct digits within that group. For a pair, exclude the one equal split. For a triple, use 0,a,T−a for group sum T, with a outside {0,T,T/2}; this is possible for p≥5. There is no group of four because the starting solution is nonconstant. This gives the distinct mod-p² solution, which remains nonsingular for every subsequent lift.

The finite check below supplies distinct, locally nonsingular quadruples for the eight connectors 13,15,21,27,33,35,55,77. Nonsingularity means that for each prime dividing the connector some pair of selected phases differs modulo that prime, which suffices for the same digit-by-digit lift. Every odd D≥13 either contains a prime ≥17, contains p² for some p≥5, or is divisible by a listed connector. In any of these cases put the distinct solution on the indicated part of the prime-power factorization. On all other prime powers take arbitrary nonsingular four-term solutions. Apply CRT position by position. Distinctness on the indicated part ensures distinctness globally. In particular the wheels 255, 285 and 10005 have sparse resets at every starting phase.

## Finite checks and sharp small exception

```js
for(const [D,P] of [[13,[13]],[15,[3,5]],[21,[3,7]],[27,[3]],
                    [33,[3,11]],[35,[5,7]],[55,[5,11]],[77,[7,11]]]){
 const seen=new Uint8Array(D*D);
 for(let a=0;a<D;a++)for(let b=a+1;b<D;b++)for(let c=b+1;c<D;c++)
 for(let d=c+1;d<D;d++){
  if(P.some(p=>(b-a)%p===0&&(c-a)%p===0&&(d-a)%p===0))continue;
  seen[((a+b+c+d)%D)*D+(a*a+b*b+c*c+d*d)%D]=1;
 }
 if(seen.some(x=>!x))throw Error("connector "+D);
}
for(const [D,expected] of [[9,7],[11,4]]){
 let lo=new Uint8Array(D*D).fill(99);lo[0]=0;
 for(let h=1;h<D;h++){
  const old=lo.slice();
  for(let i=0;i<old.length;i++){
   const t=(((i/D|0)+h)%D)*D+(i%D+h*h)%D;
   lo[t]=Math.min(lo[t],old[i]+1);
  }
 }
 if(Math.max(...lo)!==expected)throw Error("small wheel "+D);
}
```

Four flips are genuinely necessary for prime D≡2 mod 3, D≥11. For (S,Q)=(3,3), a solution using three values must have zero sum and zero square-sum after subtracting 1 from each. The binary form x²+xy+y² is anisotropic at these primes, so all three original phases must equal 1, which a one-period sign word cannot do. With two phases, the required discriminant is −3, nonsquare; zero and one flip do not meet the two moments either.

This sparse control of the finite wheel is independent of whether the ramp's visited labels can all be prime.
