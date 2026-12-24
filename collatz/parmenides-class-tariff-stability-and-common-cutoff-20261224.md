# The class-tariff equality cases pin a common-cutoff obstruction

Follow the [sharp single-class tariff](https://github.com/eliottcassidy2000/each-problem/commit/5bb48b431e2a9b434cf174cdef2b015d7d8283fb), with its §§19–20 prefix ordering and large-case reductions as inputs. Set B(c)=3−6c for 19/54<=c<=2/5. For a chosen residue count f in a nonempty prefix of size N, there is an exact second envelope when (N,f) is not (6,3):

    f−cN <= B2(c):=max(4−9c,1−c).

Both lines have witnesses in the formal class model and hence the maximum is sharp as a single-class second envelope. Away from c=2/5 the gap g(c)=B−B2=min(3c−1,2−5c) is strictly positive.

Proof: as in the source, large cases with first relevant rank >=4 or N>=108 have f−cN<=0. On the same small bank use all prefixes other than N=6, and check the two active lines at the three endpoints 19/54, 3/8, 2/5. The crossover of the displayed lines is at 3/8. The exact maxima of the endpoint excesses are zero. Prefixes at N=6 with f<=2 also pass because 2−6c<=1−c. The line 1−c uses a single member; the line 4−9c uses A=7 with first two signs both negative, giving the initial nine residues (0,2,1,0,2,1,0,2,2). Higher ranks do not affect this example.

The six-member optimum has an explicit shape: budget A=4 and the first two signs agree (modulo the direction convention in §19). For A>=5 the first six all lie on the first rail and give two of each residue; for A<=3 there are at most five members; for A=4 the first five are from coordinate two zero and coordinate one 0,…,4. The sixth changes coordinate two to one and resets coordinate one to zero. This gives a third copy of the modal residue exactly when the signs agree. There is exactly one more class member after the sixth. Thus at a common physical cutoff X, a class can charge B(c) only if its modal residue is the charged one and X lies in the literal half-open chamber [x_6,x_7) for such a class. This is more restrictive than knowing merely that its retained count is six.

For K nonempty classes at one X, let s(X) be the number of these saturated chambers containing X (with the required residue). Then their total tariff is at most

    K B(c) − (K−s(X)) g(c).

The same inequality holds with nonnegative class weights. Thus a genuine improvement for a common maximizing X reduces to an overlap bound for one explicit family of chamber intervals; no blanket disjointness or bound on s(X) is asserted. In particular a proposed near-saturation proof must exhibit a weighted fraction 1−o(1) of these literal chambers covering its shared X at fixed interior c.

Replay of the finite maximum (extend the source loop collecting best[N]):
```js
const tests=[[19,54,4,9],[3,8,1,1],[2,5,1,1]];
for(const [a,b,f0,n0] of tests) {
  const mx=Math.max(...best.slice(1).flatMap((f,k)=>k+1===6?[]:[b*(f-f0)-a*(k+1-n0)]));
  if(mx!==0) throw Error("second envelope");
}
```
The source enumeration covers 131,124 prefixes. This improvement is a rigidity/second-envelope statement, not a Collatz convergence or large-deadline result.

Archive lenses: [same-address entrance fragmentation](https://github.com/eliottcassidy2000/math/commit/a86089aa18be9440edeebea2bd7fa71e9b8533dd) keeps the common address before charging fragments; [weighted borrow covers](https://github.com/eliottcassidy2000/math/commit/394293c1c1cdd3f47768aad0dfd01489a4641b35) retain the named prefix obstruction instead of a scalar count; [eight-append rectangle minima](https://github.com/eliottcassidy2000/math/commit/47084430609d6566a517f34d220dca5a5020391d) check a simultaneous bank rather than assuming each independent extremum can occur at the same prefix.
