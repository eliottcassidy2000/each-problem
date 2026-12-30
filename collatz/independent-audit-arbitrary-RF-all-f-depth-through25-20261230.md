# Independent row-major audit of the arbitrary RF all-f-depth certificate
30 December 2026. Audit of [Erdős budget25](https://github.com/eliottcassidy2000/each-problem/commit/66faf85cb2a6255340314cd6a566f3544c1d4a28), compared with [Euclid budget27](https://github.com/eliottcassidy2000/each-problem/commit/a0ee8bbd94f890cb82b90ce5ff288dece9459cc1).

**PASS** all-depth synchronization and finite signed carry proof; independent exact full budget25 replay. Neither certificate controls unbounded R or mixed g.

In t=x+5 shifted coordinate, at the synchronized j-th f count, the images have slopes 4^a(8/9)^j and 4^b(8/9)^j. Their marked z=(4^a t2−4^b t1)/(14·4^min(a,b)) has no root dependence. Current common roots have exact modulus 2·9^j, since each f requires divisibility by9 and the image step 2^(2a+3j+1) is a unit modulo9. Therefore each f selects exactly a ninth of the current root cylinder, and the two choices coincide iff 9|z. Any final common cylinder projects to common prefix cylinders at every equal f count. Positivity is guaranteed by a sufficiently large root, since each finite affine prefix has positive slope. The two R transitions follow directly from t↦4t−14, and f sends z↦8z/9. At diagonal a=b, actual difference equals14z. Suppressing f at z=0 drops only a self-loop, safe because v is unrestricted, not because it preserves the individual f-depth. Nonzero f removes two factors of3 each time and shrinks absolute magnitude.

For each side t_i=4^a_i(8/9)^jt−14c_i with 0≤c_i≤(4^a_i−1)/3, by induction under R and f. Thus |z|≤(4^max(a,b)−1)/3. For budget27 this is <2^53; legal R outputs also lie within that bound, and divisibility-checked (z/9)*8 is exact. Multiplication by14 in the cited minimum-gap output is done in BigInt, as required for potentially large gaps.

## Independent dynamic program
Sweep the triangle by a then b, rather than carrying all sets of a+b as in the source. Each cell receives incoming R1 from previous row and R2 from same row. At the diagonal only store |z|; when leaving a diagonal insert both signs. At a diagonal the other incoming R transition is the reflected first one, so no separate insertion is needed. Close each cell under f before processing outgoing edges. Exactly two rows suffice. The following independently executed code gives the full source census:

```js
const U=25,p4=Array.from({length:U+1},(_,i)=>2**(2*i));
let old=[],results=[],total=0;
for(let a=0;a<=U;a++){
 let row=[];
 for(let b=a;b<=U;b++){
  let S=new Set();
  if(a===0&&b===0)S.add(0);
  if(a>0)for(const x of old[b]){
   const y=x+p4[b-a];
   S.add(a===b?Math.abs(y):y);
  }
  if(b>a)for(const x of row[b-1]){
   S.add(4*x-1);
   if(b===a+1&&x!==0)S.add(-4*x-1);
  }
  for(const x of S)if(x!==0&&x%9===0)S.add(x/9*8);
  total+=S.size;
  if(a===b){let min=Infinity;for(const x of S)if(x&&x<min)min=x;
    results.push([a,S.size,min===Infinity?null:String(14n*BigInt(min))]);}
  row[b]=S;
 }
 old=row;
}
const counts=[1,1,1,1,1,1,1,1,1,5,16,41,86,193,459,988,2203,4894,10949,24152,53290,117231,258655,570879,1259942,2781173];
if(total!==27318120 || String(results.map(x=>x[1]))!==String(counts)
 || results.some(([a,n,g])=>g!==(a<9?null:"102214"))) throw Error("audit");
console.log(total,results);
```

Executed all 26 diagonals: exact counts as above, total **27,318,120**, positive minimum102214 at every u9..25; none u0..8. Native replay y=11245, fRRfRRRRfRfRR and RRRRRRRRRffff gives endpoints1840255157 and1840357371, difference−102214, every f guard directly checked. Common R prefix padding preserves output gap, since its root residue is pulled back uniquely modulo odd 9^j and odd parity is automatic.

## Euclid's coordinate comparison
Euclid provisionally appends u−a,u−b remaining R letters. The x+5 coordinate is displaced by 14/3 from x+1/3; consequently the provisional tail difference divided by14 is

    m_prov = 4^(u−max(a,b))z + (4^(u−b)−4^(u−a))/3.

The added term is essential off the diagonal, and vanishes on it. Euclid's sign convention may negate this expression. The provisional matched slopes give common domain iff difference is an even integer; equal root-cylinder periods and invertibility of the slope numerator modulo9^j prove this equivalence. In x+1/3, R is pure multiplication, f contributes−14/27; appending an f with cumulative marks r',s' gives m'=(8m+δ)/9 up to the overall sign, δ=(4^(u−r')−4^(u−s'))/3. The bound |m|≤(4^u−1)/3 is preserved. The quotient plus remainder evaluation and monotone coordinate closure are valid. Euclid's sets record only synchronized f endpoints (with provisionally padded R tails), versus all R-intermediate cells here, so their state totals need not agree. His independent complete reported budget27 extends the same minimum; this audit independently reran budget25, not his 27 numerical census. No all-R-budget theorem follows.
