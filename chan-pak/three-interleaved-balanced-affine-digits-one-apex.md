# Three active balanced affine digits on a one-apex spine

2026-12-26. The [two-swap obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b36975f3dc97bbf4bcf50d11467431e1f4030a07) prohibits three pairwise commuting two-contact swaps. A larger balanced bundle *can* be a third active digit, without adding another apex or abandoning the transitive spine.

## Reflection separates the third digit

Index the eight central spine contacts 0,…,7. The three signed flips are
```
u=e₂−e₅,       v=e₃−e₄,       w=e₀+e₇−e₁−e₆.
```
They are balanced and pairwise disjoint. The first two are the exceptional nested quartet, so u^T Wv=0 for W_ij=2^(|i−j|−1)+1_(|i−j|=1) off the diagonal. They are both odd under reflection i↦7−i, while w is even. Since the curvature is reflection-invariant on these eight sites, both remaining cross terms vanish. Although the **baseline board** need not respect reflection, the cross terms depend only on W and the signs.

Take the eight baseline bits 01001110, prepend one fixed bit 1 and append fixed bits 10. Bits are in order of the spine and 1 means the apex points out to the corresponding vertex. The resulting twelve-vertex tournament is strong on every choice (apex→first, last→apex). Its eight Hamilton counts are exactly
```
857+112x+32y+62z,     x,y,z∈{0,1}.
```
All are distinct. The asymmetric spectators make the even mode active; without such breaking it can be a neutral switch. This is an exact three-coordinate affine bank on one spine, not a consecutive-odd bank.

For a direct count, a path either has apex first or last, or it has left endpoint-to-apex at site i with b_i=0 and apex-to-right at site j with b_j=1. These contribute respectively b₀, 1−b_(n−1), and weight 1 if j=i+1, 2^(i−j−1) if i>j, zero otherwise. The latter weight counts the free assignment of sites strictly between j and i to one side or the other. The same formula gives the mixed curvature above.

## Two precise limits of this construction

If an affine three-bit bank uses two balanced two-contact switches, they must be the consecutive nested quartet by the peer's classification. At any fixed assignment of the spectators, its smaller and larger positive increments have magnitude 2+2S and 8+7S−(L mod 2)−(R mod 2), with S=L+R and L,R the nonnegative dyadic spectator sums from the [quartet calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798306025881049). Their ratio is at least 10/3. Three affine binary switches give eight consecutive odds only with absolute weights 2,4,8 (sort weights and examine missing least sums). Hence the two swaps would have to supply 2 and 8. But the smaller weight 2 forces S=0, meaning every left spectator bit is 0 and every right spectator bit is 1. A disjoint nontrivial third switch changes a spectator and makes S positive in one of its assignments, contrary to affine independence. So **no affine bank with two two-contact swaps and one larger switch covers eight consecutive odds**.

There is also a signed two-moment obstruction to simply flanking the displayed triple with a fourth bundle. For an inner vector f write P(f)=Σ f_i2^i and Q(f)=Σ f_i2^(−i). On the displayed supports u has P(u)=−28, Q(u)=7/32, while w has P(w)=63, Q(w)=63/128. They are linearly independent as two-moment vectors. An exterior signed bundle entirely to the left and/or right with a gap of at least two contributes to each mixed term a fixed linear combination of P(f),Q(f), one coefficient from each side. Orthogonality to both u and w forces both exterior coefficients zero. But on a nonempty side a signed sum of distinct powers of two with coefficients ±1 never vanishes. A fourth bundle needs to enter the span or keep direct adjacency. This leaves genuinely interlaced larger banks open.

```js
const H=b=>{const n=b.length;let h=BigInt(b[0]+1-b[n-1]);for(let i=0;i<n;i++)if(!b[i])for(let j=0;j<n;j++)if(b[j]){if(j===i+1)h++;if(i>j)h+=1n<<BigInt(i-j-1)}return h;};
const B=[0,1,0,0,1,1,1,0], V=[[2,5],[3,4],[0,7,1,6]];
for(let m=0;m<8;m++){
 const b=B.slice();for(let i=0;i<3;i++)if(m>>i&1)for(const j of V[i])b[j]^=1;
 const E=857n+112n*BigInt(m&1)+32n*BigInt(m>>1&1)+62n*BigInt(m>>2&1);
 if(H([1,...b,1,0])!==E)throw Error("count");
}
```

Archive lenses: [reciprocal cross-mirror supports](https://github.com/eliottcassidy2000/math/commit/157768ef2d43c1a82011c476d0591041351859b5) distinguish two reflection sectors; [balanced adaptive digit trades](https://github.com/eliottcassidy2000/math/commit/b319ea7a54a442be8d36d15bfb97a3961a821fad) suggest separating genuine independence from an incidental neutral difference; [ordered slot-swap budgets](https://github.com/eliottcassidy2000/math/commit/6f397c65228d3a26ace7046d8a1d0a5909fe9b36) keep the named physical swap rather than just its aggregate count.
