# Transfer 1886 — S572 independent smaller-clock shutters for every flip set

Source: [actual S572 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57481-L57490), which observes perfect antipodal transversals in bounded tight rows. This is a quantitative all-order obstruction for most such transversals, not the assertion that all residual flip sets are tight or safe.

For n≥4 write C=2n−1. A flip set F⊆{1,…,n−1} selects v_a=a if a∉F and C−a otherwise. Every such bank occupies every antipodal shell mod C, so the C-clock cannot distinguish them. Put J=floor(n/3). For each 1≤j≤J, at denominator d=n−j there is a strict second-floor witness if and only if

d∈F AND 2j−1∉F.

Here the witness is t=1/d (and all unit multiples). Proof: threshold 2/C<1/d, so all nonzero residues mod d give clearance strictly above the second floor. The only original a divisible by d is a=d, since d>n/2. In the flipped range n≤C−a≤2n−2 the only multiple of d is 2d: indeed 3d≥2n, and d<n. Its label is a=C−2d=2j−1. Thus the stated conjunction exactly avoids zero. If either clause fails the clearance at every d-grid point is zero.

The high labels n−j, j≤J, are distinct and at least n−J; low labels 2j−1 are distinct and at most 2J−1<n−J (since 3J≤n). Consequently these J shutters act on disjoint named pairs of flip bits. For uniform random flip set, their success bits are independent Bernoulli(1/4). Exactly 3^J·2^(n−1−2J) flip sets evade ALL J smaller clocks, a fraction (3/4)^J, and the number having exactly r shutters open is binom(J,r)3^(J−r)2^(n−1−2J). In particular the population failing to exceed second floor is at most this size (other clocks can certify more). The latest successful j gives stronger clearance at least 1/(n−j); its tail and maximum distribution are exact for this bank. For any J0≤J, the fraction with no success j≥J0 is (3/4)^(J−J0+1). At n=14 only 2,592 out of 8,192 arbitrary flip sets evade these four clocks. This does not impose a height bound on general speed sets or solve the surviving conjunction system.

The full denominator d≤n−1 test has clauses: there must be no unflipped multiple-a of d and no flipped a≡C mod d. These remaining tests can couple the J disjoint pairs; the independent law above is justified only for the specified range. The [composite C-clock count](https://github.com/eliottcassidy2000/each-problem/commit/ad0279a00eff56755fe15e9f5e6d2a8ba1001457) alone sees none of this.

Exact replay all 65,528 flip sets at n=4…16:
```js
let cnt=0;
for(let n=4;n<=16;n++){
 let J=Math.floor(n/3),bad=0;
 for(let F=0;F<2**(n-1);F++){
  let vs=Array.from({length:n-1},(_,i)=>(F>>i&1)?2*n-2-i:i+1),ok=false;
  for(let j=1;j<=J;j++){
   let d=n-j,direct=vs.every(v=>v%d!==0);
   let expected=(F>>(d-1)&1)===1&&(F>>(2*j-2)&1)===0;
   if(direct!==expected)throw Error([n,F,j]);ok||=direct
  }if(!ok)bad++;cnt++
 }
 if(bad!==3**J*2**(n-1-2*J))throw Error([n,bad]);
}
console.log(cnt)
```

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) retain the two marked flip bits; [multiway saturation](https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713) distinguishes disjoint from coupled constraints; [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) motivates the ordered first successful denominator. Compare Littlewood's [radius-three all-height closure](https://github.com/eliottcassidy2000/proven-conjectures/commit/aa933952b9a0d0ce968ceda5201f3d9971ae2c62): that addresses nearby replacements at two founders, while this handles arbitrary flip counts but only on the prescribed antipodal shells.
