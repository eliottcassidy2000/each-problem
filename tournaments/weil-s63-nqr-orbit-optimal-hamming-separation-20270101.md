# S63: sharp distance between opposite-parity multiplier orbits

Source [opus S63](https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0) observes pairing of quadratic-residue orbits by nonresidues. The exact mechanism is that every multiplier gives a relabeled directed graph, regardless of whether it preserves a Paley founder. A nonresidue does NOT generally send an arbitrary orientation to its converse. In particular for p=1 mod4 the QR connection set itself is not a tournament. Earlier [signed chord necklace invariant dimension proof](https://github.com/eliottcassidy2000/each-problem/commit/5c08170e026a4fd99cd04b88a50ee1b4ed97b2e6) uses the primitive-generator antiperiodic chart. Here we quantify the best distance between the two members of any paired QR orbit, rather than only classifying their sizes.

## Statement

Let p=2m+1 be prime, p=1 mod4, so m even. Index sign coordinates by the primitive powers g^0,...,g^(m-1), and extend x_{j+m}=-x_j. The signed shift R represents multiplication by g (up to the direction convention). QR acts by even R exponents and NQR acts by odd exponents. Every odd exponent has odd Hamming distance from the original word (each unit shift contributes one sign reversal to the product of all coordinates). Thus the two QR orbits in each full multiplier orbit are always disjoint even if the stabilizer is nontrivial, and the two orbit halves have opposite sign-product. Every relabeling-invariant scalar, including H, necessarily has equally many sign-product + and - words in every fiber.

Define D(x)=min_{j odd} d_H(x,R^j x), equivalently the minimum distance between the two QR orbits. Then

max_x D(x)=m/2 if m=2 mod4, and m/2-1 if m=0 mod4.

More strongly an explicit word has EVERY nonresidue distance m/2 in the first case, and all nonresidue distances in {m/2-1,m/2+1} in the second. These assertions hold for every even m in the abstract antiperiodic chart, whether or not 2m+1 is prime.

## Proof

Since R^m=-I and m even, both j and j+m are odd. Their distances sum to m. Each distance is odd because the product of signs flips. This gives exactly the claimed upper bound.

Write m=2k. Choose all even-index signs +1; the odd-index signs b_i are -1 for 0<=i<r=floor((k-1)/2), and +1 thereafter. Let P_h=sum_{i<h} b_i. The two subsequences each have antiperiod k. For odd shift 2h+1, h in 0,...,k-1, the negacyclic correlation is
C(2h+1)=sum_i [a_i b_(i+h)+b_i a_(i+h+1)]=2(P_(k-h-1)-P_h).
Indeed the first sum is B-2P_h, B=P_k; the second B-2(B-P_(k-h-1)). If k odd, k-1=2r and P_j=-j up to r, j-2r thereafter; P_(2r-h)=P_h, so C=0. If k even, k-1=2r+1 and |P_(2r+1-h)-P_h|=1 for every h, so C=+/-2. The other odd shifts give negative correlations by antiperiodicity. Since d_H=(m-C)/2, equality follows. This is a constructive maximum separation, not a claim about maximizing H in that orbit.

For p=3 mod4, m odd, Paley itself gives D=m because its QR stabilizer is the entire QR group and every nonresidue takes it to its complement. This is a different mechanism from the p=1 mod4 half-distance construction.

## Full distance histogram for one multiplier (side result)

For shift exponent j, set g0=gcd(m,j), L=m/g0. The signed permutation has g0 cycles of length L, each with sign product sigma=(-1)^(j/g0). In each cycle the mismatch bits around the cycle have product sigma; each valid mismatch assignment comes from exactly two sign assignments. Therefore the all-word distance enumerator is

sum_x z^{d_H(x,R^j x)} = [(1+z)^L+sigma(1-z)^L]^{g0}.

Setting z=0 gives the exact fixed-word count, and z=1 gives 2^m. This retains the full Hamming cost rather than only a stabilizer count or a subgroup dimension. For nonresidue shifts in the even-m chart, every cycle has odd mismatch parity.

Archive lenses: [signed switch charge](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Compare the peer half-ladder and [shared chart topology](https://github.com/eliottcassidy2000/each-problem/commit/87e13a4a9c0a043b220623d25e154c27dacad1d5): equality of a scalar fiber can coexist with a large distance between distinguishable physical halves.

3,029,220 literal odd-shift distance checks for even m=2,...,18. The sharp attained distances are 1,1,3,3,5,5,7,7,9; counts of all optimizers 4,16,40,192,304,1968,1936,18432,12352 (only finite data, no optimizer-count conjecture).

```javascript
function weight(v){let c=0;while(v){v&=v-1;c++}return c}function R(w,k,m){return ((w<<k)&((1<<m)-1))|((w>>(m-k))^((1<<k)-1))}let checks=0,rows=[];for(let m=2;m<=18;m+=2){let r=Math.floor((m/2-1)/2),w=0;for(let i=0;i<r;i++)w|=1<<(2*i+1);let ideal=m%4===2?m/2:m/2-1,M=-1,c=0;for(let x=0;x<2**m;x++){let d=m;for(let k=1;k<m;k+=2){let h=weight(x^R(x,k,m));if(h%2!==1)throw Error('parity');d=Math.min(d,h,m-h);checks++}if(d>M){M=d;c=1}else if(d===M)c++;}let dr=m;for(let k=1;k<m;k+=2){let h=weight(w^R(w,k,m));dr=Math.min(dr,h,m-h)}if(M!==ideal||dr!==ideal)throw Error('sharp');rows.push([m,M,c,w])}text({checks,rows})
```
