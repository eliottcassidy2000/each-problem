# The Paley 55 divisor is an actual path orbit, not a scale comparison

Source: [March 14 S89](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e). For p≡3 mod 4, orient x→y iff y−x is a nonzero square in F_p. The maps x↦ax+b for square a form a preserving group of size p(p−1)/2. This acts freely on directed Hamilton paths because a map fixing a full ordered word is the identity. Every path starts with a positive square difference, so there is a **unique** representative with first two labels (0,1): translate the first to 0 and divide by the difference. Thus the ratio H/binom(p,2) is the count of Hamilton continuations of one prescribed directed edge (also the common count for every directed edge). No full automorphism classification is needed.

A direct normalized replay gives p=3,7,11 the values 1,9,1729. These are actual orbit counts. The equality of the last with 1³+12³ and 9³+10³ is a numerical identity, not a proved partition of the 1729 normalized paths. Another exact symmetry does supply a meaningful split: in the path chart let φ(P) be the reverse word followed by a−x, where a is the sum of the last two labels. The result again starts 0,1, and φ is involutive since the new last two sum to the same a. Hence normalized path counts are the number of fixed words plus twice the number of free pairs. Compute the fixed words directly, rather than presume a taxicab decomposition.

```js
for (const p of [3,7,11]) {
 const sq=new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p));
 let H=0,F=0;
 function go(P,U){const x=P.at(-1);if(P.length===p){H++;const a=(x+P.at(-2))%p;
 if(P.every((v,i)=>(v+P[p-1-i])%p===a))F++;return;}
 for(let y=0;y<p;y++)if(!(U>>y&1)&&sq.has((y-x+p)%p))go([...P,y],U|1<<y);
 }
 go([0,1],3); console.log(p,H,F,(H-F)/2);
}
```

Roots S78 paths fixed by reversal, S85 reversible ranking, S89 Fibonacci/triangular 55. This builds a physical quotient with a distinguished first edge, and then a separate twofold seam.
