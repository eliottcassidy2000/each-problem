# Two cancelled Eisenstein twists do not cancel their digit tiles

Transfer 449–451 from the [pinned manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L451-L453).

Let R=Z[ω], ω²+ω+1=0, π=3+ω, ρ=2−ω, and D={0,±1,±ω,±(1+ω)}. Thus πρ=7 and |π|=|ρ|=√7. The two twist orders have digit tiles A=D+πD and B=D+ρD. Each D is a complete residue system modulo either factor: its seven elements are pairwise at distance at most 2, smaller than the shortest nonzero multiple of either factor. Successive Euclidean division with these digits shows that A and B are complete residue systems modulo 7. They are not equal as physical tiles.

For k blocks put A_k=A+7A+...+7^(k−1)A and similarly B_k. Then

**|A_k∩B_k|=(20·49^k+3·3^k)/23.**

Each representation is unique within its own tile. A pair of equal words is detected by c₀=0, cᵢ₊₁=(cᵢ+aᵢ−bᵢ)/7 with integral carries and cₖ=0. Every intermediate carry has norm (complex absolute value) at most 2(1+√7)/6<√3. Thus only zero and the six units occur. Unit rotation preserves both digit sets. From 0 the transition counts to 0 and to all units are 43 and 6; from any unit they are 40 and 9. Consequently the transfer on the two states is [[43,6],[40,9]], with eigenvalues 49 and 3, giving the formula. In particular the overlap proportion tends to 20/23, not the independent-block guess (43/49)^k. For k=2 the overlap is 2089; 240 pairs leave zero and return.

Exact transition-count replay (coordinate pairs denote x+yω):
```js
const D=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]];
const tile=(a,b)=>D.flatMap(([x,y])=>D.map(([u,v])=>[x+a*u-b*v,y+b*u+(a-b)*v]));
const A=tile(3,1), B=tile(2,-1);
for(const [x,y] of D) {
  const counts=D.map(([s,t])=>A.flatMap(([a,b])=>B.filter(([c,d])=>x+a-c===7*s&&y+b-d===7*t)).length);
  const z=(x===0&&y===0);
  if(counts[0]!== (z?43:40) || counts.slice(1).reduce((a,b)=>a+b,0)!==(z?6:9)) throw Error('transition');
}
```

Sources and separate mathematical roles:
- [S116l7, Cassini step determinant](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214): a scalar invariant can have a signed local defect; here the 240 excursion pairs quantify what zero-carry counting misses.
- [S116m, Chebyshev trace doubling](https://github.com/eliottcassidy2000/math/commit/edfcad56b62b57691d62e931eae8f612866be5cd): a two-mode collapse can be exact without saying individual trajectories align. This calculation has its own characteristic roots 49 and 3. No finite prime-link claim is extended to all indices.
- [S116m2, conjugate Eisenstein zooms](https://github.com/eliottcassidy2000/math/commit/638e739da39e09e073084efb221553b2c329d343): the product of the two complex similarities is exactly 7; the residue labels glue but the tiles differ. The algebraic norm is 7 and the complex modulus is √7.
- [Atlas: residue alias versus exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md): reaching an integral carry is weaker than returning with zero carry; the finite norm bound makes this distinction countable exactly.
- [Seven-wall sided collapse](https://github.com/eliottcassidy2000/each-problem/commit/19dbfcf044a1e17999831b61ae395165a5682328): reversing the order of the views preserves the coarse scale while changing the physical intervals or tiles. This is a separate Eisenstein model, not a bound for the runner quotient.

Next test: characterize two complete residue tiles for which unit carries make the overlap proportion asymptotically positive, and distinguish that criterion from exact equality of their limit tiles.
