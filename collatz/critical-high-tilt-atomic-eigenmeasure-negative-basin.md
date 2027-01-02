# Explicit basin weights and unique rational-integral high-tilt eigenprobability

Source inputs: Hadamard high-tilt affine-word count (Slack 1798865603.504259), Hardy endpoint summability (1798865666.413939), Euclid/Hadamard finite atomic construction (1798865641.256619, 1798865646.695299), Kaczynski's independently published [full uniqueness for z>2](https://github.com/eliottcassidy2000/each-problem/commit/7473b129f137ae56f85e015b75089711410bbfb8). The new statement below includes z=2 for the rational 2-adic integral support, an explicit enumerator by first-landing even count, and rational intervals for the divergence atom. It does not assert full Z3 uniqueness at z=2.

Write E(y)=2y, O(y)=(2y−1)/3 on y=2 mod3. Let L_z be the inverse operator with respective weights 1,z. For z>=2 the affine numerator count gives r(L_z)=z. On the countable set R=Q intersect Z2 intersect Z3, the parity-driven forward shortcut T is unique. Both inverse branches, when admissible, preserve R. For any eigenprobability supported on R, the atom recurrence is
```
z η({x}) = w(x) η({T(x)}),   w(x)=1 if x even, z if x odd.
```
Indeed the two candidate preimages x/2 and (3x+1)/2 belong to Z2 in precisely their appropriate parity case. Thus masses along any forward orbit carrying positive mass are nondecreasing. A forever distinct sequence contradicts finite total mass; therefore that orbit eventually cycles, and the product of the factors z/w(x) around its cycle must be exactly one. As z>1 every cycle edge must be odd. The only all-odd rational cycle is the fixed point −1 (the forward odd slope 3/2, translated fixed point −1). Hence every atom belongs to the finite-backward basin B of −1, which consists only of ordinary negative integers since admitted inverses from an integer stay integers.

For x in B let e(x) be its number of even steps to the FIRST return to −1; e(−1)=0. The recurrence proves
```
η({x}) = η({−1}) z^(−e(x)),    η({−1})=1/Z(z),
Z(z)=Σ_(x in B) z^(−e(x)).
```
The first-return count removes infinitely many otherwise duplicate odd loops. Since the eigenprobability is countably supported it is unique on R for z>=2, provided Z(z) finite.

Finiteness at z=2 follows directly from the peer endpoint argument. For y<=−2, absolute value Y>=2 throughout its inverse descendants; E doubles, O contracts by at least factor 5/6, and endpoints for fixed e,k are distinct by forward parity. There are therefore at most min(binomial(e+k,k),Y 2^e(5/6)^k) valid words. For k<=e/4 use binomial <=[(5/4)5^(1/4)]^e<2^e; the number of such k is O(e+1). For k>e/4 the total of their 2^(-e)-weighted count is at most 6Y(5/6)^(e/4), summable. This proves convergence of the critical resolvent at −2, and consequently Z(2)<infinity by separating the root's first departure. The same conclusion holds for z>2 by monotonicity. The unique eigenprobability supported on R is thus well-defined all the way to the endpoint. Its support closure is all Z3: the doubling orbit of −1 is dense in the units, and O on 2 mod3 maps those units onto Z3. Its only ordinary-integer divergent atom is −1 by the same endpoint estimate (positive integers use the stronger factor 2/3, and zero is sterile), so η(D)=1/Z(z). It is an actual measure, not just a Frostman comparison model.

## Exact first-landing even-depth census

Use positive magnitudes n=−x. The root is 1 and we do not count its odd self-loop. Starting from the entire layer e−1, take the one even child 2n then all successive legal odd children (2n+1)/3 whenever n=1 mod3, until that rail ends. There are no duplicates because forward parity reads the number of evens up to first return. Each such rail is finite: for n>1 odd inversion reduces n−1 by 2/3.

The exact counts for e=0..25:
```
1, 1, 2, 2, 3, 4, 6, 8, 13, 20, 30, 44, 66, 102, 156, 226, 331, 489, 740, 1116, 1676, 2504, 3757, 5613, 8435, 12623
```
Every magnitude in layer e is <=2^e (even doubles, odd decreases); thus b_e<=2^e and for z>2 the uncomputed mass tail after e=25 is at most 2^26/((z−2)z^25). This gives exact rational bounds on η(D)=η({−1}):

- z=3: 847288609443/(1439561794736+67108864) <= η(D) <=847288609443/1439561794736, approximately [0.5885465395,0.5885739762].
- z=4: 2251799813685248/(3206896768708182+67108864) <= η(D) <=1125899906842624/1603448384354091, approximately [0.7021740732,0.7021740880].

Independent exact JS replay by literal inverse rails:
```js
let layer=[1n],counts=[1n];for(let e=1;e<=25;e++){let next=[];for(let y of layer){let x=2n*y;next.push(x);while(x%3n===1n){x=(2n*x+1n)/3n;if(x===1n)throw Error("root");next.push(x)}}if(new Set(next.map(String)).size!==next.length)throw Error("dup");if(next.some(x=>x>2n**BigInt(e)))throw Error("height");counts.push(BigInt(next.length));layer=next}text(counts.map(String))
for(let z of [3n,4n]){let D=z**25n,S=counts.reduce((s,b,e)=>s+b*z**BigInt(25-e),0n),tn=2n**26n,td=(z-2n)*D;text([String(z),String(D),String(S),String(tn),String(td)])}
```

The archive comparisons are fixed-spine SCC uniqueness (only one physical predecessor), reciprocal simplex versus geometric marked tails (the even count, not raw clock depth, determines atomic mass), and residue-tree precision (closure of a countable orbit need not make the measure diffuse). No ordinary Collatz convergence assertion.
