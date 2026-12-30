# Structured projection defects: the endpoint polarity reverses modulo four

Transfer 1523: [kind-pasteur S2](https://github.com/eliottcassidy2000/math/commit/5c56c586dadce55caa7464079b6bca3f2a5788dc). The archive observed positive tournament-only bias at the endpoint stars at n=5,6. This cannot be a uniform positive-bias law. There is an exact parity obstruction and a stronger cut-supported weight-enumerator ceiling. We also complete the order-seven structured table.

## 1. All-order sign obstruction
Use the fixed-path tiling chart of the [preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/31cace889c4b34c981efbf9c8e118dcbf295c676). A move mask z corresponds to the named even graph F formed by XOR of its fundamental cycles. Its edge-count parity is
```
|F| mod2 = Σ_(chosen tiles i,j) (j−i+1) mod2
          = #chosen even-range tiles mod2.
```
For any starting even graph G, the move is G→G△F, and |G△F|−|G|=|F|−2|G∩F|. If |F| is odd, the even-graph quotient ALWAYS changes, independent of G. Thus tournament-only and silent-both counts are exactly zero and the signed defect (T-only−E-only)/number of lines is nonpositive. No isomorphism calculations are needed for this sign.

Consequences:
* Every single even-range tile has nonpositive defect, all orders. This includes range two, explaining the exact S2 local polarity (without claiming a strict bias for every move).
* For the vertex star at v, the number of even-range tiles equals the number of vertices of the same index parity minus one. If n=2m, every star is parity-forbidden from positive bias when m is even, i.e. n≡0 mod4. If n=2m+1, the even-index stars are forbidden when m is odd and the odd-index stars when m is even.
* In particular endpoint stars/strips cannot have positive bias at n≡0,3 mod4. The positive n=5,6 endpoint observations do not extend uniformly. Both endpoint stars at n=7 are actually negatively biased.

## 2. Exact neutral edge-count ceiling for any move
Let C be the binary cycle space of K_n; G is uniform in C because its tiling parametrization is bijective. Restrict to F. The dual of the projected subspace of F₂^F is exactly the cut-space vectors supported on F (extend a linear functional by zero outside F and use C^⊥=cut space). Write D for that supported cut space. If K_n\F has c connected components, the elements of D are precisely cuts of unions of those components, so |D|=2^(c−1).

For even f=|F|, the probability that the edge count is neutral is exactly
```
p_neutral(F)=2^(−f) Σ_{d∈D} K_(f/2)(|d|),
K_k(t)=Σ_j (−1)^j binom(t,j)binom(f−t,k−j).
```
Proof: Fourier-character orthogonality gives the number of weight-k indicator vectors annihilated by D as |D|^-1 Σ_{d∈D}K_k(|d|). Divide by the projected space size 2^f/|D|. For odd f the probability is zero. In particular if K_n\F is connected then p_neutral=binom(f,f/2)/2^f and the even quotient can be silent no more often than that. This is not an equality for isomorphism silence, only an exact necessary edge-count read. The marked cut-space correction is needed when the complement is disconnected; a binomial heuristic alone is wrong there.

## 3. Complete order-seven structured table
Use the 32,768 exact paired class labels from transfer 1522. The source's 38 named probes plus nine nonempty anti-diagonals (sum of endpoints constant) give 47 probes. Repeated masks have deliberately distinct geometric labels. Counts in each row are [silent-both,T-only,E-only,joint], 16,384 unordered lines per probe. The move mask is in the archived ordering, and f is its fundamental-cycle support size. The neutral column is the exact edge-count-neutral number (not the even-isomorphism-silent number).
```
single:0,6 1 1 7 0 0 0 520 15864
single:0,5 2 1 6 5120 51 1565 487 14281
single:0,4 4 1 5 0 0 0 534 15850
single:0,3 8 1 4 6144 80 2608 438 13258
single:0,2 16 1 3 0 0 0 37 16347
single:1,6 32 1 6 5120 51 1565 487 14281
single:1,5 64 1 5 0 0 0 548 15836
single:1,4 128 1 4 6144 92 2596 430 13266
single:1,3 256 1 3 0 0 0 49 16335
single:2,6 512 1 5 0 0 0 534 15850
single:2,5 1024 1 4 6144 92 2596 430 13266
single:2,4 2048 1 3 0 0 0 40 16344
single:3,6 4096 1 4 6144 80 2608 438 13258
single:3,5 8192 1 3 0 0 0 49 16335
single:4,6 16384 1 3 0 0 0 37 16347
range:2 26896 5 7 0 0 0 16 16368
range:3 5256 4 8 4480 258 1102 48 14976
range:4 580 3 7 0 0 0 140 16244
range:5 34 2 4 6144 334 2354 268 13428
range:6 1 1 7 0 0 0 520 15864
lower:0 31 5 9 0 0 0 59 16325
star:0 31 5 9 0 0 0 59 16325
lower:1 480 4 6 5120 12 1652 252 14468
star:1 480 4 6 5120 12 1652 252 14468
upper:2 16 1 3 0 0 0 37 16347
lower:2 3584 3 6 5120 7 1657 60 14660
star:2 3600 4 9 0 0 0 326 16058
upper:3 264 2 3 0 0 0 358 16026
lower:3 12288 2 3 0 0 0 358 16026
star:3 12552 4 6 5120 274 1390 118 14602
upper:4 2180 3 6 5120 7 1657 60 14660
lower:4 16384 1 3 0 0 0 37 16347
star:4 18564 4 9 0 0 0 326 16058
upper:5 9282 4 6 5120 12 1652 252 14468
star:5 9282 4 6 5120 12 1652 252 14468
upper:6 21025 5 9 0 0 0 59 16325
star:6 21025 5 9 0 0 0 59 16325
anti:2 16 1 3 0 0 0 37 16347
anti:3 8 1 4 6144 80 2608 438 13258
anti:4 260 2 4 6144 27 2661 157 13539
anti:5 130 2 4 6144 37 2651 148 13548
anti:6 2113 3 7 0 0 0 12 16372
anti:7 1056 2 4 6144 37 2651 148 13548
anti:8 8704 2 4 6144 27 2661 157 13539
anti:9 4096 1 4 6144 80 2608 438 13258
anti:10 16384 1 3 0 0 0 37 16347
full 32767 15 21 0 0 0 114 16270
```
All 26 odd-size F have zero neutral counts; all 21 even-size F agree with the independently evaluated cut/Krawtchouk formula. Among the named probes the most positive difference is +2504/16384 on anti-diagonals 4 and 8 (mask 260 or 8704, four-cycle support), not an endpoint star. Both endpoint stars have 59 even-only changes and no T-only changes, defect −59/16384. Interior stars at v=1,3,5 instead have positive defect, because their support has even parity. This is a physical residue distinction, not a universal TDA performance claim.

Replay of the edge-count ceiling on named masks once the cycle-coordinate class arrays are obtained as in transfer 1522:
```js
// For a mask z, g[z] is its even-graph edge bitmask;
// T,E are exact merged tournament/even-graph IDs, in the same tiling order.
let f=g[z], o=[0,0,0,0],neutral=0;
for(let x=0;x<T.length;x++){
  let y=x^z;if(y<=x)continue;
  let t=+(T[x]!==T[y]),e=+(E[x]!==E[y]);
  o[t+2*e]++;
  if(pop(g[x])===pop(g[y]))neutral++;
}
function binom(n,k){if(k<0||k>n)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x;}
let l=pop(f),weightSum=0;
if(!(l%2))for(let x=0;x<1<<(n-1);x++){
  let cut=0;for(let k=0;k<edges.length;k++){let [a,b]=edges[k];if(((x>>a)^(x>>b))&1)cut|=1<<k;}
  if(cut&~f)continue;
  let d=pop(cut);for(let j=0;j<=l/2;j++)weightSum+=(-1)**j*binom(d,j)*binom(l-d,l/2-j);
}
if(weightSum*(T.length/2)!==neutral*2**l)throw Error("cut weight mismatch");
```
This is exact integer arithmetic at n7. The source's range, strip, star and complement labels can be built directly from the tile pairs, and the anti labels use i+j.

## Historical and peer lenses
[Structured defect source](https://github.com/eliottcassidy2000/math/blob/5c56c586dadce55caa7464079b6bca3f2a5788dc/07-reflections/structured-projection-defects.md) identifies endpoint polarity but does not establish its all-order sign; the [archived exact output](https://github.com/eliottcassidy2000/math/blob/5c56c586dadce55caa7464079b6bca3f2a5788dc/05-knowledge/results/projection_defect_structured_moves_s2.out) supplies n≤6 checks; the [structured-mask code](https://github.com/eliottcassidy2000/math/blob/5c56c586dadce55caa7464079b6bca3f2a5788dc/04-computation/projection_defect_structured_moves_s2.py) preserves the actual probe positions. The atlas [marked matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) motivates retaining the cycle-support mark. The prior [bulk synchronization theorem](https://github.com/eliottcassidy2000/each-problem/commit/31cace889c4b34c981efbf9c8e118dcbf295c676) predicts neither this alternating local sign nor the joint-fiber collision count. No TDA or Chan-Pak claim.
