# Twenty-two terminating five-junction norm-failure phases

Archive source: [pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_five_junctions_smooth_six_tetra_20261204/README.md). Expanded 6798; base 2096. Status: scoped theorem or exact finite certificate.

In the source's guaranteed terminating family h=Lk, L=2·3^39, the last two norm forms satisfy 243F=10240·2^h−277 and 81G=80·2^h+1. Precisely 22 residues mod 1265 give v_11(F)=v_23(G)=1 simultaneously (and thus all five junctions fail). Smallest k=29, rather than the earlier isolated k=1019. Modular exponentiation gives 2^L≡5 mod121 (order55) and ≡141 mod529 (order253). For F: k=4 mod5 and k≠49 mod55; for G: k=7 mod11 and k≠62 mod253. Mod 55 the joint necessary condition is k=29 mod55, automatically excluding49. Among the 23 residues k=29+55j mod1265, exactly one has k=62 mod253, namely k=1074. Hence the complete simultaneous valuation-one set is k=29+55j, 0≤j<23, j≠19. Exact density 22/1265 in the exponent parameter, not density of integer starting values. For reproducibility:
```js
let L=2n*3n**39n;
function pow(x,k,m){let z=1n;for(;k;k>>=1n,x=x*x%m)if(k&1n)z=z*x%m;return z}
for(let k=0;k<1265;k++){
 let a=(10240n*pow(2n,L*BigInt(k),121n)-277n)%121n,
 b=(80n*pow(2n,L*BigInt(k),529n)+1n)%529n;
 if(Boolean(a&&b&&a%11n===0n&&b%23n===0n)!==(k%55===29&&k!==1074))throw Error(k);
}
```
The other three junctions always fail by the source. This conditions on actual terminating starts, but the two chosen valuation witnesses do not classify every possible sum-of-two-squares failure.
