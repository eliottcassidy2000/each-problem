# Decimal-grid exact occupancy spectrum beyond thresholds

Source [Dec22 decimal grid phase Hausdorff spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_decimal_grid_phase_hausdorff_spectrum/README.md) gives dimensions of at-least-k strata via minimum mixed columns. Exact-k strata can be empty even when the threshold stratum is nonempty, or have strictly smaller dimension. We classify them completely in the same protected-depth model.

As in the source, K is the 6/7 decimal Cantor set, δ=log_10 2, M coprime to10, D=ord_rad(M)(10), B=10^D−1, s=gcd(M,B), Q=B/s. The source's occupancy-preserving bi-Lipschitz phase transport reduces to modulus s. Work first there. Let F(x) be the set of digit positions i in a D-block for which the entire infinite sequence of x's bits down that column is constant (the **frozen columns**). For a subset S⊆[D], define
```
h_S(a)=#{b∈{0,1}^D : supp(b)⊆S, word(b)≡word(a) modQ},
where supp(a)⊆S.
```
Here word is the actual base-ten integer of binary digits in the block's order. Let E_M(k) be the exact occupancy-k phase set, with k≥1.

## Exact frozen-column theorem

For x∈K, its actual fiber size is exactly h_(F(x))(a), where a is its constant bit pattern on those frozen columns (zero elsewhere). In particular F(x) is identical for every point of the same grid fiber, though their frozen bits may differ.

Proof: by the source's protected-depth theorem every two points in one phase have pairwise signed difference tapes repeating with period D. If y differs from x in a column, the signed difference is +1 or −1 there in every D-block; hence the bit of x must be the same in every block of that column, and so must the bit of y. At every nonfrozen column they must agree identically. Thus candidate y is obtained precisely by replacing the constant bit word a on F(x) by b, retaining every other digit of x. Their difference is (word(b)−word(a))/B; it lies in (1/s)Z iff Q divides the numerator. This gives the whole fiber without a maximum or threshold ambiguity. Frozen positions remain frozen, and all other positions are unchanged.

Define
```
e_k = min{|S| : some residue fiber of the restricted word set supp⊆S has EXACTLY k words}.
```
If there is no such S, E_M(k) is empty. Otherwise
```
dim_H E_M(k)=(1−e_k/D)δ.
```
For proof, fix a frozen set S and pattern a realizing exactly k. The other D−|S| columns can be arbitrary bit sequences except they must each be nonconstant. Under the product Bernoulli measure these exclusions have measure zero (for a given column the only excluded sequences are all0/all1). Thus the marked anchor set has the same Hausdorff dimension as the full self-similar block Cantor set, namely (1−|S|/D)δ: a cylinder/Frostman mass bound applies to the full-measure subset, and the matching covering bound is immediate. When S=[D], it is one periodic anchor. Project by s times x modulo1 (finitely many linear branches), preserving the dimension, and take the finite union over S,a. Bi-Lipschitz transport gives the same answer at M. This proof also shows typical phases under the pushforward of independent fair digits have multiplicity exactly one, because almost surely no column is frozen.

If e_k=D, exact strata are finite sets, with the periodic phases exactly the distinct residues (6B/9+a) modulo Q divided by Q whose **full** word fiber has size k; transport to M as in the source. This corrects the potential temptation to equate at-least-k geometry with the exact-k geometry.

## Literal examples and complete algorithm

Enumerate support subsets as in the source, but record **every** distinct observed restricted fiber size rather than its maximum. Total word visits still 3^D.
- Full repunit s=B: every restricted fiber has size 2^|S|. Thus exact multiplicities are powers of two only; for 0≤j≤D, dim E_M(2^j)=(1−j/D)δ. No phase of exact multiplicity3 exists even when P_M(3) is huge.
- s=3333,D=4,Q=3: exact sizes are 1,2,3,5,6 (no exact4). Threshold ≥4 is nonempty and finite; its two larger fiber sizes cannot be interpreted as an exact quadruple.
- s=11111,D=5,Q=9: exact multiplicities 1,2,3,4,5,6,10. e_5=5 so exact-five phases are finite, whereas at-least-five occupies a Cantor set of dimension δ/5 (minimum support4 via six words). This is a direct strict difference between exact and cumulative dimensions.
- s=91,D=6 has exact 1,2,3 and e values 0,4,6, recovering the source example where thresholds happen to agree.

No independence from the chosen block D is assumed beyond the source protected-depth definition. The frozen-set criterion itself works on any valid common multiple of all actual difference periods.

### Compact replay
```javascript
function exactSpectrum(s,D){
 let Q=(10**D-1)/s,n=2**D,w=[];
 for(let a=0;a<n;a++){
  let v=0;for(let j=D-1;j>=0;j--)v=10*v+((a>>j)&1);
  w.push(v%Q)
 }
 let exact={},threshold={};
 for(let S=0;S<n;S++){
  let c=0;for(let z=S;z;z&=z-1)c++;
  let h=new Map;
  for(let a=S;;a=S&(a-1)){
   h.set(w[a],(h.get(w[a])||0)+1);if(!a)break;
  }
  for(let k of h.values()){
   exact[k]=Math.min(exact[k]??D+1,c);
   for(let j=1;j<=k;j++)threshold[j]=Math.min(threshold[j]??D+1,c)
  }
 }
 return {exact,threshold}
}
console.log(exactSpectrum(3333,4),exactSpectrum(11111,5),exactSpectrum(91,6))
```

Three archive roots: Dec22 protected-depth phase transport (D-word difference), S332 exact critical scalar fibers vs joint orbit, S326 exact matched-clock occupancy vs representation multiplicity. Euclid's half-harmonic barcode and the new weighted Lucas decoder are parallel examples where a threshold hides a finer actual-support inventory. The result is about grid phases on the 6/7 Cantor set, not a proof of π digit exclusion or irrationality measure.
