# A physical-only landing failure requires polynomial inverse depth

This is a lower-depth barrier for the [landing-root comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1798294132183279). Take a positive integer landing z. An inverse-odd head uses x_0=z, x_i=(2^(e_i)x_(i−1)−1)/3 with e_i>=1, all divisions integral and all x_i positive. For an ordinary ancestor of 2z one just includes the first mandatory inverse doubling in this representation. Put E=sum e_i. If z is formally safe (no compatible head with slope 2^E/3^h<1), any first physical inverse crossing x_h<z has depth
```
h >> z^(1/14.3).
```
The exponent is unconditional using the classical two-logarithm inequality, with an absolute constant; it is not meant as a numerical cutoff at modest z. Independently, the exact continued-fraction-style ledger below certifies that z>=7,796,506 cannot have a physical-only first crossing through depth 10,000, and z>=7,216,011,536 cannot have one through depth 100,000. First inverse hits at equality x_h=z also satisfy the polynomial lower bound, but the displayed numerical thresholds below are for strict physical crossings.

## Telescope up to the first actual crossing

The defining equations give
```
2^E/3^h = (x_h/z) prod_{i=1}^h (1+1/(3x_i)).
```
Before a first strict crossing every x_i>=z for i<h. At the last coordinate combine its factor with x_h/z: since x_h<=z−1, the combined factor (x_h+1/3)/z is <1. Therefore
```
0 < Λ=E log 2−h log 3 < (h−1)/(3z).
```
The lower sign comes from formal safety and 2^E!=3^h. The same argument for a first weak crossing x_h<=z uses Λ<=h/(3z). These inequalities are not estimates of a generic affine intercept; they use the actual first-cross condition at all selected sites. In particular E=O(h). Apply Rhin's two-logarithm bound in the form |E log 2−h log 3| >> max(E,h)^(−13.3) (see [Simons–de Weger, Lemma 12 and its proof](https://math.deweger.net/papers/%5B35a%5DSidW-3n%2B1-v1.44%5B2010%5D.pdf#page=10), which applies Rhin's Proposition on p.160 to these two logs). Rearranging gives the asserted exponent 1/14.3. For any fixed finite upper depth the elementary Λ inequality alone suffices.

## Exact finite thresholds

For each h compute E_h=ceil(h log_2 3), the weakest positive slope gap. A sufficient lower threshold for z is the ceiling of max over 2<=h<=H of (h−1)/(3(E_h log 2−h log 3)); a certified lower log enclosure gives a valid capped integer threshold. This needs no enumeration of inverse words or ternary addresses.

| H | worst certified h | E_h | z cutoff |
|---:|---:|---:|---:|
| 12 | 10 | 16 | 29 |
| 18 | 17 | 27 | 139 |
| 50 | 41 | 65 | 1164 |
| 100 | 94 | 149 | 3307 |
| 200 | 200 | 317 | 12761 |
| 1000 | 971 | 1539 | 330410 |
| 10000 | 9616 | 15241 | 7796506 |
| 100000 | 79335 | 125743 | 7216011536 |
| 1000000 | 952685 | 1509970 | 984571777510 |

For log(a), use x=(a−1)/(a+1) and the first 120 terms of 2 sum x^(2j+1)/(2j+1). At scale 10^70 the sum of rounding errors is less than 120 and the tail is less than one scaled unit. The integer replay checks floor/ceiling agreement before using each gap.

```js

const S=10n**70n;
function logBound(a){let A=BigInt(a-1),B=BigInt(a+1),p=A,q=B,l=0n;for(let j=0;j<120;j++){l+=2n*S*p/(q*BigInt(2*j+1));p*=A*A;q*=B*B;}if(4n*S*p>=q)throw Error("tail size");return [l,l+121n];}
const [L2,U2]=logBound(2),[L3,U3]=logBound(3);
const targets=new Set([12,18,50,100,200,1000,10000,100000,1000000]);let a=0n,b=1n,r=0,e0=0n,result=[];
for(let h=2;h<=1000000;h++){
 const H=BigInt(h),EL=(H*L3)/U2+1n,EU=(H*U3)/L2+1n;if(EL!==EU)throw Error("ceil");
 const den=3n*(EL*L2-H*U3),num=(H-1n)*S;
 if(den<=0n)throw Error("lower bound");
 if(num*b>a*den){a=num;b=den;r=h;e0=EL;}
 if(targets.has(h))result.push({H:h,h:r,E:String(e0),cutoff:String((a+b-1n)/b)});
}
console.log(result);
```

An actual failing landing in a formally safe class must therefore use an inverse witness much longer than a logarithmic-depth residue test, even when (z) is an ordinary integer. This does not bound how many such very deep witnesses exist, does not identify the natural density of the actual landing-root set, and does not prove Collatz convergence.

Three archive lenses: [continued-fraction resonance floor](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74) retains the marked denominator; [Frobenius stopping-time shifts](https://github.com/eliottcassidy2000/math/commit/60845c99591f52c4276c68b34206c899701e9d1e) separate the true stopping event from the terminal invariant; [three-gap row-129 boxes](https://github.com/eliottcassidy2000/math/commit/ef0e11d73e5727189b806a211c328895e34ec726) distinguish exact finite windows from what happens beyond the first omitted scale. The [cycle version of the two-logarithm budget](https://github.com/eliottcassidy2000/math/commit/07e29d76d443fb7a7cb97aa7be5681822b5ac8ed) is a useful precursor: a closed cycle telescopes automatically, whereas the last physical step here is needed to cancel the final low denominator.
