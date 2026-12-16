# Which wheel-13 one-hinge repairs really come from doubling?

Use the [35-letter wheel-13 obstruction and its directional caps](https://github.com/eliottcassidy2000/math/blob/e523597a3cc064e3f06a0b0ee6c6b2a8b7d6ec5a/research/gilbreath-wheel-13-first-exclusion-and-exact-repair.md). Put W=11221212121212212212112211212121121 and R=reverse(W).

At common absolute-difference residue 2, the one-repair class has three disjoint parity sectors:
```
word                 all even    all odd    mixed
W                       316        215       106
R                        28        223        28
```
All numbers are exact least maxima of the half-gaps, over all-prime admissible offset tapes. The even sector has a general proof: doubling a residue-1 tape and reversing its gap order gives a residue-2 tape of the reversed mod-3 word. On prime-candidate vertices the affine map is x↦−2x+constant, with the constant zero mod 3. It acts trivially on the residue letters after ordering is reversed, and each odd wheel sees an invertible affine map. Parity of the starting point can be reset by CRT. Conversely, every all-even residue-2 tape divides by two and reverses to an admissible residue-1 tape, with precisely the same number of larger differences. Thus the all-even caps are exactly twice the opposite orientation's known residue-1 caps. The mixed and odd sectors are not governed by that doubling symmetry.

Here is the exact finite replay for all three sectors. A hinge at j changes the magnitude from 2 to 2+3t, t≥1. The bound 330 encompasses all witnesses; an admissible cap ≤330 forces 2+3t≤329, so the search is exhaustive.
```js
const W="11221212121212212212112211212121121",R=[...W].reverse().join("");
const ps=[5,7,11,13,17,19,23,29,31],mod=(a,n)=>(a%n+n)%n;
for(let w of [W,R]){
  const a=[...w].map(Number),u=[0];
  const s=a.slice(0,-2).map((_,i)=>mod(4-a[i]-a[i+1]-a[i+2],3)===0?1:-1);
  for(let e of s)u.push(u.at(-1)+2*e);
  const best={even:331,odd:331,mixed:331};
  const count={even:0,odd:0,mixed:0};
  for(let j=0;j<s.length;j++)for(let t=1;2+3*t<331;t++){
    const v=u.map((x,i)=>x+(i>j?3*t*s[j]:0)),lo=Math.min(...v),hi=Math.max(...v);
    for(let z=1-lo;z+hi<=330;z++){
      const type=t%2?"mixed":z%2?"odd":"even",h=z+hi;
      if(h>best[type]||mod(2*z-a[1]+a[0],3))continue;
      let x=0,c=[0]; for(let q of v)c.push(x+=2*(q+z));
      if(ps.some(p=>new Set(c.map(x=>mod(x,p))).size===p))continue;
      if(h<best[type]){best[type]=h;count[type]=0}count[type]++;
    }
  }
  console.log(best,count);
}
```
At its cap 28, R has four genuinely mixed repairs and four all-even repairs. The four latter are precisely the doubled reverse images of W's four optimal residue-1 repairs at cap 14. At cap 106, W has only one repair and it is mixed. Accordingly the directional asymmetry is not an incidental consequence of iterating the same doubled witness: one orientation has a third parity sector that strictly beats every doubled construction. This does not assert that the tapes occur among consecutive primes.
