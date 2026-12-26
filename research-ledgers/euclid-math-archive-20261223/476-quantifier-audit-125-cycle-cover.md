# Transfer 476 — the vacuous Lean premise audit and exact 27→125 cycle-cover bridge

The archived [Boxeph S127 Lean file](https://github.com/eliottcassidy2000/math/commit/dd1beff0dfca4269ec1194a1727756bb0cff4ef2) used hclose = ∃ i, ∀ m : ℤ, |v_i b/19 − m|<2/19. No real number is within 2/19 of every integer, so this premise is vacuous. The intended statement is ∃ i, ∃ m : ℤ. **This was already fixed** by [Boxeph S129 / MISTAKE-186](https://github.com/eliottcassidy2000/math/commit/4bd43373000e9095ba2160d623542e01afedd0fc), following [S128's antipodal_cover extension](https://github.com/eliottcassidy2000/math/commit/c68f7f84d2e5e6d5fea8abce77b8ac5f19625158). Current source confirms the corrected existential quantifier and carries the witness integer through the proof. We do not modify the read-only source or claim an independent Lean build. The underlying mathematical lemma is correct.

## Full unit-grid capacity by gcd stratum
For modulus q≥3, target grid margin ≤m/q with 0≤m<q/2, at unit phase b mod q the residue of speed v has gcd d=gcd(v,q) with q. If d=q, it blocks every phase. Otherwise write v=d a, r=q/d. Then gcd(a,r)=1 and it blocks precisely when ab mod r is a signed unit of absolute centered size ≤floor(m/d). Thus the exact number of blocked unit phases is
  [φ(q)/φ(r)] · 2 #{1≤j≤floor(m/d): gcd(j,r)=1}.
Indeed the unit reduction map U(q)→U(r) is surjective with constant lifting multiplicity. If d>m this is zero (unless d=q). Hence a q-grid cover must satisfy the sum of these capacities ≥φ(q), while the marked union is the exact test. This derives the correct quantifier from a finite integer witness, not vacuous closeness.

## Prime case: exact m=2 covering cycle law
For p odd prime, no p-multiple, let G=F_p^*/{±1}, |G|=(p−1)/2=h. The unit phase condition min distance ≤m/p is equivalent to covering G by the translates of A_m={[1],...,[m]} at the inverse speed classes. In particular at m=1 every class is required; at m=2 the translate is a single edge in the permutation cycles of multiplication by 2. Let d=ord_G(2) and c=h/d. The cycles all have length d. The minimum number of distinct speed classes is exactly c ceil(d/2). The number of minimum class sets is
  2^c if d is even; d^c if d is odd.
Proof: an even cycle requires an alternating perfect edge cover, with two choices. An odd cycle has exactly one doubly covered vertex in a minimum cover and all other vertices covered once; that vertex determines the cover, d choices. For d=1 the loop gives one choice. For d=2 both labeled edge translates are counted.

At p=19, h=d=9, one 9-cycle requires five speed classes with nine choices. At p=31, h=15,d=5 (2^5≡1 mod31, its folded orbit has five members), three disjoint pentagonal cycles require nine classes, with **5³=125 distinct minimum covers**. This is an exact five-fold independent product. It contrasts with [the previous 27-of-64 prime19 two-sheet Horn aperture](https://github.com/eliottcassidy2000/each-problem/commit/4d50fb54df5a4ef5eb38374f321c7b0b2be1839c), whose 27=3³ was explicitly not a product of three independent ternary choices. Here 125 really is a product. The mechanisms differ: prime19's marked 2p-grid and prime31's p-grid unit cover.

## m=3 tiling threshold when 2 generates G
Then write G=Z/h via powers of 2 and let k=log_2[3]. A_3={0,1,k}. A minimum of h/3 speed classes (when 3|h) would be an exact disjoint translational tile. This occurs iff 3|h and k≡2 mod3. Moreover all exact tile complements are precisely the three cosets modulo 3.

Proof: a vanishing nontrivial Fourier coefficient of A_3 is 1+z+z^k=0 at an h-th root of unity z. Three unit vectors sum zero only if z is a primitive cube root and z^k is the other one. Therefore if the condition fails there are no Fourier zeros, and a tiling indicator would have only its constant coefficient 1/3, impossible. When it holds, convolution with a tile complement forces all frequencies except zero and the two order-three characters to vanish; hence the complement indicator is constant on mod-3 classes. Size h/3 means precisely one class. Conversely each such class tiles.

At p19, 2 generates G9, k=4≡1 mod3, so three classes cannot cover by triples. A four-class cover exists (the inverse-address set {1,2,4,5}), and the exact census has 18 minimum four-class address sets. At p37, 2 generates G18, k=8≡2 mod3; the minimum six-class tiles form exactly three sets. This explains two of the classical small-apex numerical echoes by a structural residue condition, not by prime primality.

Exact census of minimum inverse-address sets:

|p|m|min classes|minimum sets|
|---:|---:|---:|---:|
|7|2|2|3|
|7|3|1|3|
|11|2|3|5|
|11|3|2|5|
|11|4|2|10|
|13|2|3|2|
|13|3|3|14|
|13|4|2|9|
|17|2|4|4|
|17|3|4|30|
|17|4|3|24|
|19|2|5|9|
|19|3|4|18|
|19|4|3|12|
|23|2|6|11|
|23|3|5|44|
|23|4|4|44|
|29|2|7|2|
|29|3|6|35|
|29|4|5|98|
|31|2|9|125|
|31|3|6|5|
|31|4|5|30|
|37|2|9|2|
|37|3|6|3|
|37|4|6|174|

## Replay
```js
function bank(p,k){let h=(p-1)/2;const f=x=>Math.min(x%p,p-x%p);let masks=[];for(let a=1;a<=h;a++){let m=0;for(let j=1;j<=k;j++)m|=1<<(f(a*j)-1);masks.push(m)}let n=0,sz=999,examples=[];for(let m=1;m<2**h;m++){let k=m.toString(2).split("1").length-1;if(k>sz)continue;let union=0;for(let i=0;i<h;i++)if(m>>i&1)union|=masks[i];if(union!==2**h-1)continue;if(k<sz){sz=k;n=0;examples=[]}n++;if(examples.length<4)examples.push(Array.from({length:h},(_,i)=>i+1).filter((_,i)=>m>>i&1))}
return{p,k,sz,n,examples}}
for(let p of [7,11,13,17,19,23,29,31,37])for(let k of [2,3,4])if(k<=(p-1)/2)console.log(bank(p,k))
```

This treats a named finite unit phase bank, not the entire lonely-runner continuum. It gives a rigorous 27/125/31 connection without proving Pollock or Fermat conjectures.
