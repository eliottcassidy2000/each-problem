# Rule 30 periodic outputs: exact run-language classification and local adaptive marker

Extends the simultaneous [fiber spectrum](https://github.com/eliottcassidy2000/each-problem/commit/c840c24f87b8f2f8e3bf51987fd596c401fdeaac) and [marked agreements](https://github.com/eliottcassidy2000/each-problem/commit/7c7a117fb28b0addffbd3e5eb83e6d95d6a3daa7). The whole single-step output image and multiplicities on every ring can be classified without enumerating possible input states.

**Theorem.** For a nonconstant binary periodic output y on a ring, let r_i be the lengths of its circular runs of ones in the order of a backwards sweep.
- If any r_i≡1 mod3, y has exactly one predecessor.
- Otherwise if the count of r_i≡2 mod3 is even, y has exactly two predecessors.
- Otherwise y has no predecessor.
The lengths of the intervening zero runs are irrelevant. The all-zero output has exactly two predecessors, the two constant inputs. The all-one output has three iff 3|n, otherwise none.

**Proof by reset of the two-state register.** In the pair-state convention (00,01,10,11) numbered 0,1,2,3, reconstruction maps are f0=(0,2,3,3), f1=(2,0,1,1). After reading any nonempty zero run followed by the first one of the next run, the map f1 f0^s, s≥1, has image {1,2} and is exactly the map sending 0 to 2 and all other states to 1. This is independent of s. From this reset state to the next reset, read the remaining r−1 ones and then apply that map. On {1,2} the resulting clock is precisely identity if r≡0, constant-to-1 if r≡1, swap if r≡2. Consequently the full cyclic composition has respectively one fixed point if a constant map appears, two if all are permutations and the swap parity is even, zero if the swap parity is odd. A fixed pair state at any reset corresponds bijectively to a periodic input by the backwards sweep. The constant outputs are handled by f0's two fixed points and f1's ternary cycle. This is a complete finite-state image criterion, including missing outputs, not just their number.

## Literal marked recovery without a search for the differing site

For a nonconstant double-preimage output every one-run has length 0 or 2 mod3 and the number of length-2-mod3 runs is even. Euler's agreement sets E have shared input bits zero. In each gap between consecutive agreement positions the changed input run of length ℓ≥2 starts with bit s followed by ℓ−1 equal opposite bits. Its output is 11 followed by ℓ−2 zeros. The output at the shared site is b=1 xor s_prev xor s_next. So the whole output is tiled into blocks b11 followed by zero or more zeros, with an even number of b=0 blocks. Parse each maximal run of ones from its right end in triples 111: the first of each triple is an agreement site. If a leading 11 remains, the preceding zero is the agreement site. This recovers the exact agreement set directly from the output, and the parity condition solves the orientation bits s up to simultaneous complement, yielding precisely two inputs. The only ambiguity of the block parsing is the all-one triple fiber, already treated separately. The all-zero pair has no agreement sites.

Any occurrence **011** in a nonconstant double output supplies an input position guaranteed to differ between its two preimages: the second 1. If the initial 1 is an agreement bit b=1, the next 1 is the beginning of its changed run. If the initial 1 belongs to the changed run, it must be its first 1 (since the previous output bit is 0), and the following 1 is its second changed bit. Thus a local output-dependent marker is enough, no inverse sweep is needed to choose it. For all-zero output any bit works; for all-one output with three predecessors two adjacent bits (one adaptive second bit if necessary) work. For singleton outputs no read is necessary. This yields an explicit output-adaptive decoder and explains why the fixed-distance-two mark requirement does not transfer to adaptive placement.

## Replay
```js
for(let n=3;n<=16;n++){
 let M=1<<n,mask=M-1,C=new Uint8Array(M);
 for(let x=0;x<M;x++){let l=((x<<1)&mask)|(x>>(n-1)),r=(x>>1)|((x&1)<<(n-1));C[l^(x|r)]++}
 for(let y=0;y<M;y++){
  let want;
  if(y===0)want=2;
  else if(y===mask)want=n%3===0?3:0;
  else {
   let runs=[];
   for(let i=0;i<n;i++)if((y>>i&1)&&!(y>>((i+n-1)%n)&1)){
    let l=0;while(y>>((i+l)%n)&1)l++;runs.push(l);}
   want=runs.some(l=>l%3===1)?1:runs.filter(l=>l%3===2).length%2?0:2;
  }
  if(want!==C[y])throw Error("run classification "+n+" "+y);
 }
}
```
The finite verification above is independent support; the two-state reset proves the criterion at all lengths. These are one-step inverse laws on rings, not a solution of the long-time Rule30 center-column prizes.
