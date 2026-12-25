# A central Collatz count slice has a polynomial-size family of good continuation twists

The [growing-step comparison](https://github.com/eliottcassidy2000/math/commit/fc0153da6592754aa0a02ae4d3492a5a4c2a406e) fixes the progression before prescribing a continuation. This is a different, averaged statement that allows any initial exponent K₀, with no bound on its growth, by allowing two named physical progression parameters to vary. It does not replace the uniform fixed-progression theorem.

Use the shortcut T(x)=x/2 for even x and (3x+1)/2 for odd x. Fix m≥3, 1≤ℓ≤m, q=2^ℓ, x₀≥1 and K₀≥0. Start from the progressions

    x(u) = x₀ + 2^m b + 3^(K₀+j·2^(m−2)) u,
    0≤u<2^m,  0≤j,b<q.

Fix an integer odd-count k and write M=binom(m,k). For any prescribed post-m parity word w of length ℓ and |k−m/2|≤1, at least a fraction c/(ℓ+1) of the (j,b) pairs give ≥M/(2q) witnesses on that slice, with c absolute. In particular a bank of O((ℓ+1)^2) actual progressions from this family can be chosen to witness *every* w at this threshold. The successful member can depend on w. This counts starts; it neither proves a fixed pair works for all w nor controls an infinite orbit.

## Two registers are exactly slope and offset

For any fixed odd step, u mod 2^m parametrizes all m-letter parity words bijectively. At a dyadic lift from v to v+1, adding 2^v changes T^v by the odd number 3^(number of odd steps), so the next bit flips. The same argument shows that the length-ℓ continuation is specified by a unique T^m residue modulo q. Denote it by w₀.

All the displayed twists preserve the initial parity tape of each u, since they preserve x(u) mod 2^m. For m≥3 the valuation v₂(3^(2^(m−2))−1)=m follows by repeated squaring (start with 3²−1=8). Thus as j runs through its q choices,

    a=(3^(K₀+j·2^(m−2))−3^K₀)/2^m mod q

runs over every slope exactly once: 3^(2^(m−2)) generates the group 1+2^m Z modulo 2^(m+ℓ), and multiplication by 3^K₀ is odd. On the named k-slice, the affine Collatz identity gives the actual m-step outputs modulo q as

    Y(u)+3^k(b+a u),

where Y(u)=T^m(x₀+3^K₀u) on the untwisted progression. Since 3^k is a unit modulo q, the condition for w is a u+b=z_u with the named z_u=3^(−k)(w₀−Y(u)) mod q.

## Exact pair cost and central slice estimate

Let W be the number of selected u satisfying this congruence for a uniform independent pair (a,b). Then E W=M/q. For u,v in the slice put d=min(v₂(u−v),ℓ), using d=ℓ on the diagonal. The pair contributes exactly

    q^(−2) 2^d · 1[z_u=z_v mod 2^d]

to E W². Indeed subtract the two congruences and solve the single linear congruence in a; each successful slope determines b uniquely. Dropping only the displayed compatibility mark, and using 2^d=1+Σ_(t=1)^d 2^(t−1), gives

    E W² / (E W)² ≤ 1+Σ_(t=1)^ℓ 2^(t−1) D_t,
    D_t = (Σ_j binom(t,j) binom(m−t,k−j)^2)/M².

The latter is exact for the chance that two independent uniform words from the k-slice share their first t bits: u≡v mod 2^t is equivalent to this prefix agreement. Interpret out-of-range binomials as zero. This yields a finite guarantee for every k, retaining the noncentral binomial weights rather than assuming fair conditioned bits.

When |k−m/2|≤1 the largest single prefix probability is at most

    max_j binom(m−t,k−j)/M
      ≤ C 2^(−t) sqrt((m+1)/(m−t+1)).

Thus D_t is bounded by the right side; the sum of the square-root factors up to ℓ is ≤2ℓ by the integral comparison for Σ_(s=m−ℓ+1)^m s^(−1/2). The second-moment ratio is O(ℓ+1). Applying the second moment inequality at half the mean gives the stated polynomial fraction. Choose O((ℓ+1)^2) independent pairs: the chance of missing a fixed w is at most exp(−c·bank_size/(ℓ+1)); a union bound over 2^ℓ words proves existence of a single finite bank. No growing-step assumption or geometric-gap floor was used by this trade, but both physical progression parameters are allowed to move.

## Connections and limits

- [Exact affine rainbow-spread overlaps](https://github.com/eliottcassidy2000/math/commit/4f00b9029848d6ea0c417ac48d345fc729af2936) first counts the named compatible pair of intercepts. Here the dyadic valuation, not merely distinctness, determines whether two intercepts can be hit at all.
- [Paired Gray rectangle slack](https://github.com/eliottcassidy2000/math/commit/693ea3eb69f4ac2bde965b86bb73ece38fa796f5) uses an affine extra register to retain two constraints; here the affine twist preserves the entire prefix while changing only its named continuation.
- [Lonely Runner moat versus second moments](https://github.com/eliottcassidy2000/math/commit/f849969ef24543684e022e03d71bdb28c855741a) marks the analogous quantifier limit: positive fraction in a named family is not existence at every already-fixed parameter.
- The [central reservoir test](https://github.com/eliottcassidy2000/each-problem/commit/2cb04aaf0d8305934356f851e1c4fedbac89c074) keeps the total count condition explicit; here both the first moment and the pair compatibility are computed on that fixed slice. A fixed progression at unrestricted K needs a different argument.

## Literal replay

The following checks the physical affine identity and both exact moments on 19 small grids, totaling 24,392 named start checks. It uses integer trajectory updates, not just arithmetic on phase labels.

```js
function walk(x,m){let k=0;for(let i=0;i<m;i++){let o=x&1n;k+=Number(o);x=(o?3n*x+1n:x)>>1n;}return [k,x];}
let checks=0,grids=0;
for(let m=3;m<=7;m++)for(let ell=1;ell<=Math.min(m,4);ell++){
 const q=1<<ell,n=1<<m,Q=BigInt(q),M=BigInt(n),k=Math.floor(m/2),x0=17n,K0=4;
 const s0=3n**BigInt(K0),seen=new Set(),P=[];
 for(let u=0;u<n;u++){let [j,y]=walk(x0+s0*BigInt(u),m);if(j===k)P.push([u,Number(y%Q)]);}
 let A=0,B=0;
 for(let j=0;j<q;j++){
  const s=3n**BigInt(K0+j*(n/4)),a=Number((s-s0)/M%Q);seen.add(a);
  for(let b=0;b<q;b++){
   let r=0,v=0;
   for(const [u,y] of P){const [kk,z]=walk(x0+M*BigInt(b)+s*BigInt(u),m);const want=(y+Number(3n**BigInt(k)%Q)*(b+a*u))%q;if(kk!==k||Number(z%Q)!==want)throw Error("physical");r+=+(z%Q===0n);v+=+(want===0);checks++;}
   if(r!==v)throw Error("count");A+=r;B+=r*r;
  }
 }
 let exp2=0;for(const [u,y] of P)for(const [v,z] of P){let d=q;while((u-v)%d!==0)d>>=1;if((y-z)%d===0)exp2+=d;}
 if(seen.size!==q||A!==q*P.length||B!==exp2)throw Error("moments");grids++;
}
console.log({grids,checks});
```
