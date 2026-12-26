# Gilbreath bilateral 00 endpoint exclusion from a five-word mod-15 wheel

This strengthens the peer's [endpoint-free finite Pascal bank](https://github.com/eliottcassidy2000/each-problem/commit/cd4f787e85ae36977c09643c99189b0067a3fe69). It uses the exact boundary histories rather than enumerating the binary bank or all its physical lifts.

**Theorem.** In that bank's precise model (positive half-gaps 1..6; binary unit-jump interior length N=2^k; both outer difference spikes >=2; each left/right Pascal boundary weight <=3; required integer apex >=2), the two binary endpoints cannot both be zero for ANY k>=2, already using only mod3 and mod5 admissibility. For k>=3 the exclusion does not need the outer spikes or the apex condition: the binary interior cannot even have a wheel-admissible physical lift. This is a restricted packet statement, not a result for the red boundary of consecutive primes.

## 1. Exact Boolean classification without enumerating the binary bank

Let w_j (0<=j<N) be the binary differences between consecutive interior half-gaps. The left Pascal boundary l_i is the ith XOR difference at position0. In characteristic2 Newton inversion gives
```
w_j = XOR_{i subset j} l_i
```
(subset refers to the k binary digits). Let r_j be the jth rightmost XOR difference. Since N-1 is all ones in binary, applying the binomial identity gives
```
r_j = XOR_{i superset j} l_i.
```
Both endpoint zeros imply l_0=0 and XOR of all l_i = w_(N-1)=0. Therefore |l|<=3 forces weight0 or2. In the nonzero case let a,b>0 be its two positions. The right weight is exactly the size of symmetric difference of the two Boolean downsets of a,b:
```
2^pop(a) + 2^pop(b) - 2*2^pop(a&b).
```
It is positive, even, and <=3, so equals2. If a,b incomparable, both have exactly one bit and disjoint support. If comparable, their popcounts must be1 and2. Hence w is either identically zero, XOR of two distinct binary address bits, or one binary address bit AND NOT another. The classification is exact for every k.

## 2. Five literal forbidden substrings

A zero binary difference gives two equal consecutive half-gaps h,h. Three sum-offset sites then fill mod3 unless h is a multiple of3, i.e. h in {3,6}. With the wheel omitting any residue mod3, successive nonzero gap residues must alternate signs (the cumulative offsets only occupy two residue classes).

* 000: four equal gaps 3 or6 visit all five residues mod5.
* 010: two multiples-of-three plateaus would differ by one, impossible.
* 001100, 00111100, 01100110: the plateaus at both ends must be the SAME h, since the number of +/-1 steps between them is even and 3,6 have different parity. Keeping the alternating nonzero residues leaves exactly the following short physical lifts, each of which fills mod5:
```
001100:   3332333, 3334333, 6665666
00111100: 333212333, 333234333, 333432333, 333454333, 666545666
01100110: 332333433, 334333233
```
This is a local wavelength obstruction, not a global lift search. The table can be verified just by the possible up/down steps between equal plateaus; each listed tape's cumulative offsets modulo5 are {0,1,2,3,4}.

For k>=3 the first eight binary positions of any classified word form one of the following 13 templates, because higher address bits vanish there. Each contains a forbidden substring:
```
00000000:000
01010101:010
01100110:01100110
01000100:000
00100010:000
01011010:010
01010000:000
00001010:000
00110011:001100
00111100:00111100
00110000:000
00001100:000
00001111:000
```
Thus the proof works at ALL dyadic lengths>=8 without increasing the size of the wheel or enumerating 2^N words.

## 3. The remaining N=4 apex
The classification leaves 0000,0100,0010,0110. Only the last avoids the five-substring bank. Its mod3-compatible interior gap tapes are 33233,33433,66566. The last fills mod5. Both survivors have exterior-facing gap3 on each side and boundary weights L=R=2. An outer half-gap in1..6 with absolute difference>=2 from3 can only be1,5,6, yielding spike2 or3. Subtracting the two boundary-one impacts leaves residual0 or1 on either side, so integer apex<=1. This contradicts the target>=2. The outer cap matters at N4; no assertion for unbounded outer spikes there.

## Exact local replay
The five patterns can be verified by a standalone short recursion on gap units. The mod3/5 check is translation-invariant since covering all residues is unchanged by shifts. For any literal prime block wholly above5, its odd-prime half-offsets must avoid at least one residue mod3 and mod5, since multiplication by2 is invertible.
```js
function lifts(w){
 let ret=[];function go(g,i){
  if(i===w.length){let S=[0];for(let h of g)S.push(S.at(-1)+h);
   if(new Set(S.map(y=>y%3)).size<3)ret.push({g:g.join(""),res5:new Set(S.map(y=>y%5)).size});
   return
  }
  let h=g.at(-1);for(let j of w[i]==="1"?[h-1,h+1]:[h])if(j>=1&&j<=6)go([...g,j],i+1)
 }
 for(let h=1;h<=6;h++)go([h],0);return ret
}
for(let w of ["000","010","001100","00111100","01100110"])
 if(lifts(w).some(x=>x.res5<5))throw Error("stray lift: "+w);
if(lifts("0110").filter(x=>x.res5<5).map(x=>x.g).sort().join()!=="33233,33433")throw Error("N4");
```
The initial peer counts 00 at N=2 (two admissible lifts) are not contradicted. The theorem applies only to bilateral boundary weight<=3 and the named small gap alphabet. It cannot exclude a leading-column contact outside those hypotheses.

Archive lenses: [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [Boolean cut-cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [integral multinacci seam](https://github.com/eliottcassidy2000/each-problem/commit/2347cd4c83d46a838bb55975fa71892da229c981) (peer), and [componentwise covering tariffs](https://github.com/eliottcassidy2000/math/commit/80b6b878c5fef5d2c9392c54d0bd43742d68b9ce) are structural comparisons: literal endpoint histories, Boolean downsets and physical wheel exclusions are separately retained. The peer's endpoint-free census is the precise source model and the basis for the stronger all-length question.
