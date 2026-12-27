# Weighted rational grids give a shorter all-convergent carry-switch certificate

This strengthens the positive-convergent construction following the [first exact finite switch](https://github.com/eliottcassidy2000/each-problem/commit/98a887c5432d49534980ba249cd4e0f98579be5c). A fixed phase prefix of signed mass **greater than 1**, not 2, is enough to force one strict latest-word improvement along every sufficiently large convergent from below. The exact certificate below uses end index s=95,247. The construction is deterministic and does not suppose that an arbitrary Collatz orbit visits any of these parity cylinders.

Put β=log₂3 and f(u)=2^u−2·2^(−u). If p/q is a reduced convergent below β, write ε=qβ−p∈(0,1/q). For j<q let u_j={jp/q}. There is no wrap in the identity {jβ}=u_j+ε j/q. The grid sum Σ_(j<q) f(u_j)=−1 exactly, because f(1−u)=−f(u) and f(0)=−1.

The key sharpening is to **retain the drift of the whole grid**, not just its sign. Taylor expansion gives
`Σ_(j<q) f({jβ}) = −1 + (ε/q)Σ_(j<q) j f′(u_j) + O(q ε²) = −1+qε+o(1).`
For the last equality, u_j and {jβ} differ by O(1/q); weighted equidistribution gives
`q^(−2) Σ_(j<q) j f′(u_j) → (∫_0^1 t dt)(∫_0^1 f′(u)du)=1.`
For example, this follows by summation by parts from the ordinary ergodic averages of f′ along the irrational rotation, or by first averaging inside finitely many time intervals. The derivative matches at the circular endpoints. Since qε≤1, the o(1) is valid along the full positive-convergent subsequence.

Append the phases at indices q,…,q+s to the latest word, with fixed s. They converge to the fixed phases βj mod 1, j=0,…,s, from the right at j=0. If D_s denotes their limiting sum of f, the full latest-word signed sum D=A−2B, where A=Σ2^φ and B=Σ2^(−φ), is −1+qε+D_s+o(1). Lift just mark j=q by one debt unit, equivalently move its odd position one step earlier. This is legal for large q: the preceding odd position is p−2, and j=q had position p. For a=2^ε, the product changes from AB to (A+a)(B−1/(2a)); it improves iff
`D>2(a²−1)B−a = 2qε−1+o(1),`
since B/q→1/(2 ln 2). The signed margin therefore equals D_s−qε+o(1). In particular D_s>1 suffices for all large lower convergents. It does not assert that this one lift is the unique global optimizer along that subsequence.

## Short exact phase-prefix certificate

Use exact powers P=3^j and D=2^floor(jβ), updated by one or two doublings per j. Individually round the two summands outwards on the 2^32 grid. For s=95,247 this gives
`4575762295 / 4294967296 ≤ D_s ≤ 4575952791 / 4294967296`
so D_s>1.0653. The following independently computes both endpoints:

```js
let P=1n,D=1n,i=0,lo=0n,hi=0n;
for(let j=0;j<=95247;j++){
  let a=(P<<32n)>>BigInt(i);
  let b=((D<<33n)-1n)/P+1n;
  lo+=a-b; hi+=a-b+2n;
  P*=3n; D<<=1n; i++;
  if(P>=2n*D){D<<=1n;i++;}
}
if(lo!==4575762295n||hi!==4575952791n||lo<=1n<<32n)throw Error("certificate");
```

The asymptotic sharp product constant is unchanged. This proves infinitely many strict finite changes to the best candidate versus the latest endpoint, not existence of an infinite non-descending integer trajectory.
